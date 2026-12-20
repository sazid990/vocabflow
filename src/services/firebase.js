/**
 * firebase.js — Safe, Offline-Resilient Firebase Initialization (Auth + Firestore)
 * Falls back gracefully to Guest/Offline Mode if env vars are missing or IndexedDB
 * persistence is unavailable (e.g. older iOS Safari / private browsing).
 */
import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  indexedDBLocalPersistence,
  browserLocalPersistence,
  browserPopupRedirectResolver,
  setPersistence,
  GoogleAuthProvider,
} from 'firebase/auth';
import {
  initializeFirestore,
  getFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from 'firebase/firestore';

const resolvedAuthDomain =
  typeof window !== 'undefined' && window.location.hostname === 'vocabflow-bd.vercel.app'
    ? window.location.hostname
    : import.meta.env.VITE_FIREBASE_AUTH_DOMAIN;

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: resolvedAuthDomain,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL || '').trim().toLowerCase();

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

let app = null;
let auth = null;
let db = null;
let googleProvider = null;
let authPersistenceReady = Promise.resolve();

if (isFirebaseConfigured) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    try {
      auth = initializeAuth(app, {
        persistence: [indexedDBLocalPersistence, browserLocalPersistence],
        popupRedirectResolver: browserPopupRedirectResolver,
      });
    } catch {
      // Fallback when Auth is already initialized (e.g. Vite HMR)
      auth = getAuth(app);
      authPersistenceReady = setPersistence(auth, indexedDBLocalPersistence).catch(() =>
        setPersistence(auth, browserLocalPersistence).catch(() => {})
      );
    }

    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });

    try {
      db = initializeFirestore(app, {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      });
    } catch {
      // Fallback for older iOS Safari (iPhone 6s), private mode, or already-initialized instance
      db = getFirestore(app);
    }
  } catch (err) {
    console.warn('Firebase initialization skipped (running in offline Guest Mode):', err);
    app = null;
    auth = null;
    db = null;
    googleProvider = null;
  }
}

export const firebaseEnabled = Boolean(app && auth && db && googleProvider);
export { app, auth, db, googleProvider, authPersistenceReady };

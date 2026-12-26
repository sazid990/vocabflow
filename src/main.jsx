import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import "./index.css";
import App from "./App.jsx";

// Safe one-shot auto-update guard so newly deployed builds activate cleanly
// without requiring manual DevTools "Unregister", triggering reload loops,
// or reloading on a user's very first install when no prior controller existed.
if (typeof window !== "undefined" && "serviceWorker" in navigator) {
  let refreshing = false;
  let hadController = Boolean(navigator.serviceWorker.controller);
  let lastUpdateCheckAt = 0;
  const UPDATE_CHECK_INTERVAL_MS = 15 * 60 * 1000;
  const UPDATE_CHECK_THROTTLE_MS = 10 * 1000;

  const reloadOnce = () => {
    if (!hadController || refreshing) return;
    refreshing = true;
    window.location.reload();
  };

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) {
      hadController = true;
      return;
    }
    reloadOnce();
  });

  const checkForUpdates = (registration) => {
    if (!registration) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    try {
      if (registration.waiting) {
        registration.waiting.postMessage({ type: "SKIP_WAITING" });
      }
      const now = Date.now();
      if (now - lastUpdateCheckAt < UPDATE_CHECK_THROTTLE_MS) return;
      lastUpdateCheckAt = now;
      if (typeof registration.update === "function") {
        Promise.resolve(registration.update()).catch(() => {});
      }
    } catch {
      // Ignore offline or transient SW update errors safely
    }
  };

  const attachUpdateLifecycle = (registration) => {
    if (!registration) return;
    checkForUpdates(registration);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        checkForUpdates(registration);
      }
    });

    window.setInterval(() => {
      if (document.visibilityState === "visible") {
        checkForUpdates(registration);
      }
    }, UPDATE_CHECK_INTERVAL_MS);
  };

  registerSW({
    immediate: true,
    onRegisteredSW(_swUrl, registration) {
      attachUpdateLifecycle(registration);
    },
    onNeedReload() {
      reloadOnce();
    },
    onOfflineReady() {
      // App is cached and ready offline
    },
  });
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

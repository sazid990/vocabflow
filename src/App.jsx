import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { StoriesPage } from './pages/StoriesPage';
import { ExplorePage } from './pages/ExplorePage';
import { ReviewPage } from './pages/ReviewPage';
import { ChallengesPage } from './pages/ChallengesPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { AdminPage } from './pages/AdminPage';
import { LearnSessionPage } from './pages/LearnSessionPage';
import { ReviewSessionPage } from './pages/ReviewSessionPage';
import { ChallengeSessionPage } from './pages/ChallengeSessionPage';
import { StoryBridgePage } from './pages/StoryBridgePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AboutPage } from './pages/AboutPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
    const mainEl = document.querySelector('main');
    if (mainEl) mainEl.scrollTop = 0;
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <ErrorBoundary>
        <AuthProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              {/* Main AppShell Layout (with Navigation) */}
              <Route element={<AppShell />}>
                <Route path="/" element={<Navigate to="/home" replace />} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/stories" element={<StoriesPage />} />
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/review" element={<ReviewPage />} />
                <Route path="/challenges" element={<ChallengesPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              {/* Dedicated Full-Screen Session Routes (Distraction-Free) */}
              <Route path="/learn/:unitId/:batchIndex" element={<LearnSessionPage />} />
              <Route path="/story/:unitId/capstone/:capstoneIndex" element={<StoryBridgePage />} />
              <Route path="/story/:unitId/:batchIndex" element={<StoryBridgePage />} />
              <Route path="/review/session" element={<ReviewSessionPage />} />
              <Route path="/challenge/:challengeId" element={<ChallengeSessionPage />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { AppProvider, useApp } from '@/context/AppContext';
import { AuthProvider } from '@/context/AuthContext';
import { BOTTOM_NAV_HEIGHT, GlobalStyles, theme } from '@/styles/theme';
import { UpdatePrompt } from '@/components/UpdatePrompt';
import { Navigation } from '@/components/Navigation';
import { GameDaysList } from '@/pages/GameDaysList';
import { CreateGameDay } from '@/pages/CreateGameDay';
import { GameDayView } from '@/pages/GameDayView';
import { PlayersPage } from '@/pages/PlayersPage';
import { TeamsPage } from '@/pages/TeamsPage';
import { PlayerStatsPage } from '@/pages/PlayerStatsPage';
import { ChemistryPage } from '@/pages/ChemistryPage';
import { PlayerProfilePage } from '@/pages/PlayerProfilePage';
import { AdminPage } from '@/pages/AdminPage';
import { RecordsPage } from '@/pages/RecordsPage';
import { LivePage } from '@/pages/LivePage';
import { PredictionsPage } from '@/pages/PredictionsPage';
import styled, { keyframes } from 'styled-components';

const breathe = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(0.96); }
`;

// Full-screen loading: the league crest instead of a spinner
const LoadingScreen = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  height: 100vh;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 16px;

  img {
    width: 96px;
    height: 96px;
    animation: ${breathe} 1.6s ease-in-out infinite;
  }
`;

const Footer = styled.footer`
  margin-top: 48px;
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  div {
    max-width: 1280px;
    margin: 0 auto;
    padding: 48px 32px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 24px;
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  span:last-child {
    font-size: 16px;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.text.secondary};
  }

  @media (max-width: 767px) {
    display: none;
  }
`;

// Leaves room for the fixed bottom tab bar on phones
const Main = styled.main`
  @media (max-width: 767px) {
    padding-bottom: calc(${BOTTOM_NAV_HEIGHT}px + env(safe-area-inset-bottom, 0px));
  }
`;

/**
 * New page -> start at the top. Back/forward (POP) keeps the browser's restored position,
 * so returning to a long list lands where you left it.
 */
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, navigationType]);
  return null;
};

// Main application content
const AppContent: React.FC = () => {
  const { isLoading } = useApp();

  // Show loading screen while data is being fetched
  if (isLoading) {
    return (
      <LoadingScreen>
        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" />
        Завантаження...
      </LoadingScreen>
    );
  }

  return (
    <BrowserRouter basename="/futsal-league">
      <ScrollToTop />
      <Navigation />
      <Main>
      <Routes>
        <Route path="/" element={<GameDaysList />} />
        <Route path="/game-day/new" element={<CreateGameDay />} />
        <Route path="/game-day/:id" element={<GameDayView />} />
        <Route path="/game-day/:id/edit" element={<CreateGameDay />} />
        <Route path="/game-day/:id/live" element={<LivePage />} />
        <Route path="/players" element={<PlayersPage />} />
        <Route path="/players/:id" element={<PlayerProfilePage />} />
        <Route path="/teams" element={<TeamsPage />} />
        <Route path="/stats" element={<PlayerStatsPage />} />
        <Route path="/duos" element={<ChemistryPage />} />
        <Route path="/chemistry" element={<Navigate to="/duos" replace />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/records" element={<RecordsPage />} />
        <Route path="/predictions" element={<PredictionsPage />} />
      </Routes>
      </Main>
      <Footer>
        <div>
          <span>Futsal League</span>
          <span>{'{ Ліга друзів }'}</span>
        </div>
      </Footer>
      <UpdatePrompt />
    </BrowserRouter>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AuthProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

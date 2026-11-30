import React from 'react';
import styled, { keyframes } from 'styled-components';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { BOTTOM_NAV_HEIGHT } from '@/styles/theme';

/** How often an open app checks for a new deployment. */
const CHECK_EVERY_MS = 30 * 60 * 1000;

const slideUp = keyframes`
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const Toast = styled.div`
  position: fixed;
  /* centred without transform (the slide-in animation owns transform) */
  left: 16px;
  right: 16px;
  margin: 0 auto;
  max-width: 440px;
  bottom: 24px;
  z-index: 1500;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 12px 12px 20px;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text.primary};
  animation: ${slideUp} 0.25s ease;

  @media (max-width: 767px) {
    /* above the bottom tab bar */
    bottom: calc(${BOTTOM_NAV_HEIGHT + 12}px + env(safe-area-inset-bottom, 0px));
  }

  .text {
    flex: 1;
    min-width: 0;
    font-size: 16px;
    line-height: 1.3;

    small {
      display: block;
      font-size: 14px;
      color: ${({ theme }) => theme.colors.text.secondary};
    }
  }
`;

const UpdateButton = styled.button`
  min-height: 48px;
  padding: 0 18px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
`;

const Later = styled.button`
  min-height: 48px;
  padding: 0 8px;
  border: none;
  background: none;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
`;

/**
 * Shown when a new version has been deployed: the new service worker is installed and
 * waiting. Nothing reloads on its own (e.g. in the middle of a live match): the user
 * taps "Оновити", which activates the new version and reloads the page.
 */
export const UpdatePrompt: React.FC = () => {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      if (!registration) return;
      // An installed app can stay open for days: check periodically and on return
      setInterval(() => registration.update().catch(() => {}), CHECK_EVERY_MS);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') registration.update().catch(() => {});
      });
    },
  });

  if (!needRefresh) return null;

  return (
    <Toast role="status" aria-live="polite">
      <div className="text">
        Доступна нова версія
        <small>Оновлення займе секунду</small>
      </div>
      <Later onClick={() => setNeedRefresh(false)}>Пізніше</Later>
      <UpdateButton onClick={() => updateServiceWorker(true)}>Оновити</UpdateButton>
    </Toast>
  );
};

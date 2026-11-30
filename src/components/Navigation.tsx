import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled, { css } from 'styled-components';
import { useAuth } from '@/context/AuthContext';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';
import { BOTTOM_NAV_HEIGHT } from '@/styles/theme';
import {
  BibIcon,
  CalendarIcon,
  CloseIcon,
  CrystalIcon,
  DownloadIcon,
  DuoIcon,
  LogoutIcon,
  MoreIcon,
  PlayersIcon,
  SettingsIcon,
  StatsIcon,
  TrophyIcon,
  UserIcon,
} from '@/components/Icons';

const MOBILE = '(max-width: 767px)';
const DESKTOP = '(min-width: 768px)';

// --- header -------------------------------------------------------------------

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(14, 16, 15, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  /* installed iPhone app draws under the status bar / notch */
  padding-top: env(safe-area-inset-top, 0px);
  padding-left: env(safe-area-inset-left, 0px);
  padding-right: env(safe-area-inset-right, 0px);
`;

const Bar = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 32px;
  display: flex;
  align-items: center;
  gap: 24px;

  @media ${MOBILE} {
    padding: 12px 20px;
    gap: 12px;
  }
`;

const Logo = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 600;
  font-style: italic;
  text-transform: uppercase;
  letter-spacing: -0.01em;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.text.primary};
  white-space: nowrap;

  img {
    width: 32px;
    height: 32px;
  }

  @media ${MOBILE} {
    font-size: 17px;
  }
`;

const DesktopLinks = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-left: auto;

  @media ${MOBILE} {
    display: none;
  }
`;

const TopLink = styled(Link)<{ $active: boolean }>`
  font-size: 16px;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  text-decoration: none;
  color: ${({ $active, theme }) => ($active ? theme.colors.text.primary : theme.colors.text.secondary)};
  background: ${({ $active, theme }) => ($active ? theme.colors.secondary : 'transparent')};

  &:hover {
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media ${MOBILE} {
    margin-left: auto;
  }
`;

const OfflineDot = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.text.secondary};
  }
`;

const PrimaryLink = styled.button`
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
  color: ${({ theme }) => theme.colors.onPrimary};
  padding: 14px 20px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: none;
  background: ${({ theme }) => theme.colors.primary};
  cursor: pointer;

  @media ${MOBILE} {
    font-size: 14px;
    padding: 13px 16px;
  }
`;

const Avatar = styled.span`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.text.primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-style: italic;
  text-transform: uppercase;
  flex-shrink: 0;
`;

const UserChip = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 16px;
  max-width: 220px;

  span:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media ${MOBILE} {
    span:last-child {
      display: none;
    }
  }
`;

const TextButton = styled.button`
  background: none;
  border: none;
  padding: 12px 4px;
  font-family: inherit;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text.secondary};
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.text.primary};
  }

  @media ${MOBILE} {
    display: none;
  }
`;

const WaitingBadge = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};
  padding: 6px 12px;
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  white-space: nowrap;

  @media ${MOBILE} {
    display: none;
  }
`;

// --- bottom tab bar (phones) -----------------------------------------------------

const TabBar = styled.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  height: calc(${BOTTOM_NAV_HEIGHT}px + env(safe-area-inset-bottom, 0px));
  padding: 4px 4px env(safe-area-inset-bottom, 0px);

  @media ${DESKTOP} {
    display: none;
  }
`;

const tabStyle = css<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-height: 48px;
  font-family: inherit;
  font-size: 11px;
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ $active, theme }) => ($active ? theme.colors.text.primary : theme.colors.text.secondary)};
`;

const Tab = styled(Link)<{ $active: boolean }>`
  ${tabStyle}
`;

const TabButton = styled.button<{ $active: boolean }>`
  ${tabStyle}
`;

// --- sheets -----------------------------------------------------------------------

const Overlay = styled.div<{ $center?: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: ${({ $center }) => ($center ? 'center' : 'flex-end')};
  justify-content: center;
  padding: ${({ $center }) => ($center ? '20px' : '0')};

  @media ${DESKTOP} {
    align-items: center;
    padding: 20px;
  }
`;

const Sheet = styled.div`
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 24px 20px calc(24px + env(safe-area-inset-bottom, 0px));

  @media ${MOBILE} {
    border-radius: ${({ theme }) => theme.borderRadius.lg} ${({ theme }) => theme.borderRadius.lg} 0 0;
  }
`;

const SheetHead = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  h2 {
    font-size: 33px;
    font-weight: 600;
    font-style: italic;
    letter-spacing: -0.02em;
    line-height: 1;
  }
`;

const CloseButton = styled.button`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.text.primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

const MenuItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 56px;
  padding: 0 4px;
  font-size: 19px;
  color: ${({ theme }) => theme.colors.text.primary};
  text-decoration: none;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const MenuAction = styled.button`
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  min-height: 56px;
  padding: 0 4px;
  font-family: inherit;
  font-size: 19px;
  color: ${({ theme }) => theme.colors.text.primary};
  background: none;
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  cursor: pointer;
  text-align: left;
`;

// --- login form -----------------------------------------------------------------

const Tabs = styled.div`
  display: flex;
  gap: 4px;
  background: ${({ theme }) => theme.colors.background};
  padding: 4px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: 16px;
`;

const ModeTab = styled.button<{ $active: boolean }>`
  flex: 1;
  min-height: 44px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  background: ${({ $active, theme }) => ($active ? theme.colors.secondary : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.colors.text.primary : theme.colors.text.secondary)};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};

  input {
    min-height: 48px;
    padding: 12px 16px;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text.primary};
    font-family: inherit;
    font-size: 16px;

    &::placeholder {
      color: ${({ theme }) => theme.colors.text.secondary};
    }
    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.text.primary};
    }
  }
`;

const Message = styled.div<{ $kind: 'error' | 'info' }>`
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: 14px;
  line-height: 1.4;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ $kind, theme }) => ($kind === 'error' ? theme.colors.error : theme.colors.border)};
  color: ${({ $kind, theme }) => ($kind === 'error' ? theme.colors.error : theme.colors.text.primary)};
`;

const Submit = styled.button`
  min-height: 52px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text.secondary};
    cursor: not-allowed;
  }
`;

const Secondary = styled.button`
  min-height: 52px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
  }
`;

const Link2 = styled.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 4px 0;
  font-family: inherit;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.primary};
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
`;

const Or = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${({ theme }) => theme.colors.border};
  }
`;

type AuthMode = 'login' | 'register' | 'reset';

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

/** Network status (the system wants offline to be visible; online needs no badge). */
const useOnline = () => {
  const [online, setOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine));
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  return online;
};

export const Navigation: React.FC = () => {
  const location = useLocation();
  const online = useOnline();
  const install = useInstallPrompt();
  const [showMore, setShowMore] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    user,
    profile,
    isAuthenticated,
    isAdmin,
    signIn,
    signUp,
    signInWithGoogle,
    resetPassword,
    signOut,
    error,
    info,
    clearError,
  } = useAuth();

  // Close sheets on navigation
  useEffect(() => setShowMore(false), [location.pathname]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' || location.pathname.startsWith('/game-day') : location.pathname.startsWith(path);

  const topLinks = [
    { path: '/', label: 'Ігрові дні' },
    { path: '/players', label: 'Гравці' },
    { path: '/teams', label: 'Команди' },
    { path: '/stats', label: 'Статистика' },
    { path: '/duos', label: 'Дуети' },
    { path: '/records', label: 'Рекорди' },
    { path: '/predictions', label: 'Прогнози' },
    ...(isAdmin ? [{ path: '/admin', label: 'Адмін' }] : []),
  ];

  const moreActive = ['/teams', '/duos', '/predictions', '/admin'].some(p => location.pathname.startsWith(p));

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setPassword('');
    clearError();
  };

  const openLogin = () => {
    setShowMore(false);
    setShowLogin(true);
    setMode('login');
    setEmail('');
    setPassword('');
    setDisplayName('');
    clearError();
  };

  const closeLogin = () => {
    setShowLogin(false);
    setPassword('');
    clearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    let ok = false;
    if (mode === 'login') ok = await signIn(email, password);
    else if (mode === 'register') ok = await signUp(email, password, displayName.trim());
    else await resetPassword(email);
    setIsSubmitting(false);
    if (ok) closeLogin();
  };

  const handleGoogle = async () => {
    setIsSubmitting(true);
    const ok = await signInWithGoogle();
    setIsSubmitting(false);
    if (ok) closeLogin();
  };

  const handleLogout = async () => {
    setShowMore(false);
    await signOut();
  };

  const displayLabel = profile?.displayName || user?.email?.split('@')[0] || 'Гравець';
  const profilePath = profile?.playerId ? `/players/${profile.playerId}` : undefined;

  const canSubmit =
    !!email &&
    !isSubmitting &&
    (mode === 'reset' || password.length >= 6) &&
    (mode !== 'register' || displayName.trim().length > 0);

  return (
    <>
      <Header>
        <Bar>
          <Logo to="/" aria-label="Futsal League — на головну">
            <img src={`${import.meta.env.BASE_URL}favicon-64.png`} alt="" />
            Futsal League
          </Logo>

          <DesktopLinks aria-label="Основна навігація">
            {topLinks.map(l => (
              <TopLink key={l.path} to={l.path} $active={isActive(l.path)} aria-current={isActive(l.path) ? 'page' : undefined}>
                {l.label}
              </TopLink>
            ))}
          </DesktopLinks>

          <Right>
            {!online && <OfflineDot role="status">Офлайн</OfflineDot>}
            {isAuthenticated && user ? (
              <>
                {!isAdmin && !profile?.playerId && (
                  <WaitingBadge title="Попросіть адміністратора пов'язати акаунт з вашим гравцем">Очікує прив'язки</WaitingBadge>
                )}
                <UserChip to={profilePath ?? '#'} onClick={e => !profilePath && e.preventDefault()} title={user.email ?? ''}>
                  <Avatar>{displayLabel[0]}</Avatar>
                  <span>{displayLabel}</span>
                </UserChip>
                <TextButton onClick={handleLogout}>Вийти</TextButton>
              </>
            ) : (
              <PrimaryLink onClick={openLogin}>Увійти</PrimaryLink>
            )}
          </Right>
        </Bar>
      </Header>

      <TabBar aria-label="Основна навігація">
        <Tab to="/" $active={isActive('/')} aria-current={isActive('/') ? 'page' : undefined}>
          <CalendarIcon />
          Ігрові дні
        </Tab>
        <Tab to="/players" $active={isActive('/players')} aria-current={isActive('/players') ? 'page' : undefined}>
          <PlayersIcon />
          Гравці
        </Tab>
        <Tab to="/stats" $active={isActive('/stats')} aria-current={isActive('/stats') ? 'page' : undefined}>
          <StatsIcon />
          Статистика
        </Tab>
        <Tab to="/records" $active={isActive('/records')} aria-current={isActive('/records') ? 'page' : undefined}>
          <TrophyIcon />
          Рекорди
        </Tab>
        <TabButton $active={moreActive || showMore} onClick={() => setShowMore(true)} aria-haspopup="dialog">
          <MoreIcon />
          Ще
        </TabButton>
      </TabBar>

      {showMore && (
        <Overlay onClick={() => setShowMore(false)}>
          <Sheet onClick={e => e.stopPropagation()} role="dialog" aria-label="Ще">
            <SheetHead>
              <h2>Ще</h2>
              <CloseButton onClick={() => setShowMore(false)} aria-label="Закрити">
                <CloseIcon />
              </CloseButton>
            </SheetHead>
            <MenuItem to="/teams">
              <BibIcon /> Команди
            </MenuItem>
            <MenuItem to="/duos">
              <DuoIcon /> Дуети
            </MenuItem>
            <MenuItem to="/predictions">
              <CrystalIcon /> Прогнози
            </MenuItem>
            {isAdmin && (
              <MenuItem to="/admin">
                <SettingsIcon /> Адміністрування
              </MenuItem>
            )}
            {profilePath && (
              <MenuItem to={profilePath}>
                <UserIcon /> Мій профіль
              </MenuItem>
            )}
            {install && (
              <MenuAction
                onClick={() => {
                  setShowMore(false);
                  install();
                }}
              >
                <DownloadIcon /> Встановити застосунок
              </MenuAction>
            )}
            {isAuthenticated ? (
              <MenuAction onClick={handleLogout}>
                <LogoutIcon /> Вийти ({displayLabel})
              </MenuAction>
            ) : (
              <MenuAction onClick={openLogin}>
                <UserIcon /> Увійти або зареєструватися
              </MenuAction>
            )}
          </Sheet>
        </Overlay>
      )}

      {showLogin && (
        <Overlay $center onClick={closeLogin}>
          <Sheet onClick={e => e.stopPropagation()} role="dialog" aria-label="Вхід">
            <SheetHead>
              <h2>{mode === 'register' ? 'Реєстрація' : mode === 'reset' ? 'Пароль' : 'Вхід'}</h2>
              <CloseButton type="button" onClick={closeLogin} aria-label="Закрити">
                <CloseIcon />
              </CloseButton>
            </SheetHead>

            {mode !== 'reset' && (
              <Tabs>
                <ModeTab type="button" $active={mode === 'login'} onClick={() => switchMode('login')}>
                  Вхід
                </ModeTab>
                <ModeTab type="button" $active={mode === 'register'} onClick={() => switchMode('register')}>
                  Реєстрація
                </ModeTab>
              </Tabs>
            )}

            <Form onSubmit={handleSubmit}>
              {error && <Message $kind="error">{error}</Message>}
              {info && <Message $kind="info">{info}</Message>}

              {mode === 'register' && (
                <Field>
                  Імʼя
                  <input
                    type="text"
                    value={displayName}
                    onChange={e => setDisplayName(e.target.value)}
                    placeholder="Як вас звати"
                    maxLength={60}
                    autoComplete="name"
                    autoFocus
                  />
                </Field>
              )}

              <Field>
                Email
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Введіть email"
                  autoFocus={mode !== 'register'}
                  autoComplete="email"
                />
              </Field>

              {mode !== 'reset' && (
                <Field>
                  Пароль
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder={mode === 'register' ? 'Мінімум 6 символів' : 'Введіть пароль'}
                    autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  />
                </Field>
              )}

              {mode === 'login' && (
                <Link2 type="button" onClick={() => switchMode('reset')}>
                  Забули пароль?
                </Link2>
              )}

              <Submit type="submit" disabled={!canSubmit}>
                {isSubmitting
                  ? 'Зачекайте…'
                  : mode === 'register'
                    ? 'Створити акаунт'
                    : mode === 'reset'
                      ? 'Надіслати лист'
                      : 'Увійти'}
              </Submit>

              {mode === 'reset' ? (
                <Secondary type="button" onClick={() => switchMode('login')}>
                  Назад до входу
                </Secondary>
              ) : (
                <>
                  <Or>або</Or>
                  <Secondary type="button" onClick={handleGoogle} disabled={isSubmitting}>
                    <GoogleIcon />
                    Продовжити з Google
                  </Secondary>
                </>
              )}
            </Form>
          </Sheet>
        </Overlay>
      )}
    </>
  );
};

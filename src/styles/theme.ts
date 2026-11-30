import { createGlobalStyle, keyframes } from 'styled-components';

// Futsal League design system: dark gym wall, chalk-cream text, scoreboard type.
// Colour has one meaning: the bib (team) you play in today.

export const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

export const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

/** Height of the mobile bottom tab bar (without the safe-area inset). */
export const BOTTOM_NAV_HEIGHT = 64;

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    /* no font inflation / zoom on rotate */
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  /* no double-tap zoom (pinch zoom is disabled via the viewport meta tag) */
  html,
  body {
    touch-action: manipulation;
  }

  body {
    font-family: ${({ theme }) => theme.typography.body};
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background:
      radial-gradient(ellipse 80% 40% at 50% 0%, rgba(10, 228, 72, 0.12), transparent 70%) no-repeat,
      ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text.primary};
    min-height: 100vh;
    line-height: 1.4;
  }

  button, input, select, textarea {
    font-family: inherit;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.typography.heading};
    font-weight: 600;
    letter-spacing: -0.011em;
  }

  a {
    color: ${({ theme }) => theme.colors.text.primary};
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.text.primary};
    outline-offset: 2px;
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.border};
    border-radius: 4px;
  }

  ::selection {
    background: rgba(255, 252, 225, 0.25);
    color: inherit;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;

const CREAM = '#fffce1';

export const theme = {
  colors: {
    // Primary action = cream fill with dark text ("one cream button per screen")
    primary: CREAM,
    primaryHover: '#f0edcf',
    primaryLight: 'rgba(255, 252, 225, 0.08)',
    onPrimary: '#0e100f',

    // Secondary buttons / active nav item
    secondary: '#2a2b27',
    secondaryHover: '#34352f',

    // Semantics. Winner is bright, loser is muted; colour alone never carries meaning.
    success: CREAM,
    warning: '#ffc933',
    error: '#ff8a7a',
    info: '#c9c7b4',
    online: '#abff84', // reserved for the online status only

    // Surfaces
    background: '#0e100f', // "Стіна"
    backgroundSecondary: '#151816',
    surface: '#191919', // "Панель"
    surfaceHover: '#2a2b27',
    surfaceElevated: '#2a2b27', // "Кнопка"

    text: {
      primary: CREAM, // "Крейда"
      secondary: '#8a8a7c', // "Пил"
      muted: '#c9c7b4',
      disabled: '#5d5d53',
      accent: CREAM,
    },

    border: '#42433d', // "Лінія"
    borderLight: '#2a2b27',

    // Team bibs (text on a bib fill is always #0e100f)
    teams: {
      green: '#0ae448',
      blue: '#00bae2',
      red: '#ff5a47',
      yellow: '#ffc933',
    },

    gradients: {
      primary: `linear-gradient(${CREAM}, ${CREAM})`,
      card: 'linear-gradient(#191919, #191919)',
      hero: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(10, 228, 72, 0.14), transparent 70%)',
      glow: 'none',
    },
  },

  // 4 px grid
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
    xxxl: '80px',
  },

  borderRadius: {
    sm: '8px',
    md: '12px', // buttons
    lg: '20px', // cards
    xl: '24px', // hero scoreboard
    full: '9999px', // pills
  },

  // No shadows in the system: separation comes from surfaces and 1px lines
  shadows: {
    sm: 'none',
    md: 'none',
    lg: 'none',
    glow: 'none',
    glowStrong: 'none',
  },

  transitions: {
    fast: '0.15s ease',
    normal: '0.25s ease',
    slow: '0.4s ease',
    bounce: '0.25s ease',
  },

  typography: {
    heading: "'Inter Tight', 'Segoe UI', system-ui, sans-serif",
    body: "'Inter Tight', 'Segoe UI', system-ui, sans-serif",
  },
};

// Type declarations for styled-components
declare module 'styled-components' {
  export interface DefaultTheme {
    colors: typeof theme.colors;
    spacing: typeof theme.spacing;
    borderRadius: typeof theme.borderRadius;
    shadows: typeof theme.shadows;
    transitions: typeof theme.transitions;
    typography: typeof theme.typography;
  }
}

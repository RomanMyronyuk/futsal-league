import { CardTier } from './playerCard';

/** Metal colours of the player card, shared by the HTML card and the share image. */
export const CARD_TIERS: Record<CardTier, { stops: string[]; ink: string; soft: string; label: string }> = {
  gold: {
    stops: ['#fbeeb8', '#e8c86e', '#f7e3a0', '#caa24a', '#f0d88f'],
    ink: '#3a2a0c',
    soft: 'rgba(58, 42, 12, 0.14)',
    label: 'Золота картка',
  },
  silver: {
    stops: ['#f4f6f8', '#c9cfd6', '#eef1f4', '#a3abb4', '#dde2e7'],
    ink: '#23272c',
    soft: 'rgba(35, 39, 44, 0.12)',
    label: 'Срібна картка',
  },
  bronze: {
    stops: ['#f1cfa8', '#c98a55', '#e8b98a', '#9c5f33', '#d9a273'],
    ink: '#36200f',
    soft: 'rgba(54, 32, 15, 0.14)',
    label: 'Бронзова картка',
  },
};

/** Where each colour stop sits along the diagonal gradient. */
export const CARD_STOP_AT = [0, 0.28, 0.46, 0.7, 1];

/** Shield outline as [x, y] fractions: notched shoulders at the top, pointed bottom. */
export const CARD_OUTLINE: [number, number][] = [
  [0, 0.09], [0.07, 0.09], [0.12, 0.035], [0.33, 0.035], [0.38, 0], [0.62, 0], [0.67, 0.035],
  [0.88, 0.035], [0.93, 0.09], [1, 0.09], [1, 0.87], [0.5, 1], [0, 0.87],
];

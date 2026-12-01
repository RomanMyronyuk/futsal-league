// Collectible-style player card: an overall rating plus six attributes, all relative to the
// rest of the league (the best in the league at something is near 99, the weakest near 40).
import { PlayerStats } from '@/types';
import { Appearance, pointsForResult } from './stats';

/** Players with fewer matches are not part of the league reference, and their numbers are
 *  pulled towards the middle until they have played this many matches. */
export const CARD_MIN_MATCHES = 10;
const NEUTRAL = 65;

/** Weights of the attributes in the overall rating. */
const WEIGHTS: Record<AttributeKey, number> = {
  goals: 0.22,
  attack: 0.12,
  defence: 0.15,
  wins: 0.24,
  form: 0.17,
  experience: 0.1,
};
const FORM_WINDOW = 10;

export type CardTier = 'gold' | 'silver' | 'bronze';

export type AttributeKey = 'goals' | 'attack' | 'defence' | 'wins' | 'form' | 'experience';

export interface CardAttribute {
  key: AttributeKey;
  short: string;
  label: string;
  value: number;
  /** Raw value behind the score, for the tooltip */
  detail: string;
}

export interface CardPosition {
  /** Card abbreviation: ПІВ */
  short: string;
  /** Півот */
  name: string;
  /** Головний бомбардир */
  role: string;
  /** Півот — головний бомбардир */
  label: string;
}

export interface PlayerCardData {
  overall: number;
  tier: CardTier;
  position: CardPosition;
  attributes: CardAttribute[];
  /** Too few matches: numbers are still settling */
  provisional: boolean;
}

interface Raw {
  goals: number;
  attack: number;
  defence: number;
  wins: number;
  form: number;
  experience: number;
}

const META: Record<AttributeKey, { short: string; label: string; detail: (v: number) => string }> = {
  goals: { short: 'ГОЛ', label: 'Голи', detail: v => `${v.toFixed(2)} гола за матч` },
  attack: { short: 'АТК', label: 'Атака', detail: v => `команда забиває ${v.toFixed(2)} за матч з ним на полі` },
  defence: { short: 'ЗАХ', label: 'Захист', detail: v => `${(-v).toFixed(2)} пропущених за матч` },
  wins: { short: 'ПЕР', label: 'Перемоги', detail: v => `${Math.round(v)}% перемог` },
  form: { short: 'ФОР', label: 'Форма', detail: v => `${v.toFixed(2)} очка за матч в останніх ${FORM_WINDOW}` },
  experience: { short: 'ДОС', label: 'Досвід', detail: v => `${v} матчів` },
};
const ORDER: AttributeKey[] = ['goals', 'attack', 'defence', 'wins', 'form', 'experience'];

const rawOf = (s: PlayerStats, appearances: Appearance[]): Raw => {
  const recent = appearances.filter(a => a.playerId === s.playerId).slice(-FORM_WINDOW);
  const m = Math.max(s.totalMatches, 1);
  return {
    goals: s.totalGoals / m,
    attack: s.teamGoalsFor / m,
    // Higher is better everywhere, so conceded goals are negated
    defence: -s.teamGoalsAgainst / m,
    wins: s.winRate,
    form: recent.length ? recent.reduce((sum, a) => sum + pointsForResult(a.result), 0) / recent.length : 0,
    experience: s.totalMatches,
  };
};

/**
 * Share of the reference group this value beats, 0..1. Ties sit together: everyone tied for
 * last gets 0, everyone tied for first gets 1 (so "0 assists" is never rated average).
 */
const percentile = (value: number, reference: number[]): number | null => {
  if (reference.length < 2) return null;
  const below = reference.filter(v => v < value).length;
  const equal = reference.filter(v => v === value).length;
  const others = reference.length - equal;
  if (others <= 0) return null;
  return Math.min(1, below / others);
};

/** 40..99 by position within the reference group. */
const scale = (value: number, reference: number[]): number => {
  const pct = percentile(value, reference);
  return pct === null ? NEUTRAL : Math.round(40 + 59 * pct);
};

const position = (short: string, name: string, role: string): CardPosition => ({
  short,
  name,
  role,
  label: `${name} — ${role.toLowerCase()}`,
});

const POSITIONS: Partial<Record<AttributeKey, CardPosition>> = {
  goals: position('ПІВ', 'Півот', 'Головний бомбардир'),
  attack: position('ФЛГ', 'Фланг', 'З ним команда забиває'),
  defence: position('ЗАК', 'Закріплюючий', 'Надійний у захисті'),
};
const UNIVERSAL = position('УНІ', 'Універсал', 'Грає по всьому полю');

export const tierFor = (overall: number): CardTier => (overall >= 80 ? 'gold' : overall >= 68 ? 'silver' : 'bronze');

export const computePlayerCard = (
  playerId: string,
  stats: PlayerStats[],
  appearances: Appearance[]
): PlayerCardData | null => {
  const me = stats.find(s => s.playerId === playerId);
  if (!me || me.totalMatches === 0) return null;

  const reference = stats.filter(s => s.totalMatches >= CARD_MIN_MATCHES);
  const refRaw = reference.map(s => rawOf(s, appearances));
  const mine = rawOf(me, appearances);

  // Small samples are shrunk towards the middle: 1 match says little
  const trust = Math.min(1, me.totalMatches / CARD_MIN_MATCHES);
  const attributes: CardAttribute[] = ORDER.map(key => ({
    key,
    short: META[key].short,
    label: META[key].label,
    value: Math.round(NEUTRAL + (scale(mine[key], refRaw.map(r => r[key])) - NEUTRAL) * trust),
    detail: META[key].detail(mine[key]),
  }));

  // Weighted average (40..99) stretched to 50..99 so the card reads like a rating
  const weighted = attributes.reduce((sum, a) => sum + a.value * WEIGHTS[a.key], 0);
  const overall = Math.round(50 + ((weighted - 40) * 49) / 59);

  // Position: the strongest of the three "role" attributes (ties: goals, then attack);
  // a universal player is not strong in any of them
  const roles = attributes.filter(a => POSITIONS[a.key]).sort((a, b) => b.value - a.value);
  const pos = roles[0].value >= 60 ? POSITIONS[roles[0].key]! : UNIVERSAL;

  return {
    overall,
    tier: tierFor(overall),
    position: pos,
    attributes,
    provisional: me.totalMatches < CARD_MIN_MATCHES,
  };
};

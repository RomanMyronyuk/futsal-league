// Team-based Elo rating for individual players.
//
// For each match: team rating = average rating of its players. Every player on a team
// receives the same change: K * marginMultiplier * (actual - expected).
// Recomputed from the full history every time, so editing old matches self-corrects.
import { GameDay } from '@/types';
import { getMatchLineups, sortGameDaysChronologically, sortMatches } from './stats';

export const ELO_START = 1000;
/** Players with fewer matches move faster and are shown as provisional */
export const ELO_PROVISIONAL_MATCHES = 10;
const K_PROVISIONAL = 40;
const K_REGULAR = 24;

export interface PlayerRating {
  playerId: string;
  rating: number;
  matches: number;
  provisional: boolean;
  /** Change over the last game day the player took part in */
  lastChange: number;
  peak: number;
}

export interface RatingPoint {
  gameDayId: string;
  date: string;
  rating: number;
}

export interface EloResult {
  ratings: Record<string, PlayerRating>;
  history: Record<string, RatingPoint[]>;
}

export const expectedScore = (rating: number, opponentRating: number): number =>
  1 / (1 + Math.pow(10, (opponentRating - rating) / 400));

/** World Football Elo style: bigger wins move ratings more. */
export const marginMultiplier = (goalDifference: number): number => {
  const n = Math.abs(goalDifference);
  if (n <= 1) return 1;
  if (n === 2) return 1.5;
  return (11 + n) / 8;
};

const average = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;

export const computeElo = (gameDays: GameDay[]): EloResult => {
  const ratings: Record<string, PlayerRating> = {};
  const history: Record<string, RatingPoint[]> = {};

  const get = (playerId: string): PlayerRating => {
    if (!ratings[playerId]) {
      ratings[playerId] = {
        playerId,
        rating: ELO_START,
        matches: 0,
        provisional: true,
        lastChange: 0,
        peak: ELO_START,
      };
    }
    return ratings[playerId];
  };

  sortGameDaysChronologically(gameDays).forEach(day => {
    const startOfDay = new Map<string, number>();

    sortMatches(day.matches).forEach(match => {
      const { team1, team2 } = getMatchLineups(day, match);
      // Lineups are often incomplete (only some players get assigned). A side with no
      // known players is treated as an average (starting-rating) team and is not updated.
      if (team1.length === 0 && team2.length === 0) return;

      [...team1, ...team2].forEach(id => {
        if (!startOfDay.has(id)) startOfDay.set(id, get(id).rating);
      });

      const teamRating = (ids: string[]) => (ids.length ? average(ids.map(id => get(id).rating)) : ELO_START);
      const r1 = teamRating(team1);
      const r2 = teamRating(team2);
      const actual1 = match.score1 > match.score2 ? 1 : match.score1 < match.score2 ? 0 : 0.5;
      const mult = marginMultiplier(match.score1 - match.score2);
      const delta1 = mult * (actual1 - expectedScore(r1, r2)); // team2 delta is -delta1

      const apply = (id: string, delta: number) => {
        const p = get(id);
        const k = p.matches < ELO_PROVISIONAL_MATCHES ? K_PROVISIONAL : K_REGULAR;
        p.rating += k * delta;
        p.matches++;
        p.provisional = p.matches < ELO_PROVISIONAL_MATCHES;
        p.peak = Math.max(p.peak, p.rating);
      };
      team1.forEach(id => apply(id, delta1));
      team2.forEach(id => apply(id, -delta1));
    });

    startOfDay.forEach((before, id) => {
      const p = get(id);
      p.lastChange = p.rating - before;
      (history[id] ||= []).push({ gameDayId: day.id, date: day.date, rating: p.rating });
    });
  });

  // Round for display only at the end to avoid drift
  Object.values(ratings).forEach(p => {
    p.rating = Math.round(p.rating);
    p.peak = Math.round(p.peak);
    p.lastChange = Math.round(p.lastChange);
  });
  Object.values(history).forEach(points => points.forEach(pt => (pt.rating = Math.round(pt.rating))));

  return { ratings, history };
};

/** Rating to use for a player who may have no history yet. */
export const ratingOf = (elo: EloResult, playerId: string): number =>
  elo.ratings[playerId]?.rating ?? ELO_START;

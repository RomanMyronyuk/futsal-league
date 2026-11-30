// Team-based Elo rating for individual players.
//
// For each match: team rating = average rating of its players. Every player on a team
// receives the same change: K * marginMultiplier * (actual - expected).
// Recomputed from the full history every time, so editing old matches self-corrects.
//
// Ratings are CENTRED: after every game day the league average is shifted back to 1000.
// Lineups are often partial (one side unknown), and those matches are not zero-sum, which
// makes raw ratings drift. Centring keeps the scale readable; order and gaps are unchanged.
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

  // Raw league average; an unknown side is treated as an average team
  const leagueMean = () => {
    const all = Object.values(ratings);
    return all.length ? average(all.map(p => p.rating)) : ELO_START;
  };
  let offset = 0; // added to raw ratings for display (centring)
  const peaks: Record<string, number> = {};

  sortGameDaysChronologically(gameDays).forEach(day => {
    const startOfDay = new Map<string, number>();
    const offsetBefore = offset;

    sortMatches(day.matches).forEach(match => {
      const { team1, team2 } = getMatchLineups(day, match);
      // Lineups are often incomplete (only some players get assigned). A side with no
      // known players is treated as an average (starting-rating) team and is not updated.
      if (team1.length === 0 && team2.length === 0) return;

      [...team1, ...team2].forEach(id => {
        if (!startOfDay.has(id)) startOfDay.set(id, get(id).rating);
      });

      const unknownTeam = leagueMean();
      const teamRating = (ids: string[]) => (ids.length ? average(ids.map(id => get(id).rating)) : unknownTeam);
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
      };
      team1.forEach(id => apply(id, delta1));
      team2.forEach(id => apply(id, -delta1));
    });

    if (startOfDay.size === 0) return;
    offset = ELO_START - leagueMean();

    startOfDay.forEach((before, id) => {
      const p = get(id);
      const shown = p.rating + offset;
      p.lastChange = shown - (before + offsetBefore);
      peaks[id] = Math.max(peaks[id] ?? ELO_START, shown);
      (history[id] ||= []).push({ gameDayId: day.id, date: day.date, rating: shown });
    });
  });

  // Apply the final centring; round for display only at the end
  Object.values(ratings).forEach(p => {
    p.rating = Math.round(p.rating + offset);
    p.peak = Math.round(Math.max(peaks[p.playerId] ?? ELO_START, p.rating));
    p.lastChange = Math.round(p.lastChange);
  });
  Object.values(history).forEach(points => points.forEach(pt => (pt.rating = Math.round(pt.rating))));

  return { ratings, history };
};

/** Rating to use for a player who may have no history yet. */
export const ratingOf = (elo: EloResult, playerId: string): number =>
  elo.ratings[playerId]?.rating ?? ELO_START;

// Predictions: who wins the game day (3 pts) and who is its top scorer (2 pts).
import { GameDay, Team } from '@/types';
import { computeTeamDayStats } from './stats';

export const WINNER_POINTS = 3;
export const SCORER_POINTS = 2;
/** The window closes once this many matches of the day are recorded. */
export const CLOSE_AFTER_MATCHES = 3;

export interface Prediction {
  /** users/{uid} — the document id */
  uid: string;
  playerId: string;
  winnerTeamId: string;
  topScorerId?: string;
  updatedAt?: number;
}

/** Predictions can be made / changed until the 3rd match is recorded or the day is finished. */
export const isPredictionOpen = (day: GameDay) => day.matches.length < CLOSE_AFTER_MATCHES && !day.finishedAt;

/** Worth showing the prediction card: today or later, line-ups known, window open. */
export const isPredictable = (day: GameDay, today = new Date().toISOString().slice(0, 10)) =>
  day.date >= today && isPredictionOpen(day) && day.playerTeamAssignments.length > 0;

/**
 * Results are final when an admin pressed "Завершити ігровий день", or automatically once
 * the day's date has passed.
 */
export const isDayFinished = (day: GameDay, today = new Date().toISOString().slice(0, 10)) =>
  day.matches.length > 0 && (!!day.finishedAt || day.date < today);

/** Day winners: first place in the day table; full ties (points, GD, goals) all count. */
export const dayWinners = (day: GameDay, teams: Team[]): string[] => {
  const table = computeTeamDayStats(day, teams).filter(t => t.matchesPlayed > 0);
  if (table.length === 0) return [];
  const [top] = table;
  return table
    .filter(t => t.points === top.points && t.goalDifference === top.goalDifference && t.goalsFor === top.goalsFor)
    .map(t => t.teamId);
};

/** Top scorers of the day (ties all count). Empty when no scorers were recorded. */
export const dayTopScorers = (day: GameDay): string[] => {
  const goals = new Map<string, number>();
  day.matches.forEach(m => m.goals.forEach(g => g.playerId && goals.set(g.playerId, (goals.get(g.playerId) ?? 0) + 1)));
  const best = Math.max(0, ...goals.values());
  return best > 0 ? [...goals.entries()].filter(([, n]) => n === best).map(([id]) => id) : [];
};

export interface PredictionScore {
  winnerHit: boolean;
  /** null when the day had no recorded scorers or no scorer was picked */
  scorerHit: boolean | null;
  points: number;
}

export const scorePrediction = (p: Prediction, day: GameDay, teams: Team[]): PredictionScore => {
  const winnerHit = dayWinners(day, teams).includes(p.winnerTeamId);
  const scorers = dayTopScorers(day);
  const scorerHit = p.topScorerId && scorers.length > 0 ? scorers.includes(p.topScorerId) : null;
  return {
    winnerHit,
    scorerHit,
    points: (winnerHit ? WINNER_POINTS : 0) + (scorerHit ? SCORER_POINTS : 0),
  };
};

export interface LeaderRow {
  playerId: string;
  predictions: number;
  winnerHits: number;
  scorerHits: number;
  points: number;
  /** current run of days with a correct winner */
  streak: number;
  bestStreak: number;
}

/**
 * Leaderboard over finished days. `byDay` maps game day id -> its predictions.
 * Ordered by points, then winner hits, then fewer predictions (more efficient).
 */
export const computeLeaderboard = (
  days: GameDay[],
  byDay: Record<string, Prediction[]>,
  teams: Team[]
): LeaderRow[] => {
  const rows = new Map<string, LeaderRow>();
  [...days]
    .filter(d => isDayFinished(d) && byDay[d.id]?.length)
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .forEach(day => {
      byDay[day.id].forEach(p => {
        const row =
          rows.get(p.playerId) ??
          { playerId: p.playerId, predictions: 0, winnerHits: 0, scorerHits: 0, points: 0, streak: 0, bestStreak: 0 };
        const s = scorePrediction(p, day, teams);
        row.predictions++;
        row.points += s.points;
        if (s.scorerHit) row.scorerHits++;
        if (s.winnerHit) {
          row.winnerHits++;
          row.streak++;
          row.bestStreak = Math.max(row.bestStreak, row.streak);
        } else {
          row.streak = 0;
        }
        rows.set(p.playerId, row);
      });
    });
  return [...rows.values()].sort(
    (a, b) => b.points - a.points || b.winnerHits - a.winnerHits || a.predictions - b.predictions
  );
};

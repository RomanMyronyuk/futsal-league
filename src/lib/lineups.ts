// Lineup completeness: ratings and chemistry are only as good as the recorded line-ups.
import { GameDay } from '@/types';
import { getMatchLineups, sortGameDaysChronologically } from './stats';

/** Fewer players than this in a team that played is reported as "thin". */
export const MIN_TEAM_PLAYERS = 3;

export interface LineupReport {
  matches: number;
  /** Matches where at least one side has no recorded players */
  incompleteMatches: number;
  /** Teams that played at least one match with no recorded players at match time */
  missingTeamIds: string[];
  /** Teams that played with fewer than MIN_TEAM_PLAYERS recorded players (but more than 0) */
  thinTeams: { teamId: string; players: number }[];
}

export const analyzeLineups = (gameDay: GameDay): LineupReport => {
  const missing = new Set<string>();
  const sizes = new Map<string, number>();
  let incomplete = 0;

  gameDay.matches.forEach(match => {
    const { team1, team2 } = getMatchLineups(gameDay, match);
    if (team1.length === 0) missing.add(match.team1Id);
    if (team2.length === 0) missing.add(match.team2Id);
    if (team1.length === 0 || team2.length === 0) incomplete++;
    sizes.set(match.team1Id, Math.max(sizes.get(match.team1Id) ?? 0, team1.length));
    sizes.set(match.team2Id, Math.max(sizes.get(match.team2Id) ?? 0, team2.length));
  });

  return {
    matches: gameDay.matches.length,
    incompleteMatches: incomplete,
    missingTeamIds: Array.from(missing),
    thinTeams: Array.from(sizes.entries())
      .filter(([, n]) => n > 0 && n < MIN_TEAM_PLAYERS)
      .map(([teamId, players]) => ({ teamId, players })),
  };
};

export const isLineupComplete = (report: LineupReport) =>
  report.incompleteMatches === 0 && report.thinTeams.length === 0;

/** Game days with incomplete line-ups, worst first (most incomplete matches). */
export const findIncompleteDays = (gameDays: GameDay[]) =>
  sortGameDaysChronologically(gameDays)
    .map(day => ({ day, report: analyzeLineups(day) }))
    .filter(({ report }) => report.matches > 0 && !isLineupComplete(report))
    .sort((a, b) => b.report.incompleteMatches - a.report.incompleteMatches || (a.day.date < b.day.date ? 1 : -1));

/** Most recent game day before `beforeDate` (or overall) that has players assigned. */
export const findPreviousLineup = (gameDays: GameDay[], excludeId?: string) =>
  sortGameDaysChronologically(gameDays)
    .reverse()
    .find(d => d.id !== excludeId && d.playerTeamAssignments.length > 0);

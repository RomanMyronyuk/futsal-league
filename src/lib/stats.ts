// Pure statistics helpers. No React / Firebase here, so everything is unit-testable.
import { GameDay, Match, Player, PlayerStats, Team, TeamDayStats } from '@/types';

export type MatchResult = 'W' | 'D' | 'L';

/** Game days in chronological order (date asc, then id for stability). */
export const sortGameDaysChronologically = (gameDays: GameDay[]): GameDay[] =>
  [...gameDays].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });

/** Matches of a game day in the order they were played. */
export const sortMatches = (matches: Match[]): Match[] =>
  [...matches].sort((a, b) => a.timestamp - b.timestamp);

/**
 * Team a player belonged to when a match was played, taking mid-day transfers into account.
 * Returns null when the player was not part of this game day.
 */
export const getPlayerTeamAtTime = (
  gameDay: GameDay,
  playerId: string,
  matchTimestamp: number
): string | null => {
  const assignment = gameDay.playerTeamAssignments.find(pa => pa.playerId === playerId);
  if (!assignment) return null;

  const transfers = [...(assignment.transfers || [])].sort((a, b) => a.timestamp - b.timestamp);
  if (transfers.length === 0) return assignment.teamId;

  // Before any transfer the player was in the first transfer's "from" team
  let team = transfers[0].fromTeamId;
  for (const transfer of transfers) {
    if (transfer.timestamp <= matchTimestamp) {
      team = transfer.toTeamId;
    } else {
      break;
    }
  }
  return team;
};

/** Players on each side of a match. */
export const getMatchLineups = (
  gameDay: GameDay,
  match: Match
): { team1: string[]; team2: string[] } => {
  const team1: string[] = [];
  const team2: string[] = [];
  gameDay.playerTeamAssignments.forEach(({ playerId }) => {
    const team = getPlayerTeamAtTime(gameDay, playerId, match.timestamp);
    if (team === match.team1Id) team1.push(playerId);
    else if (team === match.team2Id) team2.push(playerId);
  });
  return { team1, team2 };
};

export const getResult = (goalsFor: number, goalsAgainst: number): MatchResult =>
  goalsFor > goalsAgainst ? 'W' : goalsFor < goalsAgainst ? 'L' : 'D';

export const pointsForResult = (result: MatchResult): number =>
  result === 'W' ? 3 : result === 'D' ? 1 : 0;

/** One player's participation in one match. */
export interface Appearance {
  gameDay: GameDay;
  match: Match;
  playerId: string;
  teamId: string;
  opponentTeamId: string;
  goalsFor: number;
  goalsAgainst: number;
  result: MatchResult;
  teammates: string[]; // excluding the player
  opponents: string[];
}

/**
 * Every (player, match) appearance across all game days, in chronological order.
 * This is the single source of truth that all player-level stats are built from.
 */
export const getAppearances = (gameDays: GameDay[]): Appearance[] => {
  const result: Appearance[] = [];
  sortGameDaysChronologically(gameDays).forEach(gameDay => {
    sortMatches(gameDay.matches).forEach(match => {
      const { team1, team2 } = getMatchLineups(gameDay, match);
      const push = (playerId: string, isTeam1: boolean) => {
        const goalsFor = isTeam1 ? match.score1 : match.score2;
        const goalsAgainst = isTeam1 ? match.score2 : match.score1;
        const mine = isTeam1 ? team1 : team2;
        result.push({
          gameDay,
          match,
          playerId,
          teamId: isTeam1 ? match.team1Id : match.team2Id,
          opponentTeamId: isTeam1 ? match.team2Id : match.team1Id,
          goalsFor,
          goalsAgainst,
          result: getResult(goalsFor, goalsAgainst),
          teammates: mine.filter(id => id !== playerId),
          opponents: isTeam1 ? team2 : team1,
        });
      };
      team1.forEach(id => push(id, true));
      team2.forEach(id => push(id, false));
    });
  });
  return result;
};

/** Standings table for a single game day. */
export const computeTeamDayStats = (gameDay: GameDay, teams: Team[]): TeamDayStats[] => {
  const statsMap = new Map<string, TeamDayStats>();
  teams.forEach(team => {
    statsMap.set(team.id, {
      teamId: team.id,
      teamName: team.name,
      teamColor: team.color,
      matchesPlayed: 0,
      wins: 0,
      draws: 0,
      losses: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalDifference: 0,
      points: 0,
    });
  });

  gameDay.matches.forEach(match => {
    const sides: [TeamDayStats | undefined, number, number][] = [
      [statsMap.get(match.team1Id), match.score1, match.score2],
      [statsMap.get(match.team2Id), match.score2, match.score1],
    ];
    if (!sides[0][0] || !sides[1][0]) return;

    sides.forEach(([stats, gf, ga]) => {
      const s = stats!;
      const res = getResult(gf, ga);
      s.matchesPlayed++;
      s.goalsFor += gf;
      s.goalsAgainst += ga;
      s.goalDifference = s.goalsFor - s.goalsAgainst;
      s.points += pointsForResult(res);
      if (res === 'W') s.wins++;
      else if (res === 'L') s.losses++;
      else s.draws++;
    });
  });

  return Array.from(statsMap.values()).sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    return b.goalsFor - a.goalsFor;
  });
};

const round2 = (n: number) => Math.round(n * 100) / 100;

const emptyPlayerStats = (player: Player): PlayerStats => ({
  playerId: player.id,
  playerName: player.name,
  totalGoals: 0,
  totalAssists: 0,
  goalContributions: 0,
  totalMatches: 0,
  gameDaysPlayed: 0,
  goalsByTeam: {},
  wins: 0,
  draws: 0,
  losses: 0,
  teamGoalsFor: 0,
  teamGoalsAgainst: 0,
  goalsPerMatch: 0,
  assistsPerMatch: 0,
  goalsPerGameDay: 0,
  winRate: 0,
  points: 0,
  pointsPerMatch: 0,
  goalDifference: 0,
  cleanSheets: 0,
  mvpCount: 0,
});

/** All-time player statistics. */
export const computePlayerStats = (players: Player[], gameDays: GameDay[]): PlayerStats[] => {
  const statsMap = new Map<string, PlayerStats>();
  players.forEach(p => statsMap.set(p.id, emptyPlayerStats(p)));

  const daysPlayed = new Map<string, Set<string>>();

  getAppearances(gameDays).forEach(app => {
    const s = statsMap.get(app.playerId);
    if (!s) return;
    s.totalMatches++;
    s.teamGoalsFor += app.goalsFor;
    s.teamGoalsAgainst += app.goalsAgainst;
    if (app.goalsAgainst === 0) s.cleanSheets++;
    s.points += pointsForResult(app.result);
    if (app.result === 'W') s.wins++;
    else if (app.result === 'L') s.losses++;
    else s.draws++;

    if (!daysPlayed.has(app.playerId)) daysPlayed.set(app.playerId, new Set());
    daysPlayed.get(app.playerId)!.add(app.gameDay.id);
  });

  gameDays.forEach(gameDay => {
    gameDay.matches.forEach(match => {
      match.goals.forEach(goal => {
        const scorer = statsMap.get(goal.playerId);
        if (scorer) {
          scorer.totalGoals++;
          scorer.goalsByTeam[goal.teamId] = (scorer.goalsByTeam[goal.teamId] || 0) + 1;
        }
        if (goal.assistPlayerId) {
          const assistant = statsMap.get(goal.assistPlayerId);
          if (assistant) assistant.totalAssists++;
        }
      });
    });
    if (gameDay.mvpPlayerId) {
      const mvp = statsMap.get(gameDay.mvpPlayerId);
      if (mvp) mvp.mvpCount++;
    }
  });

  statsMap.forEach(s => {
    s.gameDaysPlayed = daysPlayed.get(s.playerId)?.size ?? 0;
    s.goalContributions = s.totalGoals + s.totalAssists;
    s.goalsPerMatch = s.totalMatches > 0 ? round2(s.totalGoals / s.totalMatches) : 0;
    s.assistsPerMatch = s.totalMatches > 0 ? round2(s.totalAssists / s.totalMatches) : 0;
    s.goalsPerGameDay = s.gameDaysPlayed > 0 ? round2(s.totalGoals / s.gameDaysPlayed) : 0;
    s.winRate = s.totalMatches > 0 ? Math.round((s.wins / s.totalMatches) * 100) : 0;
    s.pointsPerMatch = s.totalMatches > 0 ? round2(s.points / s.totalMatches) : 0;
    s.goalDifference = s.teamGoalsFor - s.teamGoalsAgainst;
  });

  return Array.from(statsMap.values()).sort((a, b) => {
    if (b.totalGoals !== a.totalGoals) return b.totalGoals - a.totalGoals;
    if (b.winRate !== a.winRate) return b.winRate - a.winRate;
    return b.totalMatches - a.totalMatches;
  });
};

/** Per-player numbers for a single game day (used for MVP suggestion and the share card). */
export interface DayPlayerStats {
  playerId: string;
  matches: number;
  wins: number;
  draws: number;
  losses: number;
  points: number;
  goals: number;
  assists: number;
  /** Heuristic used to suggest the MVP */
  mvpScore: number;
}

export const computeDayPlayerStats = (gameDay: GameDay): DayPlayerStats[] => {
  const map = new Map<string, DayPlayerStats>();
  const get = (playerId: string) => {
    if (!map.has(playerId)) {
      map.set(playerId, { playerId, matches: 0, wins: 0, draws: 0, losses: 0, points: 0, goals: 0, assists: 0, mvpScore: 0 });
    }
    return map.get(playerId)!;
  };

  getAppearances([gameDay]).forEach(app => {
    const s = get(app.playerId);
    s.matches++;
    s.points += pointsForResult(app.result);
    if (app.result === 'W') s.wins++;
    else if (app.result === 'L') s.losses++;
    else s.draws++;
  });

  gameDay.matches.forEach(m =>
    m.goals.forEach(g => {
      get(g.playerId).goals++;
      if (g.assistPlayerId) get(g.assistPlayerId).assists++;
    })
  );

  map.forEach(s => {
    s.mvpScore = s.goals * 2 + s.assists * 1.5 + s.points;
  });

  return Array.from(map.values()).sort((a, b) => b.mvpScore - a.mvpScore || b.goals - a.goals);
};

/** Best MVP candidate of the day, or undefined if nobody played. */
export const suggestMvp = (gameDay: GameDay): string | undefined => {
  const [best] = computeDayPlayerStats(gameDay);
  return best && best.mvpScore > 0 ? best.playerId : undefined;
};

/** Share of appearances that ended in a win across the league (neutral "chemistry" level). */
export const leagueWinRate = (stats: PlayerStats[]): number => {
  const matches = stats.reduce((sum, s) => sum + s.totalMatches, 0);
  return matches > 0 ? stats.reduce((sum, s) => sum + s.wins, 0) / matches : 0.5;
};

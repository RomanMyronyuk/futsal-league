// Live match helpers: "winner stays" rotation, timer and goal minutes.
import { GameDay, Goal, LiveMatch, Match } from '@/types';
import { sortMatches } from './stats';

export interface NextMatchSuggestion {
  team1Id: string; // stays on the pitch (or first team of the day)
  team2Id: string; // comes on
  reason: string;
}

/** Consecutive matches a team has played up to and including the last one. */
const streakOnPitch = (matches: Match[], teamId: string): number => {
  let n = 0;
  for (let i = matches.length - 1; i >= 0; i--) {
    const m = matches[i];
    if (m.team1Id === teamId || m.team2Id === teamId) n++;
    else break;
  }
  return n;
};

/**
 * "Winner stays": the winner of the last match stays, the team that has waited longest
 * comes on. On a draw the team that has been on the pitch longer goes off.
 * Works for 2+ teams; `teamIds` is the order used before anybody has played.
 */
export const suggestNextMatch = (
  gameDay: GameDay,
  teamIds: string[],
  teamName: (id: string) => string = id => id
): NextMatchSuggestion | null => {
  if (teamIds.length < 2) return null;
  const matches = sortMatches(gameDay.matches).filter(
    m => teamIds.includes(m.team1Id) && teamIds.includes(m.team2Id)
  );

  if (matches.length === 0) {
    return { team1Id: teamIds[0], team2Id: teamIds[1], reason: 'Перший матч дня' };
  }

  const last = matches[matches.length - 1];
  let stayer: string;
  let reason: string;
  if (last.score1 !== last.score2) {
    stayer = last.score1 > last.score2 ? last.team1Id : last.team2Id;
    const loser = stayer === last.team1Id ? last.team2Id : last.team1Id;
    reason = `«${teamName(stayer)}» перемогли й залишаються, «${teamName(loser)}» відпочивають`;
  } else {
    const s1 = streakOnPitch(matches, last.team1Id);
    const s2 = streakOnPitch(matches, last.team2Id);
    // the fresher team stays; on equal streaks the team listed second (newcomer) stays
    stayer = s1 < s2 ? last.team1Id : last.team2Id;
    const leaver = stayer === last.team1Id ? last.team2Id : last.team1Id;
    reason = `Нічия: «${teamName(leaver)}» довше на полі й відпочивають`;
  }

  if (teamIds.length === 2) {
    const other = teamIds.find(t => t !== stayer)!;
    return { team1Id: stayer, team2Id: other, reason };
  }

  // Incoming: among teams that did not play the last match, the one that waited longest
  const lastPlayed = (teamId: string) => {
    for (let i = matches.length - 1; i >= 0; i--) {
      if (matches[i].team1Id === teamId || matches[i].team2Id === teamId) return i;
    }
    return -1;
  };
  const incoming = teamIds
    .filter(t => t !== last.team1Id && t !== last.team2Id)
    .sort((a, b) => lastPlayed(a) - lastPlayed(b) || teamIds.indexOf(a) - teamIds.indexOf(b))[0];

  return { team1Id: stayer, team2Id: incoming, reason };
};

/** Milliseconds played so far (timer may be paused). */
export const liveElapsedMs = (live: LiveMatch, now: number): number =>
  live.elapsedMs + (live.runningSince !== null ? Math.max(0, now - live.runningSince) : 0);

/** Football-style minute of a goal: 0:00–0:59 is the 1st minute. */
export const goalMinute = (live: LiveMatch, now: number): number => Math.floor(liveElapsedMs(live, now) / 60000) + 1;

export const formatClock = (ms: number): string => {
  const total = Math.floor(Math.abs(ms) / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

export const newLiveMatch = (team1Id: string, team2Id: string, durationMin: number, now: number): LiveMatch => ({
  team1Id,
  team2Id,
  score1: 0,
  score2: 0,
  goals: [],
  runningSince: now,
  elapsedMs: 0,
  durationMin,
  startedAt: now,
});

export const pauseLive = (live: LiveMatch, now: number): LiveMatch =>
  live.runningSince === null ? live : { ...live, elapsedMs: liveElapsedMs(live, now), runningSince: null };

export const resumeLive = (live: LiveMatch, now: number): LiveMatch =>
  live.runningSince !== null ? live : { ...live, runningSince: now };

const scoreOf = (goals: Goal[], teamId: string) => goals.filter(g => g.teamId === teamId).length;

/** Adds a goal. playerId may be '' when the scorer is unknown (counts for the score only). */
export const addLiveGoal = (live: LiveMatch, goal: Goal): LiveMatch => {
  const goals = [...live.goals, goal];
  return { ...live, goals, score1: scoreOf(goals, live.team1Id), score2: scoreOf(goals, live.team2Id) };
};

export const undoLastGoal = (live: LiveMatch): LiveMatch => {
  const goals = live.goals.slice(0, -1);
  return { ...live, goals, score1: scoreOf(goals, live.team1Id), score2: scoreOf(goals, live.team2Id) };
};

/** Turns a finished live match into a regular match (unknown scorers are dropped from goals). */
export const toMatch = (live: LiveMatch, id: string, gameDayId: string): Match => ({
  id,
  gameDayId,
  team1Id: live.team1Id,
  team2Id: live.team2Id,
  score1: live.score1,
  score2: live.score2,
  goals: live.goals.filter(g => g.playerId),
  // line-ups (and transfers) are resolved at kick-off time
  timestamp: live.startedAt,
});

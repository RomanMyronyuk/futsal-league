// League records (top-3 per category), computed from match history.
import { GameDay } from '@/types';
import { Appearance, getAppearances, sortGameDaysChronologically } from './stats';
import { EloResult } from './elo';

export interface RecordEntry {
  value: number;
  /** Players holding the record (empty for match/day records) */
  playerIds: string[];
  gameDayId?: string;
  date?: string;
  /** Human readable context, e.g. "Сині 7:0 Зелені" */
  detail?: string;
}

export interface LeagueRecord {
  id: string;
  icon: string;
  title: string;
  unit: (n: number) => string;
  entries: RecordEntry[];
}

const TOP = 3;

const plural = (one: string, few: string, many: string) => (n: number) => {
  const m10 = n % 10;
  const m100 = n % 100;
  const word = m10 === 1 && m100 !== 11 ? one : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
  return `${n} ${word}`;
};
const goals = plural('гол', 'голи', 'голів');
const matches = plural('матч', 'матчі', 'матчів');
const days = plural('день', 'дні', 'днів');
const assists = plural('асист', 'асисти', 'асистів');
const plain = (n: number) => String(n);

/** Highest values first; on ties the earlier achievement wins (it was set first). */
const top = (entries: RecordEntry[]): RecordEntry[] =>
  entries
    .filter(e => e.value > 0)
    .sort((a, b) => b.value - a.value || (a.date ?? '').localeCompare(b.date ?? ''))
    .slice(0, TOP);

/** Best streak per player for a predicate over consecutive appearances. */
const bestStreaks = (apps: Appearance[], keep: (a: Appearance) => boolean): RecordEntry[] => {
  const current = new Map<string, number>();
  const best = new Map<string, RecordEntry>();
  apps.forEach(a => {
    const n = keep(a) ? (current.get(a.playerId) ?? 0) + 1 : 0;
    current.set(a.playerId, n);
    if (n > (best.get(a.playerId)?.value ?? 0)) {
      best.set(a.playerId, { value: n, playerIds: [a.playerId], gameDayId: a.gameDay.id, date: a.gameDay.date });
    }
  });
  return Array.from(best.values());
};

export const computeRecords = (
  gameDays: GameDay[],
  teamName: (teamId: string) => string,
  elo: EloResult
): LeagueRecord[] => {
  const sorted = sortGameDaysChronologically(gameDays);
  const apps = getAppearances(sorted);

  const biggestWin: RecordEntry[] = [];
  const highestScoring: RecordEntry[] = [];
  const dayTotals: RecordEntry[] = [];
  const playerMatchGoals: RecordEntry[] = [];
  const playerDayGoals: RecordEntry[] = [];
  const playerDayAssists: RecordEntry[] = [];

  sorted.forEach(day => {
    const at = { gameDayId: day.id, date: day.date };
    const goalsToday = new Map<string, number>();
    const assistsToday = new Map<string, number>();
    let dayTotal = 0;

    day.matches.forEach(m => {
      const score = `${teamName(m.team1Id)} ${m.score1}:${m.score2} ${teamName(m.team2Id)}`;
      biggestWin.push({ ...at, value: Math.abs(m.score1 - m.score2), playerIds: [], detail: score });
      highestScoring.push({ ...at, value: m.score1 + m.score2, playerIds: [], detail: score });
      dayTotal += m.score1 + m.score2;

      const inMatch = new Map<string, number>();
      m.goals.forEach(g => {
        inMatch.set(g.playerId, (inMatch.get(g.playerId) ?? 0) + 1);
        goalsToday.set(g.playerId, (goalsToday.get(g.playerId) ?? 0) + 1);
        if (g.assistPlayerId) assistsToday.set(g.assistPlayerId, (assistsToday.get(g.assistPlayerId) ?? 0) + 1);
      });
      inMatch.forEach((n, playerId) => playerMatchGoals.push({ ...at, value: n, playerIds: [playerId], detail: score }));
    });

    dayTotals.push({ ...at, value: dayTotal, playerIds: [], detail: matches(day.matches.length) });
    goalsToday.forEach((n, playerId) => playerDayGoals.push({ ...at, value: n, playerIds: [playerId] }));
    assistsToday.forEach((n, playerId) => playerDayAssists.push({ ...at, value: n, playerIds: [playerId] }));
  });

  // Consecutive game days attended (only days that had matches count)
  const attendance = new Map<string, number>();
  const attendanceBest = new Map<string, RecordEntry>();
  sorted
    .filter(d => d.matches.length > 0)
    .forEach(day => {
      const present = new Set(apps.filter(a => a.gameDay.id === day.id).map(a => a.playerId));
      new Set([...attendance.keys(), ...present]).forEach(id => {
        const n = present.has(id) ? (attendance.get(id) ?? 0) + 1 : 0;
        attendance.set(id, n);
        if (n > (attendanceBest.get(id)?.value ?? 0))
          attendanceBest.set(id, { value: n, playerIds: [id], gameDayId: day.id, date: day.date });
      });
    });

  const peaks: RecordEntry[] = Object.values(elo.ratings).map(r => {
    const point = elo.history[r.playerId]?.find(p => p.rating === r.peak);
    return { value: r.peak, playerIds: [r.playerId], gameDayId: point?.gameDayId, date: point?.date };
  });

  return [
    { id: 'biggest-win', icon: '💥', title: 'Найбільша перемога', unit: (n: number) => `різниця ${n}`, entries: top(biggestWin) },
    { id: 'highest-scoring', icon: '🎆', title: 'Найрезультативніший матч', unit: goals, entries: top(highestScoring) },
    { id: 'day-goals', icon: '📅', title: 'Найрезультативніший день', unit: goals, entries: top(dayTotals) },
    { id: 'player-match-goals', icon: '🎯', title: 'Голів за матч', unit: goals, entries: top(playerMatchGoals) },
    { id: 'player-day-goals', icon: '⚽', title: 'Голів за день', unit: goals, entries: top(playerDayGoals) },
    { id: 'player-day-assists', icon: '🅰️', title: 'Асистів за день', unit: assists, entries: top(playerDayAssists) },
    { id: 'win-streak', icon: '🔥', title: 'Серія перемог', unit: matches, entries: top(bestStreaks(apps, a => a.result === 'W')) },
    { id: 'unbeaten-streak', icon: '🛡️', title: 'Без поразок поспіль', unit: matches, entries: top(bestStreaks(apps, a => a.result !== 'L')) },
    {
      id: 'scoring-streak',
      icon: '📈',
      title: 'Матчів поспіль з голом',
      unit: matches,
      entries: top(bestStreaks(apps, a => a.match.goals.some(g => g.playerId === a.playerId))),
    },
    { id: 'attendance', icon: '🦾', title: 'Ігрових днів поспіль', unit: days, entries: top(Array.from(attendanceBest.values())) },
    { id: 'peak-rating', icon: '⭐', title: 'Найвищий рейтинг', unit: plain, entries: top(peaks) },
  ].filter(r => r.entries.length > 0);
};

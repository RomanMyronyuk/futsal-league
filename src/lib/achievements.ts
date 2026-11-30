// Achievements are derived from match data (never stored), so editing old matches
// automatically keeps them correct.
import { GameDay } from '@/types';
import { getAppearances, sortGameDaysChronologically, sortMatches } from './stats';

export type AchievementId =
  | 'hat-trick'
  | 'poker'
  | 'playmaker'
  | 'win-streak-5'
  | 'iron-man'
  | 'mvp'
  | 'goals-10'
  | 'goals-50'
  | 'goals-100'
  | 'assists-10'
  | 'assists-50'
  | 'matches-50'
  | 'matches-100';

export interface AchievementDef {
  id: AchievementId;
  icon: string;
  title: string;
  description: string;
  /** Repeatable achievements show a counter (e.g. "Хет-трик ×3") */
  repeatable: boolean;
}

export const ACHIEVEMENTS: Record<AchievementId, AchievementDef> = {
  'hat-trick': { id: 'hat-trick', icon: '🎩', title: 'Хет-трик', description: '3 голи в одному матчі', repeatable: true },
  poker: { id: 'poker', icon: '🃏', title: 'Покер', description: '4+ голи в одному матчі', repeatable: true },
  playmaker: { id: 'playmaker', icon: '🎯', title: 'Диспетчер', description: '3+ асисти за ігровий день', repeatable: true },
  'win-streak-5': { id: 'win-streak-5', icon: '🔥', title: 'У вогні', description: '5 перемог поспіль', repeatable: true },
  'iron-man': { id: 'iron-man', icon: '🦾', title: 'Залізна людина', description: '5 ігрових днів поспіль без пропусків', repeatable: true },
  mvp: { id: 'mvp', icon: '🏅', title: 'MVP дня', description: 'Найкращий гравець ігрового дня', repeatable: true },
  'goals-10': { id: 'goals-10', icon: '⚽', title: '10 голів у лізі', description: 'Забито 10 голів за весь час', repeatable: false },
  'goals-50': { id: 'goals-50', icon: '💫', title: '50 голів у лізі', description: 'Забито 50 голів за весь час', repeatable: false },
  'goals-100': { id: 'goals-100', icon: '👑', title: '100 голів у лізі', description: 'Забито 100 голів за весь час', repeatable: false },
  'assists-10': { id: 'assists-10', icon: '🤝', title: '10 асистів у лізі', description: '10 гольових передач за весь час', repeatable: false },
  'assists-50': { id: 'assists-50', icon: '🧠', title: '50 асистів у лізі', description: '50 гольових передач за весь час', repeatable: false },
  'matches-50': { id: 'matches-50', icon: '🎽', title: '50 матчів у лізі', description: 'Зіграно 50 матчів', repeatable: false },
  'matches-100': { id: 'matches-100', icon: '🏟️', title: '100 матчів у лізі', description: 'Зіграно 100 матчів', repeatable: false },
};

export interface AchievementEvent {
  achievementId: AchievementId;
  playerId: string;
  gameDayId: string;
  date: string;
  matchId?: string;
}

const MILESTONES: { id: AchievementId; kind: 'goals' | 'assists' | 'matches'; at: number }[] = [
  { id: 'goals-10', kind: 'goals', at: 10 },
  { id: 'goals-50', kind: 'goals', at: 50 },
  { id: 'goals-100', kind: 'goals', at: 100 },
  { id: 'assists-10', kind: 'assists', at: 10 },
  { id: 'assists-50', kind: 'assists', at: 50 },
  { id: 'matches-50', kind: 'matches', at: 50 },
  { id: 'matches-100', kind: 'matches', at: 100 },
];

/** Every achievement earned by every player, in chronological order. */
export const computeAchievementEvents = (gameDays: GameDay[]): AchievementEvent[] => {
  const events: AchievementEvent[] = [];
  const days = sortGameDaysChronologically(gameDays);

  const totals = new Map<string, { goals: number; assists: number; matches: number }>();
  const total = (id: string) => {
    if (!totals.has(id)) totals.set(id, { goals: 0, assists: 0, matches: 0 });
    return totals.get(id)!;
  };

  const winStreak = new Map<string, number>();
  const attendanceStreak = new Map<string, number>();

  // Appearances grouped by game day (already chronological)
  const appearancesByDay = new Map<string, ReturnType<typeof getAppearances>>();
  getAppearances(days).forEach(app => {
    if (!appearancesByDay.has(app.gameDay.id)) appearancesByDay.set(app.gameDay.id, []);
    appearancesByDay.get(app.gameDay.id)!.push(app);
  });

  days.forEach(day => {
    const base = { gameDayId: day.id, date: day.date };
    const before = new Map<string, { goals: number; assists: number; matches: number }>();
    const snapshot = (id: string) => {
      if (!before.has(id)) before.set(id, { ...total(id) });
    };

    const assistsToday = new Map<string, number>();

    sortMatches(day.matches).forEach(match => {
      const goalsInMatch = new Map<string, number>();
      match.goals.forEach(g => {
        snapshot(g.playerId);
        total(g.playerId).goals++;
        goalsInMatch.set(g.playerId, (goalsInMatch.get(g.playerId) || 0) + 1);
        if (g.assistPlayerId) {
          snapshot(g.assistPlayerId);
          total(g.assistPlayerId).assists++;
          assistsToday.set(g.assistPlayerId, (assistsToday.get(g.assistPlayerId) || 0) + 1);
        }
      });
      goalsInMatch.forEach((count, playerId) => {
        if (count >= 4) events.push({ ...base, achievementId: 'poker', playerId, matchId: match.id });
        else if (count === 3) events.push({ ...base, achievementId: 'hat-trick', playerId, matchId: match.id });
      });
    });

    const dayApps = appearancesByDay.get(day.id) || [];
    dayApps.forEach(app => {
      snapshot(app.playerId);
      total(app.playerId).matches++;
      const streak = app.result === 'W' ? (winStreak.get(app.playerId) || 0) + 1 : 0;
      winStreak.set(app.playerId, streak);
      // Award at 5, 10, 15... so long streaks count more than once
      if (streak > 0 && streak % 5 === 0) {
        events.push({ ...base, achievementId: 'win-streak-5', playerId: app.playerId, matchId: app.match.id });
      }
    });

    assistsToday.forEach((count, playerId) => {
      if (count >= 3) events.push({ ...base, achievementId: 'playmaker', playerId });
    });

    // Attendance streaks only count game days that actually had matches
    if (day.matches.length > 0) {
      const present = new Set(dayApps.map(a => a.playerId));
      const known = new Set([...attendanceStreak.keys(), ...present]);
      known.forEach(playerId => {
        const streak = present.has(playerId) ? (attendanceStreak.get(playerId) || 0) + 1 : 0;
        attendanceStreak.set(playerId, streak);
        if (streak > 0 && streak % 5 === 0) events.push({ ...base, achievementId: 'iron-man', playerId });
      });
    }

    if (day.mvpPlayerId) events.push({ ...base, achievementId: 'mvp', playerId: day.mvpPlayerId });

    // Milestones crossed during this game day
    before.forEach((prev, playerId) => {
      const now = total(playerId);
      MILESTONES.forEach(m => {
        if (prev[m.kind] < m.at && now[m.kind] >= m.at) {
          events.push({ ...base, achievementId: m.id, playerId });
        }
      });
    });
  });

  return events;
};

export interface PlayerAchievement {
  def: AchievementDef;
  count: number;
  firstDate: string;
  lastDate: string;
}

/** Achievements of one player, aggregated (most recent first). */
export const getPlayerAchievements = (
  events: AchievementEvent[],
  playerId: string
): PlayerAchievement[] => {
  const map = new Map<AchievementId, PlayerAchievement>();
  events
    .filter(e => e.playerId === playerId)
    .forEach(e => {
      const existing = map.get(e.achievementId);
      if (existing) {
        existing.count++;
        existing.lastDate = e.date;
      } else {
        map.set(e.achievementId, {
          def: ACHIEVEMENTS[e.achievementId],
          count: 1,
          firstDate: e.date,
          lastDate: e.date,
        });
      }
    });
  return Array.from(map.values()).sort((a, b) => (a.lastDate < b.lastDate ? 1 : -1));
};

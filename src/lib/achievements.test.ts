import { describe, it, expect } from 'vitest';
import { computeAchievementEvents, getPlayerAchievements } from './achievements';
import { computeDayPlayerStats, suggestMvp } from './stats';
import { assign, gameDay, goal, match } from './__fixtures__/league';

const ids = (events: ReturnType<typeof computeAchievementEvents>) =>
  events.map(e => `${e.achievementId}:${e.playerId}:${e.gameDayId}`);

describe('computeAchievementEvents', () => {
  it('detects hat-trick and poker per match', () => {
    const day = gameDay('d1', '2026-01-01', assign({ p1: 'A', p2: 'A', p3: 'B' }), [
      match('A', 3, 'B', 0, 1, [goal('p1', 'A'), goal('p1', 'A'), goal('p1', 'A')]),
      match('A', 4, 'B', 0, 2, [goal('p2', 'A'), goal('p2', 'A'), goal('p2', 'A'), goal('p2', 'A')]),
    ]);
    const events = ids(computeAchievementEvents([day]));
    expect(events).toContain('hat-trick:p1:d1');
    expect(events).toContain('poker:p2:d1');
    expect(events).not.toContain('hat-trick:p2:d1');
  });

  it('detects playmaker (3 assists in a day)', () => {
    const day = gameDay('d1', '2026-01-01', assign({ p1: 'A', p2: 'A' }), [
      match('A', 2, 'B', 0, 1, [goal('p1', 'A', 'p2'), goal('p1', 'A', 'p2')]),
      match('A', 1, 'C', 0, 2, [goal('p1', 'A', 'p2')]),
    ]);
    expect(ids(computeAchievementEvents([day]))).toContain('playmaker:p2:d1');
  });

  it('awards 5-win streak across game days and resets on non-win', () => {
    const win = (t: number) => match('A', 1, 'B', 0, t);
    const days = [
      gameDay('d1', '2026-01-01', assign({ p1: 'A' }), [win(1), win(2), win(3)]),
      gameDay('d2', '2026-01-08', assign({ p1: 'A' }), [win(1), win(2)]),
      gameDay('d3', '2026-01-15', assign({ p1: 'A' }), [match('A', 0, 'B', 0, 1), win(2), win(3), win(4), win(5)]),
    ];
    const streaks = computeAchievementEvents(days).filter(e => e.achievementId === 'win-streak-5');
    expect(streaks.map(e => e.gameDayId)).toEqual(['d2']);
  });

  it('awards iron man for 5 consecutive game days', () => {
    const days = [1, 2, 3, 4, 5].map(i =>
      gameDay(`d${i}`, `2026-01-0${i}`, assign({ p1: 'A', p2: i === 3 ? 'X' : 'B' }), [match('A', 0, 'B', 0, 1)])
    );
    const iron = computeAchievementEvents(days).filter(e => e.achievementId === 'iron-man');
    expect(iron.map(e => `${e.playerId}:${e.gameDayId}`)).toEqual(['p1:d5']);
  });

  it('awards goal milestones on the day they are crossed', () => {
    const tenGoals = Array.from({ length: 5 }, () => goal('p1', 'A'));
    const days = [
      gameDay('d1', '2026-01-01', assign({ p1: 'A' }), [match('A', 5, 'B', 0, 1, tenGoals)]),
      gameDay('d2', '2026-01-08', assign({ p1: 'A' }), [match('A', 5, 'B', 0, 1, tenGoals)]),
      gameDay('d3', '2026-01-15', assign({ p1: 'A' }), [match('A', 5, 'B', 0, 1, tenGoals)]),
    ];
    const milestones = computeAchievementEvents(days).filter(e => e.achievementId === 'goals-10');
    expect(milestones.map(e => e.gameDayId)).toEqual(['d2']);
  });

  it('includes MVP and aggregates per player', () => {
    const days = [
      gameDay('d1', '2026-01-01', assign({ p1: 'A' }), [match('A', 1, 'B', 0, 1)], { mvpPlayerId: 'p1' }),
      gameDay('d2', '2026-01-08', assign({ p1: 'A' }), [match('A', 1, 'B', 0, 1)], { mvpPlayerId: 'p1' }),
    ];
    const [mvp] = getPlayerAchievements(computeAchievementEvents(days), 'p1');
    expect(mvp).toMatchObject({ count: 2, firstDate: '2026-01-01', lastDate: '2026-01-08' });
    expect(mvp.def.id).toBe('mvp');
  });
});

describe('MVP suggestion', () => {
  it('prefers goal contributions and points', () => {
    const day = gameDay('d1', '2026-01-01', assign({ p1: 'A', p2: 'A', p3: 'B' }), [
      match('A', 2, 'B', 1, 1, [goal('p1', 'A', 'p2'), goal('p2', 'A', 'p1'), goal('p3', 'B')]),
      match('A', 1, 'B', 0, 2, [goal('p1', 'A')]),
    ]);
    const stats = computeDayPlayerStats(day);
    expect(stats[0]).toMatchObject({ playerId: 'p1', goals: 2, assists: 1, points: 6 });
    expect(suggestMvp(day)).toBe('p1');
  });

  it('returns undefined for an empty day', () => {
    expect(suggestMvp(gameDay('d1', '2026-01-01', [], []))).toBeUndefined();
  });
});

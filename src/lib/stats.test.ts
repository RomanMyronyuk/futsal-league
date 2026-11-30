import { describe, it, expect } from 'vitest';
import {
  computePlayerStats,
  computeTeamDayStats,
  getAppearances,
  getMatchLineups,
  getPlayerTeamAtTime,
  sortGameDaysChronologically,
} from './stats';
import { assign, gameDay, goal, match, player, teams } from './__fixtures__/league';

describe('getPlayerTeamAtTime', () => {
  const day = gameDay(
    'd1',
    '2026-01-01',
    assign(
      { p1: 'B', p2: 'A' },
      {
        p1: [
          { fromTeamId: 'A', toTeamId: 'C', timestamp: 200 },
          { fromTeamId: 'C', toTeamId: 'B', timestamp: 100 }, // stored out of order on purpose
        ],
      }
    ),
    []
  );

  it('returns assigned team when there are no transfers', () => {
    expect(getPlayerTeamAtTime(day, 'p2', 50)).toBe('A');
  });

  it('follows transfers by time, regardless of storage order', () => {
    // sorted: C->B at 100, A->C at 200 ... first "from" is C
    expect(getPlayerTeamAtTime(day, 'p1', 50)).toBe('C');
    expect(getPlayerTeamAtTime(day, 'p1', 150)).toBe('B');
    expect(getPlayerTeamAtTime(day, 'p1', 250)).toBe('C');
  });

  it('returns null for players not in the game day', () => {
    expect(getPlayerTeamAtTime(day, 'nobody', 0)).toBeNull();
  });
});

describe('getMatchLineups', () => {
  it('puts players on the team they were in at match time', () => {
    const m1 = match('A', 1, 'B', 0, 100);
    const m2 = match('A', 0, 'B', 0, 300);
    const day = gameDay(
      'd1',
      '2026-01-01',
      assign({ p1: 'B', p2: 'A', p3: 'C' }, { p1: [{ fromTeamId: 'A', toTeamId: 'B', timestamp: 200 }] }),
      [m1, m2]
    );
    expect(getMatchLineups(day, m1)).toEqual({ team1: ['p1', 'p2'], team2: [] });
    expect(getMatchLineups(day, m2)).toEqual({ team1: ['p2'], team2: ['p1'] });
  });
});

describe('computeTeamDayStats', () => {
  it('builds a sorted standings table', () => {
    const day = gameDay('d1', '2026-01-01', [], [
      match('A', 2, 'B', 1, 1),
      match('B', 3, 'C', 0, 2),
      match('A', 1, 'C', 1, 3),
    ]);
    const table = computeTeamDayStats(day, teams);
    expect(table.map(t => [t.teamId, t.points, t.goalDifference])).toEqual([
      ['A', 4, 1],
      ['B', 3, 2],
      ['C', 1, -3],
    ]);
    expect(table[0]).toMatchObject({ wins: 1, draws: 1, losses: 0, goalsFor: 3, goalsAgainst: 2 });
  });

  it('breaks ties by goal difference, then goals scored', () => {
    const day = gameDay('d1', '2026-01-01', [], [
      match('A', 1, 'C', 0, 1),
      match('B', 3, 'C', 2, 2),
    ]);
    const [first, second] = computeTeamDayStats(day, teams);
    // A: +1 (1 scored), B: +1 (3 scored) -> B first
    expect(first.teamId).toBe('B');
    expect(second.teamId).toBe('A');
  });
});

describe('computePlayerStats', () => {
  const players = ['p1', 'p2', 'p3', 'p4'].map(player);
  const days = [
    gameDay(
      'd2',
      '2026-01-08',
      assign({ p1: 'A', p2: 'B' }),
      [match('A', 0, 'B', 0, 10)],
      { mvpPlayerId: 'p2' }
    ),
    gameDay(
      'd1',
      '2026-01-01',
      assign({ p1: 'A', p2: 'A', p3: 'B' }),
      [
        match('A', 2, 'B', 1, 10, [goal('p1', 'A', 'p2'), goal('p1', 'A'), goal('p3', 'B')]),
        match('A', 0, 'B', 1, 20, [goal('p3', 'B')]),
      ],
      { mvpPlayerId: 'p1' }
    ),
  ];
  const stats = Object.fromEntries(computePlayerStats(players, days).map(s => [s.playerId, s]));

  it('counts goals, assists and contributions', () => {
    expect(stats.p1).toMatchObject({ totalGoals: 2, totalAssists: 0, goalContributions: 2 });
    expect(stats.p2).toMatchObject({ totalGoals: 0, totalAssists: 1, goalContributions: 1 });
    expect(stats.p3).toMatchObject({ totalGoals: 2, goalsByTeam: { B: 2 } });
  });

  it('counts results, points, clean sheets and days played', () => {
    expect(stats.p1).toMatchObject({
      totalMatches: 3,
      wins: 1,
      draws: 1,
      losses: 1,
      points: 4,
      cleanSheets: 1,
      gameDaysPlayed: 2,
      teamGoalsFor: 2,
      teamGoalsAgainst: 2,
      goalDifference: 0,
      winRate: 33,
      pointsPerMatch: 1.33,
    });
  });

  it('counts MVP awards', () => {
    expect(stats.p1.mvpCount).toBe(1);
    expect(stats.p2.mvpCount).toBe(1);
  });

  it('keeps players without matches at zero', () => {
    expect(stats.p4).toMatchObject({ totalMatches: 0, winRate: 0, goalsPerMatch: 0 });
  });
});

describe('getAppearances', () => {
  it('is chronological and lists teammates/opponents', () => {
    const days = [
      gameDay('late', '2026-02-01', assign({ a: 'A', b: 'B' }), [match('A', 1, 'B', 0, 1)]),
      gameDay('early', '2026-01-01', assign({ a: 'A', b: 'A', c: 'B' }), [match('A', 0, 'B', 2, 1)]),
    ];
    const apps = getAppearances(days);
    expect(apps.map(a => a.gameDay.id)).toEqual(['early', 'early', 'early', 'late', 'late']);
    const aEarly = apps[0];
    expect(aEarly).toMatchObject({ playerId: 'a', teammates: ['b'], opponents: ['c'], result: 'L' });
  });

  it('sorts game days by date', () => {
    const days = [gameDay('2', '2026-03-01', [], []), gameDay('1', '2026-01-01', [], [])];
    expect(sortGameDaysChronologically(days).map(d => d.id)).toEqual(['1', '2']);
  });
});

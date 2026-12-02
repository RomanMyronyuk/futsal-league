import { describe, it, expect } from 'vitest';
import { balancerData, computeAwards, filterBySeason, seasonForDate } from './seasons';
import { computePlayerStats } from './stats';
import { computeChemistry } from './chemistry';
import { computeElo } from './elo';
import { assign, gameDay, goal, match, player } from './__fixtures__/league';

const season = { id: 's', name: '2026', startDate: '2026-01-01', endDate: '2026-12-31' };

describe('filterBySeason', () => {
  const days = [
    gameDay('a', '2025-12-31', [], []),
    gameDay('b', '2026-01-01', [], []),
    gameDay('c', '2026-12-31', [], []),
    gameDay('d', '2027-01-01', [], []),
  ];
  it('includes both boundaries', () => {
    expect(filterBySeason(days, season).map(d => d.id)).toEqual(['b', 'c']);
  });
  it('returns everything without a season', () => {
    expect(filterBySeason(days, null)).toHaveLength(4);
  });
  it('finds the season for a date', () => {
    expect(seasonForDate([season], '2026-05-05')?.id).toBe('s');
    expect(seasonForDate([season], '2025-05-05')).toBeUndefined();
  });
});

describe('computeAwards', () => {
  const players = ['a', 'b', 'c', 'd'].map(player);
  // a+b always together and win; c+d lose. 12 matches (past Elo calibration).
  const matches = Array.from({ length: 12 }, (_, i) =>
    match('A', 2, 'B', 0, i, [goal('a', 'A', 'b'), goal(i % 2 ? 'a' : 'b', 'A')])
  );
  const days = [
    gameDay('d1', '2026-02-01', assign({ a: 'A', b: 'A', c: 'B', d: 'B' }), matches, { mvpPlayerId: 'a' }),
  ];
  const awards = computeAwards(days, computePlayerStats(players, days), computeChemistry(days), computeElo(days));
  const byId = Object.fromEntries(awards.map(a => [a.id, a]));

  it('picks the top scorer and assister', () => {
    expect(byId['top-scorer'].winners).toEqual([['a']]);
    expect(byId['top-scorer'].value).toBe('18 голів');
    expect(byId['top-assister'].winners).toEqual([['b']]);
  });

  it('names the runner-up, or none when nobody else scored', () => {
    expect(byId['top-scorer'].runnerUp).toEqual({ ids: ['b'], value: '6' });
    expect(byId['mvp-king'].runnerUp).toBeUndefined();
  });

  it('shares ties', () => {
    expect(byId['win-rate'].winners).toEqual([['a'], ['b']]);
    expect(byId['most-days'].winners).toHaveLength(4);
  });

  it('includes MVP king, duo and progress', () => {
    expect(byId['mvp-king'].winners).toEqual([['a']]);
    expect(byId['duo'].winners).toEqual([['a', 'b']]);
    expect(byId['progress'].winners.flat().sort()).toEqual(['a', 'b']);
  });

  it('leaves newcomers still calibrating out of progress', () => {
    const short = days.map(d => ({ ...d, matches: d.matches.slice(0, 3) }));
    const res = computeAwards(short, computePlayerStats(players, short), computeChemistry(short), computeElo(short));
    expect(res.find(a => a.id === 'progress')).toBeUndefined();
  });

  it('returns nothing for an empty season', () => {
    expect(computeAwards([], computePlayerStats(players, []), computeChemistry([]), computeElo([]))).toEqual([]);
  });
});

describe('balancerData', () => {
  const seasons = [
    { id: 's1', name: '2026', startDate: '2026-01-01', endDate: '2026-11-30' },
    { id: 's2', name: '2027', startDate: '2026-12-01', endDate: '2027-12-31' },
  ];
  const win = (id: string, date: string) =>
    gameDay(id, date, assign({ a: 'A', b: 'B' }), [match('A', 3, 'B', 0, 1)]);
  const days = [win('old', '2026-06-01'), win('new1', '2026-12-01'), win('new2', '2026-12-08'), win('later', '2026-12-20')];

  it('uses only the season of the new day, up to its date', () => {
    const d = balancerData(days, seasons, '2026-12-10');
    expect(d.season?.name).toBe('2027');
    expect(d.dayCount).toBe(2);
    expect(d.elo.ratings.a.matches).toBe(2);
  });

  it('leaves out the day being edited', () => {
    expect(balancerData(days, seasons, '2026-12-10', 'new2').dayCount).toBe(1);
  });

  it('starts from scratch on the first day of a season', () => {
    const d = balancerData(days, seasons, '2026-12-01', 'new1');
    expect(d.dayCount).toBe(0);
    expect(d.elo.ratings.a).toBeUndefined();
  });

  it('falls back to all history outside every season', () => {
    const d = balancerData(days, seasons, '2028-01-05');
    expect(d.season).toBeNull();
    expect(d.dayCount).toBe(4);
  });
});

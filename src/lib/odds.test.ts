import { describe, it, expect } from 'vitest';
import { averageMatchesPerDay, dayWinChances, formatOdds, leagueDrawRate, teamRatings } from './odds';
import { computeElo } from './elo';
import { assign, gameDay, match } from './__fixtures__/league';

const T = ['A', 'B', 'C'];

describe('dayWinChances', () => {
  it('equal teams get equal chances that sum to 1', () => {
    const r = new Map(T.map(id => [id, 1000]));
    const odds = dayWinChances(T, r);
    const sum = odds.reduce((s, o) => s + o.chance, 0);
    expect(sum).toBeCloseTo(1, 5);
    odds.forEach(o => expect(o.chance).toBeGreaterThan(0.28));
    odds.forEach(o => expect(o.chance).toBeLessThan(0.39));
  });

  it('a stronger team is the favourite, with lower odds', () => {
    const odds = dayWinChances(T, new Map([['A', 1150], ['B', 1000], ['C', 950]]));
    const [a, b, c] = odds;
    expect(a.chance).toBeGreaterThan(b.chance);
    expect(b.chance).toBeGreaterThan(c.chance);
    expect(a.odds).toBeLessThan(c.odds);
    expect(a.odds).toBeCloseTo(1 / a.chance);
  });

  it('is deterministic (no flicker between renders)', () => {
    const r = new Map([['A', 1100], ['B', 1000], ['C', 900]]);
    expect(dayWinChances(T, r)).toEqual(dayWinChances(T, r));
  });
});

describe('inputs', () => {
  it('team rating is the average of its players (unknown = 1000)', () => {
    const history = [gameDay('h', '2026-01-01', assign({ a: 'A', b: 'B' }), [match('A', 3, 'B', 0, 1)])];
    const day = gameDay('d', '2026-01-08', assign({ a: 'A', x: 'A', b: 'B' }), []);
    const r = teamRatings(day, computeElo(history));
    expect(r.get('A')!).toBeGreaterThan(1000);
    expect(r.get('B')!).toBeLessThan(1000);
  });

  it('draw rate and matches per day from history', () => {
    const days = [gameDay('d', '2026-01-01', [], Array.from({ length: 20 }, (_, i) => match('A', i % 4 ? 1 : 0, 'B', 0, i)))];
    expect(leagueDrawRate(days)).toBe(0.25);
    expect(averageMatchesPerDay(days)).toBe(20);
  });

  it('formats odds the Ukrainian way', () => {
    expect(formatOdds(2.4)).toBe('2,4');
    expect(formatOdds(12.3)).toBe('12');
    expect(formatOdds(Infinity)).toBe('—');
  });
});

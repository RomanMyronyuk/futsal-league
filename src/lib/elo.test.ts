import { describe, it, expect } from 'vitest';
import { computeElo, expectedScore, marginMultiplier, ratingOf, ELO_START } from './elo';
import { assign, gameDay, match } from './__fixtures__/league';

describe('elo helpers', () => {
  it('expected score is 0.5 for equal ratings and symmetric', () => {
    expect(expectedScore(1000, 1000)).toBe(0.5);
    expect(expectedScore(1200, 1000) + expectedScore(1000, 1200)).toBeCloseTo(1);
  });

  it('margin multiplier grows with goal difference', () => {
    expect(marginMultiplier(0)).toBe(1);
    expect(marginMultiplier(1)).toBe(1);
    expect(marginMultiplier(-2)).toBe(1.5);
    expect(marginMultiplier(3)).toBe(1.75);
    expect(marginMultiplier(5)).toBe(2);
  });
});

describe('computeElo', () => {
  it('winners gain what losers lose (zero-sum for equal team sizes)', () => {
    const day = gameDay('d1', '2026-01-01', assign({ a: 'A', b: 'A', c: 'B', d: 'B' }), [
      match('A', 2, 'B', 1, 1),
    ]);
    const { ratings } = computeElo([day]);
    expect(ratings.a.rating).toBeGreaterThan(ELO_START);
    expect(ratings.a.rating).toBe(ratings.b.rating);
    expect(ratings.a.rating - ELO_START).toBe(ELO_START - ratings.c.rating);
    expect(ratings.a.lastChange).toBe(20); // K=40 provisional * 0.5
  });

  it('a draw between equal teams changes nothing', () => {
    const day = gameDay('d1', '2026-01-01', assign({ a: 'A', c: 'B' }), [match('A', 1, 'B', 1, 1)]);
    expect(computeElo([day]).ratings.a.rating).toBe(ELO_START);
  });

  it('beating a stronger team is worth more', () => {
    const days = [
      // c becomes strong
      gameDay('d1', '2026-01-01', assign({ c: 'A', x: 'B' }), [
        match('A', 3, 'B', 0, 1),
        match('A', 3, 'B', 0, 2),
      ]),
      // a (1000) beats c (strong) vs b (1000) beats y (1000)
      gameDay('d2', '2026-01-08', assign({ a: 'A', c: 'B', b: 'C', y: 'X' }), [
        match('A', 1, 'B', 0, 1),
        match('C', 1, 'X', 0, 2),
      ]),
    ];
    const { ratings } = computeElo(days);
    expect(ratings.a.rating).toBeGreaterThan(ratings.b.rating);
  });

  it('treats a side with unknown lineup as a starting-rating team', () => {
    const days = [
      gameDay('d1', '2026-01-01', assign({ a: 'A', b: 'B' }), [match('A', 1, 'B', 0, 1)]),
      gameDay('d2', '2026-01-08', assign({ a: 'A' }), [match('A', 1, 'B', 0, 1)]), // nobody known on B
      gameDay('d3', '2026-01-15', assign({ x: 'C' }), [match('A', 1, 'B', 0, 1)]), // nobody known at all
    ];
    const { history, ratings } = computeElo(days);
    expect(history.a.map(h => h.gameDayId)).toEqual(['d1', 'd2']);
    expect(ratings.a.matches).toBe(2);
    expect(ratings.a.lastChange).toBeGreaterThan(0);
    expect(ratings.b.matches).toBe(1);
    expect(ratingOf({ ratings, history }, 'unknown')).toBe(ELO_START);
  });

  it('keeps the league average at 1000 even with one-sided lineups', () => {
    const days = [
      gameDay('d1', '2026-01-01', assign({ a: 'A', b: 'B', c: 'C' }), [
        match('A', 3, 'B', 0, 1),
        match('C', 0, 'X', 2, 2), // only C is known: not zero-sum
        match('C', 0, 'X', 4, 3),
      ]),
      gameDay('d2', '2026-01-08', assign({ a: 'A', c: 'C' }), [match('A', 0, 'X', 1, 1)]),
    ];
    const { ratings, history } = computeElo(days);
    const values = Object.values(ratings).map(r => r.rating);
    const mean = values.reduce((s, v) => s + v, 0) / values.length;
    expect(Math.abs(mean - 1000)).toBeLessThanOrEqual(1);
    // order is still meaningful: the winner of d1 is above the player who lost twice
    expect(ratings.a.rating).toBeGreaterThan(ratings.c.rating);
    expect(history.a).toHaveLength(2);
  });

  it('provisional flag clears after enough matches', () => {
    const matches = Array.from({ length: 10 }, (_, i) => match('A', 1, 'B', 1, i));
    const { ratings } = computeElo([gameDay('d1', '2026-01-01', assign({ a: 'A', b: 'B' }), matches)]);
    expect(ratings.a.provisional).toBe(false);
  });
});

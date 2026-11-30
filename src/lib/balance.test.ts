import { describe, it, expect } from 'vitest';
import { balanceTeams } from './balance';
import { computeChemistry } from './chemistry';
import { assign, gameDay, match } from './__fixtures__/league';

const ratings: Record<string, number> = {
  p1: 1300, p2: 1250, p3: 1200, p4: 1100, p5: 1050, p6: 1000,
  p7: 980, p8: 950, p9: 900, p10: 850, p11: 800, p12: 1000,
};
const ratingOf = (id: string) => ratings[id] ?? 1000;
const players = Object.keys(ratings);
const teams = ['A', 'B', 'C'];

describe('balanceTeams', () => {
  it('assigns everyone and keeps team sizes within 1', () => {
    const { assignment } = balanceTeams(players.slice(0, 11), teams, ratingOf);
    expect(Object.keys(assignment)).toHaveLength(11);
    const sizes = teams.map(t => Object.values(assignment).filter(x => x === t).length);
    expect(Math.max(...sizes) - Math.min(...sizes)).toBeLessThanOrEqual(1);
  });

  it('produces closely matched average strengths', () => {
    const { spread } = balanceTeams(players, teams, ratingOf);
    expect(spread).toBeLessThanOrEqual(20);
  });

  it('gives the bigger team weaker players (average, not sum)', () => {
    const ten = players.slice(0, 10);
    const { assignment, spread } = balanceTeams(ten, teams, ratingOf);
    const sizes = teams.map(t => ten.filter(id => assignment[id] === t).length);
    expect(sizes.sort()).toEqual([3, 3, 4]);
    expect(spread).toBeLessThanOrEqual(30);
  });

  it('is deterministic per seed and varies across seeds', () => {
    const a = balanceTeams(players, teams, ratingOf, undefined, { seed: 7 });
    const b = balanceTeams(players, teams, ratingOf, undefined, { seed: 7 });
    expect(a.assignment).toEqual(b.assignment);
    const variants = new Set(
      [1, 2, 3, 4, 5, 6, 7, 8].map(seed =>
        JSON.stringify(balanceTeams(players, teams, ratingOf, undefined, { seed }).assignment)
      )
    );
    expect(variants.size).toBeGreaterThan(1);
  });

  it('splits a pair with very strong chemistry when ratings allow', () => {
    // x and y always win together
    const history = [
      gameDay('d1', '2026-01-01', assign({ x: 'A', y: 'A', z: 'B' }), [
        match('A', 3, 'B', 0, 1),
        match('A', 3, 'B', 0, 2),
        match('A', 3, 'B', 0, 3),
        match('A', 3, 'B', 0, 4),
      ]),
    ];
    const chemistry = computeChemistry(history);
    const flat = () => 1000;
    for (let seed = 1; seed <= 5; seed++) {
      const { assignment } = balanceTeams(['x', 'y', 'z', 'w'], ['A', 'B'], flat, chemistry, { seed });
      expect(assignment.x).not.toBe(assignment.y);
    }
  });

  it('handles edge cases', () => {
    expect(balanceTeams([], teams, ratingOf).assignment).toEqual({});
    expect(balanceTeams(['p1'], [], ratingOf).assignment).toEqual({});
  });
});

import { describe, it, expect } from 'vitest';
import { computeChemistry, getDuos, getPair, getPartners, getRivals, scoreRate } from './chemistry';
import { assign, gameDay, match } from './__fixtures__/league';

// a+b together on A; c on B. A wins twice, draws once.
const days = [
  gameDay('d1', '2026-01-01', assign({ a: 'A', b: 'A', c: 'B' }), [
    match('A', 2, 'B', 0, 1),
    match('A', 1, 'B', 0, 2),
    match('A', 1, 'B', 1, 3),
  ]),
  // a with c this time, losing to b
  gameDay('d2', '2026-01-08', assign({ a: 'A', c: 'A', b: 'B' }), [match('A', 0, 'B', 1, 1)]),
];
const index = computeChemistry(days);

describe('computeChemistry', () => {
  it('counts results together', () => {
    expect(getPair(index, 'a', 'b')?.together).toEqual({ matches: 3, wins: 2, draws: 1, losses: 0 });
    expect(getPair(index, 'a', 'c')?.together).toEqual({ matches: 1, wins: 0, draws: 0, losses: 1 });
  });

  it('counts results against from the player perspective', () => {
    expect(getPair(index, 'c', 'a')?.against).toEqual({ matches: 3, wins: 0, draws: 1, losses: 2 });
    expect(getPair(index, 'b', 'a')?.against).toEqual({ matches: 1, wins: 1, draws: 0, losses: 0 });
  });

  it('is symmetric for "together"', () => {
    expect(getPair(index, 'b', 'a')?.together).toEqual(getPair(index, 'a', 'b')?.together);
  });
});

describe('rankings', () => {
  it('score rate counts draws as half', () => {
    expect(scoreRate({ matches: 4, wins: 1, draws: 2, losses: 1 })).toBe(0.5);
  });

  it('partners are sorted best first and filtered by min matches', () => {
    expect(getPartners(index, 'a', 1).map(p => p.otherId)).toEqual(['b', 'c']);
    expect(getPartners(index, 'a', 2).map(p => p.otherId)).toEqual(['b']);
  });

  it('rivals are sorted from easiest to hardest', () => {
    expect(getRivals(index, 'a', 1).map(p => p.otherId)).toEqual(['c', 'b']);
  });

  it('duos are unique pairs', () => {
    const duos = getDuos(index, 1);
    expect(duos.map(d => `${d.a}-${d.b}`)).toEqual(['a-b', 'a-c']);
  });
});

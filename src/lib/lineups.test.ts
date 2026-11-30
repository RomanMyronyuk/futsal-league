import { describe, it, expect } from 'vitest';
import { analyzeLineups, findIncompleteDays, findPreviousLineup, isLineupComplete } from './lineups';
import { assign, gameDay, match } from './__fixtures__/league';

describe('analyzeLineups', () => {
  it('flags matches where a side has no recorded players', () => {
    const day = gameDay('d', '2026-01-01', assign({ a: 'A', b: 'A', c: 'A', d: 'B', e: 'B', f: 'B' }), [
      match('A', 1, 'B', 0, 1),
      match('A', 1, 'C', 0, 2), // nobody in C
    ]);
    const r = analyzeLineups(day);
    expect(r).toMatchObject({ matches: 2, incompleteMatches: 1, missingTeamIds: ['C'], thinTeams: [] });
    expect(isLineupComplete(r)).toBe(false);
  });

  it('flags thin teams', () => {
    const day = gameDay('d', '2026-01-01', assign({ a: 'A', b: 'A', c: 'A', d: 'B' }), [match('A', 1, 'B', 0, 1)]);
    expect(analyzeLineups(day).thinTeams).toEqual([{ teamId: 'B', players: 1 }]);
  });

  it('complete day', () => {
    const day = gameDay('d', '2026-01-01', assign({ a: 'A', b: 'A', c: 'A', d: 'B', e: 'B', f: 'B' }), [match('A', 1, 'B', 0, 1)]);
    expect(isLineupComplete(analyzeLineups(day))).toBe(true);
  });
});

describe('findIncompleteDays / findPreviousLineup', () => {
  const full = assign({ a: 'A', b: 'A', c: 'A', d: 'B', e: 'B', f: 'B' });
  const days = [
    gameDay('ok', '2026-01-01', full, [match('A', 1, 'B', 0, 1)]),
    gameDay('bad1', '2026-01-08', assign({ a: 'A' }), [match('A', 1, 'B', 0, 1)]),
    gameDay('bad2', '2026-01-15', assign({ a: 'A' }), [match('A', 1, 'B', 0, 1), match('A', 1, 'C', 0, 2)]),
    gameDay('empty', '2026-01-22', [], []),
  ];

  it('lists incomplete days, worst first, skipping days without matches', () => {
    expect(findIncompleteDays(days).map(d => d.day.id)).toEqual(['bad2', 'bad1']);
  });

  it('finds the latest day with a lineup', () => {
    expect(findPreviousLineup(days)?.id).toBe('bad2');
    expect(findPreviousLineup(days, 'bad2')?.id).toBe('bad1');
  });
});

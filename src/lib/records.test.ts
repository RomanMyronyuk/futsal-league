import { describe, it, expect } from 'vitest';
import { computeRecords } from './records';
import { computeElo } from './elo';
import { assign, gameDay, goal, match } from './__fixtures__/league';

const name = (id: string) => ({ A: 'Сині', B: 'Зелені', C: 'Червоні' })[id] ?? id;

const days = [
  gameDay('d1', '2026-01-01', assign({ a: 'A', b: 'B' }), [
    match('A', 5, 'B', 0, 1, [goal('a', 'A'), goal('a', 'A'), goal('a', 'A', 'x'), goal('x', 'A', 'a'), goal('x', 'A')]),
    match('A', 3, 'B', 3, 2, [goal('a', 'A'), goal('b', 'B')]),
  ]),
  gameDay('d2', '2026-01-08', assign({ a: 'A', b: 'B' }), [
    match('A', 1, 'B', 0, 1, [goal('a', 'A')]),
    match('A', 0, 'B', 2, 2, [goal('b', 'B'), goal('b', 'B')]),
  ]),
];
const records = Object.fromEntries(computeRecords(days, name, computeElo(days)).map(r => [r.id, r]));

describe('computeRecords', () => {
  it('match records keep score detail and date', () => {
    expect(records['biggest-win'].entries[0]).toMatchObject({ value: 5, gameDayId: 'd1', detail: 'Сині 5:0 Зелені' });
    expect(records['highest-scoring'].entries[0]).toMatchObject({ value: 6, detail: 'Сині 3:3 Зелені' });
  });

  it('day totals', () => {
    expect(records['day-goals'].entries.map(e => [e.gameDayId, e.value])).toEqual([
      ['d1', 11],
      ['d2', 3],
    ]);
  });

  it('player goals per match / per day / assists per day', () => {
    expect(records['player-match-goals'].entries[0]).toMatchObject({ value: 3, playerIds: ['a'] });
    expect(records['player-day-goals'].entries[0]).toMatchObject({ value: 4, playerIds: ['a'], gameDayId: 'd1' });
    expect(records['player-day-assists'].entries[0]).toMatchObject({ value: 1 });
  });

  it('streaks across game days', () => {
    // a: W D W L ; b: L D L W
    expect(records['win-streak'].entries[0]).toMatchObject({ value: 1 });
    expect(records['unbeaten-streak'].entries[0]).toMatchObject({ value: 3, playerIds: ['a'], gameDayId: 'd2' });
    // a scores in his first 3 matches
    expect(records['scoring-streak'].entries[0]).toMatchObject({ value: 3, playerIds: ['a'] });
    expect(records['attendance'].entries[0].value).toBe(2);
  });

  it('keeps top 3 and drops empty categories', () => {
    expect(Object.values(records).every(r => r.entries.length <= 3 && r.entries.length > 0)).toBe(true);
    expect(computeRecords([], name, computeElo([]))).toEqual([]);
  });
});

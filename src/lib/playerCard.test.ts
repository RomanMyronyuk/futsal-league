import { describe, expect, it } from 'vitest';
import { computePlayerCard, tierFor } from './playerCard';
import { computePlayerStats, getAppearances } from './stats';
import { assign, gameDay, goal, match, player } from './__fixtures__/league';

// p1 scores a lot and wins, p4 never plays well; 4 days x 3 matches = 12 each (fully trusted)
const days = ['d1', 'd2', 'd3', 'd4'].map((id, i) =>
  gameDay(id, `2026-01-0${i + 1}`, assign({ p1: 'A', p2: 'A', p3: 'B', p4: 'B' }), [
    match('A', 3, 'B', 0, 10, [goal('p1', 'A', 'p2'), goal('p1', 'A'), goal('p2', 'A', 'p1')]),
    match('A', 2, 'B', 1, 20, [goal('p1', 'A'), goal('p1', 'A', 'p2'), goal('p3', 'B')]),
    match('A', 1, 'B', 1, 30, [goal('p1', 'A'), goal('p3', 'B', 'p4')]),
  ])
);
const players = ['p1', 'p2', 'p3', 'p4', 'p5'].map(player);
const stats = computePlayerStats(players, days);
const apps = getAppearances(days);
const card = (id: string) => computePlayerCard(id, stats, apps);

describe('computePlayerCard', () => {
  it('returns null for a player without matches', () => {
    expect(card('p5')).toBeNull();
  });

  it('gives the top scorer the best goals attribute and a striker position', () => {
    const c = card('p1')!;
    expect(c.attributes.find(a => a.key === 'goals')!.value).toBe(99);
    expect(c.position.short).toBe('ПІВ');
  });

  it('keeps every value in range and rates the winners higher', () => {
    const all = ['p1', 'p2', 'p3', 'p4'].map(id => card(id)!);
    all.forEach(c => {
      expect(c.overall).toBeGreaterThanOrEqual(45);
      expect(c.overall).toBeLessThanOrEqual(99);
      c.attributes.forEach(a => expect(a.value).toBeGreaterThanOrEqual(40));
      c.attributes.forEach(a => expect(a.value).toBeLessThanOrEqual(99));
    });
    expect(card('p1')!.overall).toBeGreaterThan(card('p4')!.overall);
  });

  it('pulls a one-match newcomer towards the middle', () => {
    const one = [gameDay('n', '2026-02-01', assign({ p1: 'A', p5: 'B' }), [match('A', 0, 'B', 5, 10, [goal('p5', 'B')])])];
    const st = computePlayerStats(players, [...days, ...one]);
    const c = computePlayerCard('p5', st, getAppearances([...days, ...one]))!;
    expect(c.provisional).toBe(true);
    c.attributes.forEach(a => expect(Math.abs(a.value - 65)).toBeLessThanOrEqual(4));
  });

  it('maps overall to tiers', () => {
    expect(tierFor(85)).toBe('gold');
    expect(tierFor(70)).toBe('silver');
    expect(tierFor(60)).toBe('bronze');
  });
});

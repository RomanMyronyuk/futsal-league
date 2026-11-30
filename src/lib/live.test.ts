import { describe, it, expect } from 'vitest';
import {
  addLiveGoal,
  crossedSignals,
  formatClock,
  goalMinute,
  liveElapsedMs,
  newLiveMatch,
  pauseLive,
  resumeLive,
  suggestNextMatch,
  suggestRoundRobin,
  suggestWinnerStays,
  toMatch,
  undoLastGoal,
} from './live';
import { gameDay, match } from './__fixtures__/league';

const T = ['A', 'B', 'C'];
const day = (...matches: ReturnType<typeof match>[]) => gameDay('d', '2026-01-01', [], matches);

describe('suggestRoundRobin', () => {
  const pair = (s: ReturnType<typeof suggestRoundRobin>) => (s ? `${s.team1Id}${s.team2Id}` : null);

  it('first match: first two teams', () => {
    expect(pair(suggestRoundRobin(day(), T))).toBe('AB');
  });

  it('completes the first round with unplayed pairs', () => {
    const s = suggestRoundRobin(day(match('A', 2, 'B', 1, 1)), T);
    expect(['AC', 'BC']).toContain(pair(s));
    expect(pair(suggestRoundRobin(day(match('A', 2, 'B', 1, 1), match('A', 0, 'C', 0, 2)), T))).toBe('BC');
  });

  it('repeats the first-round order as played, ignoring results', () => {
    // real pattern: ЧЗ → СЧ → СЗ → ЧЗ → СЧ → СЗ ...
    const first = [match('C', 2, 'B', 0, 1), match('A', 2, 'C', 0, 2), match('A', 2, 'B', 1, 3)];
    expect(pair(suggestRoundRobin(day(...first), T))).toBe('CB');
    expect(pair(suggestRoundRobin(day(...first, match('C', 1, 'B', 1, 4)), T))).toBe('AC');
    const s = suggestRoundRobin(day(...first, match('C', 1, 'B', 1, 4), match('A', 0, 'C', 9, 5)), T);
    expect(pair(s)).toBe('AB');
    expect(s?.reason).toBe('Коло 2, матч 3 з 3');
  });

  it('works through the dispatcher', () => {
    expect(suggestNextMatch(day(match('A', 2, 'B', 1, 1)), T, 'winner-stays')).toMatchObject({ team1Id: 'A', team2Id: 'C' });
    expect(suggestNextMatch(day(), T, 'round-robin')?.reason).toContain('Перший матч');
  });
});

describe('suggestWinnerStays', () => {
  it('first match uses the first two teams', () => {
    expect(suggestWinnerStays(day(), T)).toMatchObject({ team1Id: 'A', team2Id: 'B' });
  });

  it('winner stays, the waiting team comes on', () => {
    expect(suggestWinnerStays(day(match('A', 2, 'B', 1, 1)), T)).toMatchObject({ team1Id: 'A', team2Id: 'C' });
    expect(suggestWinnerStays(day(match('A', 0, 'B', 1, 1)), T)).toMatchObject({ team1Id: 'B', team2Id: 'C' });
  });

  it('on a draw the team that played longer goes off', () => {
    // A beat B, then A drew with C: A has 2 in a row -> A goes off, C stays, B comes on
    const s = suggestWinnerStays(day(match('A', 1, 'B', 0, 1), match('A', 1, 'C', 1, 2)), T);
    expect(s).toMatchObject({ team1Id: 'C', team2Id: 'B' });
    expect(s?.reason).toContain('Нічия');
  });

  it('first-match draw: the newcomer (second team) stays', () => {
    expect(suggestWinnerStays(day(match('A', 0, 'B', 0, 1)), T)).toMatchObject({ team1Id: 'B', team2Id: 'C' });
  });

  it('with 4 teams the longest-waiting team comes on', () => {
    const d = day(match('A', 1, 'B', 0, 1), match('A', 1, 'C', 0, 2));
    expect(suggestWinnerStays(d, ['A', 'B', 'C', 'D'])).toMatchObject({ team1Id: 'A', team2Id: 'D' });
  });

  it('with 2 teams they just keep playing', () => {
    expect(suggestWinnerStays(day(match('A', 0, 'B', 2, 1)), ['A', 'B'])).toMatchObject({ team1Id: 'B', team2Id: 'A' });
  });

  it('ignores matches with teams not taking part', () => {
    expect(suggestWinnerStays(day(match('A', 1, 'X', 0, 1)), T)).toMatchObject({ team1Id: 'A', team2Id: 'B' });
  });
});

describe('live timer and goals', () => {
  const start = 1_000_000;
  it('tracks elapsed time with pauses', () => {
    let live = newLiveMatch('A', 'B', 7, start);
    expect(liveElapsedMs(live, start + 90_000)).toBe(90_000);
    live = pauseLive(live, start + 90_000);
    expect(liveElapsedMs(live, start + 500_000)).toBe(90_000);
    live = resumeLive(live, start + 500_000);
    expect(liveElapsedMs(live, start + 530_000)).toBe(120_000);
    expect(goalMinute(live, start + 530_000)).toBe(3);
    expect(goalMinute(newLiveMatch('A', 'B', 7, start), start + 59_999)).toBe(1);
  });

  it('keeps the score in sync with goals, supports undo and unknown scorers', () => {
    let live = newLiveMatch('A', 'B', 7, start);
    live = addLiveGoal(live, { id: 'g1', playerId: 'p1', teamId: 'A', minute: 2 });
    live = addLiveGoal(live, { id: 'g2', playerId: '', teamId: 'B', minute: 4 });
    live = addLiveGoal(live, { id: 'g3', playerId: 'p2', teamId: 'A', minute: 5 });
    expect([live.score1, live.score2]).toEqual([2, 1]);
    live = undoLastGoal(live);
    expect([live.score1, live.score2]).toEqual([1, 1]);

    const m = toMatch(live, 'm1', 'd');
    expect(m).toMatchObject({ score1: 1, score2: 1, timestamp: start, gameDayId: 'd' });
    expect(m.goals.map(g => g.id)).toEqual(['g1']); // unknown scorer dropped, score kept
  });

  it('formats the clock', () => {
    expect(formatClock(0)).toBe('0:00');
    expect(formatClock(425_000)).toBe('7:05');
    expect(formatClock(-23_000)).toBe('0:23');
  });
});

describe('crossedSignals', () => {
  it('fires the one-minute warning once when crossing 60s', () => {
    expect(crossedSignals(61_000, 59_800, 7)).toEqual(['one-minute']);
    expect(crossedSignals(59_800, 59_500, 7)).toEqual([]);
  });

  it('fires time-up when crossing zero', () => {
    expect(crossedSignals(200, -50, 7)).toEqual(['time-up']);
    expect(crossedSignals(-50, -300, 7)).toEqual([]);
  });

  it('a big jump (tab in background) fires only what is still relevant', () => {
    expect(crossedSignals(90_000, -1_000, 7)).toEqual(['time-up']);
  });

  it('opening the page mid-match or paused is silent; 1-minute matches skip the warning', () => {
    expect(crossedSignals(40_000, 40_000, 7)).toEqual([]);
    expect(crossedSignals(60_500, 59_000, 1)).toEqual([]);
  });
});

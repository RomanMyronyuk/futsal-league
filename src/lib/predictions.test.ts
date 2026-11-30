import { describe, it, expect } from 'vitest';
import {
  computeLeaderboard,
  dayTopScorers,
  dayWinners,
  isDayFinished,
  isPredictable,
  isPredictionOpen,
  scorePrediction,
} from './predictions';
import { assign, gameDay, goal, match, teams } from './__fixtures__/league';

const lineup = assign({ a: 'A', b: 'B', c: 'C' });
// A wins the day; a scores twice, b once
const day = gameDay('d1', '2026-01-01', lineup, [
  match('A', 2, 'B', 1, 1, [goal('a', 'A'), goal('a', 'A'), goal('b', 'B')]),
  match('A', 1, 'C', 0, 2),
  match('B', 0, 'C', 0, 3),
]);

describe('window', () => {
  it('open until the 3rd match is recorded', () => {
    expect(isPredictionOpen({ ...day, matches: day.matches.slice(0, 2) })).toBe(true);
    expect(isPredictionOpen(day)).toBe(false);
  });
  it('predictable only with line-ups, today or later', () => {
    expect(isPredictable(gameDay('x', '2026-01-01', [], []), '2026-01-01')).toBe(false);
    expect(isPredictable(gameDay('x', '2026-01-01', lineup, []), '2026-01-01')).toBe(true);
    expect(isPredictable(gameDay('x', '2026-01-01', lineup, []), '2026-01-02')).toBe(false);
  });
  it('finished once the date has passed', () => {
    expect(isDayFinished(day, '2026-01-02')).toBe(true);
    expect(isDayFinished(day, '2026-01-01')).toBe(false);
  });
  it('an admin can finish the day early; that also closes predictions', () => {
    const finished = { ...day, matches: day.matches.slice(0, 1), finishedAt: 123 };
    expect(isDayFinished(finished, '2026-01-01')).toBe(true);
    expect(isPredictionOpen(finished)).toBe(false);
    expect(isDayFinished({ ...finished, matches: [] }, '2026-01-01')).toBe(false); // nothing played
  });
});

describe('results', () => {
  it('winner and top scorer', () => {
    expect(dayWinners(day, teams)).toEqual(['A']);
    expect(dayTopScorers(day)).toEqual(['a']);
  });
  it('full ties count for everybody', () => {
    const tie = gameDay('t', '2026-01-01', lineup, [match('A', 1, 'B', 1, 1, [goal('a', 'A'), goal('b', 'B')])]);
    expect(dayWinners(tie, teams).sort()).toEqual(['A', 'B']);
    expect(dayTopScorers(tie).sort()).toEqual(['a', 'b']);
  });
  it('no scorers recorded -> no scorer result', () => {
    expect(dayTopScorers(gameDay('n', '2026-01-01', lineup, [match('A', 1, 'B', 0, 1)]))).toEqual([]);
  });
});

describe('scoring', () => {
  it('3 for the winner, 2 for the top scorer', () => {
    expect(scorePrediction({ uid: 'u', playerId: 'p', winnerTeamId: 'A', topScorerId: 'a' }, day, teams)).toEqual({
      winnerHit: true,
      scorerHit: true,
      points: 5,
    });
    expect(scorePrediction({ uid: 'u', playerId: 'p', winnerTeamId: 'B', topScorerId: 'a' }, day, teams).points).toBe(2);
    expect(scorePrediction({ uid: 'u', playerId: 'p', winnerTeamId: 'B' }, day, teams)).toMatchObject({ points: 0, scorerHit: null });
  });

  it('leaderboard counts finished days only and tracks streaks', () => {
    const d2 = gameDay('d2', '2026-01-08', lineup, [match('B', 3, 'A', 0, 1, [goal('b', 'B')])]);
    const today = gameDay('d3', '2999-01-01', lineup, [match('C', 1, 'A', 0, 1)]);
    const board = computeLeaderboard(
      [day, d2, today],
      {
        d1: [{ uid: 'u1', playerId: 'p1', winnerTeamId: 'A', topScorerId: 'a' }, { uid: 'u2', playerId: 'p2', winnerTeamId: 'C' }],
        d2: [{ uid: 'u1', playerId: 'p1', winnerTeamId: 'B' }, { uid: 'u2', playerId: 'p2', winnerTeamId: 'B', topScorerId: 'b' }],
        d3: [{ uid: 'u2', playerId: 'p2', winnerTeamId: 'C' }],
      },
      teams
    );
    expect(board.map(r => [r.playerId, r.points, r.predictions, r.bestStreak])).toEqual([
      ['p1', 8, 2, 2],
      ['p2', 5, 2, 1],
    ]);
  });
});

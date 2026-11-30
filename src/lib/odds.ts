// Chances to win a game day, from the Elo ratings of today's line-ups.
// A day is simulated many times as a round robin (3 pts win, 1 draw); the share of
// simulations each team finishes first is its chance. Seeded, so numbers don't flicker.
import { GameDay } from '@/types';
import { ELO_START, EloResult, expectedScore } from './elo';

export interface TeamOdds {
  teamId: string;
  rating: number; // average Elo of the team's players today
  chance: number; // 0..1, chance to win the day
  odds: number; // decimal odds = 1 / chance
}

const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Share of matches that ended in a draw across all game days. */
export const leagueDrawRate = (gameDays: GameDay[]): number => {
  let draws = 0;
  let total = 0;
  gameDays.forEach(d =>
    d.matches.forEach(m => {
      total++;
      if (m.score1 === m.score2) draws++;
    })
  );
  return total >= 20 ? draws / total : 0.25;
};

/** Average matches per game day (only days with matches). */
export const averageMatchesPerDay = (gameDays: GameDay[]): number => {
  const played = gameDays.filter(d => d.matches.length > 0);
  if (played.length === 0) return 12;
  return Math.round(played.reduce((s, d) => s + d.matches.length, 0) / played.length);
};

export const teamRatings = (day: GameDay, elo: EloResult): Map<string, number> => {
  const byTeam = new Map<string, number[]>();
  day.playerTeamAssignments.forEach(pa => {
    const list = byTeam.get(pa.teamId) ?? [];
    list.push(elo.ratings[pa.playerId]?.rating ?? ELO_START);
    byTeam.set(pa.teamId, list);
  });
  return new Map([...byTeam].map(([id, rs]) => [id, rs.reduce((a, b) => a + b, 0) / rs.length]));
};

export const dayWinChances = (
  teamIds: string[],
  ratings: Map<string, number>,
  opts: { matches?: number; drawRate?: number; simulations?: number; seed?: number } = {}
): TeamOdds[] => {
  const { matches = 12, drawRate = 0.25, simulations = 4000, seed = 7 } = opts;
  if (teamIds.length < 2) return teamIds.map(teamId => ({ teamId, rating: ratings.get(teamId) ?? ELO_START, chance: 1, odds: 1 }));

  const pairs: [number, number][] = [];
  teamIds.forEach((_, i) => teamIds.slice(i + 1).forEach((__, k) => pairs.push([i, i + 1 + k])));
  const r = teamIds.map(id => ratings.get(id) ?? ELO_START);
  const wins = new Array(teamIds.length).fill(0);
  const random = rng(seed);

  for (let s = 0; s < simulations; s++) {
    const pts = new Array(teamIds.length).fill(0);
    for (let m = 0; m < matches; m++) {
      const [a, b] = pairs[m % pairs.length];
      const x = random();
      if (x < drawRate) {
        pts[a] += 1;
        pts[b] += 1;
      } else if ((x - drawRate) / (1 - drawRate) < expectedScore(r[a], r[b])) {
        pts[a] += 3;
      } else {
        pts[b] += 3;
      }
    }
    // first place; full ties split the win
    const best = Math.max(...pts);
    const leaders = pts.map((p, i) => (p === best ? i : -1)).filter(i => i >= 0);
    leaders.forEach(i => (wins[i] += 1 / leaders.length));
  }

  return teamIds.map((teamId, i) => {
    const chance = wins[i] / simulations;
    return { teamId, rating: Math.round(r[i]), chance, odds: chance > 0 ? 1 / chance : Infinity };
  });
};

export const formatOdds = (odds: number) => (Number.isFinite(odds) ? odds.toFixed(odds >= 10 ? 0 : 1).replace('.', ',') : '—');

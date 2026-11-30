// Automatic team balancing.
//
// Cost = spread of team strength (AVERAGE Elo rating, so a team with an extra
// substitute is not counted as "stronger") + a small penalty for stacking
// pairs with strong chemistry in the same team. Team sizes always differ by at most 1.
// Different seeds give different, similarly balanced line-ups ("🔀 інший варіант").
import { ChemistryIndex, getPair, winRate } from './chemistry';

export interface BalanceOptions {
  seed?: number;
  /** Weight of chemistry vs average-rating spread (rating points per unit of chemistry). 0 = ignore */
  chemistryWeight?: number;
  /** Min matches together before chemistry is trusted */
  chemistryMinMatches?: number;
  /** League average win rate (neutral chemistry) */
  baselineWinRate?: number;
  restarts?: number;
}

export interface BalanceResult {
  assignment: Record<string, string>; // playerId -> teamId
  strength: Record<string, number>; // teamId -> average rating
  spread: number; // max - min strength
}

/** Small deterministic PRNG (mulberry32). */
const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const balanceTeams = (
  playerIds: string[],
  teamIds: string[],
  ratingOf: (playerId: string) => number,
  chemistry?: ChemistryIndex,
  options: BalanceOptions = {}
): BalanceResult => {
  const {
    seed = 1,
    chemistryWeight = 50,
    chemistryMinMatches = 3,
    baselineWinRate = 0.4,
    restarts = 30,
  } = options;

  const k = teamIds.length;
  if (k === 0) return { assignment: {}, strength: {}, spread: 0 };

  const ratings = new Map(playerIds.map(id => [id, ratingOf(id)]));

  // Chemistry "bonus" of a pair: how much better than average they win together
  const chem = (a: string, b: string): number => {
    if (!chemistry || chemistryWeight === 0) return 0;
    const t = getPair(chemistry, a, b)?.together;
    return t && t.matches >= chemistryMinMatches ? winRate(t) - baselineWinRate : 0;
  };

  const cost = (teams: string[][]) => {
    const avgs = teams.map(t => (t.length ? t.reduce((s, id) => s + ratings.get(id)!, 0) / t.length : 0));
    const spread = Math.max(...avgs) - Math.min(...avgs);
    if (!chemistry || chemistryWeight === 0) return spread;
    const chemSums = teams.map(t => {
      let c = 0;
      for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) c += chem(t[i], t[j]);
      return c;
    });
    return spread + chemistryWeight * (Math.max(...chemSums) - Math.min(...chemSums));
  };

  const random = rng(seed);

  // Snake draft by rating: a strong deterministic starting point
  const snake = (order: string[]) => {
    const teams: string[][] = teamIds.map(() => []);
    order.forEach((id, i) => {
      const round = Math.floor(i / k);
      const pos = i % k;
      teams[round % 2 === 0 ? pos : k - 1 - pos].push(id);
    });
    return teams;
  };

  // Hill climbing over pairwise swaps (keeps team sizes)
  const improve = (teams: string[][]) => {
    let best = cost(teams);
    let improved = true;
    while (improved) {
      improved = false;
      for (let a = 0; a < k; a++) {
        for (let b = a + 1; b < k; b++) {
          for (let i = 0; i < teams[a].length; i++) {
            for (let j = 0; j < teams[b].length; j++) {
              [teams[a][i], teams[b][j]] = [teams[b][j], teams[a][i]];
              const c = cost(teams);
              if (c < best - 1e-9) {
                best = c;
                improved = true;
              } else {
                [teams[a][i], teams[b][j]] = [teams[b][j], teams[a][i]];
              }
            }
          }
        }
      }
    }
    return best;
  };

  const sorted = [...playerIds].sort((a, b) => ratings.get(b)! - ratings.get(a)!);
  const candidates: { teams: string[][]; cost: number }[] = [];
  for (let r = 0; r < restarts; r++) {
    // First restart = pure snake; others jitter ratings to explore different line-ups
    const order =
      r === 0
        ? sorted
        : [...playerIds].sort(
            (a, b) => ratings.get(b)! + (random() - 0.5) * 120 - (ratings.get(a)! + (random() - 0.5) * 120)
          );
    const teams = snake(order);
    candidates.push({ teams, cost: improve(teams) });
  }

  // Pick randomly among near-optimal solutions so "shuffle" gives variety
  const minCost = Math.min(...candidates.map(c => c.cost));
  const good = candidates.filter(c => c.cost <= minCost + 8);
  const chosen = good[Math.floor(random() * good.length)];

  const assignment: Record<string, string> = {};
  const strength: Record<string, number> = {};
  chosen.teams.forEach((members, i) => {
    strength[teamIds[i]] = members.length
      ? Math.round(members.reduce((s, id) => s + ratings.get(id)!, 0) / members.length)
      : 0;
    members.forEach(id => (assignment[id] = teamIds[i]));
  });
  const values = Object.values(strength);
  return { assignment, strength, spread: Math.max(...values) - Math.min(...values) };
};

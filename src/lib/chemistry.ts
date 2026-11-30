// "Chemistry": how pairs of players perform together and against each other.
import { GameDay } from '@/types';
import { getAppearances } from './stats';

export interface Record3 {
  matches: number;
  wins: number;
  draws: number;
  losses: number;
}

const empty = (): Record3 => ({ matches: 0, wins: 0, draws: 0, losses: 0 });

/** Score in [0..1]: a win is 1, a draw is 0.5. */
export const scoreRate = (r: Record3): number =>
  r.matches === 0 ? 0 : (r.wins + r.draws * 0.5) / r.matches;

export const winRate = (r: Record3): number => (r.matches === 0 ? 0 : r.wins / r.matches);

/** Stats of `playerId` relative to `otherId`. */
export interface PairView {
  otherId: string;
  together: Record3; // results when both were on the same team
  against: Record3; // results of `playerId` when they were opponents
}

export type ChemistryIndex = Map<string, Map<string, PairView>>;

/** For every player, their record with/against every other player. */
export const computeChemistry = (gameDays: GameDay[]): ChemistryIndex => {
  const index: ChemistryIndex = new Map();
  const view = (playerId: string, otherId: string): PairView => {
    if (!index.has(playerId)) index.set(playerId, new Map());
    const m = index.get(playerId)!;
    if (!m.has(otherId)) m.set(otherId, { otherId, together: empty(), against: empty() });
    return m.get(otherId)!;
  };
  const add = (r: Record3, result: 'W' | 'D' | 'L') => {
    r.matches++;
    if (result === 'W') r.wins++;
    else if (result === 'L') r.losses++;
    else r.draws++;
  };

  getAppearances(gameDays).forEach(app => {
    app.teammates.forEach(other => add(view(app.playerId, other).together, app.result));
    app.opponents.forEach(other => add(view(app.playerId, other).against, app.result));
  });

  return index;
};

export const getPair = (index: ChemistryIndex, playerId: string, otherId: string): PairView | undefined =>
  index.get(playerId)?.get(otherId);

/** Ranking shown in the UI: win rate, then score rate (draws), then sample size. */
const byRecord = (a: Record3, b: Record3) =>
  winRate(b) - winRate(a) || scoreRate(b) - scoreRate(a) || b.matches - a.matches;

/** Best / worst partners of a player (by win rate together). */
export const getPartners = (index: ChemistryIndex, playerId: string, minMatches: number): PairView[] =>
  Array.from(index.get(playerId)?.values() ?? [])
    .filter(p => p.together.matches >= minMatches)
    .sort((a, b) => byRecord(a.together, b.together));

/** Opponents sorted from "easiest" to "hardest" for the player. */
export const getRivals = (index: ChemistryIndex, playerId: string, minMatches: number): PairView[] =>
  Array.from(index.get(playerId)?.values() ?? [])
    .filter(p => p.against.matches >= minMatches)
    .sort((a, b) => byRecord(a.against, b.against));

export interface Duo {
  a: string;
  b: string;
  record: Record3;
}

/** Unique pairs that played together at least `minMatches` times, best first. */
export const getDuos = (index: ChemistryIndex, minMatches: number): Duo[] => {
  const duos: Duo[] = [];
  index.forEach((others, a) => {
    others.forEach((pair, b) => {
      if (a < b && pair.together.matches >= minMatches) duos.push({ a, b, record: pair.together });
    });
  });
  return duos.sort((x, y) => byRecord(x.record, y.record));
};

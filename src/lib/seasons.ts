// Seasons: date-range filtering and end-of-season awards.
import { GameDay, PlayerStats, Season } from '@/types';
import { ChemistryIndex, computeChemistry, getDuos, winRate } from './chemistry';
import { computeElo, EloResult, ELO_START } from './elo';
import { getAppearances } from './stats';

/** Game days inside the season (inclusive). No season = all time. */
export const filterBySeason = (gameDays: GameDay[], season?: Season | null): GameDay[] =>
  season ? gameDays.filter(d => d.date >= season.startDate && d.date <= season.endDate) : gameDays;

/** Season that contains the given date, if any. */
export const seasonForDate = (seasons: Season[], date: string): Season | undefined =>
  seasons.find(s => date >= s.startDate && date <= s.endDate);

export interface Award {
  id: string;
  icon: string;
  title: string;
  /** One or more winners (ties are shared); a duo award has two ids per entry */
  winners: string[][];
  value: string;
  /** Second place (ties shared), when there is one */
  runnerUp?: { ids: string[]; value: string };
}

/** Leaders by a numeric metric, ties included. Returns [] when the best value is 0. */
const leaders = (stats: PlayerStats[], metric: (s: PlayerStats) => number): PlayerStats[] => {
  const best = Math.max(0, ...stats.map(metric));
  return best > 0 ? stats.filter(s => metric(s) === best) : [];
};

/** Second-best group by the same metric (ties included), or undefined. */
const secondPlace = (
  stats: PlayerStats[],
  metric: (s: PlayerStats) => number,
  format: (s: PlayerStats) => string
): Award['runnerUp'] => {
  const best = Math.max(0, ...stats.map(metric));
  const rest = stats.filter(s => metric(s) < best && metric(s) > 0);
  if (!rest.length) return undefined;
  const second = Math.max(...rest.map(metric));
  const group = rest.filter(s => metric(s) === second);
  return { ids: group.map(s => s.playerId), value: format(group[0]) };
};

const plural = (n: number, one: string, few: string, many: string) => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/**
 * Awards for a set of game days.
 * @param seasonStats player stats computed for the season only
 * @param careerElo   Elo computed over ALL history (progress = change during the season)
 */
export const computeAwards = (
  seasonGameDays: GameDay[],
  seasonStats: PlayerStats[],
  seasonChemistry: ChemistryIndex,
  careerElo: EloResult
): Award[] => {
  const active = seasonStats.filter(s => s.totalMatches > 0);
  if (active.length === 0) return [];
  const awards: Award[] = [];
  const ids = (list: PlayerStats[]) => list.map(s => [s.playerId]);

  const scorers = leaders(active, s => s.totalGoals);
  if (scorers.length)
    awards.push({ id: 'top-scorer', icon: '👟', title: 'Бомбардир', winners: ids(scorers), value: `${scorers[0].totalGoals} ${plural(scorers[0].totalGoals, 'гол', 'голи', 'голів')}`, runnerUp: secondPlace(active, s => s.totalGoals, s => `${s.totalGoals}`) });

  const assisters = leaders(active, s => s.totalAssists);
  if (assisters.length)
    awards.push({ id: 'top-assister', icon: '🅰️', title: 'Асистент', winners: ids(assisters), value: `${assisters[0].totalAssists} ${plural(assisters[0].totalAssists, 'асист', 'асисти', 'асистів')}`, runnerUp: secondPlace(active, s => s.totalAssists, s => `${s.totalAssists}`) });

  const mvps = leaders(active, s => s.mvpCount);
  if (mvps.length)
    awards.push({ id: 'mvp-king', icon: '🏅', title: 'Король MVP', winners: ids(mvps), value: `${mvps[0].mvpCount}× MVP`, runnerUp: secondPlace(active, s => s.mvpCount, s => `${s.mvpCount}×`) });

  // Win rate needs a meaningful sample: at least 30% of the most active player's matches
  const maxMatches = Math.max(...active.map(s => s.totalMatches));
  const eligible = active.filter(s => s.totalMatches >= Math.max(5, Math.ceil(maxMatches * 0.3)));
  const winners = leaders(eligible, s => s.winRate);
  if (winners.length)
    awards.push({ id: 'win-rate', icon: '📈', title: 'Найкращий % перемог', winners: ids(winners), value: `${winners[0].winRate}% (${winners[0].totalMatches} матчів)`, runnerUp: secondPlace(eligible, s => s.winRate, s => `${s.winRate}%`) });

  const loyal = leaders(active, s => s.gameDaysPlayed);
  if (loyal.length)
    awards.push({ id: 'most-days', icon: '🦾', title: 'Найвідданіший', winners: ids(loyal), value: `${loyal[0].gameDaysPlayed} з ${seasonGameDays.filter(d => d.matches.length > 0).length} днів`, runnerUp: secondPlace(active, s => s.gameDaysPlayed, s => `${s.gameDaysPlayed}`) });

  const walls = leaders(active, s => s.cleanSheets);
  if (walls.length)
    awards.push({ id: 'clean-sheets', icon: '🧱', title: 'Стіна', winners: ids(walls), value: `${walls[0].cleanSheets} сухих матчів`, runnerUp: secondPlace(active, s => s.cleanSheets, s => `${s.cleanSheets}`) });

  const [bestDuo] = getDuos(seasonChemistry, 5);
  if (bestDuo)
    awards.push({ id: 'duo', icon: '🤝', title: 'Дует сезону', winners: [[bestDuo.a, bestDuo.b]], value: `${Math.round(winRate(bestDuo.record) * 100)}% перемог разом (${bestDuo.record.matches} матчів)` });

  // Progress: rating after the last season day minus rating before the first one
  const dayIds = new Set(seasonGameDays.map(d => d.id));
  let bestGain = 0;
  let progress: string[] = [];
  Object.entries(careerElo.history).forEach(([playerId, points]) => {
    // Newcomers jump fast while calibrating; that is not progress
    if (careerElo.ratings[playerId]?.provisional) return;
    const firstIdx = points.findIndex(p => dayIds.has(p.gameDayId));
    if (firstIdx < 0) return;
    let lastIdx = firstIdx;
    points.forEach((p, i) => dayIds.has(p.gameDayId) && (lastIdx = i));
    const before = firstIdx > 0 ? points[firstIdx - 1].rating : ELO_START;
    const gain = points[lastIdx].rating - before;
    if (gain > bestGain) {
      bestGain = gain;
      progress = [playerId];
    } else if (gain === bestGain && gain > 0) {
      progress.push(playerId);
    }
  });
  if (progress.length)
    awards.push({ id: 'progress', icon: '🚀', title: 'Прогрес', winners: progress.map(p => [p]), value: `+${bestGain} рейтингу` });

  return awards;
};

export interface BalancerData {
  /** Season the new game day falls into (null: outside every season, all history is used) */
  season: Season | null;
  /** Game days the numbers are based on */
  dayCount: number;
  elo: EloResult;
  chemistry: ChemistryIndex;
  /** League win rate over the same days (neutral chemistry level) */
  baselineWinRate: number;
}

/**
 * Ratings for the team balancer: only the season of the day being created, and only days
 * played up to that date (the day itself is excluded when editing it).
 */
export const balancerData = (
  gameDays: GameDay[],
  seasons: Season[],
  date: string,
  excludeDayId?: string
): BalancerData => {
  const season = seasonForDate(seasons, date) ?? null;
  const days = filterBySeason(gameDays, season).filter(
    d => d.id !== excludeDayId && d.date <= date && d.matches.length > 0
  );
  const apps = getAppearances(days);
  return {
    season,
    dayCount: days.length,
    elo: computeElo(days),
    chemistry: computeChemistry(days),
    baselineWinRate: apps.length ? apps.filter(a => a.result === 'W').length / apps.length : 0.5,
  };
};

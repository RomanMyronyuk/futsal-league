import { useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { computePlayerStats } from '@/lib/stats';
import { computeElo } from '@/lib/elo';
import { computeChemistry } from '@/lib/chemistry';
import { filterBySeason } from '@/lib/seasons';

/**
 * Statistics limited to the selected season (or all time).
 * Elo here starts from scratch at the season start ("season rating"); the career rating
 * stays available as `careerElo`.
 */
export const useSeasonData = () => {
  const { gameDays, players, seasons, selectedSeasonId, elo: careerElo } = useApp();
  const season = seasons.find(s => s.id === selectedSeasonId) ?? null;

  const seasonGameDays = useMemo(() => filterBySeason(gameDays, season), [gameDays, season]);
  const playerStats = useMemo(() => computePlayerStats(players, seasonGameDays), [players, seasonGameDays]);
  const elo = useMemo(() => (season ? computeElo(seasonGameDays) : careerElo), [season, seasonGameDays, careerElo]);
  const chemistry = useMemo(() => computeChemistry(seasonGameDays), [seasonGameDays]);

  return { season, gameDays: seasonGameDays, playerStats, elo, careerElo, chemistry };
};

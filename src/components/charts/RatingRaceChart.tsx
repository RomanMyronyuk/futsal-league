import React, { useMemo } from 'react';
import { EloResult, ELO_START } from '@/lib/elo';
import { LineRaceChart } from './LineRaceChart';

interface Props {
  elo: EloResult;
  playerIds: string[];
  playerName: (id: string) => string;
}

/** Rating of the top players across game days. */
export const RatingRaceChart: React.FC<Props> = ({ elo, playerIds, playerName }) => {
  const { dates, series } = useMemo(() => {
    const dateSet = new Set<string>();
    playerIds.forEach(id => (elo.history[id] ?? []).forEach(p => dateSet.add(p.date)));
    const dates = [...dateSet].sort();
    // Carry the rating forward over days the player skipped. The league is re-centred after
    // every day, so the last point is the current rating (what the table shows).
    const series = playerIds.map(id => {
      const byDate = new Map((elo.history[id] ?? []).map(p => [p.date, p.rating]));
      let last: number | null = null;
      const values = dates.map(d => {
        if (byDate.has(d)) last = byDate.get(d)!;
        return last;
      });
      if (values.length && elo.ratings[id]) values[values.length - 1] = elo.ratings[id].rating;
      return { id, values };
    });
    return { dates, series };
  }, [elo, playerIds]);

  return (
    <LineRaceChart
      dates={dates}
      series={series}
      playerName={playerName}
      ariaLabel="Рейтинг лідерів по ігрових днях"
      yInclude={ELO_START}
    />
  );
};

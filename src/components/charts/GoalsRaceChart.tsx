import React, { useMemo } from 'react';
import { GameDay } from '@/types';
import { sortGameDaysChronologically } from '@/lib/stats';
import { LineRaceChart } from './LineRaceChart';

interface Props {
  gameDays: GameDay[];
  playerIds: string[];
  playerName: (id: string) => string;
}

/** Cumulative goals of the top scorers across game days (the scoring race). */
export const GoalsRaceChart: React.FC<Props> = ({ gameDays, playerIds, playerName }) => {
  const { dates, series } = useMemo(() => {
    const days = sortGameDaysChronologically(gameDays).filter(d => d.matches.length > 0);
    const totals = new Map(playerIds.map(id => [id, 0]));
    const values = new Map(playerIds.map(id => [id, [] as number[]]));
    days.forEach(day => {
      day.matches.forEach(m =>
        m.goals.forEach(g => {
          if (totals.has(g.playerId)) totals.set(g.playerId, totals.get(g.playerId)! + 1);
        })
      );
      playerIds.forEach(id => values.get(id)!.push(totals.get(id)!));
    });
    return {
      dates: days.map(d => d.date),
      series: playerIds.map(id => ({ id, values: values.get(id)! })),
    };
  }, [gameDays, playerIds]);

  return (
    <LineRaceChart
      dates={dates}
      series={series}
      playerName={playerName}
      ariaLabel="Голи лідерів наростаючим підсумком по ігрових днях"
      yInclude={0}
    />
  );
};

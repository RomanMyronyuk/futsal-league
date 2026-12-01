import React, { useState } from 'react';
import { PlayerStats } from '@/types';
import { CHART_COLORS as C, useContainerWidth } from './chartUtils';
import { ChartFrame, ChartTooltip, LegendRow, Swatch } from './ChartTooltip';

// Design system semantics: win is bright chalk, draw is dust, loss is the error tone
export const RESULT_COLORS = { win: '#fffce1', draw: '#6b6b5f', loss: '#ff8a7a' };

const ROW = 26;
const BAR = 14;
const GAP = 2;
const NAME_W = 110;
const PCT_W = 44;

/** Share of wins / draws / losses per player, best win rate on top. */
export const ResultsBarsChart: React.FC<{ stats: PlayerStats[] }> = ({ stats }) => {
  const { ref, width } = useContainerWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const rows = [...stats].sort((a, b) => b.winRate - a.winRate || b.totalMatches - a.totalMatches);
  if (rows.length === 0) return null;

  const barW = Math.max(width - NAME_W - PCT_W, 40);
  const height = rows.length * ROW;

  return (
    <>
      <LegendRow>
        <span><Swatch $color={RESULT_COLORS.win} />Перемоги</span>
        <span><Swatch $color={RESULT_COLORS.draw} />Нічиї</span>
        <span><Swatch $color={RESULT_COLORS.loss} />Поразки</span>
      </LegendRow>
      <ChartFrame ref={ref}>
        <svg width={width} height={height} role="img" aria-label="Перемоги, нічиї та поразки гравців">
          {rows.map((s, i) => {
            const total = Math.max(s.totalMatches, 1);
            const parts = [
              { v: s.wins, c: RESULT_COLORS.win },
              { v: s.draws, c: RESULT_COLORS.draw },
              { v: s.losses, c: RESULT_COLORS.loss },
            ].filter(p => p.v > 0);
            let cx = NAME_W;
            const cy = i * ROW + (ROW - BAR) / 2;
            return (
              <g
                key={s.playerId}
                opacity={hover === null || hover === i ? 1 : 0.45}
                onPointerEnter={() => setHover(i)}
                onPointerDown={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
              >
                <rect x={0} y={i * ROW} width={width} height={ROW} fill="transparent" />
                <text x={NAME_W - 10} y={i * ROW + ROW / 2} dy="0.32em" textAnchor="end" fontSize={12} fill="#c9c7b4">
                  {s.playerName.length > 15 ? `${s.playerName.slice(0, 14)}…` : s.playerName}
                </text>
                {parts.map((p, j) => {
                  const w = (p.v / total) * barW;
                  const segW = Math.max(w - (j < parts.length - 1 ? GAP : 0), 1);
                  const el = <rect key={j} x={cx} y={cy} width={segW} height={BAR} rx={j === 0 || j === parts.length - 1 ? 3 : 0} fill={p.c} />;
                  cx += w;
                  return el;
                })}
                <text x={NAME_W + barW + 8} y={i * ROW + ROW / 2} dy="0.32em" fontSize={12} fontWeight={700} fill="#fffce1">
                  {s.winRate}%
                </text>
              </g>
            );
          })}
          <line x1={NAME_W + barW / 2} x2={NAME_W + barW / 2} y1={0} y2={height} stroke={C.axisText} strokeDasharray="3 4" strokeWidth={1} pointerEvents="none" />
        </svg>
        {hover !== null && (
          <ChartTooltip $x={NAME_W + barW / 2} $y={hover * ROW + ROW / 2} $flip={false}>
            <div><strong>{rows[hover].playerName}</strong></div>
            <div className="muted">
              {rows[hover].wins}В · {rows[hover].draws}Н · {rows[hover].losses}П з {rows[hover].totalMatches} матчів
            </div>
          </ChartTooltip>
        )}
      </ChartFrame>
    </>
  );
};

import React, { useState } from 'react';
import { CHART_COLORS as C, niceTicks, shortDate, useContainerWidth } from './chartUtils';
import { ChartFrame, ChartTooltip, LegendRow, Swatch } from './ChartTooltip';

export interface DayContribution {
  gameDayId: string;
  date: string;
  goals: number;
  assists: number;
}

const HEIGHT = 180;
const PAD = { top: 16, right: 8, bottom: 26, left: 32 };
const GAP = 2; // surface gap between stacked segments
const R = 4; // rounded data-end

/** Rounded-top rectangle path (square at the baseline). */
const topRounded = (x: number, y: number, w: number, h: number, r: number) => {
  const rr = Math.min(r, h, w / 2);
  return `M${x},${y + h} L${x},${y + rr} Q${x},${y} ${x + rr},${y} L${x + w - rr},${y} Q${x + w},${y} ${x + w},${y + rr} L${x + w},${y + h} Z`;
};

/** Goals + assists per game day as stacked columns. */
export const ContributionsChart: React.FC<{ days: DayContribution[] }> = ({ days }) => {
  const { ref, width } = useContainerWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);

  const maxTotal = Math.max(1, ...days.map(d => d.goals + d.assists));
  const ticks = niceTicks(0, maxTotal, 3);
  const yMax = ticks[ticks.length - 1];

  const innerW = Math.max(width - PAD.left - PAD.right, 10);
  const innerH = HEIGHT - PAD.top - PAD.bottom;
  const band = innerW / Math.max(days.length, 1);
  const barW = Math.max(4, Math.min(24, band * 0.6));
  const cx = (i: number) => PAD.left + band * i + band / 2;
  const h = (v: number) => (v / yMax) * innerH;
  const baseY = PAD.top + innerH;
  const labelEvery = Math.max(1, Math.ceil(days.length / Math.max(2, Math.floor(innerW / 60))));

  return (
    <ChartFrame ref={ref}>
      <LegendRow>
        <span><Swatch $color={C.goals} />Голи</span>
        <span><Swatch $color={C.assists} />Асисти</span>
      </LegendRow>
      <svg width={width} height={HEIGHT} role="img" aria-label="Голи та асисти по ігрових днях">
        {ticks.map(t => (
          <g key={t}>
            <line x1={PAD.left} x2={PAD.left + innerW} y1={baseY - h(t)} y2={baseY - h(t)} stroke={C.grid} strokeWidth={1} />
            <text x={PAD.left - 8} y={baseY - h(t)} dy="0.32em" textAnchor="end" fontSize={11} fill={C.axisText}>
              {t}
            </text>
          </g>
        ))}

        {days.map((d, i) => {
          const x0 = cx(i) - barW / 2;
          const gH = h(d.goals);
          const aH = h(d.assists);
          const goalsOnTop = d.assists === 0;
          return (
            <g key={d.gameDayId} opacity={hover === null || hover === i ? 1 : 0.5}>
              {gH > 0 &&
                (goalsOnTop ? (
                  <path d={topRounded(x0, baseY - gH, barW, gH, R)} fill={C.goals} />
                ) : (
                  <rect x={x0} y={baseY - gH} width={barW} height={gH} fill={C.goals} />
                ))}
              {aH > 0 && (
                <path
                  d={topRounded(x0, baseY - gH - aH - (gH > 0 ? GAP : 0), barW, aH, R)}
                  fill={C.assists}
                />
              )}
              {i % labelEvery === 0 && (
                <text x={cx(i)} y={HEIGHT - 6} textAnchor="middle" fontSize={11} fill={C.axisText}>
                  {shortDate(d.date)}
                </text>
              )}
              {/* Hit target: the whole band, taller than the mark */}
              <rect
                x={PAD.left + band * i}
                y={PAD.top}
                width={band}
                height={innerH}
                fill="transparent"
                onPointerEnter={() => setHover(i)}
                onPointerDown={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
              />
            </g>
          );
        })}
      </svg>

      {hover !== null && (
        <ChartTooltip
          $x={cx(hover)}
          $y={baseY - h(days[hover].goals + days[hover].assists) + 24}
          $flip={cx(hover) > width * 0.6}
        >
          <div className="muted">{shortDate(days[hover].date)}</div>
          <div><Swatch $color={C.goals} />Голи: <strong>{days[hover].goals}</strong></div>
          <div><Swatch $color={C.assists} />Асисти: <strong>{days[hover].assists}</strong></div>
        </ChartTooltip>
      )}
    </ChartFrame>
  );
};

import React, { useState } from 'react';
import { RatingPoint, ELO_START } from '@/lib/elo';
import { CHART_COLORS as C, niceTicks, shortDate, useContainerWidth } from './chartUtils';
import { ChartFrame, ChartTooltip } from './ChartTooltip';

const HEIGHT = 200;
const PAD = { top: 16, right: 44, bottom: 26, left: 40 };

/** Elo rating over time: 2px line, 10% wash, crosshair + tooltip, labelled endpoint. */
export const RatingChart: React.FC<{ points: RatingPoint[] }> = ({ points }) => {
  const { ref, width } = useContainerWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);

  // Prepend the starting rating so a single game day still draws a line
  const data = [{ gameDayId: 'start', date: '', rating: ELO_START }, ...points];
  const values = data.map(d => d.rating);
  const ticks = niceTicks(Math.min(...values), Math.max(...values));
  const yMin = ticks[0];
  const yMax = ticks[ticks.length - 1];

  const innerW = Math.max(width - PAD.left - PAD.right, 10);
  const innerH = HEIGHT - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (data.length === 1 ? innerW / 2 : (i / (data.length - 1)) * innerW);
  const y = (v: number) => PAD.top + innerH - ((v - yMin) / (yMax - yMin || 1)) * innerH;

  const line = data.map((d, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(d.rating)}`).join(' ');
  const area = `${line} L${x(data.length - 1)},${y(yMin)} L${x(0)},${y(yMin)} Z`;

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const i = Math.round((px / rect.width) * (data.length - 1));
    setHover(Math.max(0, Math.min(data.length - 1, i)));
  };

  const last = data[data.length - 1];
  // Show a handful of date labels at most
  const labelEvery = Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor(innerW / 70))));

  return (
    <ChartFrame ref={ref}>
      <svg width={width} height={HEIGHT} role="img" aria-label={`Графік рейтингу, зараз ${last.rating}`}>
        {ticks.map(t => (
          <g key={t}>
            <line x1={PAD.left} x2={PAD.left + innerW} y1={y(t)} y2={y(t)} stroke={C.grid} strokeWidth={1} />
            <text x={PAD.left - 8} y={y(t)} dy="0.32em" textAnchor="end" fontSize={11} fill={C.axisText}>
              {t}
            </text>
          </g>
        ))}
        {data.map((d, i) =>
          i > 0 && (i - 1) % labelEvery === 0 ? (
            <text key={d.gameDayId} x={x(i)} y={HEIGHT - 6} textAnchor="middle" fontSize={11} fill={C.axisText}>
              {shortDate(d.date)}
            </text>
          ) : null
        )}

        <path d={area} fill={C.line} opacity={0.1} />
        <path d={line} fill="none" stroke={C.line} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />

        {/* End-point marker + direct label */}
        <circle cx={x(data.length - 1)} cy={y(last.rating)} r={5} fill={C.line} stroke={C.surface} strokeWidth={2} />
        <text x={x(data.length - 1) + 10} y={y(last.rating)} dy="0.32em" fontSize={12} fontWeight={700} fill="#fffce1">
          {last.rating}
        </text>

        {hover !== null && (
          <g pointerEvents="none">
            <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={PAD.top + innerH} stroke={C.axisText} strokeWidth={1} />
            <circle cx={x(hover)} cy={y(data[hover].rating)} r={5} fill={C.line} stroke={C.surface} strokeWidth={2} />
          </g>
        )}

        <rect
          x={PAD.left}
          y={PAD.top}
          width={innerW}
          height={innerH}
          fill="transparent"
          onPointerMove={onMove}
          onPointerDown={onMove}
          onPointerLeave={() => setHover(null)}
        />
      </svg>

      {hover !== null && (
        <ChartTooltip $x={x(hover)} $y={y(data[hover].rating)} $flip={x(hover) > width * 0.6}>
          <div className="muted">{hover === 0 ? 'Старт' : shortDate(data[hover].date)}</div>
          <div>
            <strong>{data[hover].rating}</strong>
            {hover > 0 && (
              <span className="muted">
                {' '}
                ({data[hover].rating - data[hover - 1].rating >= 0 ? '+' : ''}
                {data[hover].rating - data[hover - 1].rating})
              </span>
            )}
          </div>
        </ChartTooltip>
      )}
    </ChartFrame>
  );
};

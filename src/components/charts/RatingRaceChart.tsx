import React, { useMemo, useState } from 'react';
import styled from 'styled-components';
import { EloResult, ELO_START } from '@/lib/elo';
import { CHART_COLORS as C, niceTicks, shortDate, useContainerWidth } from './chartUtils';
import { ChartFrame, ChartTooltip } from './ChartTooltip';

const HEIGHT = 230;
const PAD = { top: 14, right: 96, bottom: 26, left: 40 };

/** "Андрій Бик" -> "Андрій Б." so namesakes stay distinct */
const shortName = (name: string) => {
  const [first, second] = name.split(' ');
  return second ? `${first} ${second[0]}.` : first;
};

const Legend = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;

  button {
    font: inherit;
    font-size: 12px;
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: transparent;
    color: ${({ theme }) => theme.colors.text.secondary};
    cursor: pointer;
  }
  button[aria-pressed='true'] {
    color: ${({ theme }) => theme.colors.text.primary};
    border-color: ${({ theme }) => theme.colors.text.primary};
  }
`;

interface Props {
  elo: EloResult;
  playerIds: string[];
  playerName: (id: string) => string;
}

/** Rating of the top players across game days. One hue; the focused line is bright. */
export const RatingRaceChart: React.FC<Props> = ({ elo, playerIds, playerName }) => {
  const { ref, width } = useContainerWidth<HTMLDivElement>();
  const [focus, setFocus] = useState<string | null>(null);
  const [hover, setHover] = useState<number | null>(null);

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

  if (dates.length < 2) return null;

  const all = series.flatMap(s => s.values.filter((v): v is number => v !== null));
  const ticks = niceTicks(Math.min(ELO_START, ...all), Math.max(...all));
  const yMin = ticks[0];
  const yMax = ticks[ticks.length - 1];
  const innerW = Math.max(width - PAD.left - PAD.right, 10);
  const innerH = HEIGHT - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (i / (dates.length - 1)) * innerW;
  const y = (v: number) => PAD.top + innerH - ((v - yMin) / (yMax - yMin || 1)) * innerH;
  const labelEvery = Math.max(1, Math.ceil(dates.length / Math.max(2, Math.floor(innerW / 70))));

  const path = (values: (number | null)[]) =>
    values
      .map((v, i) => (v === null ? null : `${values.slice(0, i).some(p => p !== null) ? 'L' : 'M'}${x(i)},${y(v)}`))
      .filter(Boolean)
      .join(' ');

  // End labels: spread apart so names never overlap
  const ends = series
    .map(s => ({ id: s.id, v: s.values[s.values.length - 1] ?? ELO_START }))
    .sort((a, b) => b.v - a.v)
    .map(e => ({ ...e, ly: y(e.v) }));
  for (let i = 1; i < ends.length; i++) ends[i].ly = Math.max(ends[i].ly, ends[i - 1].ly + 14);

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - rect.left) / rect.width) * (dates.length - 1));
    setHover(Math.max(0, Math.min(dates.length - 1, i)));
  };

  const isDim = (id: string) => focus !== null && focus !== id;
  const hoverRows =
    hover === null
      ? []
      : series
          .map(s => ({ id: s.id, v: s.values[hover] }))
          .filter((r): r is { id: string; v: number } => r.v !== null)
          .sort((a, b) => b.v - a.v);

  return (
    <>
      <Legend role="group" aria-label="Виділити гравця">
        {playerIds.map(id => (
          <button key={id} type="button" aria-pressed={focus === id} onClick={() => setFocus(focus === id ? null : id)}>
            {playerName(id)}
          </button>
        ))}
      </Legend>
      <ChartFrame ref={ref}>
        <svg width={width} height={HEIGHT} role="img" aria-label="Рейтинг лідерів по ігрових днях">
          {ticks.map(t => (
            <g key={t}>
              <line x1={PAD.left} x2={PAD.left + innerW} y1={y(t)} y2={y(t)} stroke={C.grid} strokeWidth={1} />
              <text x={PAD.left - 8} y={y(t)} dy="0.32em" textAnchor="end" fontSize={11} fill={C.axisText}>
                {t}
              </text>
            </g>
          ))}
          {dates.map((d, i) =>
            i % labelEvery === 0 ? (
              <text key={d} x={x(i)} y={HEIGHT - 6} textAnchor="middle" fontSize={11} fill={C.axisText}>
                {shortDate(d)}
              </text>
            ) : null
          )}

          {series.map(s => (
            <path
              key={s.id}
              d={path(s.values)}
              fill="none"
              stroke={C.line}
              strokeWidth={focus === s.id ? 2.5 : 2}
              strokeOpacity={isDim(s.id) ? 0.15 : focus === s.id ? 1 : 0.55}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}

          {ends.map(e => (
            <g key={e.id} opacity={isDim(e.id) ? 0.3 : 1}>
              <circle cx={x(dates.length - 1)} cy={y(e.v)} r={4} fill={C.line} stroke={C.surface} strokeWidth={2} />
              <text x={x(dates.length - 1) + 10} y={e.ly} dy="0.32em" fontSize={11} fill="#c9c7b4">
                {shortName(playerName(e.id))} <tspan fontWeight={700} fill="#fffce1">{e.v}</tspan>
              </text>
            </g>
          ))}

          {hover !== null && (
            <line
              x1={x(hover)}
              x2={x(hover)}
              y1={PAD.top}
              y2={PAD.top + innerH}
              stroke={C.axisText}
              strokeWidth={1}
              pointerEvents="none"
            />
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
        {hover !== null && hoverRows.length > 0 && (
          <ChartTooltip $x={x(hover)} $y={PAD.top + innerH / 2} $flip={x(hover) > width * 0.55}>
            <div className="muted">{shortDate(dates[hover])}</div>
            {hoverRows.map(r => (
              <div key={r.id}>
                {playerName(r.id)} <strong>{r.v}</strong>
              </div>
            ))}
          </ChartTooltip>
        )}
      </ChartFrame>
    </>
  );
};

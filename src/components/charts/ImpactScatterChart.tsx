import React, { useState } from 'react';
import { PlayerStats } from '@/types';
import { CHART_COLORS as C, useContainerWidth } from './chartUtils';
import { ChartFrame, ChartTooltip } from './ChartTooltip';

const HEIGHT = 260;
const PAD = { top: 24, right: 16, bottom: 36, left: 44 };

const ticksFor = (max: number, step: number) => {
  const out: number[] = [];
  for (let v = 0; v <= max + 1e-9; v += step) out.push(Math.round(v * 100) / 100);
  return out;
};

/**
 * Goals per match (x) against points per match (y): top-right is "scores and wins",
 * bottom-right "scores but the team loses", top-left "wins without scoring".
 */
export const ImpactScatterChart: React.FC<{ stats: PlayerStats[] }> = ({ stats }) => {
  const { ref, width } = useContainerWidth<HTMLDivElement>();
  const [hover, setHover] = useState<string | null>(null);
  if (stats.length < 2) return null;

  const xMaxRaw = Math.max(0.5, ...stats.map(s => s.goalsPerMatch));
  const xStep = xMaxRaw > 1.5 ? 0.5 : 0.25;
  const xMax = Math.ceil(xMaxRaw / xStep) * xStep;
  const yMax = Math.min(3, Math.max(1.5, Math.ceil((Math.max(...stats.map(p => p.pointsPerMatch)) + 0.2) * 2) / 2));
  const innerW = Math.max(width - PAD.left - PAD.right, 10);
  const innerH = HEIGHT - PAD.top - PAD.bottom;
  const x = (v: number) => PAD.left + (v / xMax) * innerW;
  const y = (v: number) => PAD.top + innerH - (v / yMax) * innerH;

  const avgX = stats.reduce((s, p) => s + p.goalsPerMatch, 0) / stats.length;
  const avgY = stats.reduce((s, p) => s + p.pointsPerMatch, 0) / stats.length;

  // Direct labels only for the standouts: best on each axis
  const labelled = new Set(
    [
      ...[...stats].sort((a, b) => b.pointsPerMatch - a.pointsPerMatch).slice(0, 2),
      ...[...stats].sort((a, b) => b.goalsPerMatch - a.goalsPerMatch).slice(0, 2),
    ].map(s => s.playerId)
  );
  // Drop a label that would collide with one already placed (the tooltip still names it)
  const placed: { x: number; y: number }[] = [];
  [...stats]
    .filter(st => labelled.has(st.playerId))
    .sort((a, b) => b.pointsPerMatch - a.pointsPerMatch)
    .forEach(st => {
      const px = x(st.goalsPerMatch);
      const py = y(st.pointsPerMatch);
      if (placed.some(p => Math.abs(p.y - py) < 14 && Math.abs(p.x - px) < 70)) labelled.delete(st.playerId);
      else placed.push({ x: px, y: py });
    });
  const hovered = stats.find(s => s.playerId === hover);
  const first = (name: string) => {
    const [a, b] = name.split(' ');
    return b ? `${a} ${b[0]}.` : a;
  };

  return (
    <ChartFrame ref={ref}>
      <svg width={width} height={HEIGHT} role="img" aria-label="Голи за матч проти очок за матч">
        {ticksFor(yMax, 0.5).map(t => (
          <g key={`y${t}`}>
            <line x1={PAD.left} x2={PAD.left + innerW} y1={y(t)} y2={y(t)} stroke={C.grid} strokeWidth={1} />
            <text x={PAD.left - 8} y={y(t)} dy="0.32em" textAnchor="end" fontSize={11} fill={C.axisText}>
              {t}
            </text>
          </g>
        ))}
        {ticksFor(xMax, xStep).map(t => (
          <text key={`x${t}`} x={x(t)} y={PAD.top + innerH + 16} textAnchor="middle" fontSize={11} fill={C.axisText}>
            {t}
          </text>
        ))}
        <text x={PAD.left + innerW} y={HEIGHT - 2} textAnchor="end" fontSize={11} fill={C.axisText}>
          голів за матч →
        </text>
        <text x={PAD.left} y={PAD.top - 12} fontSize={11} fill={C.axisText}>
          ↑ очок за матч
        </text>

        {/* league averages */}
        <line x1={x(avgX)} x2={x(avgX)} y1={PAD.top} y2={PAD.top + innerH} stroke={C.axisText} strokeDasharray="3 4" strokeWidth={1} />
        <line x1={PAD.left} x2={PAD.left + innerW} y1={y(avgY)} y2={y(avgY)} stroke={C.axisText} strokeDasharray="3 4" strokeWidth={1} />
        {width > 500 && (
          <text x={PAD.left + 4} y={y(avgY) - 6} fontSize={10} fill={C.axisText}>
            середнє ліги
          </text>
        )}

        {stats.map(s => {
          const cx = x(s.goalsPerMatch);
          const cy = y(s.pointsPerMatch);
          const active = hover === s.playerId;
          return (
            <g key={s.playerId}>
              <circle cx={cx} cy={cy} r={active ? 7 : 5} fill={C.line} fillOpacity={hover && !active ? 0.35 : 0.9} stroke={C.surface} strokeWidth={2} />
              {labelled.has(s.playerId) && !active && (
                <text
                  x={cx > width * 0.7 ? cx - 9 : cx + 9}
                  y={cy}
                  dy="0.32em"
                  textAnchor={cx > width * 0.7 ? 'end' : 'start'}
                  fontSize={11}
                  fill="#c9c7b4"
                  pointerEvents="none"
                >
                  {first(s.playerName)}
                </text>
              )}
              {/* hit target bigger than the mark */}
              <circle
                cx={cx}
                cy={cy}
                r={14}
                fill="transparent"
                onPointerEnter={() => setHover(s.playerId)}
                onPointerDown={() => setHover(s.playerId)}
                onPointerLeave={() => setHover(null)}
              />
            </g>
          );
        })}
      </svg>
      {hovered && (
        <ChartTooltip $x={x(hovered.goalsPerMatch)} $y={y(hovered.pointsPerMatch)} $flip={x(hovered.goalsPerMatch) > width * 0.6}>
          <div><strong>{hovered.playerName}</strong></div>
          <div className="muted">
            {hovered.goalsPerMatch.toFixed(2)} гол/матч · {hovered.pointsPerMatch.toFixed(2)} оч/матч
          </div>
          <div className="muted">{hovered.totalMatches} матчів</div>
        </ChartTooltip>
      )}
    </ChartFrame>
  );
};

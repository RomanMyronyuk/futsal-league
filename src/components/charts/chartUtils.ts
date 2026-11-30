import { useEffect, useRef, useState } from 'react';

/** Validated against the dark surface (#191919) with the dataviz palette validator. */
export const CHART_COLORS = {
  line: '#fffce1',
  goals: '#fffce1',
  assists: '#c9c7b4',
  grid: '#42433d',
  axisText: '#8a8a7c',
  surface: '#191919',
};

/** Tracks the rendered width of a container so SVG charts stay crisp at any size. */
export const useContainerWidth = <T extends HTMLElement>(fallback = 600) => {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(fallback);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    setWidth(el.clientWidth || fallback);
    const observer = new ResizeObserver(entries => {
      const w = entries[0]?.contentRect.width;
      if (w) setWidth(w);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [fallback]);
  return { ref, width };
};

/** Clean, rounded axis ticks covering [min, max]. */
export const niceTicks = (min: number, max: number, count = 4): number[] => {
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const rawStep = (max - min) / count;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const step = [1, 2, 5, 10].map(m => m * magnitude).find(s => s >= rawStep) ?? rawStep;
  const ticks: number[] = [];
  for (let v = Math.floor(min / step) * step; v <= max + 1e-9; v += step) ticks.push(Math.round(v));
  if (ticks[ticks.length - 1] < max) ticks.push(ticks[ticks.length - 1] + step);
  return ticks;
};

export const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString('uk-UA', { day: 'numeric', month: 'short' });

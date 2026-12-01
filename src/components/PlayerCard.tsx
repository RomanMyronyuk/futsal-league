// Collectible player card (gold / silver / bronze by overall rating).
import React, { useEffect, useRef } from 'react';
import styled, { css } from 'styled-components';
import { CardTier, PlayerCardData } from '@/lib/playerCard';
import { CARD_OUTLINE, CARD_STOP_AT, CARD_TIERS } from '@/lib/cardTiers';

const TIERS = Object.fromEntries(
  (Object.keys(CARD_TIERS) as CardTier[]).map(tier => {
    const t = CARD_TIERS[tier];
    const stops = t.stops.map((c, i) => `${c} ${CARD_STOP_AT[i] * 100}%`).join(', ');
    return [tier, { ...t, bg: `linear-gradient(155deg, ${stops})` }];
  })
) as Record<CardTier, (typeof CARD_TIERS)[CardTier] & { bg: string }>;

// Shield outline: notched shoulders at the top, pointed bottom
const SHAPE = `polygon(${CARD_OUTLINE.map(([x, y]) => `${x * 100}% ${y * 100}%`).join(', ')})`;

const TILT_MAX = 14; // degrees
const HOVER_SCALE = 1.04;

// Perspective + drop shadow that moves against the tilt
const Outer = styled.div`
  width: 240px;
  flex-shrink: 0;
  perspective: 900px;
`;

// Rotated by the pointer. Custom properties (set from JS every frame):
// --rx/--ry tilt in deg, --px/--py light position in %, --hyp 0..1 distance from centre, --s scale
const Tilt = styled.div`
  --rx: 0deg;
  --ry: 0deg;
  --px: 50%;
  --py: 50%;
  --hyp: 0;
  --s: 1;
  transform: rotateX(var(--rx)) rotateY(var(--ry)) scale(var(--s));
  transform-style: preserve-3d;
  will-change: transform;
  touch-action: pan-y; /* vertical swipes still scroll the page */
  filter: drop-shadow(calc(var(--ry) * -0.8) calc(14px + var(--rx) * 0.8) 26px rgba(0, 0, 0, 0.5));
  cursor: grab;
`;

const Shape = styled.div<{ $tier: CardTier }>`
  position: relative;
  aspect-ratio: 0.72;
  clip-path: ${SHAPE};
  background: ${({ $tier }) => TIERS[$tier].bg};
  color: ${({ $tier }) => TIERS[$tier].ink};
  font-family: ${({ theme }) => theme.typography.heading};
  overflow: hidden;

  /* faint diagonal pitch stripes */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(125deg, transparent 0 22px, ${({ $tier }) => TIERS[$tier].soft} 22px 24px);
    opacity: 0.6;
  }
`;

// Holographic layers drawn over the whole card, like a real foil print
const Layer = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
`;

/** Rainbow foil bands that slide with the light */
const Foil = styled(Layer)<{ $tier: CardTier }>`
  background-image: repeating-linear-gradient(
    115deg,
    hsl(0, 85%, 62%) 0%,
    hsl(45, 90%, 60%) 7%,
    hsl(110, 70%, 58%) 14%,
    hsl(185, 80%, 58%) 21%,
    hsl(240, 75%, 66%) 28%,
    hsl(300, 75%, 64%) 35%,
    hsl(360, 85%, 62%) 42%
  );
  background-size: 260% 260%;
  background-position: var(--px) var(--py);
  mix-blend-mode: color-dodge;
  filter: brightness(0.8) contrast(1.3) saturate(1.4);
  /* the rainbow shows where the light hits, the metal stays visible elsewhere */
  mask-image: radial-gradient(farthest-corner circle at var(--px) var(--py), #000 0%, rgba(0, 0, 0, 0.35) 45%, transparent 80%);
  -webkit-mask-image: radial-gradient(farthest-corner circle at var(--px) var(--py), #000 0%, rgba(0, 0, 0, 0.35) 45%, transparent 80%);
  opacity: calc(${({ $tier }) => ($tier === 'gold' ? 0.6 : $tier === 'silver' ? 0.66 : 0.52)} + var(--hyp) * 0.35);
`;

/** Glitter: two dot grids moving at different speeds (parallax sparkle) */
const Sparkle = styled(Layer)`
  background-image:
    radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9) 0 0.6px, transparent 1.2px),
    radial-gradient(circle at 70% 60%, rgba(255, 255, 255, 0.75) 0 0.5px, transparent 1px);
  background-size:
    9px 11px,
    13px 7px;
  background-position:
    calc(var(--px) * 0.4) calc(var(--py) * 0.4),
    calc(var(--px) * -0.25) calc(var(--py) * -0.25);
  mix-blend-mode: color-dodge;
  mask-image: radial-gradient(circle at var(--px) var(--py), #000 0%, transparent 55%);
  -webkit-mask-image: radial-gradient(circle at var(--px) var(--py), #000 0%, transparent 55%);
  opacity: calc(0.4 + var(--hyp) * 0.6);
`;

/** Specular glare that follows the light */
const Glare = styled(Layer)`
  background: radial-gradient(
    farthest-corner circle at var(--px) var(--py),
    rgba(255, 255, 255, 0.7) 0%,
    rgba(255, 255, 255, 0.18) 28%,
    rgba(0, 0, 0, 0.18) 90%
  );
  mix-blend-mode: overlay;
  opacity: calc(0.45 + var(--hyp) * 0.4);
`;

const Inner = styled.div`
  position: absolute;
  inset: 0;
  padding: 15% 11% 0;
  display: flex;
  flex-direction: column;
`;

const Top = styled.div`
  display: flex;
  position: relative;
  height: 47%;
`;

const Side = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 30%;
  z-index: 1;

  .ovr {
    font-size: 46px;
    font-weight: 700;
    font-style: italic;
    line-height: 0.9;
    letter-spacing: -0.03em;
  }
  .pos {
    font-size: 17px;
    font-weight: 600;
    letter-spacing: 0.04em;
    margin-top: 2px;
  }
  .rule {
    width: 60%;
    height: 1px;
    background: currentColor;
    opacity: 0.35;
    margin: 7px 0;
  }
`;

const Bib = styled.span<{ $color: string }>`
  width: 30px;
  height: 20px;
  border-radius: 4px;
  background: ${({ $color }) => $color};
  box-shadow: inset 0 0 0 1.5px rgba(0, 0, 0, 0.25);
`;

const Crest = styled.span`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid currentColor;
  display: grid;
  place-items: center;
  font-size: 11px;
  font-weight: 800;
  font-style: italic;
  letter-spacing: -0.04em;
`;

const Portrait = styled.div`
  position: absolute;
  right: -6%;
  bottom: 0;
  width: 78%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;

  svg {
    width: 100%;
    height: 100%;
    opacity: 0.28;
  }
  .initials {
    position: absolute;
    bottom: 30%;
    font-size: 30px;
    font-weight: 700;
    font-style: italic;
    opacity: 0.55;
    text-transform: uppercase;
  }
`;

const Name = styled.div`
  text-align: center;
  font-size: 21px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.01em;
  padding: 7px 0 5px;
  border-bottom: 1px solid currentColor;
  border-color: rgba(0, 0, 0, 0.2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Attrs = styled.div`
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  column-gap: 12px;
  padding-top: 8px;

  .col {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .sep {
    background: currentColor;
    opacity: 0.25;
  }
  .attr {
    display: flex;
    gap: 7px;
    align-items: baseline;
    font-size: 17px;
    line-height: 1.25;
    cursor: default;
  }
  .attr b {
    font-weight: 700;
    min-width: 22px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .attr span {
    font-weight: 500;
  }
`;

const Foot = styled.div`
  margin-top: auto;
  margin-bottom: 15%;
  display: flex;
  justify-content: center;
  opacity: 0.55;
`;

const Note = styled.div<{ $muted?: boolean }>`
  text-align: center;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-top: 10px;
  ${({ $muted }) =>
    $muted &&
    css`
      font-style: italic;
    `}
`;

const Silhouette = () => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <circle cx="50" cy="34" r="17" fill="currentColor" />
    <path d="M14 100 C14 70 30 58 50 58 C70 58 86 70 86 100 Z" fill="currentColor" />
  </svg>
);

const Ball = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5l3.5 2.5-1.3 4h-4.4l-1.3-4z" fill="currentColor" />
  </svg>
);

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map(n => n[0])
    .join('')
    .slice(0, 2);

/**
 * Pointer-driven tilt with a soft spring, plus a slow idle drift when nobody is touching the
 * card (that is what phones see). Writes CSS custom properties directly: no React re-renders.
 */
const useHoloTilt = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const set = (x: number, y: number, s: number) => {
      const dx = x - 0.5;
      const dy = y - 0.5;
      el.style.setProperty('--ry', `${(dx * 2 * TILT_MAX).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-dy * 2 * TILT_MAX).toFixed(2)}deg`);
      el.style.setProperty('--px', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--py', `${(y * 100).toFixed(1)}%`);
      el.style.setProperty('--hyp', Math.min(1, Math.hypot(dx, dy) * 2).toFixed(3));
      el.style.setProperty('--s', s.toFixed(3));
    };
    if (reduced) {
      // Still shows the foil, lit from the top left, without motion
      set(0.35, 0.3, 1);
      return;
    }

    const cur = { x: 0.5, y: 0.5, s: 1 };
    const target = { x: 0.5, y: 0.5 };
    let active = false;
    let visible = true;
    let frame = 0;
    const t0 = performance.now();

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!visible) return;
      if (!active) {
        const t = (now - t0) / 1000;
        target.x = 0.5 + 0.2 * Math.sin(t * 0.7);
        target.y = 0.5 + 0.14 * Math.cos(t * 0.53);
      }
      const k = active ? 0.16 : 0.05;
      cur.x += (target.x - cur.x) * k;
      cur.y += (target.y - cur.y) * k;
      cur.s += ((active ? HOVER_SCALE : 1) - cur.s) * 0.12;
      set(cur.x, cur.y, cur.s);
    };
    frame = requestAnimationFrame(tick);

    const point = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      target.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      active = true;
    };
    const leave = () => {
      active = false;
    };
    el.addEventListener('pointermove', point);
    el.addEventListener('pointerdown', point);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointercancel', leave);
    // a tap or drag on a touch screen ends when the finger lifts
    const up = (e: PointerEvent) => e.pointerType !== 'mouse' && leave();
    el.addEventListener('pointerup', up);

    // Pause the loop while the card is off screen
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      el.removeEventListener('pointermove', point);
      el.removeEventListener('pointerdown', point);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('pointercancel', leave);
      el.removeEventListener('pointerup', up);
    };
  }, []);

  return ref;
};

interface Props {
  name: string;
  card: PlayerCardData;
  /** Colour of the team the player plays for most often */
  teamColor?: string;
}

export const PlayerCard: React.FC<Props> = ({ name, card, teamColor }) => {
  const tiltRef = useHoloTilt();
  const left = card.attributes.slice(0, 3);
  const right = card.attributes.slice(3);
  const attr = (a: PlayerCardData['attributes'][number]) => (
    <div className="attr" key={a.key} title={`${a.label}: ${a.detail}`}>
      <b>{a.value}</b>
      <span>{a.short}</span>
    </div>
  );
  // Surname first on the card if it fits better; keep the name as entered
  const display = name.length > 16 ? name.split(' ').slice(-1)[0] : name;

  return (
    <Outer>
      <Tilt ref={tiltRef}>
        <Shape
          $tier={card.tier}
          role="img"
          aria-label={`${TIERS[card.tier].label} ${name}: загальний ${card.overall}, ${card.position.label}. ${card.attributes
            .map(a => `${a.label} ${a.value}`)
            .join(', ')}`}
        >
          <Inner>
            <Top>
              <Side>
                <div className="ovr">{card.overall}</div>
                <div className="pos" title={card.position.label}>
                  {card.position.short}
                </div>
                <div className="rule" />
                {teamColor ? <Bib $color={teamColor} title="Найчастіша команда" /> : <Crest>FL</Crest>}
                <div className="rule" />
                <Crest title="Futsal League">FL</Crest>
              </Side>
              <Portrait>
                <Silhouette />
                <span className="initials">{initials(name)}</span>
              </Portrait>
            </Top>
            <Name title={name}>{display}</Name>
            <Attrs>
              <div className="col">{left.map(attr)}</div>
              <div className="sep" />
              <div className="col">{right.map(attr)}</div>
            </Attrs>
            <Foot>
              <Ball />
            </Foot>
          </Inner>
          <Foil $tier={card.tier} />
          <Sparkle />
          <Glare />
        </Shape>
      </Tilt>
      {card.provisional && <Note $muted>Мало матчів — показники ще калібруються</Note>}
    </Outer>
  );
};

// Collectible player card (gold / silver / bronze by overall rating).
import React from 'react';
import styled, { css, keyframes } from 'styled-components';
import { CardTier, PlayerCardData } from '@/lib/playerCard';

const TIERS: Record<CardTier, { bg: string; ink: string; soft: string; label: string }> = {
  gold: {
    bg: 'linear-gradient(155deg, #fbeeb8 0%, #e8c86e 28%, #f7e3a0 46%, #caa24a 70%, #f0d88f 100%)',
    ink: '#3a2a0c',
    soft: 'rgba(58, 42, 12, 0.14)',
    label: 'Золота картка',
  },
  silver: {
    bg: 'linear-gradient(155deg, #f4f6f8 0%, #c9cfd6 30%, #eef1f4 48%, #a3abb4 72%, #dde2e7 100%)',
    ink: '#23272c',
    soft: 'rgba(35, 39, 44, 0.12)',
    label: 'Срібна картка',
  },
  bronze: {
    bg: 'linear-gradient(155deg, #f1cfa8 0%, #c98a55 30%, #e8b98a 48%, #9c5f33 72%, #d9a273 100%)',
    ink: '#36200f',
    soft: 'rgba(54, 32, 15, 0.14)',
    label: 'Бронзова картка',
  },
};

// Shield outline: notched shoulders at the top, pointed bottom
const SHAPE =
  'polygon(0 9%, 7% 9%, 12% 3.5%, 33% 3.5%, 38% 0, 62% 0, 67% 3.5%, 88% 3.5%, 93% 9%, 100% 9%, 100% 87%, 50% 100%, 0 87%)';

const shine = keyframes`
  from { transform: translateX(-120%) rotate(25deg); }
  to { transform: translateX(420%) rotate(25deg); }
`;

const Outer = styled.div`
  width: 240px;
  flex-shrink: 0;
  filter: drop-shadow(0 14px 28px rgba(0, 0, 0, 0.45));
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
    background: repeating-linear-gradient(
      125deg,
      transparent 0 22px,
      ${({ $tier }) => TIERS[$tier].soft} 22px 24px
    );
    opacity: 0.6;
  }

  /* one slow light sweep */
  &::after {
    content: '';
    position: absolute;
    top: -20%;
    left: 0;
    width: 35%;
    height: 140%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent);
    animation: ${shine} 1.6s ease-out 0.3s 1 both;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      display: none;
    }
  }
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
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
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

interface Props {
  name: string;
  card: PlayerCardData;
  /** Colour of the team the player plays for most often */
  teamColor?: string;
}

export const PlayerCard: React.FC<Props> = ({ name, card, teamColor }) => {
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
      </Shape>
      <Note $muted={card.provisional}>
        {card.provisional ? 'Мало матчів — показники ще калібруються' : `${card.position.label} · відносно гравців ліги`}
      </Note>
    </Outer>
  );
};

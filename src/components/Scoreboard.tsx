// Scoreboard building blocks from the design system.
import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { GameDay, Match, Team } from '@/types';
import { computeTeamDayStats } from '@/lib/stats';
import { isPredictable } from '@/lib/predictions';

const CREAM = '#fffce1';
const DUST = '#8a8a7c';
const LINE = '#42433d';

const hexToRgba = (hex: string, alpha: number) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

export const fmtMatchTime = (timestamp: number) =>
  new Date(timestamp).toLocaleString('uk-UA', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

export const fmtDayTitle = (iso: string) => new Date(iso).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' });

export const fmtDaySub = (iso: string) => {
  const d = new Date(iso);
  const weekday = d.toLocaleDateString('uk-UA', { weekday: 'long' });
  return `${weekday[0].toUpperCase()}${weekday.slice(1)}, ${d.getFullYear()}`;
};

const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};
export const matchesWord = (n: number) => plural(n, 'матч', 'матчі', 'матчів');
export const playersWord = (n: number) => plural(n, 'гравець', 'гравці', 'гравців');
export const daysWord = (n: number) => plural(n, 'ігровий день', 'ігрові дні', 'ігрових днів');

// --- team label ------------------------------------------------------------------

const Dot = styled.span<{ $color: string; $size?: number }>`
  width: ${({ $size = 10 }) => $size}px;
  height: ${({ $size = 10 }) => $size}px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  flex-shrink: 0;
`;

/** Team label on dark: dot + name in the team colour (muted when it lost). */
export const TeamLabel: React.FC<{ team?: Team; muted?: boolean; reverse?: boolean; size?: number }> = ({
  team,
  muted,
  reverse,
  size = 17,
}) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: reverse ? 'flex-end' : 'flex-start',
      gap: 8,
      fontSize: size,
      color: muted ? DUST : team?.color ?? CREAM,
      minWidth: 0,
    }}
  >
    {reverse && <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{team?.name ?? '?'}</span>}
    <Dot $color={team?.color ?? DUST} $size={size < 20 ? 10 : 12} />
    {!reverse && <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{team?.name ?? '?'}</span>}
  </span>
);

/** Score in scoreboard type: winner cream, loser dust. size 0 = inherit from parent. */
export const Score: React.FC<{ a: number; b: number; size: number }> = ({ a, b, size }) => (
  <span
    style={{
      fontSize: size || 'inherit',
      fontWeight: 600,
      fontStyle: 'italic',
      letterSpacing: '-0.02em',
      lineHeight: 1,
      fontVariantNumeric: 'tabular-nums',
      whiteSpace: 'nowrap',
    }}
  >
    <span style={{ color: a < b ? DUST : CREAM }}>{a}</span>
    <span style={{ color: LINE, padding: '0 6px' }}>:</span>
    <span style={{ color: b < a ? DUST : CREAM }}>{b}</span>
  </span>
);

// --- hero match --------------------------------------------------------------------

const Hero = styled(Link)<{ $c1: string; $c2: string }>`
  text-decoration: none;
  color: ${CREAM};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 24px;
  padding: 40px 32px;
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 1px solid #2a2b27;
  background: linear-gradient(
    110deg,
    ${({ $c1 }) => hexToRgba($c1, 0.32)} 0%,
    #191919 42%,
    #191919 58%,
    ${({ $c2 }) => hexToRgba($c2, 0.32)} 100%
  );

  @media (max-width: 600px) {
    gap: 8px;
    padding: 28px 16px;
  }
`;

const HeroTeam = styled.span`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  min-width: 0;

  .name {
    font-size: 24px;
    font-weight: 600;
    font-style: italic;
    text-transform: uppercase;
    letter-spacing: 0.01em;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (max-width: 600px) {
    .name {
      font-size: 15px;
    }
  }
`;

const Disc = styled.span<{ $color: string }>`
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  font-weight: 600;
  font-style: italic;
  color: #0e100f;
  outline: 4px solid rgba(255, 252, 225, 0.08);
  outline-offset: 4px;

  @media (max-width: 600px) {
    width: 56px;
    height: 56px;
    font-size: 24px;
  }
`;

const HeroCenter = styled.span`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;

  .tag {
    font-size: 12px;
    font-weight: 600;
    color: #0e100f;
    background: #abff84;
    padding: 4px 10px;
    border-radius: 9999px;
    white-space: nowrap;
  }
  .when {
    font-size: 14px;
    color: ${DUST};
    text-align: center;
  }
  .score {
    font-size: 104px;
  }

  @media (max-width: 600px) {
    .score {
      font-size: 56px;
    }
  }
`;

export const HeroMatch: React.FC<{
  match: Match;
  team1?: Team;
  team2?: Team;
  to: string;
  tag?: string;
  caption?: string;
}> = ({ match, team1, team2, to, tag = 'Останній матч', caption }) => {
  const c1 = team1?.color ?? DUST;
  const c2 = team2?.color ?? DUST;
  return (
    <Hero
      to={to}
      $c1={c1}
      $c2={c2}
      aria-label={`${tag}: ${team1?.name ?? '?'} ${match.score1}, ${team2?.name ?? '?'} ${match.score2}`}
    >
      <HeroTeam>
        <Disc $color={c1} aria-hidden="true">
          {team1?.name?.[0] ?? '?'}
        </Disc>
        <span className="name">{team1?.name ?? '?'}</span>
      </HeroTeam>
      <HeroCenter>
        <span className="tag">{tag}</span>
        <span className="score">
          <Score a={match.score1} b={match.score2} size={0} />
        </span>
        <span className="when">{caption ?? fmtMatchTime(match.timestamp)}</span>
      </HeroCenter>
      <HeroTeam>
        <Disc $color={c2} aria-hidden="true">
          {team2?.name?.[0] ?? '?'}
        </Disc>
        <span className="name">{team2?.name ?? '?'}</span>
      </HeroTeam>
    </Hero>
  );
};

// --- match row ---------------------------------------------------------------------

const Row = styled.div<{ $clickable: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 1px solid ${LINE};
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};

  .line {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 120px minmax(0, 1fr);
    align-items: center;
    gap: 8px;
  }
  .score {
    text-align: center;
  }
  .when {
    font-size: 14px;
    color: ${DUST};
    text-align: center;
  }

  @media (min-width: 768px) {
    .line {
      grid-template-columns: minmax(0, 1fr) 180px minmax(0, 1fr);
    }
  }
`;

/** One match: winner bright, loser muted, draw both bright. */
export const MatchRow: React.FC<{
  match: Match;
  team1?: Team;
  team2?: Team;
  caption?: React.ReactNode;
  onClick?: () => void;
  children?: React.ReactNode;
}> = ({ match, team1, team2, caption, onClick, children }) => (
  <Row $clickable={!!onClick} onClick={onClick}>
    <div className="line">
      <TeamLabel team={team1} muted={match.score1 < match.score2} reverse />
      <span className="score">
        <ScoreSized a={match.score1} b={match.score2} />
      </span>
      <TeamLabel team={team2} muted={match.score2 < match.score1} />
    </div>
    {caption && <span className="when">{caption}</span>}
    {children}
  </Row>
);

const ScoreBox = styled.span`
  font-size: 40px;

  @media (min-width: 768px) {
    font-size: 56px;
  }
`;

const ScoreSized: React.FC<{ a: number; b: number }> = ({ a, b }) => (
  <ScoreBox>
    <Score a={a} b={b} size={0} />
  </ScoreBox>
);

export const MatchList = styled.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${LINE};
`;

// --- game day card -----------------------------------------------------------------

const DayCard = styled(Link)`
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background: #191919;
  color: ${CREAM};
  transition: background 0.15s ease;

  &:hover {
    background: #1f201e;
  }

  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
  }
  .title {
    font-size: 33px;
    font-weight: 600;
    letter-spacing: -0.011em;
    line-height: 1.1;
  }
  .sub {
    font-size: 16px;
    color: ${DUST};
    margin-top: 6px;
  }
  .dots {
    display: flex;
    gap: 4px;
    padding-top: 8px;
  }
  .tag {
    font-size: 14px;
    color: ${DUST};
    padding: 6px 12px;
    border: 1px dashed ${LINE};
    border-radius: 8px;
    white-space: nowrap;
  }
  .counters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  @media (max-width: 600px) {
    padding: 20px;

    .title {
      font-size: 28px;
    }
    .sub {
      font-size: 14px;
    }
  }
`;

const CounterPill = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid ${LINE};
  border-radius: 9999px;

  b {
    font-size: 19px;
    font-weight: 600;
  }
  span {
    font-size: 14px;
    color: ${DUST};
  }

  @media (max-width: 600px) {
    padding: 8px 14px;

    b {
      font-size: 17px;
    }
  }
`;

export const CounterChip: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <CounterPill>
    <b>{value}</b>
    <span>{label}</span>
  </CounterPill>
);

export const GameDayCard: React.FC<{ day: GameDay; teams: Team[] }> = ({ day, teams }) => {
  const teamIds = Array.from(
    new Set([...day.playerTeamAssignments.map(pa => pa.teamId), ...day.matches.flatMap(m => [m.team1Id, m.team2Id])])
  );
  // Dots in standings order: the day's winner first (teams that didn't play go last)
  const rank = new Map(computeTeamDayStats(day, teams).map((t, i) => [t.teamId, t.matchesPlayed > 0 ? i : 100 + i]));
  const dayTeams = teams
    .filter(t => teamIds.includes(t.id))
    .sort((a, b) => (rank.get(a.id) ?? 999) - (rank.get(b.id) ?? 999));
  const isTest = /тест/i.test(day.name);
  const live = !!day.liveMatch;
  return (
    <DayCard to={`/game-day/${day.id}`}>
      <div className="head">
        <div>
          <div className="title">{fmtDayTitle(day.date)}</div>
          <div className="sub">{fmtDaySub(day.date)}</div>
        </div>
        {live ? (
          <span className="tag" style={{ borderStyle: 'solid', color: CREAM }}>
            🔴 Наживо
          </span>
        ) : isPredictable(day) ? (
          <span className="tag" style={{ borderStyle: 'solid', color: CREAM }} title="Прогноз можна зробити до кінця 3-го матчу">
            Прогноз відкрито
          </span>
        ) : isTest ? (
          <span className="tag">Тест</span>
        ) : (
          <span className="dots" aria-label={`Місця: ${dayTeams.map(t => t.name).join(', ')}`}>
            {dayTeams.map((t, i) => (
              <Dot key={t.id} $color={t.color} title={`${i + 1}. ${t.name}`} />
            ))}
          </span>
        )}
      </div>
      <div className="counters">
        <CounterChip value={day.matches.length} label={matchesWord(day.matches.length)} />
        <CounterChip value={day.playerTeamAssignments.length} label={playersWord(day.playerTeamAssignments.length)} />
      </div>
    </DayCard>
  );
};

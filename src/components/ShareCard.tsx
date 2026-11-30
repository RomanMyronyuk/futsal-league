import { forwardRef } from 'react';
import styled from 'styled-components';
import { GameDay, Player, Team, TeamDayStats } from '@/types';
import { DayPlayerStats } from '@/lib/stats';
import { ACHIEVEMENTS, AchievementEvent } from '@/lib/achievements';
import { fmtDaySub, fmtDayTitle } from '@/components/Scoreboard';

// 1080x1350 (4:5) — fits Telegram / Instagram feeds; grows taller on very busy days.
export const SHARE_CARD_WIDTH = 1080;
export const SHARE_CARD_HEIGHT = 1350;

const Root = styled.div`
  width: ${SHARE_CARD_WIDTH}px;
  min-height: ${SHARE_CARD_HEIGHT}px;
  padding: 64px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 36px;
  font-family: 'Inter Tight', -apple-system, sans-serif;
  color: #fffce1;
  background:
    radial-gradient(ellipse at 50% -10%, rgba(10, 228, 72, 0.22) 0%, transparent 55%),
    #0e100f;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;

  .brand {
    font-family: 'Inter Tight', sans-serif;
    font-size: 30px;
    font-weight: 800;
    color: #fffce1;
  }
  .title {
    font-style: italic;
    font-family: 'Inter Tight', sans-serif;
    font-size: 60px;
    font-weight: 800;
    line-height: 1.05;
    margin-top: 8px;
  }
  .date {
    font-size: 26px;
    color: #8a8a7c;
    margin-top: 6px;
  }
  .matches {
    text-align: right;
    font-size: 24px;
    color: #8a8a7c;
    b {
      display: block;
      font-family: 'Inter Tight', sans-serif;
      font-size: 56px;
      color: #fffce1;
      line-height: 1;
    }
  }
`;

const Panel = styled.div`
  background: #191919;
  border: 1px solid #42433d;
  border-radius: 28px;
  padding: 28px 32px;
`;

const PanelTitle = styled.div`
  font-size: 22px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #8a8a7c;
  margin-bottom: 16px;
`;

const StandingRow = styled.div<{ $first: boolean }>`
  display: grid;
  grid-template-columns: 48px 1fr 90px 120px 90px;
  align-items: center;
  padding: 12px 0;
  font-size: 30px;
  font-weight: ${({ $first }) => ($first ? 800 : 600)};
  border-top: 1px solid #42433d;

  &:first-of-type {
    border-top: none;
  }

  .num {
    text-align: center;
    color: #8a8a7c;
    font-size: 26px;
  }
  .pts {
    text-align: right;
    font-family: 'Inter Tight', sans-serif;
    font-size: 38px;
  }
`;

const TeamName = styled.span<{ $color: string }>`
  display: inline-flex;
  align-items: center;
  gap: 14px;

  &::before {
    content: '';
    width: 22px;
    height: 22px;
    border-radius: 6px;
    background: ${({ $color }) => $color};
  }
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
`;

// Names wrap instead of being cut with "…": text measured while capturing can differ
// slightly from how it is painted (seen on iPhone), so never rely on exact widths here.
const Line = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 24px;
  font-size: 28px;
  line-height: 1.25;
  padding: 8px 0;

  span {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  b {
    flex-shrink: 0;
    font-family: 'Inter Tight', sans-serif;
  }
`;

const Mvp = styled(Panel)`
  display: flex;
  align-items: center;
  gap: 28px;
  background: #191919;
  border-color: #42433d;

  .medal {
    font-size: 84px;
  }
  .label {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #fffce1;
  }
  .name {
    font-family: 'Inter Tight', sans-serif;
    font-size: 52px;
    font-weight: 800;
  }
  .meta {
    font-size: 26px;
    color: #8a8a7c;
  }
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const Chip = styled.span`
  font-size: 24px;
  font-weight: 600;
  padding: 10px 18px;
  border-radius: 999px;
  background: #151c24;
  border: 1px solid #42433d;
`;

const Footer = styled.div`
  margin-top: auto;
  font-size: 20px;
  color: #8a8a7c;
  text-align: center;
`;

interface ShareCardProps {
  gameDay: GameDay;
  standings: TeamDayStats[];
  dayStats: DayPlayerStats[];
  achievements: AchievementEvent[];
  players: Player[];
  teams: Team[];
}

/** Rendered off-screen and captured to PNG. Uses only literal colors so the capture is self-contained. */
export const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(
  ({ gameDay, standings, dayStats, achievements, players }, ref) => {
    const name = (id: string) => players.find(p => p.id === id)?.name ?? '?';
    const scorers = dayStats.filter(s => s.goals > 0).sort((a, b) => b.goals - a.goals || b.assists - a.assists).slice(0, 5);
    const assistants = dayStats.filter(s => s.assists > 0).sort((a, b) => b.assists - a.assists).slice(0, 5);
    const mvp = gameDay.mvpPlayerId ? dayStats.find(s => s.playerId === gameDay.mvpPlayerId) : undefined;
    const played = standings.filter(s => s.matchesPlayed > 0);

    return (
      <Root ref={ref}>
        <Header>
          <div>
            <div className="brand">⚽ Futsal League</div>
            <div className="title">{fmtDayTitle(gameDay.date)}</div>
            <div className="date">{fmtDaySub(gameDay.date)}</div>
          </div>
          <div className="matches">
            <b>{gameDay.matches.length}</b>матчів
          </div>
        </Header>

        <Panel>
          <PanelTitle>🏆 Таблиця дня</PanelTitle>
          <StandingRow $first={false} style={{ fontSize: 20, color: '#8a8a7c', padding: '0 0 8px' }}>
            <span />
            <span />
            <span className="num" style={{ fontSize: 20 }}>І</span>
            <span className="num" style={{ fontSize: 20 }}>В-Н-П</span>
            <span className="pts" style={{ fontSize: 20 }}>О</span>
          </StandingRow>
          {played.map((t, i) => (
            <StandingRow key={t.teamId} $first={i === 0}>
              <span>{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</span>
              <TeamName $color={t.teamColor}>{t.teamName}</TeamName>
              <span className="num">{t.matchesPlayed}</span>
              <span className="num">
                {t.wins}-{t.draws}-{t.losses}
              </span>
              <span className="pts">{t.points}</span>
            </StandingRow>
          ))}
        </Panel>

        {gameDay.mvpPlayerId && (
          <Mvp>
            <div className="medal">🏅</div>
            <div>
              <div className="label">MVP дня</div>
              <div className="name">{name(gameDay.mvpPlayerId)}</div>
              {mvp && (
                <div className="meta">
                  ⚽ {mvp.goals} · 🅰️ {mvp.assists} · {mvp.wins}В {mvp.draws}Н {mvp.losses}П
                </div>
              )}
            </div>
          </Mvp>
        )}

        <Columns style={assistants.length === 0 ? { gridTemplateColumns: '1fr' } : undefined}>
          <Panel>
            <PanelTitle>⚽ Бомбардири</PanelTitle>
            {scorers.length === 0 && <Line style={{ color: '#8a8a7c' }}>—</Line>}
            {scorers.map(s => (
              <Line key={s.playerId}>
                <span>{name(s.playerId)}</span>
                <b>{s.goals}</b>
              </Line>
            ))}
          </Panel>
          {assistants.length > 0 && (
            <Panel>
              <PanelTitle>🅰️ Асистенти</PanelTitle>
              {assistants.map(s => (
                <Line key={s.playerId}>
                  <span>{name(s.playerId)}</span>
                  <b>{s.assists}</b>
                </Line>
              ))}
            </Panel>
          )}
        </Columns>

        {achievements.length > 0 && (
          <Panel>
            <PanelTitle>🎖️ Досягнення дня</PanelTitle>
            <Chips>
              {achievements.slice(0, 8).map((e, i) => (
                <Chip key={i}>
                  {ACHIEVEMENTS[e.achievementId].icon} {ACHIEVEMENTS[e.achievementId].title} — {name(e.playerId)}
                </Chip>
              ))}
            </Chips>
          </Panel>
        )}

        <Footer>{`${window.location.host}${import.meta.env.BASE_URL}`.replace(/\/$/, '')}</Footer>
      </Root>
    );
  }
);
ShareCard.displayName = 'ShareCard';

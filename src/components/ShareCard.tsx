import { forwardRef } from 'react';
import styled from 'styled-components';
import { GameDay, Player, Team, TeamDayStats } from '@/types';
import { DayPlayerStats } from '@/lib/stats';
import { ACHIEVEMENTS, AchievementEvent } from '@/lib/achievements';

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
  font-family: 'DM Sans', -apple-system, sans-serif;
  color: #f8fafc;
  background:
    radial-gradient(ellipse at 50% -10%, rgba(34, 197, 94, 0.35) 0%, transparent 55%),
    radial-gradient(ellipse at 100% 100%, rgba(16, 185, 129, 0.15) 0%, transparent 45%),
    #0f1419;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;

  .brand {
    font-family: 'Outfit', sans-serif;
    font-size: 30px;
    font-weight: 800;
    color: #22c55e;
  }
  .title {
    font-family: 'Outfit', sans-serif;
    font-size: 60px;
    font-weight: 800;
    line-height: 1.05;
    margin-top: 8px;
  }
  .date {
    font-size: 26px;
    color: #94a3b8;
    margin-top: 6px;
  }
  .matches {
    text-align: right;
    font-size: 24px;
    color: #94a3b8;
    b {
      display: block;
      font-family: 'Outfit', sans-serif;
      font-size: 56px;
      color: #f8fafc;
      line-height: 1;
    }
  }
`;

const Panel = styled.div`
  background: rgba(28, 38, 50, 0.85);
  border: 1px solid #2d3d4f;
  border-radius: 28px;
  padding: 28px 32px;
`;

const PanelTitle = styled.div`
  font-size: 22px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin-bottom: 16px;
`;

const StandingRow = styled.div<{ $first: boolean }>`
  display: grid;
  grid-template-columns: 48px 1fr 90px 120px 90px;
  align-items: center;
  padding: 12px 0;
  font-size: 30px;
  font-weight: ${({ $first }) => ($first ? 800 : 600)};
  border-top: 1px solid #2d3d4f;

  &:first-of-type {
    border-top: none;
  }

  .num {
    text-align: center;
    color: #94a3b8;
    font-size: 26px;
  }
  .pts {
    text-align: right;
    font-family: 'Outfit', sans-serif;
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

const Line = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: 28px;
  padding: 8px 0;

  span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  b {
    font-family: 'Outfit', sans-serif;
  }
`;

const Mvp = styled(Panel)`
  display: flex;
  align-items: center;
  gap: 28px;
  background: linear-gradient(135deg, rgba(34, 197, 94, 0.25) 0%, rgba(28, 38, 50, 0.9) 70%);
  border-color: rgba(34, 197, 94, 0.5);

  .medal {
    font-size: 84px;
  }
  .label {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #22c55e;
  }
  .name {
    font-family: 'Outfit', sans-serif;
    font-size: 52px;
    font-weight: 800;
  }
  .meta {
    font-size: 26px;
    color: #94a3b8;
  }
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const Chip = styled.span`
  white-space: nowrap;
  font-size: 24px;
  font-weight: 600;
  padding: 10px 18px;
  border-radius: 999px;
  background: #151c24;
  border: 1px solid #2d3d4f;
`;

const Footer = styled.div`
  margin-top: auto;
  font-size: 20px;
  color: #64748b;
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
            <div className="title">{gameDay.name}</div>
            <div className="date">
              {new Date(gameDay.date).toLocaleDateString('uk-UA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>
          <div className="matches">
            <b>{gameDay.matches.length}</b>матчів
          </div>
        </Header>

        <Panel>
          <PanelTitle>🏆 Таблиця дня</PanelTitle>
          <StandingRow $first={false} style={{ fontSize: 20, color: '#64748b', padding: '0 0 8px' }}>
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
            {scorers.length === 0 && <Line style={{ color: '#64748b' }}>—</Line>}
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

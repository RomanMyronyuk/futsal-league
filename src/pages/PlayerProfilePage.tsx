import React, { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useApp } from '@/context/AppContext';
import {
  Container,
  Card,
  Subtitle,
  Button,
  EmptyState,
  Table,
  TableWrapper,
  Th,
  Td,
  Tr,
} from '@/components/UI';
import { PlayerLink } from '@/components/PlayerLink';
import { RatingChart } from '@/components/charts/RatingChart';
import { ContributionsChart, DayContribution } from '@/components/charts/ContributionsChart';
import { computeDayPlayerStats, getAppearances, sortGameDaysChronologically } from '@/lib/stats';
import { getPlayerAchievements } from '@/lib/achievements';
import { getPartners, getRivals, PairView, Record3, winRate } from '@/lib/chemistry';
import { ELO_START } from '@/lib/elo';
import { computePlayerCard } from '@/lib/playerCard';
import { PlayerCard } from '@/components/PlayerCard';
import { computeLeaderboard } from '@/lib/predictions';
import { useAllPredictions } from '@/hooks/usePredictions';

const MIN_PAIR_MATCHES = 3;

const Hero = styled(Card)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
  flex-wrap: wrap;
  background: ${({ theme }) => theme.colors.gradients.hero}, ${({ theme }) => theme.colors.surface};
`;

const Avatar = styled.div`
  width: 72px;
  height: 72px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text.primary};
  font-style: italic;
  text-transform: uppercase;
  flex-shrink: 0;
`;

const CardSlot = styled.div`
  @media (max-width: 600px) {
    width: 100%;
    display: flex;
    justify-content: center;
  }
`;

const HeroName = styled.h1`
  font-size: 28px;
  margin-bottom: 4px;
`;

const HeroMeta = styled.div`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 14px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const RatingBig = styled.div`
  margin-left: auto;
  text-align: right;

  .value {
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 40px;
    font-weight: 800;
    line-height: 1;
  }
  .label {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.text.secondary};
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  @media (max-width: 600px) {
    margin-left: 0;
    text-align: left;
  }
`;

const Tiles = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Tile = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.md};
  text-align: center;

  .value {
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 26px;
    font-weight: 800;
    line-height: 1.1;
  }
  .label {
    font-size: 11px;
    color: ${({ theme }) => theme.colors.text.secondary};
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-top: 4px;
  }
`;

const FormRow = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`;

const FormDot = styled.span<{ $r: 'W' | 'D' | 'L' }>`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
  color: #0e100f;
  background: ${({ $r, theme }) =>
    $r === 'W' ? theme.colors.success : $r === 'L' ? theme.colors.error : theme.colors.text.disabled};
`;

const Grid2 = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const PairRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 14px;

  &:last-child {
    border-bottom: none;
  }

  .meta {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
  .rate {
    font-weight: 800;
    font-family: ${({ theme }) => theme.typography.heading};
  }
`;

const SectionLabel = styled.div`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.colors.text.secondary};
  margin: 12px 0 4px;
`;

const AchievementGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
`;

const AchievementCard = styled.div`
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: 12px;

  .icon {
    font-size: 26px;
  }
  .title {
    font-weight: 700;
    margin-top: 4px;
  }
  .desc {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

const Muted = styled.span`
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const initials = (name: string) =>
  name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2);

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('uk-UA', { day: 'numeric', month: 'short', year: 'numeric' });

const recordText = (r: Record3) => `${r.wins}В ${r.draws}Н ${r.losses}П`;

export const PlayerProfilePage: React.FC = () => {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { players, teams, gameDays, elo, chemistry, achievementEvents, getPlayerStats } = useApp();
  const { byDay: predictionsByDay } = useAllPredictions(gameDays);
  const forecaster = useMemo(
    () => computeLeaderboard(gameDays, predictionsByDay, teams).find(r => r.playerId === id),
    [gameDays, predictionsByDay, teams, id]
  );

  const player = players.find(p => p.id === id);
  const stats = getPlayerStats().find(s => s.playerId === id);
  const rating = elo.ratings[id];
  const ratingHistory = elo.history[id] ?? [];

  const name = (pid: string) => players.find(p => p.id === pid)?.name ?? '?';
  const team = (tid: string) => teams.find(t => t.id === tid);

  // Rank among rated players
  const rank = useMemo(() => {
    const sorted = Object.values(elo.ratings).sort((a, b) => b.rating - a.rating);
    const i = sorted.findIndex(r => r.playerId === id);
    return i >= 0 ? { place: i + 1, of: sorted.length } : null;
  }, [elo, id]);

  const allAppearances = useMemo(() => getAppearances(gameDays), [gameDays]);
  const appearances = useMemo(() => allAppearances.filter(a => a.playerId === id), [allAppearances, id]);
  const allStats = getPlayerStats();
  const card = useMemo(() => computePlayerCard(id, allStats, allAppearances), [id, allStats, allAppearances]);
  const mainTeamColor = useMemo(() => {
    const counts = new Map<string, number>();
    appearances.forEach(a => counts.set(a.teamId, (counts.get(a.teamId) ?? 0) + 1));
    const [best] = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    return best ? teams.find(t => t.id === best[0])?.color : undefined;
  }, [appearances, teams]);
  const lastForm = appearances.slice(-10);

  // Per game day breakdown (newest first)
  const days = useMemo(() => {
    const ratingByDay = new Map(ratingHistory.map((r, i) => [r.gameDayId, { rating: r.rating, prev: i > 0 ? ratingHistory[i - 1].rating : ELO_START }]));
    return sortGameDaysChronologically(gameDays)
      .map(day => {
        const s = computeDayPlayerStats(day).find(x => x.playerId === id);
        if (!s || s.matches === 0) return null;
        const teamIds = Array.from(new Set(appearances.filter(a => a.gameDay.id === day.id).map(a => a.teamId)));
        const r = ratingByDay.get(day.id);
        return { day, s, teamIds, rating: r?.rating, change: r ? r.rating - r.prev : undefined };
      })
      .filter((d): d is NonNullable<typeof d> => d !== null);
  }, [gameDays, id, appearances, ratingHistory]);

  const contributions: DayContribution[] = days.map(d => ({
    gameDayId: d.day.id,
    date: d.day.date,
    goals: d.s.goals,
    assists: d.s.assists,
  }));

  const partners = getPartners(chemistry, id, MIN_PAIR_MATCHES);
  const rivals = getRivals(chemistry, id, MIN_PAIR_MATCHES);
  const achievements = getPlayerAchievements(achievementEvents, id);

  if (!player) {
    return (
      <Container>
        <Card>
          <EmptyState>
            <p>Гравця не знайдено</p>
          </EmptyState>
          <div style={{ textAlign: 'center' }}>
            <Button onClick={() => navigate('/stats')}>← До статистики</Button>
          </div>
        </Card>
      </Container>
    );
  }

  const renderPair = (p: PairView, kind: 'together' | 'against') => {
    const r = p[kind];
    const rate = winRate(r);
    return (
      <PairRow key={`${kind}-${p.otherId}`}>
        <div>
          <PlayerLink playerId={p.otherId}>{name(p.otherId)}</PlayerLink>
          <div className="meta">
            {r.matches} матчів · {recordText(r)}
          </div>
        </div>
        <span className="rate">{Math.round(rate * 100)}%</span>
      </PairRow>
    );
  };

  const bestPartners = partners.slice(0, 3);
  const worstPartners = partners.slice(Math.max(bestPartners.length, partners.length - 3)).reverse();
  const easiest = rivals.slice(0, 3);
  const hardest = rivals.slice(Math.max(easiest.length, rivals.length - 3)).reverse();

  return (
    <Container>
      <Hero>
        {card ? (
          <CardSlot>
            <PlayerCard name={player.name} card={card} teamColor={mainTeamColor} />
          </CardSlot>
        ) : (
          <Avatar>{initials(player.name)}</Avatar>
        )}
        <div>
          <HeroName>{player.name}</HeroName>
          <HeroMeta>
            {stats && <span>📅 {stats.gameDaysPlayed} ігрових днів</span>}
            {rank && <span>🏆 #{rank.place} з {rank.of} у рейтингу</span>}
            {stats && stats.mvpCount > 0 && <span>🏅 MVP ×{stats.mvpCount}</span>}
          </HeroMeta>
        </div>
        <RatingBig>
          <div className="value">{rating?.rating ?? ELO_START}</div>
          <div className="label">
            ⭐ Рейтинг{rating?.provisional ? ' · калібрування' : ''}
            {rating && rating.lastChange !== 0 && (
              <> · {rating.lastChange > 0 ? `▲${rating.lastChange}` : `▼${-rating.lastChange}`}</>
            )}
          </div>
        </RatingBig>
      </Hero>

      {stats && stats.totalMatches > 0 ? (
        <>
          <Tiles>
            <Tile><div className="value">{stats.totalMatches}</div><div className="label">Матчів</div></Tile>
            <Tile><div className="value">{stats.totalGoals}</div><div className="label">Голів</div></Tile>
            <Tile><div className="value">{stats.totalAssists}</div><div className="label">Асистів</div></Tile>
            {forecaster && (
              <Tile title={`${forecaster.winnerHits} з ${forecaster.predictions} переможців вгадано`}>
                <div className="value">{forecaster.points}</div>
                <div className="label">Очок за прогнози</div>
              </Tile>
            )}
            <Tile><div className="value">{stats.goalContributions}</div><div className="label">Гол+пас</div></Tile>
            <Tile><div className="value">{stats.winRate}%</div><div className="label">Перемог</div></Tile>
            <Tile><div className="value">{stats.pointsPerMatch.toFixed(2)}</div><div className="label">Очок/матч</div></Tile>
            <Tile><div className="value">{stats.cleanSheets}</div><div className="label">Сухих</div></Tile>
            <Tile><div className="value">{rating?.peak ?? ELO_START}</div><div className="label">Пік рейтингу</div></Tile>
          </Tiles>

          <Card>
            <Subtitle>Форма (останні {lastForm.length})</Subtitle>
            <FormRow>
              {lastForm.map(a => (
                <FormDot
                  key={`${a.match.id}`}
                  $r={a.result}
                  title={`${fmtDate(a.gameDay.date)}: ${team(a.teamId)?.name ?? '?'} ${a.goalsFor}:${a.goalsAgainst} ${team(a.opponentTeamId)?.name ?? '?'}`}
                >
                  {a.result === 'W' ? 'В' : a.result === 'L' ? 'П' : 'Н'}
                </FormDot>
              ))}
            </FormRow>
          </Card>

          <Grid2>
            <Card>
              <Subtitle>⭐ Рейтинг</Subtitle>
              {ratingHistory.length > 0 ? <RatingChart points={ratingHistory} /> : <Muted>Ще немає даних</Muted>}
            </Card>
            <Card>
              <Subtitle>Голи та асисти по днях</Subtitle>
              <ContributionsChart days={contributions} />
            </Card>
          </Grid2>

          <Grid2>
            <Card>
              <Subtitle>Партнери</Subtitle>
              {partners.length === 0 ? (
                <Muted>Потрібно хоча б {MIN_PAIR_MATCHES} матчі разом</Muted>
              ) : (
                <>
                  <SectionLabel>Найкраще разом</SectionLabel>
                  {bestPartners.map(p => renderPair(p, 'together'))}
                  {worstPartners.length > 0 && (
                    <>
                      <SectionLabel>Не складається</SectionLabel>
                      {worstPartners.map(p => renderPair(p, 'together'))}
                    </>
                  )}
                </>
              )}
            </Card>
            <Card>
              <Subtitle>Суперники</Subtitle>
              {rivals.length === 0 ? (
                <Muted>Потрібно хоча б {MIN_PAIR_MATCHES} матчі один проти одного</Muted>
              ) : (
                <>
                  <SectionLabel>Найзручніші</SectionLabel>
                  {easiest.map(p => renderPair(p, 'against'))}
                  {hardest.length > 0 && (
                    <>
                      <SectionLabel>Найнезручніші</SectionLabel>
                      {hardest.map(p => renderPair(p, 'against'))}
                    </>
                  )}
                </>
              )}
            </Card>
          </Grid2>

          {achievements.length > 0 && (
            <Card>
              <Subtitle>Досягнення</Subtitle>
              <AchievementGrid>
                {achievements.map(a => (
                  <AchievementCard key={a.def.id} title={a.def.description}>
                    <div className="icon">{a.def.icon}</div>
                    <div className="title">
                      {a.def.title}
                      {a.def.repeatable && a.count > 1 && <Muted> ×{a.count}</Muted>}
                    </div>
                    <div className="desc">{a.def.description}</div>
                    <div className="desc">
                      {a.count > 1 ? `Останнє: ${fmtDate(a.lastDate)}` : fmtDate(a.firstDate)}
                    </div>
                  </AchievementCard>
                ))}
              </AchievementGrid>
            </Card>
          )}

          <Card>
            <Subtitle>Історія</Subtitle>
            <TableWrapper>
              <Table>
                <thead>
                  <tr>
                    <Th>День</Th>
                    <Th style={{ textAlign: 'center' }}>В/Н/П</Th>
                    <Th style={{ textAlign: 'center' }} title="Голи">Г</Th>
                    <Th style={{ textAlign: 'center' }} title="Асисти">А</Th>
                    <Th style={{ textAlign: 'center' }} title="Рейтинг після дня">Рейт.</Th>
                  </tr>
                </thead>
                <tbody>
                  {[...days].reverse().map(d => (
                    <Tr key={d.day.id}>
                      <Td>
                        <Link to={`/game-day/${d.day.id}`} style={{ color: 'inherit', fontWeight: 600 }}>
                          {d.day.name}
                        </Link>
                        {d.day.mvpPlayerId === id && ' 🏅'}
                        <div style={{ fontSize: '12px', color: '#8a8a7c', display: 'flex', flexWrap: 'wrap', gap: '4px 10px' }}>
                          <span>{fmtDate(d.day.date)}</span>
                          {d.teamIds.map(tid => (
                            <span key={tid} style={{ color: team(tid)?.color, whiteSpace: 'nowrap' }}>
                              ● {team(tid)?.name ?? '?'}
                            </span>
                          ))}
                        </div>
                      </Td>
                      <Td style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>
                        {d.s.wins}/{d.s.draws}/{d.s.losses}
                      </Td>
                      <Td style={{ textAlign: 'center' }}>{d.s.goals || '—'}</Td>
                      <Td style={{ textAlign: 'center' }}>{d.s.assists || '—'}</Td>
                      <Td style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>
                        {d.rating ?? '—'}
                        {d.change !== undefined && d.change !== 0 && (
                          <div style={{ fontSize: '12px', color: d.change > 0 ? '#fffce1' : '#ff8a7a' }}>
                            {d.change > 0 ? `+${d.change}` : d.change}
                          </div>
                        )}
                      </Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </TableWrapper>
          </Card>
        </>
      ) : (
        <Card>
          <EmptyState>
            <p>Ще не зіграв жодного матчу</p>
          </EmptyState>
        </Card>
      )}

      <div>
        <Button $variant="ghost" onClick={() => navigate(-1)}>
          ← Назад
        </Button>
      </div>
    </Container>
  );
};

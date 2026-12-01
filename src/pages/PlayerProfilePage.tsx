import React, { useMemo, useState } from 'react';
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
import { ShareIcon } from '@/components/Icons';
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
import { renderCardImage } from '@/lib/cardCanvas';
import { shareImage } from '@/lib/share';

const MIN_PAIR_MATCHES = 3;

const MOBILE = '@media (max-width: 760px)';

// Desktop: card on the left, everything else on the right; the share button sits under the card.
// Phones: one centred column, share button last.
const Hero = styled(Card)`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-areas:
    'card body'
    'share body';
  grid-template-rows: auto 1fr;
  column-gap: ${({ theme }) => theme.spacing.xl};
  row-gap: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.gradients.hero}, ${({ theme }) => theme.colors.surface};

  ${MOBILE} {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'card' 'body' 'share';
    grid-template-rows: auto;
    row-gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const CardSlot = styled.div`
  grid-area: card;
  display: flex;
  justify-content: center;
`;

const ShareSlot = styled.div`
  grid-area: share;
  display: flex;
  justify-content: center;
  align-self: start;

  button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
`;

const HeroBody = styled.div`
  grid-area: body;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

const HeroHead = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  .who {
    min-width: 0;
  }

  ${MOBILE} {
    justify-content: center;
    text-align: center;
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
`;

const HeroName = styled.h1`
  font-size: 34px;
  line-height: 1.1;
  margin-bottom: 12px;

  ${MOBILE} {
    font-size: 26px;
  }
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  ${MOBILE} {
    justify-content: center;
  }
`;

const Chip = styled.span`
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.secondary};
  border: 1px solid ${({ theme }) => theme.colors.borderLight};
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.muted};
`;

const Change = styled.span<{ $up: boolean }>`
  margin-left: 8px;
  font-size: 0.45em;
  font-weight: 700;
  font-style: normal;
  vertical-align: 0.6em;
  color: ${({ $up, theme }) => ($up ? theme.colors.success : theme.colors.error)};
`;

const RatingBox = styled.div`
  text-align: right;
  flex-shrink: 0;

  .value {
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 52px;
    font-weight: 700;
    font-style: italic;
    line-height: 1;
    white-space: nowrap;
  }
  .meta {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.text.secondary};
    margin-top: 4px;
  }

  ${MOBILE} {
    display: none;
  }
`;

const RatingStrip = styled.div`
  display: none;

  ${MOBILE} {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    background: ${({ theme }) => theme.colors.border};
    gap: 1px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.lg};
    overflow: hidden;
    margin-bottom: ${({ theme }) => theme.spacing.md};

    > div {
      background: ${({ theme }) => theme.colors.backgroundSecondary};
      padding: 14px 8px;
      text-align: center;
    }
    .value {
      font-family: ${({ theme }) => theme.typography.heading};
      font-size: 24px;
      font-weight: 700;
      white-space: nowrap;
    }
    .label {
      font-size: 12px;
      color: ${({ theme }) => theme.colors.text.secondary};
      margin-top: 2px;
    }
  }
`;

const GroupLabel = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.secondary};
  margin: 0 0 8px;

  & ~ & {
    margin-top: ${({ theme }) => theme.spacing.md};
  }
`;

// Desktop: one joined strip with hairline dividers. Phones: 2x2 separate tiles.
const StatGroup = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 1px;
  background: ${({ theme }) => theme.colors.border};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;

  ${MOBILE} {
    grid-auto-flow: row;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    background: none;
    border: none;
    border-radius: 0;
  }
`;

const Stat = styled.div<{ $only?: 'desk' | 'mob' }>`
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  padding: 14px 18px;
  display: ${({ $only }) => ($only === 'mob' ? 'none' : 'block')};

  .value {
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 28px;
    font-weight: 700;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }
  .label {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.text.secondary};
    margin-top: 2px;
  }

  ${MOBILE} {
    display: ${({ $only }) => ($only === 'desk' ? 'none' : 'block')};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.lg};
  }
`;

const FormLine = styled.div`
  display: grid;
  grid-template-columns: auto 1fr auto;
  grid-template-areas: 'title dots summary';
  align-items: center;
  gap: 14px;
  margin-top: ${({ theme }) => theme.spacing.lg};

  .title {
    grid-area: title;
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
  .title .mob {
    display: none;
  }
  .summary {
    grid-area: summary;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.text.secondary};
    white-space: nowrap;
  }

  ${MOBILE} {
    grid-template-columns: 1fr auto;
    grid-template-areas: 'title summary' 'dots dots';
    gap: 10px;

    .title .mob {
      display: inline;
    }
  }
`;

const FormRow = styled.div`
  grid-area: dots;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;

  ${MOBILE} {
    display: grid;
    grid-template-columns: repeat(10, 1fr);
  }
`;

const FormDot = styled.span<{ $r: 'W' | 'D' | 'L' }>`
  width: 34px;
  height: 34px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
  color: #0e100f;
  background: ${({ $r, theme }) =>
    $r === 'W' ? theme.colors.success : $r === 'L' ? theme.colors.error : theme.colors.text.disabled};

  ${MOBILE} {
    width: auto;
    height: auto;
    aspect-ratio: 1;
  }
`;

const Avatar = styled.div`
  width: 96px;
  height: 96px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 34px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text.primary};
  font-style: italic;
  text-transform: uppercase;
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
  const [isSharing, setIsSharing] = useState(false);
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

  const ratingValue = rating?.rating ?? ELO_START;
  const peak = rating?.peak ?? ELO_START;
  const ratingChange =
    rating && rating.lastChange !== 0 ? (
      <Change $up={rating.lastChange > 0}>
        {rating.lastChange > 0 ? `▲${rating.lastChange}` : `▼${-rating.lastChange}`}
      </Change>
    ) : null;
  const formSummary = lastForm.reduce(
    (acc, a) => ({ ...acc, [a.result]: acc[a.result] + 1 }),
    { W: 0, D: 0, L: 0 } as Record<'W' | 'D' | 'L', number>
  );

  const handleShareCard = async () => {
    if (!card) return;
    setIsSharing(true);
    try {
      const blob = await renderCardImage({
        name: player.name,
        card,
        teamColor: mainTeamColor,
        statsLine: stats
          ? `${stats.totalGoals} гол. · ${stats.totalMatches} матч. · ${stats.winRate}% перемог`
          : '',
        footer: `${window.location.host}${import.meta.env.BASE_URL}`.replace(/\/$/, ''),
      });
      await shareImage(blob, `futsal-${player.name.replace(/\s+/g, '-')}.png`, player.name);
    } catch (error) {
      console.error('Share failed:', error);
      alert('Не вдалося створити картинку');
    } finally {
      setIsSharing(false);
    }
  };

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
        <CardSlot>
          {card ? (
            <PlayerCard name={player.name} card={card} teamColor={mainTeamColor} />
          ) : (
            <Avatar>{initials(player.name)}</Avatar>
          )}
        </CardSlot>

        <HeroBody>
          <HeroHead>
            <div className="who">
              <HeroName>{player.name}</HeroName>
              {(card || forecaster) && (
                <Chips>
                  {card && <Chip title={card.position.label}>{card.position.name}</Chip>}
                  {card && <Chip>{card.position.role}</Chip>}
                  {forecaster && (
                    <Chip title={`${forecaster.winnerHits} з ${forecaster.predictions} переможців вгадано`}>
                      🔮 {forecaster.points} оч. за прогнози
                    </Chip>
                  )}
                </Chips>
              )}
            </div>
            <RatingBox>
              <div className="value">
                {ratingValue}
                {ratingChange}
              </div>
              <div className="meta">
                Рейтинг{rating?.provisional ? ' · калібрування' : ''}
                {rank && ` · #${rank.place} з ${rank.of}`}
              </div>
              <div className="meta">Пік {peak}</div>
            </RatingBox>
          </HeroHead>

          {/* Phones: rating as three cells */}
          <RatingStrip>
            <div>
              <div className="value">
                {ratingValue}
                {ratingChange}
              </div>
              <div className="label">Рейтинг{rating?.provisional ? ' · калібр.' : ''}</div>
            </div>
            <div>
              <div className="value">{rank ? `#${rank.place}` : '—'}</div>
              <div className="label">{rank ? `з ${rank.of} у лізі` : 'у лізі'}</div>
            </div>
            <div>
              <div className="value">{peak}</div>
              <div className="label">Пік</div>
            </div>
          </RatingStrip>

          {stats && stats.totalMatches > 0 && (
            <>
              <GroupLabel>Особиста результативність</GroupLabel>
              <StatGroup>
                <Stat><div className="value">{stats.totalGoals}</div><div className="label">Голи</div></Stat>
                <Stat $only="desk"><div className="value">{stats.totalAssists}</div><div className="label">Асисти</div></Stat>
                <Stat $only="mob"><div className="value">{stats.goalsPerMatch.toFixed(2)}</div><div className="label">Голів за матч</div></Stat>
                <Stat $only="desk"><div className="value">{stats.goalContributions}</div><div className="label">Гол + пас</div></Stat>
                <Stat><div className="value">{stats.gameDaysPlayed}</div><div className="label">Ігрові дні</div></Stat>
                <Stat $only="mob"><div className="value">{stats.mvpCount}</div><div className="label">MVP</div></Stat>
              </StatGroup>

              <GroupLabel>Командні результати</GroupLabel>
              <StatGroup>
                <Stat><div className="value">{stats.totalMatches}</div><div className="label">Матчі</div></Stat>
                <Stat><div className="value">{stats.winRate}%</div><div className="label">Перемоги</div></Stat>
                <Stat><div className="value">{stats.pointsPerMatch.toFixed(2)}</div><div className="label">Очок за матч</div></Stat>
                <Stat><div className="value">{stats.cleanSheets}</div><div className="label">Сухі матчі</div></Stat>
              </StatGroup>

              {lastForm.length > 0 && (
                <FormLine>
                  <span className="title">
                    Форма<span className="mob">, останні {lastForm.length}</span>
                  </span>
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
                  <span className="summary">
                    {formSummary.W} В · {formSummary.D} Н · {formSummary.L} П
                  </span>
                </FormLine>
              )}
            </>
          )}
        </HeroBody>

        {card && (
          <ShareSlot>
            <Button $variant="ghost" onClick={handleShareCard} disabled={isSharing}>
              <ShareIcon /> {isSharing ? 'Готуємо картинку…' : 'Поділитися карткою'}
            </Button>
          </ShareSlot>
        )}
      </Hero>

      {stats && stats.totalMatches > 0 ? (
        <>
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

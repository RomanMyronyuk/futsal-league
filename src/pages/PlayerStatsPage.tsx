import React, { useMemo, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PlayerLink, TwoLineName } from '@/components/PlayerLink';
import { SeasonSelector } from '@/components/SeasonSelector';
import { AwardsCard } from '@/components/AwardsCard';
import { useSeasonData } from '@/hooks/useSeasonData';
import { computeAwards } from '@/lib/seasons';
import { computeDayPlayerStats, sortGameDaysChronologically } from '@/lib/stats';
import { RatingRaceChart } from '@/components/charts/RatingRaceChart';
import { GoalsRaceChart } from '@/components/charts/GoalsRaceChart';
import { ContributionsChart } from '@/components/charts/ContributionsChart';
import { ResultsBarsChart } from '@/components/charts/ResultsBarsChart';
import { ImpactScatterChart } from '@/components/charts/ImpactScatterChart';
import {
  Container,
  Title,
  Card,
  Table,
  Th,
  Td,
  Tr,
  EmptyState,
  Badge,
  TableWrapper,
  PageHeader,
} from '@/components/UI';
import styled, { keyframes, css } from 'styled-components';

// Pulse animation for top scorer
const pulse = keyframes`
  0%, 100% { outline-color: rgba(255, 252, 225, 0.35); }
  50% { outline-color: rgba(255, 252, 225, 0); }
`;

// Goals badges container
const GoalsBadges = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`;

// Stat number with color
const StatNumber = styled.span<{ $variant?: 'goals' | 'matches' | 'wins' | 'losses' | 'default'; $size?: 'sm' | 'md' }>`
  font-size: ${({ $size }) => $size === 'sm' ? '14px' : '18px'};
  font-weight: 700;
  font-family: ${({ theme }) => theme.typography.heading};
  
  color: ${({ $variant, theme }) => {
    switch ($variant) {
      case 'goals': return theme.colors.primary;
      case 'matches': return theme.colors.info;
      case 'wins': return theme.colors.success;
      case 'losses': return theme.colors.error;
      default: return theme.colors.text.primary;
    }
  }};

  @media (max-width: 480px) {
    font-size: ${({ $size }) => $size === 'sm' ? '12px' : '16px'};
  }
`;

// Player row with ranking
const RankBadge = styled.span<{ $rank: number }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  font-weight: 700;
  font-size: 13px;
  
  background: ${({ $rank, theme }) => ($rank === 1 ? theme.colors.primary : 'transparent')};
  color: ${({ $rank, theme }) => ($rank === 1 ? theme.colors.onPrimary : $rank <= 3 ? theme.colors.text.primary : theme.colors.text.secondary)};
`;

// Player info cell
const PlayerCell = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

const PlayerAvatar = styled.div<{ $rank: number }>`
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.primary};
  font-style: italic;
  text-transform: uppercase;
  flex-shrink: 0;
  
  ${({ $rank }) => $rank === 1 && css`
    outline: 3px solid rgba(255, 252, 225, 0.35);
    outline-offset: 2px;
    animation: ${pulse} 2s ease-in-out infinite;
  `}
`;

// Compact on phones: no avatar, tight cells, the wide "По командах" column hidden
const StatsTable = styled(Table)`
  min-width: 0;

  @media (max-width: 600px) {
    font-size: 14px;

    th,
    td {
      padding: 10px 3px;
    }
    th {
      font-size: 12px;
    }
    .avatar,
    .wide {
      display: none;
    }
    .name {
      font-size: 15px;
      line-height: 1.2;
    }
    .rank {
      width: 28px;
    }
    /* coefficient pills become plain numbers */
    td > span[class] {
      padding-left: 0;
      padding-right: 0;
      background: transparent;
    }
  }
`;

const PlayerName = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary};
`;

// Stats summary cards
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const StatCard = styled.div<{ $variant?: 'primary' | 'secondary' }>`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  text-align: center;
  
  ${({ $variant }) => $variant === 'primary' && `
  `}
  
  .stat-icon {
    font-size: 24px;
    margin-bottom: ${({ theme }) => theme.spacing.xs};
  }
  
  .stat-value {
    font-size: 28px;
    font-weight: 800;
    font-family: ${({ theme }) => theme.typography.heading};
    font-style: italic;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text.primary};
    line-height: 1;
  }
  
  .stat-label {
    font-size: 11px;
    color: ${({ theme }) => theme.colors.text.secondary};
    margin-top: ${({ theme }) => theme.spacing.xs};
  }
`;

const NoDataPlaceholder = styled.span`
  color: ${({ theme }) => theme.colors.text.disabled};
  font-size: 14px;
`;

// View toggle tabs
// Four equal tabs that always fit the width (short labels on phones)
const ViewTabs = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const ViewTab = styled.button<{ $active: boolean }>`
  min-height: 44px;
  padding: 10px 8px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};
  font-family: ${({ theme }) => theme.typography.heading};
  
  white-space: nowrap;
  background: ${({ $active, theme }) => ($active ? theme.colors.secondary : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.colors.text.primary : theme.colors.text.secondary)};

  &:hover {
    color: ${({ theme }) => theme.colors.text.primary};
  }

  .short {
    display: none;
  }

  @media (max-width: 600px) {
    padding: 10px 2px;
    font-size: 14px;

    .full {
      display: none;
    }
    .short {
      display: inline;
    }
  }
`;

// Progress bar for win rate
const ProgressBar = styled.div<{ $value: number; $color: string }>`
  width: 100%;
  height: 6px;
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border-radius: 3px;
  overflow: hidden;
  margin-top: 4px;
  
  &::after {
    content: '';
    display: block;
    height: 100%;
    width: ${({ $value }) => Math.min($value, 100)}%;
    background: ${({ $color }) => $color};
    border-radius: 3px;
    transition: width 0.5s ease;
  }
`;

// Win/Draw/Loss mini stats
const WDLStats = styled.div`
  display: inline-flex;
  justify-content: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  > span + span::before {
    content: '–';
    margin-right: 4px;
    color: ${({ theme }) => theme.colors.border};
  }
`;

const WDLItem = styled.span<{ $type: 'win' | 'draw' | 'loss' }>`
  color: ${({ $type, theme }) => {
    switch ($type) {
      case 'win': return theme.colors.success;
      case 'loss': return theme.colors.error;
      default: return theme.colors.text.secondary;
    }
  }};
`;

// Coefficient display
const CoefficientBadge = styled.span<{ $value: number }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  font-size: 13px;
  font-weight: 700;
  font-family: ${({ theme }) => theme.typography.heading};
  
  background: ${({ $value }) => {
    if ($value >= 1) return 'rgba(255, 252, 225, 0.16)';
    if ($value >= 0.5) return 'rgba(255, 252, 225, 0.08)';
    return 'transparent';
  }};
  color: ${({ $value }) => {
    if ($value >= 1) return '#fffce1';
    if ($value >= 0.5) return '#c9c7b4';
    return '#8a8a7c';
  }};
`;

type ViewMode = 'rating' | 'goals' | 'results' | 'coefficients';

const CHART_MIN_MATCHES = 3;

const ChartBlock = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  padding-bottom: ${({ theme }) => theme.spacing.lg};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:empty {
    display: none;
  }
`;

const ChartTitle = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: 10px;
`;

export const PlayerStatsPage: React.FC = () => {
  const { teams, players } = useApp();
  const { season, gameDays: seasonGameDays, playerStats, elo, careerElo, chemistry } = useSeasonData();
  const awards = useMemo(
    () => computeAwards(seasonGameDays, playerStats, chemistry, careerElo),
    [seasonGameDays, playerStats, chemistry, careerElo]
  );
  const playerName = (id: string) => players.find(p => p.id === id)?.name ?? '?';
  const [viewMode, setViewMode] = useState<ViewMode>('rating');
  const ratingOf = (playerId: string) => elo.ratings[playerId];

  // Get team name by ID
  const getTeamName = (teamId: string) =>
    teams.find(t => t.id === teamId)?.name || '?';

  // Get team color by ID
  const getTeamColor = (teamId: string) =>
    teams.find(t => t.id === teamId)?.color || '#8a8a7c';

  // Filter players who have played at least one match or scored
  const activePlayerStats = playerStats.filter(
    stat => stat.totalMatches > 0 || stat.totalGoals > 0
  );

  // Rating tab is ordered by Elo, the others keep the default (goals) order
  const rows =
    viewMode === 'rating'
      ? [...activePlayerStats].sort(
          (a, b) => (ratingOf(b.playerId)?.rating ?? 0) - (ratingOf(a.playerId)?.rating ?? 0)
        )
      : activePlayerStats;

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .slice(0, 2);
  };

  // Chart data
  const topRated = Object.values(elo.ratings)
    .filter(r => !r.provisional && (elo.history[r.playerId]?.length ?? 0) > 1)
    .filter(r => activePlayerStats.some(st => st.playerId === r.playerId))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5)
    .map(r => r.playerId);
  const topScorers = [...activePlayerStats]
    .filter(st => st.totalGoals > 0)
    .sort((a, b) => b.totalGoals - a.totalGoals || a.totalMatches - b.totalMatches)
    .slice(0, 5)
    .map(st => st.playerId);
  const chartPlayers = activePlayerStats.filter(st => st.totalMatches >= CHART_MIN_MATCHES);
  const leagueDays = sortGameDaysChronologically(seasonGameDays)
    .filter(d => d.matches.length > 0)
    .map(d => {
      const day = computeDayPlayerStats(d);
      return {
        gameDayId: d.id,
        date: d.date,
        goals: d.matches.reduce((sum, m) => sum + m.score1 + m.score2, 0),
        assists: day.reduce((sum, p) => sum + p.assists, 0),
      };
    });

  // Calculate totals
  const totalGoals = activePlayerStats.reduce((sum, stat) => sum + stat.totalGoals, 0);
  const totalAssists = activePlayerStats.reduce((sum, stat) => sum + stat.totalAssists, 0);
  const totalMatches = activePlayerStats.reduce((sum, stat) => sum + stat.totalMatches, 0);
  const totalPlayers = activePlayerStats.length;
  const avgWinRate = activePlayerStats.length > 0 
    ? Math.round(activePlayerStats.reduce((sum, stat) => sum + stat.winRate, 0) / activePlayerStats.length)
    : 0;
  const totalCleanSheets = activePlayerStats.reduce((sum, stat) => sum + stat.cleanSheets, 0);

  return (
    <Container>
      <PageHeader>
        <Title style={{ margin: 0 }}>Статистика гравців</Title>
        <SeasonSelector />
      </PageHeader>

      {/* Summary stats cards */}
      {activePlayerStats.length > 0 && (
        <StatsGrid>
          <StatCard $variant="primary">
            <div className="stat-value">{totalGoals}</div>
            <div className="stat-label">Голів</div>
          </StatCard>
          <StatCard>
            <div className="stat-value">{totalAssists}</div>
            <div className="stat-label">Асистів</div>
          </StatCard>
          <StatCard>
            <div className="stat-value">{totalMatches}</div>
            <div className="stat-label">Ігор</div>
          </StatCard>
          <StatCard>
            <div className="stat-value">{totalPlayers}</div>
            <div className="stat-label">Гравців</div>
          </StatCard>
          <StatCard>
            <div className="stat-value">{avgWinRate}%</div>
            <div className="stat-label">Сер. вінрейт</div>
          </StatCard>
          <StatCard>
            <div className="stat-value">{totalCleanSheets}</div>
            <div className="stat-label">Сухих матчів</div>
          </StatCard>
        </StatsGrid>
      )}

      <Card>
        {/* View mode tabs */}
        <ViewTabs>
          <ViewTab $active={viewMode === 'rating'} onClick={() => setViewMode('rating')}>
            Рейтинг
          </ViewTab>
          <ViewTab $active={viewMode === 'goals'} onClick={() => setViewMode('goals')}>
            Голи
          </ViewTab>
          <ViewTab $active={viewMode === 'results'} onClick={() => setViewMode('results')}>
            <span className="full">Результати</span>
            <span className="short">В-Н-П</span>
          </ViewTab>
          <ViewTab $active={viewMode === 'coefficients'} onClick={() => setViewMode('coefficients')}>
            <span className="full">Коефіцієнти</span>
            <span className="short">Середні</span>
          </ViewTab>
        </ViewTabs>

        {activePlayerStats.length > 0 && (
          <ChartBlock>
            {viewMode === 'rating' && topRated.length > 1 && (
              <>
                <ChartTitle>Рейтинг топ-{topRated.length} по днях (без новачків на калібруванні)</ChartTitle>
                <RatingRaceChart elo={elo} playerIds={topRated} playerName={playerName} />
              </>
            )}
            {viewMode === 'goals' && topScorers.length > 1 && leagueDays.length > 1 && (
              <>
                <ChartTitle>Гонка бомбардирів: голи топ-{topScorers.length} наростаючим підсумком</ChartTitle>
                <GoalsRaceChart gameDays={seasonGameDays} playerIds={topScorers} playerName={playerName} />
              </>
            )}
            {viewMode === 'goals' && leagueDays.length > 1 && (
              <>
                <ChartTitle style={{ marginTop: topScorers.length > 1 ? 24 : 0 }}>Голи та асисти ліги по ігрових днях</ChartTitle>
                <ContributionsChart days={leagueDays} />
              </>
            )}
            {viewMode === 'results' && (
              <>
                <ChartTitle>Перемоги, нічиї, поразки (від {CHART_MIN_MATCHES} матчів)</ChartTitle>
                <ResultsBarsChart stats={chartPlayers} />
              </>
            )}
            {viewMode === 'coefficients' && chartPlayers.length > 1 && (
              <>
                <ChartTitle>Хто забиває і хто приносить очки (від {CHART_MIN_MATCHES} матчів)</ChartTitle>
                <ImpactScatterChart stats={chartPlayers} />
              </>
            )}
          </ChartBlock>
        )}

        {activePlayerStats.length === 0 ? (
          <EmptyState>
            <p>Ще немає статистики</p>
            <p>Додайте матчі, щоб побачити статистику гравців</p>
          </EmptyState>
        ) : (
          <TableWrapper>
            <StatsTable>
              <thead>
                <tr>
                  <Th className="rank" style={{ width: '50px' }}>#</Th>
                  <Th>Гравець</Th>
                  
                  {/* Rating view columns */}
                  {viewMode === 'rating' && (
                    <>
                      <Th style={{ textAlign: 'center' }} title="Рейтинг Elo: росте за перемоги, падає за поразки. Перемога над сильнішими дає більше.">Рейтинг</Th>
                      <Th style={{ textAlign: 'center' }} title="Зміна за останній ігровий день гравця">Зміна</Th>
                      <Th style={{ textAlign: 'center' }}>Пік</Th>
                      <Th style={{ textAlign: 'center' }}>Ігор</Th>
                    </>
                  )}

                  {/* Goals view columns */}
                  {viewMode === 'goals' && (
                    <>
                      <Th style={{ textAlign: 'center' }}>Голи</Th>
                      <Th style={{ textAlign: 'center' }}>Пас</Th>
                      <Th style={{ textAlign: 'center' }} title="Голи + асисти">Г+П</Th>
                      <Th style={{ textAlign: 'center' }}>Ігор</Th>
                      <Th style={{ textAlign: 'center' }}>Г/гра</Th>
                      <Th className="wide">По командах</Th>
                    </>
                  )}
                  
                  {/* Results view columns */}
                  {viewMode === 'results' && (
                    <>
                      <Th style={{ textAlign: 'center' }}>В/Н/П</Th>
                      <Th style={{ textAlign: 'center' }} title="Відсоток перемог">%В</Th>
                      <Th style={{ textAlign: 'center' }}>Очки</Th>
                      <Th style={{ textAlign: 'center' }}>Сухі</Th>
                    </>
                  )}
                  
                  {/* Coefficients view columns */}
                  {viewMode === 'coefficients' && (
                    <>
                      <Th style={{ textAlign: 'center' }}>Г/гра</Th>
                      <Th style={{ textAlign: 'center' }}>Г/день</Th>
                      <Th style={{ textAlign: 'center' }}>Оч/гра</Th>
                      <Th style={{ textAlign: 'center' }}>+/- голи</Th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {rows.map((stat, index) => (
                  <Tr key={stat.playerId}>
                    <Td className="rank">
                      <RankBadge $rank={index + 1}>{index + 1}</RankBadge>
                    </Td>
                    <Td>
                      <PlayerCell>
                        <PlayerAvatar className="avatar" $rank={index + 1}>
                          {getInitials(stat.playerName)}
                        </PlayerAvatar>
                        <div>
                          <PlayerName className="name"><PlayerLink playerId={stat.playerId}><TwoLineName name={stat.playerName} /></PlayerLink></PlayerName>
                          <div style={{ fontSize: '12px', color: '#8a8a7c' }}>
                            {stat.gameDaysPlayed} днів
                          </div>
                        </div>
                      </PlayerCell>
                    </Td>
                    
                    {/* Rating view data */}
                    {viewMode === 'rating' && (() => {
                      const r = ratingOf(stat.playerId);
                      if (!r) {
                        return (
                          <>
                            <Td style={{ textAlign: 'center' }}><NoDataPlaceholder>—</NoDataPlaceholder></Td>
                            <Td /><Td /><Td style={{ textAlign: 'center' }}>{stat.totalMatches}</Td>
                          </>
                        );
                      }
                      return (
                        <>
                          <Td style={{ textAlign: 'center' }}>
                            <StatNumber $variant="goals">{r.rating}</StatNumber>
                            {r.provisional && (
                              <div style={{ fontSize: '11px', color: '#8a8a7c' }} title="Мало матчів, рейтинг ще калібрується">
                                нов.
                              </div>
                            )}
                          </Td>
                          <Td style={{ textAlign: 'center' }}>
                            <StatNumber
                              $size="sm"
                              $variant={r.lastChange > 0 ? 'wins' : r.lastChange < 0 ? 'losses' : 'default'}
                            >
                              {r.lastChange > 0 ? `▲ ${r.lastChange}` : r.lastChange < 0 ? `▼ ${-r.lastChange}` : '—'}
                            </StatNumber>
                          </Td>
                          <Td style={{ textAlign: 'center' }}>
                            <StatNumber $size="sm">{r.peak}</StatNumber>
                          </Td>
                          <Td style={{ textAlign: 'center' }}>
                            <StatNumber $variant="matches" $size="sm">{stat.totalMatches}</StatNumber>
                          </Td>
                        </>
                      );
                    })()}

                    {/* Goals view data */}
                    {viewMode === 'goals' && (
                      <>
                        <Td style={{ textAlign: 'center' }}>
                          <StatNumber $variant="goals">
                            {stat.totalGoals}
                          </StatNumber>
                        </Td>
                        <Td style={{ textAlign: 'center' }}>
                          <StatNumber>{stat.totalAssists}</StatNumber>
                        </Td>
                        <Td style={{ textAlign: 'center' }}>
                          <StatNumber $variant="wins">{stat.goalContributions}</StatNumber>
                        </Td>
                        <Td style={{ textAlign: 'center' }}>
                          <StatNumber $variant="matches">
                            {stat.totalMatches}
                          </StatNumber>
                        </Td>
                        <Td style={{ textAlign: 'center' }}>
                          <CoefficientBadge $value={stat.goalsPerMatch}>
                            {stat.goalsPerMatch.toFixed(2)}
                          </CoefficientBadge>
                        </Td>
                        <Td className="wide">
                          <GoalsBadges>
                            {Object.entries(stat.goalsByTeam).length > 0 ? (
                              Object.entries(stat.goalsByTeam).map(([teamId, goals]) => (
                                <Badge key={teamId} $color={getTeamColor(teamId)}>
                                  {getTeamName(teamId)}: {goals}
                                </Badge>
                              ))
                            ) : (
                              <NoDataPlaceholder>—</NoDataPlaceholder>
                            )}
                          </GoalsBadges>
                        </Td>
                      </>
                    )}
                    
                    {/* Results view data */}
                    {viewMode === 'results' && (
                      <>
                        <Td style={{ textAlign: 'center' }}>
                          <WDLStats title={`${stat.wins} перемог, ${stat.draws} нічиїх, ${stat.losses} поразок`}>
                            <WDLItem $type="win">{stat.wins}</WDLItem>
                            <WDLItem $type="draw">{stat.draws}</WDLItem>
                            <WDLItem $type="loss">{stat.losses}</WDLItem>
                          </WDLStats>
                        </Td>
                        <Td style={{ textAlign: 'center' }}>
                          <div>
                            <StatNumber $variant={stat.winRate >= 50 ? 'wins' : 'default'} $size="sm">
                              {stat.winRate}%
                            </StatNumber>
                            <ProgressBar 
                              $value={stat.winRate} 
                              $color={stat.winRate >= 50 ? '#fffce1' : '#8a8a7c'} 
                            />
                          </div>
                        </Td>
                        <Td style={{ textAlign: 'center' }}>
                          <StatNumber $variant="goals">
                            {stat.points}
                          </StatNumber>
                        </Td>
                        <Td style={{ textAlign: 'center' }}>
                          <StatNumber>
                            {stat.cleanSheets}
                          </StatNumber>
                        </Td>
                      </>
                    )}
                    
                    {/* Coefficients view data */}
                    {viewMode === 'coefficients' && (
                      <>
                        <Td style={{ textAlign: 'center' }}>
                          <CoefficientBadge $value={stat.goalsPerMatch}>
                            {stat.goalsPerMatch.toFixed(2)}
                          </CoefficientBadge>
                        </Td>
                        <Td style={{ textAlign: 'center' }}>
                          <CoefficientBadge $value={stat.goalsPerGameDay}>
                            {stat.goalsPerGameDay.toFixed(2)}
                          </CoefficientBadge>
                        </Td>
                        <Td style={{ textAlign: 'center' }}>
                          <CoefficientBadge $value={stat.pointsPerMatch}>
                            {stat.pointsPerMatch.toFixed(2)}
                          </CoefficientBadge>
                        </Td>
                        <Td style={{ textAlign: 'center' }}>
                          <StatNumber 
                            $variant={stat.goalDifference > 0 ? 'wins' : stat.goalDifference < 0 ? 'losses' : 'default'}
                          >
                            {stat.goalDifference > 0 ? '+' : ''}{stat.goalDifference}
                          </StatNumber>
                          <div style={{ fontSize: '11px', color: '#8a8a7c' }}>
                            {stat.teamGoalsFor}:{stat.teamGoalsAgainst}
                          </div>
                        </Td>
                      </>
                    )}
                  </Tr>
                ))}
              </tbody>
            </StatsTable>
          </TableWrapper>
        )}
      </Card>

      <AwardsCard
        awards={awards}
        title={season ? `Нагороди сезону «${season.name}»` : 'Нагороди за весь час'}
        playerName={playerName}
      />
    </Container>
  );
};

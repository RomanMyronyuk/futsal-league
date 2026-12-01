import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import {
  Container,
  Title,
  Subtitle,
  Card,
  Button,
  Badge,
  Select,
  Label,
  FormGroup,
  EmptyState,
  ButtonGroup,
  MobileStack,
  SectionLabel,
} from '@/components/UI';
import styled, { keyframes } from 'styled-components';
import { Goal, Match, Player } from '@/types';
import { TeamBall } from '@/components/TeamBall';
import { computeDayPlayerStats, getPlayerTeamAtTime, sortMatches, suggestMvp } from '@/lib/stats';
import { ACHIEVEMENTS } from '@/lib/achievements';
import { analyzeLineups, isLineupComplete } from '@/lib/lineups';
import { fmtDayTitle, fmtDaySub, MatchList, MatchRow } from '@/components/Scoreboard';
import { StandingsTable } from '@/components/StandingsTable';
import { DayPredictions, PredictionCard, PredictionSoon } from '@/components/Predictions';
import { isPredictable } from '@/lib/predictions';
import { shareImage } from '@/lib/share';
import { renderShareImage } from '@/lib/shareCanvas';
import { newId } from '@/lib/id';

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Goals list under match
const GoalsList = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
  padding-top: ${({ theme }) => theme.spacing.md};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};
  
  strong {
    color: ${({ theme }) => theme.colors.text.primary};
  }

  @media (max-width: 480px) {
    font-size: 13px;
  }
`;

// Plain inline (not flex): flex would turn ", " into a separate item and break spacing
const GoalItem = styled.span`
  display: inline;
`;

// Form styling
const FormCard = styled(Card)`
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  animation: ${fadeIn} 0.3s ease;
`;

const GoalInputRow = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 10px;
  padding: 12px;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  flex-wrap: wrap;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
`;

const AssistMark = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.secondary};
  white-space: nowrap;
`;

const GoalAssist = styled.span`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-weight: 400;
`;

const livePulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`;

const LiveDot = styled.span`
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.error};
  margin-right: 6px;
  animation: ${livePulse} 1.2s ease-in-out infinite;
`;

const LiveBanner = styled(Link)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid rgba(255, 138, 122, 0.45);
  background: rgba(255, 138, 122, 0.1);
  color: ${({ theme }) => theme.colors.text.primary};
  text-decoration: none;
  font-size: 15px;

  strong {
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 18px;
  }
`;

const DayHeader = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 40px;
`;

const DaySub = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: 12px;

  .tag {
    font-size: 14px;
    padding: 6px 12px;
    border: 1px dashed ${({ theme }) => theme.colors.border};
    border-radius: 8px;
  }
`;

const MatchActions = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
`;

const LineupAlert = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 14px 18px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid rgba(255, 201, 51, 0.4);
  background: rgba(255, 201, 51, 0.08);
  font-size: 14px;

  > div {
    flex: 1;
    min-width: 240px;
  }
  span {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

const MvpRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`;

const MvpName = styled.div`
  font-size: 22px;
  font-weight: 800;
  font-family: ${({ theme }) => theme.typography.heading};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const MvpMeta = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const AchievementChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const AchievementChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 13px;
  font-weight: 600;
`;

const ScoreInput = styled.input`
  width: 100%;
  padding: 16px;
  border: 2px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: 24px;
  font-weight: 700;
  text-align: center;
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.heading};
  -webkit-appearance: none;
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const ValidationError = styled.div`
  color: ${({ theme }) => theme.colors.error};
  font-size: 12px;
  margin-top: 6px;
  display: flex;
  align-items: center;
  gap: 4px;
  
  &::before {
    content: '⚠️';
    font-size: 12px;
  }
`;

const FinishedBanner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 14px 18px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};

  > div {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  strong {
    font-size: 16px;
  }
  span {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
  a {
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

const BottomActions = styled.div`
  margin-top: 8px;
  padding-top: 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  @media (max-width: 600px) {
    > button {
      flex: 1 1 calc(50% - 4px);
    }
  }
`;

const RecordActions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

// Modal overlay
const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: ${({ theme }) => theme.spacing.md};
  animation: ${fadeIn} 0.2s ease;
`;

const ModalContent = styled(Card)`
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: ${fadeIn} 0.3s ease;
`;

const GoalRowActions = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
  }
`;

// Standings table row highlighting
const StandingsCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.md};

  @media (max-width: 480px) {
    padding: 10px 8px;
  }
`;

interface GoalInput {
  playerId: string;
  teamId: string;
  assistPlayerId: string; // '' = no assist
  minute?: number; // kept when editing a match recorded in live mode
}

export const GameDayView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const {
    getGameDay,
    teams,
    players,
    addMatch,
    updateMatch,
    deleteMatch,
    getTeamDayStats,
    transferPlayer,
    updateGameDay,
    deleteGameDay,
    achievementEvents,
  } = useApp();

  // Form state
  const [showAddMatch, setShowAddMatch] = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);
  const [editingMatchId, setEditingMatchId] = useState<string | null>(null);

  const [team1Id, setTeam1Id] = useState('');
  const [team2Id, setTeam2Id] = useState('');
  const [score1Input, setScore1Input] = useState('0');
  const [score2Input, setScore2Input] = useState('0');
  const [goalInputs, setGoalInputs] = useState<GoalInput[]>([]);
  const [editingMatchTimestamp, setEditingMatchTimestamp] = useState<number | null>(null);

  // The match form sits below the list: bring it into view when it opens (add or edit)
  const matchFormRef = useRef<HTMLDivElement>(null);
  const [isSharing, setIsSharing] = useState(false);

  const [transferPlayerId, setTransferPlayerId] = useState('');
  const [transferFromTeamId, setTransferFromTeamId] = useState('');
  const [transferToTeamId, setTransferToTeamId] = useState('');

  const gameDay = getGameDay(id || '');

  // Set default teams when component loads
  useEffect(() => {
    if (teams.length >= 2 && !team1Id && !team2Id) {
      setTeam1Id(teams[0].id);
      setTeam2Id(teams[1].id);
    }
  }, [teams, team1Id, team2Id]);

  useEffect(() => {
    if (showAddMatch) matchFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [showAddMatch, editingMatchId]);

  // Prevent selecting same team for both sides
  useEffect(() => {
    if (team1Id && team1Id === team2Id) {
      const differentTeam = teams.find(t => t.id !== team1Id);
      if (differentTeam) {
        setTeam2Id(differentTeam.id);
      }
    }
  }, [team1Id, team2Id, teams]);

  // Auto-select "from team" for transfers
  useEffect(() => {
    if (transferPlayerId && gameDay) {
      const assignment = gameDay.playerTeamAssignments.find(
        pa => pa.playerId === transferPlayerId
      );
      if (assignment) {
        setTransferFromTeamId(assignment.teamId);
        if (transferToTeamId === assignment.teamId) {
          setTransferToTeamId('');
        }
      }
    }
  }, [transferPlayerId, gameDay, transferToTeamId]);

  // Show not found message if game day doesn't exist
  if (!gameDay) {
    return (
      <Container>
        <Card $variant="glow">
          <EmptyState>
            <p>Ігровий день не знайдено</p>
          </EmptyState>
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <Button onClick={() => navigate('/')}>← Назад до списку</Button>
          </div>
        </Card>
      </Container>
    );
  }

  const stats = getTeamDayStats(gameDay.id);

  // Helper functions
  const getTeamName = (teamId: string) =>
    teams.find(t => t.id === teamId)?.name || '?';

  const getTeamColor = (teamId: string) =>
    teams.find(t => t.id === teamId)?.color || '#8a8a7c';

  const getPlayerName = (playerId: string) =>
    players.find(p => p.id === playerId)?.name || '?';

  // Players of a team at the time of the match being edited (or right now for a new match),
  // so goals of players transferred later can still be edited correctly.
  const getPlayersForTeam = (teamId: string): Player[] => {
    const at = editingMatchTimestamp ?? Number.MAX_SAFE_INTEGER;
    return gameDay.playerTeamAssignments
      .filter(pa => getPlayerTeamAtTime(gameDay, pa.playerId, at) === teamId)
      .map(pa => players.find(p => p.id === pa.playerId))
      .filter((p): p is Player => Boolean(p));
  };

  const getAvailableTeamsForTeam2 = () => {
    return teams.filter(t => t.id !== team1Id);
  };

  const getAvailableTeamsForTransfer = () => {
    return teams.filter(t => t.id !== transferFromTeamId);
  };

  const parseScore = (value: string): number => {
    const parsed = parseInt(value, 10);
    return isNaN(parsed) ? 0 : Math.max(0, parsed);
  };

  const getTotalPlayerGoalsForTeam = (teamId: string): number =>
    goalInputs.filter(g => g.teamId === teamId).length;

  // Validation
  const score1 = parseScore(score1Input);
  const score2 = parseScore(score2Input);
  const team1PlayerGoals = getTotalPlayerGoalsForTeam(team1Id);
  const team2PlayerGoals = getTotalPlayerGoalsForTeam(team2Id);
  
  const team1GoalsExceeded = team1PlayerGoals > score1;
  const team2GoalsExceeded = team2PlayerGoals > score2;
  const hasValidationErrors = team1GoalsExceeded || team2GoalsExceeded;

  // Form handlers
  const handleAddGoal = (teamId: string) => {
    const teamPlayers = getPlayersForTeam(teamId);
    if (teamPlayers.length === 0) {
      alert('У цій команді немає гравців');
      return;
    }
    setGoalInputs([...goalInputs, { playerId: teamPlayers[0].id, teamId, assistPlayerId: '' }]);
  };

  const handleRemoveGoal = (index: number) => {
    setGoalInputs(goalInputs.filter((_, i) => i !== index));
  };

  const handleGoalChange = (index: number, field: 'playerId' | 'assistPlayerId', value: string) => {
    setGoalInputs(
      goalInputs.map((g, i) => {
        if (i !== index) return g;
        const next = { ...g, [field]: value };
        // A player cannot assist their own goal
        if (next.assistPlayerId === next.playerId) next.assistPlayerId = '';
        return next;
      })
    );
  };

  const resetForm = () => {
    setScore1Input('0');
    setScore2Input('0');
    setGoalInputs([]);
    setShowAddMatch(false);
    setEditingMatchId(null);
    setEditingMatchTimestamp(null);
    if (teams.length >= 2) {
      setTeam1Id(teams[0].id);
      setTeam2Id(teams[1].id);
    }
  };

  const handleSaveMatch = async () => {
    if (team1Id === team2Id) {
      alert('Виберіть різні команди');
      return;
    }

    if (hasValidationErrors) {
      alert('Кількість голів гравців перевищує загальний рахунок команди');
      return;
    }

    const goals: Goal[] = goalInputs.map(g => ({
      id: newId(),
      playerId: g.playerId,
      teamId: g.teamId,
      ...(g.assistPlayerId ? { assistPlayerId: g.assistPlayerId } : {}),
      ...(g.minute ? { minute: g.minute } : {}),
    }));

    if (editingMatchId) {
      // Optimistic: applied locally at once, synced in the background
      updateMatch(gameDay.id, editingMatchId, {
        team1Id,
        team2Id,
        score1,
        score2,
        goals,
      }).catch(() => {});
    } else {
      // Optimistic: shown at once from the local cache, synced in the background
      addMatch(gameDay.id, {
        team1Id,
        team2Id,
        score1,
        score2,
        goals,
        timestamp: Date.now(),
      }).catch(() => {});
    }

    resetForm();
  };

  const handleEditMatch = (match: Match) => {
    setEditingMatchId(match.id);
    setTeam1Id(match.team1Id);
    setTeam2Id(match.team2Id);
    setScore1Input(match.score1.toString());
    setScore2Input(match.score2.toString());

    setEditingMatchTimestamp(match.timestamp);
    setGoalInputs(
      match.goals.map(g => ({
        playerId: g.playerId,
        teamId: g.teamId,
        assistPlayerId: g.assistPlayerId || '',
        minute: g.minute,
      }))
    );
    setShowAddMatch(true);
  };

  const handleCancelEdit = () => {
    resetForm();
  };

  const handleTransfer = async () => {
    if (!transferPlayerId || !transferFromTeamId || !transferToTeamId) {
      alert('Заповніть всі поля');
      return;
    }

    if (transferFromTeamId === transferToTeamId) {
      alert('Виберіть різні команди');
      return;
    }

    transferPlayer(gameDay.id, transferPlayerId, transferFromTeamId, transferToTeamId).catch(() => {});
    setShowTransfer(false);
    setTransferPlayerId('');
    setTransferFromTeamId('');
    setTransferToTeamId('');
  };

  // Group identical scorer+assist pairs: "Петро ×2 (Іван)"
  const groupGoals = (goals: Goal[]) => {
    const grouped = new Map<string, { playerId: string; teamId: string; assistPlayerId?: string; count: number; minutes: number[] }>();
    goals.forEach(goal => {
      const key = `${goal.playerId}|${goal.teamId}|${goal.assistPlayerId || ''}`;
      const entry = grouped.get(key) ?? { playerId: goal.playerId, teamId: goal.teamId, assistPlayerId: goal.assistPlayerId, count: 0, minutes: [] };
      entry.count++;
      if (goal.minute) entry.minutes.push(goal.minute);
      grouped.set(key, entry);
    });
    return Array.from(grouped.values());
  };

  // MVP of the day
  const dayPlayerStats = computeDayPlayerStats(gameDay);
  const dayStatsById = new Map(dayPlayerStats.map(s => [s.playerId, s]));
  const suggestedMvpId = suggestMvp(gameDay);
  const mvpStats = gameDay.mvpPlayerId ? dayStatsById.get(gameDay.mvpPlayerId) : undefined;
  const handleMvpChange = (playerId: string) => updateGameDay(gameDay.id, { mvpPlayerId: playerId });

  const lineupReport = analyzeLineups(gameDay);

  // Achievements earned on this game day
  const dayAchievements = achievementEvents.filter(e => e.gameDayId === gameDay.id);

  // Finishing publishes prediction results at once (otherwise they appear the next day).
  // Reversible, so no confirmation dialog.
  const setFinished = (finished: boolean) =>
    updateGameDay(gameDay.id, { finishedAt: finished ? Date.now() : null }).catch(() => {});

  const handleShare = async () => {
    setIsSharing(true);
    try {
      const blob = await renderShareImage({
        gameDay,
        title: fmtDayTitle(gameDay.date),
        subtitle: fmtDaySub(gameDay.date),
        standings: stats,
        dayStats: dayPlayerStats,
        achievements: dayAchievements,
        players,
        teams,
        footer: `${window.location.host}${import.meta.env.BASE_URL}`.replace(/\/$/, ''),
      });
      await shareImage(blob, `futsal-${gameDay.date}.png`, fmtDayTitle(gameDay.date));
    } catch (error) {
      console.error('Share failed:', error);
      alert('Не вдалося створити картинку');
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <Container>
      <DayHeader>
        <SectionLabel style={{ margin: 0 }}>Ігровий день</SectionLabel>
        <Title style={{ margin: 0 }}>{fmtDayTitle(gameDay.date)}</Title>
        <DaySub>
          {fmtDaySub(gameDay.date)}
          {gameDay.name && gameDay.name !== fmtDayTitle(gameDay.date) && <span className="tag">{gameDay.name}</span>}
        </DaySub>
      </DayHeader>

      {/* Finished: results are final, predictions scored */}
      {gameDay.finishedAt && (
        <FinishedBanner role="status">
          <div>
            <strong>✓ Ігровий день завершено</strong>
            <span>
              {new Date(gameDay.finishedAt).toLocaleString('uk-UA', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })} ·
              результати прогнозів опубліковано
              {isAdmin && !gameDay.mvpPlayerId && (
                <>
                  {' · '}
                  <a href="#mvp" onClick={e => { e.preventDefault(); document.getElementById('mvp')?.scrollIntoView({ behavior: 'smooth' }); }}>
                    обери MVP дня
                  </a>
                </>
              )}
            </span>
          </div>
          {isAdmin && (
            <Button $variant="secondary" $size="sm" onClick={() => setFinished(false)}>
              Відновити день
            </Button>
          )}
        </FinishedBanner>
      )}

      {/* Match in progress */}
      {gameDay.liveMatch && (
        <LiveBanner to={`/game-day/${gameDay.id}/live`}>
          <span>
            <LiveDot /> Наживо: {getTeamName(gameDay.liveMatch.team1Id)}{' '}
            <strong>
              {gameDay.liveMatch.score1}:{gameDay.liveMatch.score2}
            </strong>{' '}
            {getTeamName(gameDay.liveMatch.team2Id)}
          </span>
          <span>{isAdmin ? 'Продовжити →' : 'Дивитись →'}</span>
        </LiveBanner>
      )}

      {/* Prediction while the window is open (until the 3rd match) */}
      {isPredictable(gameDay) && <PredictionCard day={gameDay} teams={teams} players={players} />}
      {gameDay.playerTeamAssignments.length === 0 && gameDay.matches.length === 0 && gameDay.date >= new Date().toISOString().slice(0, 10) && (
        <PredictionSoon />
      )}

      {/* Standings: compact, fits a phone without horizontal scroll */}
      <StandingsCard>
        {stats.length === 0 ? (
          <EmptyState>
            <p>Немає даних</p>
            <p>Додайте матчі, щоб побачити таблицю</p>
          </EmptyState>
        ) : (
          <StandingsTable stats={stats} />
        )}
      </StandingsCard>

      {/* Matches Section */}
      <Card>
        <Subtitle>Матчі</Subtitle>

        {/* Matches List */}
        {gameDay.matches.length === 0 ? (
          <EmptyState>
            <p>Ще немає матчів</p>
            <p>Додайте перший матч, щоб почати</p>
          </EmptyState>
        ) : (
          <MatchList>
            {sortMatches(gameDay.matches).map((match, index) => (
              <MatchRow
                key={match.id}
                match={match}
                team1={teams.find(t => t.id === match.team1Id)}
                team2={teams.find(t => t.id === match.team2Id)}
                caption={`Матч ${index + 1} · ${new Date(match.timestamp).toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })}`}
              >
                {match.goals.length > 0 && (
                  <GoalsList>
                    {groupGoals(match.goals).map((goalInfo, idx, arr) => (
                      <GoalItem key={idx}>
                        {/* keep the ball with the name when the line wraps */}
                        <span style={{ whiteSpace: 'nowrap' }}>
                          <TeamBall
                            $color={teams.find(t => t.id === goalInfo.teamId)?.color ?? '#8a8a7c'}
                            title={teams.find(t => t.id === goalInfo.teamId)?.name}
                          />
                          {getPlayerName(goalInfo.playerId)}
                        </span>
                        {goalInfo.count > 1 && ` ×${goalInfo.count}`}
                        {goalInfo.assistPlayerId && (
                          <GoalAssist> (пас: {getPlayerName(goalInfo.assistPlayerId)})</GoalAssist>
                        )}
                        {goalInfo.minutes.length > 0 && (
                          <GoalAssist> {goalInfo.minutes.map(m => `${m}'`).join(', ')}</GoalAssist>
                        )}
                        {idx < arr.length - 1 && ', '}
                      </GoalItem>
                    ))}
                  </GoalsList>
                )}
                {isAdmin && (
                  <MatchActions>
                    <Button
                      $variant="secondary"
                      $size="sm"
                      onClick={() => handleEditMatch(match)}
                      disabled={editingMatchId === match.id}
                    >
                      Редагувати
                    </Button>
                    <Button
                      $variant="danger"
                      $size="sm"
                      onClick={() => {
                        if (window.confirm('Видалити цей матч?')) {
                          deleteMatch(gameDay.id, match.id).catch(() => {});
                        }
                      }}
                    >
                      Видалити
                    </Button>
                  </MatchActions>
                )}
              </MatchRow>
            ))}
          </MatchList>
        )}

        {/* Add/Edit Match Form */}
        {isAdmin && showAddMatch && (
          <FormCard ref={matchFormRef}>
            <Subtitle style={{ fontSize: '16px', marginBottom: '20px' }}>
              {editingMatchId ? '✏️ Редагування матчу' : '🆕 Новий матч'}
            </Subtitle>

            <MobileStack style={{ marginBottom: '20px' }}>
              <FormGroup style={{ flex: 1, margin: 0 }}>
                <Label>Команда 1</Label>
                <Select value={team1Id} onChange={e => setTeam1Id(e.target.value)}>
                  {teams.map(team => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </Select>
              </FormGroup>

              <FormGroup style={{ flex: 1, margin: 0 }}>
                <Label>Команда 2</Label>
                <Select value={team2Id} onChange={e => setTeam2Id(e.target.value)}>
                  {getAvailableTeamsForTeam2().map(team => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </Select>
              </FormGroup>
            </MobileStack>

            <MobileStack style={{ marginBottom: '20px' }}>
              <FormGroup style={{ flex: 1, margin: 0 }}>
                <Label>Рахунок {getTeamName(team1Id)}</Label>
                <ScoreInput
                  type="text"
                  inputMode="numeric"
                  value={score1Input}
                  onChange={e => {
                    const value = e.target.value;
                    if (value === '' || /^\d+$/.test(value)) {
                      setScore1Input(value);
                    }
                  }}
                  onBlur={() => {
                    if (score1Input === '') {
                      setScore1Input('0');
                    }
                  }}
                />
                {team1GoalsExceeded && (
                  <ValidationError>
                    Голів ({team1PlayerGoals}) більше ніж рахунок ({score1})
                  </ValidationError>
                )}
              </FormGroup>

              <FormGroup style={{ flex: 1, margin: 0 }}>
                <Label>Рахунок {getTeamName(team2Id)}</Label>
                <ScoreInput
                  type="text"
                  inputMode="numeric"
                  value={score2Input}
                  onChange={e => {
                    const value = e.target.value;
                    if (value === '' || /^\d+$/.test(value)) {
                      setScore2Input(value);
                    }
                  }}
                  onBlur={() => {
                    if (score2Input === '') {
                      setScore2Input('0');
                    }
                  }}
                />
                {team2GoalsExceeded && (
                  <ValidationError>
                    Голів ({team2PlayerGoals}) більше ніж рахунок ({score2})
                  </ValidationError>
                )}
              </FormGroup>
            </MobileStack>

            <FormGroup>
              <Label>Голи та асисти (необов'язково)</Label>
              <ButtonGroup>
                <Button
                  type="button"
                  $variant="secondary"
                  $size="sm"
                  onClick={() => handleAddGoal(team1Id)}
                >
                  ⚽ + {getTeamName(team1Id)}
                </Button>
                <Button
                  type="button"
                  $variant="secondary"
                  $size="sm"
                  onClick={() => handleAddGoal(team2Id)}
                >
                  ⚽ + {getTeamName(team2Id)}
                </Button>
              </ButtonGroup>
            </FormGroup>

            {goalInputs.map((g, index) => {
              const teamPlayers = getPlayersForTeam(g.teamId);
              return (
                <GoalInputRow key={index}>
                  <Badge $color={getTeamColor(g.teamId)}>{getTeamName(g.teamId)}</Badge>
                  <Select
                    aria-label="Автор голу"
                    value={g.playerId}
                    onChange={e => handleGoalChange(index, 'playerId', e.target.value)}
                    style={{ flex: 1, minWidth: '140px' }}
                  >
                    {teamPlayers.map(player => (
                      <option key={player.id} value={player.id}>
                        ⚽ {player.name}
                      </option>
                    ))}
                  </Select>
                  <AssistMark>пас</AssistMark>
                  <Select
                    aria-label="Асистент"
                    value={g.assistPlayerId}
                    onChange={e => handleGoalChange(index, 'assistPlayerId', e.target.value)}
                    style={{ flex: 1, minWidth: '140px' }}
                  >
                    <option value="">— без асиста —</option>
                    {teamPlayers
                      .filter(player => player.id !== g.playerId)
                      .map(player => (
                        <option key={player.id} value={player.id}>
                          🅰️ {player.name}
                        </option>
                      ))}
                  </Select>
                  <GoalRowActions>
                    <Button $variant="danger" $size="sm" onClick={() => handleRemoveGoal(index)}>
                      ✕
                    </Button>
                  </GoalRowActions>
                </GoalInputRow>
              );
            })}

            <ButtonGroup style={{ marginTop: '20px' }}>
              <Button onClick={handleSaveMatch} disabled={hasValidationErrors}>
                {editingMatchId ? '✓ Зберегти' : '+ Додати'}
              </Button>
              <Button $variant="ghost" onClick={handleCancelEdit}>
                Скасувати
              </Button>
            </ButtonGroup>
          </FormCard>
        )}

        {/* Recording: live (primary) or after the fact (secondary), side by side */}
        {isAdmin && !showAddMatch && (
          <RecordActions>
            <Button onClick={() => navigate(`/game-day/${gameDay.id}/live`)}>
              {gameDay.liveMatch ? 'Повернутися до матчу наживо' : 'Почати матч з таймером'}
            </Button>
            <Button $variant="secondary" onClick={() => setShowAddMatch(true)}>
              Внести зіграний матч
            </Button>
          </RecordActions>
        )}
      </Card>

      {/* MVP of the day */}
      {gameDay.matches.length > 0 && (
        <Card id="mvp">
          <Subtitle>MVP дня</Subtitle>
          <MvpRow>
            <div style={{ flex: 1, minWidth: '200px' }}>
              {gameDay.mvpPlayerId ? (
                <>
                  <MvpName>{getPlayerName(gameDay.mvpPlayerId)}</MvpName>
                  {mvpStats && (
                    <MvpMeta>
                      ⚽ {mvpStats.goals} · 🅰️ {mvpStats.assists} · {mvpStats.wins}В {mvpStats.draws}Н {mvpStats.losses}П
                    </MvpMeta>
                  )}
                </>
              ) : (
                <MvpMeta>
                  Ще не обрано
                  {suggestedMvpId && <> · за статистикою кандидат: <strong>{getPlayerName(suggestedMvpId)}</strong></>}
                </MvpMeta>
              )}
            </div>
            {isAdmin && (
              <ButtonGroup>
                <Select
                  aria-label="MVP дня"
                  value={gameDay.mvpPlayerId || ''}
                  onChange={e => handleMvpChange(e.target.value)}
                  style={{ minWidth: '200px' }}
                >
                  <option value="">— не обрано —</option>
                  {dayPlayerStats.map(s => (
                    <option key={s.playerId} value={s.playerId}>
                      {getPlayerName(s.playerId)} (⚽{s.goals} 🅰️{s.assists} · {s.points} оч.)
                    </option>
                  ))}
                </Select>
                {!gameDay.mvpPlayerId && suggestedMvpId && (
                  <Button $variant="secondary" $size="sm" onClick={() => handleMvpChange(suggestedMvpId)}>
                    Обрати кандидата
                  </Button>
                )}
              </ButtonGroup>
            )}
          </MvpRow>
        </Card>
      )}

      {/* Achievements of the day */}
      {dayAchievements.length > 0 && (
        <Card>
          <Subtitle>Досягнення дня</Subtitle>
          <AchievementChips>
            {dayAchievements.map((e, i) => {
              const def = ACHIEVEMENTS[e.achievementId];
              return (
                <AchievementChip key={i} title={def.description}>
                  {def.icon} {def.title} — {getPlayerName(e.playerId)}
                </AchievementChip>
              );
            })}
          </AchievementChips>
        </Card>
      )}

      {/* Everybody's predictions once the window has closed */}
      <DayPredictions day={gameDay} teams={teams} players={players} />

      {/* Line-up completeness */}
      {lineupReport.matches > 0 && !isLineupComplete(lineupReport) && (
        <LineupAlert role="status">
          <div>
            <strong>⚠️ Неповний склад.</strong>{' '}
            {lineupReport.incompleteMatches > 0 && (
              <>
                У {lineupReport.incompleteMatches} з {lineupReport.matches} матчів не записано жодного гравця{' '}
                {lineupReport.missingTeamIds.map(id => `«${getTeamName(id)}»`).join(', ')}.{' '}
              </>
            )}
            {lineupReport.thinTeams.length > 0 && (
              <>
                Мало гравців у{' '}
                {lineupReport.thinTeams.map(t => `«${getTeamName(t.teamId)}» (${t.players})`).join(', ')}.{' '}
              </>
            )}
            <span>Рейтинг і статистика дуетів цього дня рахуються наближено.</span>
          </div>
          {isAdmin && (
            <Button $size="sm" onClick={() => navigate(`/game-day/${gameDay.id}/edit`)}>
              ✏️ Доповнити склад
            </Button>
          )}
        </LineupAlert>
      )}

      {/* Actions at the bottom: the results come first */}
      <BottomActions>
        {isAdmin && !gameDay.finishedAt && gameDay.matches.length > 0 && (
          <Button
            $variant="secondary"
            onClick={() => setFinished(true)}
            disabled={!!gameDay.liveMatch}
            title={gameDay.liveMatch ? 'Спершу заверши матч, що йде наживо' : 'Опублікувати результати дня і прогнозів'}
          >
            {gameDay.liveMatch ? 'Спершу заверши матч наживо' : 'Завершити ігровий день'}
          </Button>
        )}
        {gameDay.matches.length > 0 && (
          <Button $variant="secondary" onClick={handleShare} disabled={isSharing}>
            {isSharing ? 'Готуємо картинку…' : 'Поділитися'}
          </Button>
        )}
        {isAdmin && (
          <>
            <Button $variant="secondary" onClick={() => setShowTransfer(true)}>
              Трансфер
            </Button>
            <Button $variant="secondary" onClick={() => navigate(`/game-day/${gameDay.id}/edit`)}>
              Склад і назва
            </Button>
            <Button
              $variant="danger"
              onClick={async () => {
                if (window.confirm(`Видалити ігровий день «${gameDay.name}» з усіма матчами? Це не можна скасувати.`)) {
                  await deleteGameDay(gameDay.id);
                  navigate('/');
                }
              }}
            >
              Видалити день
            </Button>
          </>
        )}
      </BottomActions>

      {/* Transfer Modal */}
      {isAdmin && showTransfer && (
        <Modal onClick={() => setShowTransfer(false)}>
          <ModalContent onClick={e => e.stopPropagation()}>
            <Subtitle>Трансфер гравця</Subtitle>

            <FormGroup>
              <Label>Гравець</Label>
              <Select
                value={transferPlayerId}
                onChange={e => setTransferPlayerId(e.target.value)}
              >
                <option value="">Виберіть гравця</option>
                {gameDay.playerTeamAssignments.map(pa => {
                  const player = players.find(p => p.id === pa.playerId);
                  const team = teams.find(t => t.id === pa.teamId);
                  return (
                    <option key={pa.playerId} value={pa.playerId}>
                      {player?.name} ({team?.name})
                    </option>
                  );
                })}
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>З команди</Label>
              <Select
                value={transferFromTeamId}
                disabled={true}
                style={{ opacity: 0.7 }}
              >
                <option value="">
                  {transferFromTeamId
                    ? getTeamName(transferFromTeamId)
                    : 'Автоматично'}
                </option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>До команди</Label>
              <Select
                value={transferToTeamId}
                onChange={e => setTransferToTeamId(e.target.value)}
                disabled={!transferFromTeamId}
              >
                <option value="">Виберіть команду</option>
                {getAvailableTeamsForTransfer().map(team => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))}
              </Select>
            </FormGroup>

            <ButtonGroup>
              <Button onClick={handleTransfer} disabled={!transferToTeamId}>
                ✓ Трансфер
              </Button>
              <Button $variant="ghost" onClick={() => setShowTransfer(false)}>
                Скасувати
              </Button>
            </ButtonGroup>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
};

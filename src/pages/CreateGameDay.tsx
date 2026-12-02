import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import {
  Container,
  Title,
  Card,
  Button,
  Input,
  Label,
  FormGroup,
  Select,
  MobileStack,
  ButtonGroup,
  PageHeader,
} from '@/components/UI';
import styled, { keyframes } from 'styled-components';
import { balanceTeams } from '@/lib/balance';
import { ELO_START } from '@/lib/elo';
import { balancerData } from '@/lib/seasons';
import { findPreviousLineup, MIN_TEAM_PLAYERS } from '@/lib/lineups';

// Animation for player cards
const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
`;

// Player assignment row
const PlayerAssignment = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: 10px;
  animation: ${slideIn} 0.2s ease;
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderLight};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }

  @media (max-width: 480px) {
    flex-wrap: wrap;
    gap: 8px;
  }
`;

// Team section container
const TeamSection = styled.div`
  margin-top: ${({ theme }) => theme.spacing.xl};
`;

// Team header badge
const TeamHeader = styled.div<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: 10px 16px;
  background: ${({ $color }) => $color};
  color: #0e100f;
  font-weight: 700;
  font-size: 14px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-family: ${({ theme }) => theme.typography.heading};
`;

// Player count in header
const PlayerCountBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 8px;
  background: rgba(255, 255, 255, 0.25);
  border-radius: ${({ theme }) => theme.borderRadius.full};
  font-size: 13px;
  font-weight: 600;
`;

// No players message
const NoPlayers = styled.p`
  color: ${({ theme }) => theme.colors.text.disabled};
  font-size: 14px;
  padding: ${({ theme }) => theme.spacing.md};
  text-align: center;
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1px dashed ${({ theme }) => theme.colors.border};
`;

// Info text below labels
const InfoText = styled.p`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 13px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

// Progress indicator
const ProgressBar = styled.div<{ $percentage: number }>`
  height: 4px;
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border-radius: 2px;
  margin-top: 8px;
  overflow: hidden;
  
  &::after {
    content: '';
    display: block;
    height: 100%;
    width: ${({ $percentage }) => $percentage}%;
    background: ${({ theme }) => theme.colors.gradients.primary};
    border-radius: 2px;
    transition: width 0.3s ease;
  }
`;

// Form card
const LineupWarning = styled.div`
  margin-top: ${({ theme }) => theme.spacing.lg};
  padding: 12px 16px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1px solid rgba(255, 201, 51, 0.4);
  background: rgba(255, 201, 51, 0.08);
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text.primary};

  ul {
    margin: 6px 0 6px 18px;
  }
  span {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

const BalancerCard = styled.div`
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border: 1px dashed ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const BalancerTitle = styled.div`
  font-weight: 700;
  font-family: ${({ theme }) => theme.typography.heading};
  margin-bottom: 4px;
`;

const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 12px;
`;

const ToggleChip = styled.button<{ $active: boolean; $color?: string }>`
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  border: 1px solid ${({ theme, $active, $color }) => ($active ? $color ?? theme.colors.primary : theme.colors.border)};
  background: ${({ theme, $active }) => ($active ? theme.colors.primaryLight : 'transparent')};
  color: ${({ theme, $active }) => ($active ? theme.colors.text.primary : theme.colors.text.secondary)};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  small {
    color: ${({ theme }) => theme.colors.text.secondary};
    font-weight: 500;
    margin-left: 4px;
  }
`;

const StrengthNote = styled.span`
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  opacity: 0.85;
`;

const FormCard = styled(Card)`
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const dayWord = (n: number) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'ігровий день';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'ігрові дні';
  return 'ігрових днів';
};

export const CreateGameDay: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { players, teams, gameDays, seasons, addGameDay, updateGameDay, getGameDay } = useApp();
  const { isAdmin, isLoading: isAuthLoading } = useAuth();
  const navigate = useNavigate();

  const isEditMode = !!id;
  const existingGameDay = id ? getGameDay(id) : undefined;

  // Redirect if not an admin (wait until auth state is known)
  useEffect(() => {
    if (!isAuthLoading && !isAdmin) {
      navigate('/');
    }
  }, [isAdmin, isAuthLoading, navigate]);

  // Form state
  const [name, setName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [playerAssignments, setPlayerAssignments] = useState<
    { playerId: string; teamId: string }[]
  >([]);

  // Load existing data in edit mode
  useEffect(() => {
    if (isEditMode && existingGameDay) {
      setName(existingGameDay.name);
      setDate(existingGameDay.date);
      setPlayerAssignments(
        existingGameDay.playerTeamAssignments.map(pa => ({
          playerId: pa.playerId,
          teamId: pa.teamId,
        }))
      );
    }
  }, [isEditMode, existingGameDay]);

  // --- Auto balancer ---
  // Ratings and chemistry of the season this day belongs to only (older seasons were not
  // always recorded correctly). Outside every season the whole history is used.
  const balance = useMemo(
    () => balancerData(gameDays, seasons, date, existingGameDay?.id),
    [gameDays, seasons, date, existingGameDay?.id]
  );
  const ratingOf = (playerId: string) => balance.elo.ratings[playerId]?.rating ?? ELO_START;
  const canBalance = !existingGameDay || existingGameDay.matches.length === 0;
  const [present, setPresent] = useState<Set<string>>(new Set());
  const [balanceTeamIds, setBalanceTeamIds] = useState<string[]>([]);
  const [seed, setSeed] = useState(1);

  // Default: everyone already in the form is "present", all teams take part
  useEffect(() => {
    if (existingGameDay) setPresent(new Set(existingGameDay.playerTeamAssignments.map(pa => pa.playerId)));
  }, [existingGameDay]);
  useEffect(() => {
    if (balanceTeamIds.length === 0 && teams.length > 0) setBalanceTeamIds(teams.map(t => t.id));
  }, [teams, balanceTeamIds.length]);

  const toggle = <T,>(set: Set<T>, value: T) => {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    return next;
  };

  const runBalance = (nextSeed: number) => {
    if (present.size < balanceTeamIds.length) {
      alert('Гравців менше, ніж команд');
      return;
    }
    const { assignment } = balanceTeams(Array.from(present), balanceTeamIds, ratingOf, balance.chemistry, {
      seed: nextSeed,
      baselineWinRate: balance.baselineWinRate,
    });
    setSeed(nextSeed);
    setPlayerAssignments(Object.entries(assignment).map(([playerId, teamId]) => ({ playerId, teamId })));
  };

  const playersByRating = [...players].sort((a, b) => ratingOf(b.id) - ratingOf(a.id));

  // Track which players are already assigned
  const assignedPlayerIds = new Set(playerAssignments.map(pa => pa.playerId));

  // Add a new player to assignments
  const handleAddPlayer = () => {
    if (teams.length === 0) return;
    
    // Find first available player
    const availablePlayer = players.find(p => !assignedPlayerIds.has(p.id));
    if (!availablePlayer) {
      alert('Всі гравці вже додані');
      return;
    }

    setPlayerAssignments([
      ...playerAssignments,
      { playerId: availablePlayer.id, teamId: teams[0].id },
    ]);
  };

  // Remove player from assignments
  const handleRemovePlayer = (index: number) => {
    setPlayerAssignments(playerAssignments.filter((_, i) => i !== index));
  };

  // Change player selection
  const handlePlayerChange = (index: number, playerId: string) => {
    // Check if player is already assigned elsewhere
    const isAlreadyAssigned = playerAssignments.some(
      (pa, i) => i !== index && pa.playerId === playerId
    );
    
    if (isAlreadyAssigned) {
      alert('Цей гравець вже доданий до іншої команди');
      return;
    }

    const updated = [...playerAssignments];
    updated[index].playerId = playerId;
    setPlayerAssignments(updated);
  };

  // Change team for a player
  const handleTeamChange = (index: number, teamId: string) => {
    const updated = [...playerAssignments];
    updated[index].teamId = teamId;
    setPlayerAssignments(updated);
  };

  // Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Будь ласка, введіть назву ігрового дня');
      return;
    }

    if (isEditMode && id) {
      // Update existing game day
      await updateGameDay(id, {
        name: name.trim(),
        date,
        playerTeamAssignments: playerAssignments.map(pa => ({
          playerId: pa.playerId,
          teamId: pa.teamId,
        })),
      });
      navigate(`/game-day/${id}`);
    } else {
      // Create new game day
      const gameDay = await addGameDay({
        name: name.trim(),
        date,
        playerTeamAssignments: playerAssignments.map(pa => ({
          playerId: pa.playerId,
          teamId: pa.teamId,
        })),
        matches: [],
        isActive: false,
      });
      navigate(`/game-day/${gameDay.id}`);
    }
  };

  // Group players by team for display
  // "Same as last time": copy the most recent recorded line-up
  const previousDay = findPreviousLineup(gameDays, id);
  const handleCopyPrevious = () => {
    if (!previousDay) return;
    if (
      playerAssignments.length > 0 &&
      !window.confirm(`Замінити поточний склад складом з «${previousDay.name}»?`)
    )
      return;
    const known = new Set(players.map(p => p.id));
    const copied = previousDay.playerTeamAssignments
      .filter(pa => known.has(pa.playerId))
      // start from the team each player began that day with (before transfers)
      .map(pa => ({ playerId: pa.playerId, teamId: pa.transfers?.length ? pa.transfers[0].fromTeamId : pa.teamId }));
    setPlayerAssignments(copied);
    setPresent(new Set(copied.map(pa => pa.playerId)));
  };

  // Warn about line-ups that would make ratings/chemistry inaccurate
  const teamSizes = teams.map(t => ({ team: t, size: playerAssignments.filter(pa => pa.teamId === t.id).length }));
  const usedTeams = teamSizes.filter(t => t.size > 0);
  const lineupWarnings =
    playerAssignments.length === 0
      ? []
      : [
          ...teamSizes
            .filter(t => t.size === 0 && usedTeams.length >= 2)
            .map(t => `«${t.team.name}» без гравців — якщо ця команда гратиме, додайте її склад`),
          ...teamSizes
            .filter(t => t.size > 0 && t.size < MIN_TEAM_PLAYERS)
            .map(t => `У «${t.team.name}» лише ${t.size} ${t.size === 1 ? 'гравець' : 'гравці'}`),
        ];

  const playersByTeam = teams.map(team => ({
    team,
    players: playerAssignments
      .map((pa, index) => ({ ...pa, index }))
      .filter(pa => pa.teamId === team.id),
  }));

  const availablePlayersCount = players.length - assignedPlayerIds.size;
  const assignmentPercentage = players.length > 0 
    ? (playerAssignments.length / players.length) * 100 
    : 0;

  return (
    <Container>
      <PageHeader>
        <Title style={{ margin: 0 }}>
          {isEditMode ? 'Склад і назва' : 'Новий ігровий день'}
        </Title>
      </PageHeader>

      <FormCard>
        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Назва</Label>
            <Input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Наприклад: Гра 15 грудня"
              autoFocus
            />
          </FormGroup>

          <FormGroup>
            <Label>Дата</Label>
            <Input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
            />
          </FormGroup>

          <FormGroup>
            <MobileStack>
              <div style={{ flex: 1 }}>
                <Label style={{ margin: 0 }}>👥 Гравці та команди</Label>
                <InfoText>
                  Додано: {playerAssignments.length} з {players.length} гравців
                </InfoText>
                <ProgressBar $percentage={assignmentPercentage} />
              </div>
              <ButtonGroup>
                {previousDay && (
                  <Button
                    type="button"
                    $variant="secondary"
                    onClick={handleCopyPrevious}
                    title={`Скопіювати склад з «${previousDay.name}»`}
                  >
                    ↺ Як минулого разу
                  </Button>
                )}
                <Button type="button" $variant="secondary" onClick={handleAddPlayer} disabled={availablePlayersCount === 0}>
                  + Додати гравця
                </Button>
              </ButtonGroup>
            </MobileStack>
          </FormGroup>

          {canBalance && players.length > 0 && teams.length >= 2 && (
            <BalancerCard>
              <BalancerTitle>⚖️ Автоподіл за рейтингом</BalancerTitle>
              <InfoText style={{ margin: 0 }}>
                Відмітьте, хто прийшов: команди підберуться рівні за силою, а найсильніші дуети розведуться по різних командах.
              </InfoText>
              <InfoText style={{ margin: 0 }}>
                {balance.season
                  ? `Рейтинг за сезон «${balance.season.name}»: ${balance.dayCount} ${dayWord(balance.dayCount)} до цієї дати.`
                  : `Дата поза сезонами, тому рейтинг за весь час (${balance.dayCount} ${dayWord(balance.dayCount)}).`}
                {balance.dayCount < 3 && ' Даних ще мало: рейтинги майже рівні, тож поділ буде близький до випадкового.'}
              </InfoText>

              <ChipRow>
                {playersByRating.map(p => (
                  <ToggleChip
                    key={p.id}
                    type="button"
                    $active={present.has(p.id)}
                    onClick={() => setPresent(toggle(present, p.id))}
                  >
                    {present.has(p.id) ? '✓ ' : ''}
                    {p.name}
                    <small>{ratingOf(p.id)}</small>
                  </ToggleChip>
                ))}
              </ChipRow>

              <InfoText style={{ margin: 0 }}>Команди:</InfoText>
              <ChipRow>
                {teams.map(t => (
                  <ToggleChip
                    key={t.id}
                    type="button"
                    $color={t.color}
                    $active={balanceTeamIds.includes(t.id)}
                    onClick={() => {
                      const next = balanceTeamIds.includes(t.id)
                        ? balanceTeamIds.filter(id => id !== t.id)
                        : teams.filter(x => x.id === t.id || balanceTeamIds.includes(x.id)).map(x => x.id);
                      if (next.length >= 2) setBalanceTeamIds(next);
                    }}
                  >
                    {t.name}
                  </ToggleChip>
                ))}
              </ChipRow>

              <ButtonGroup>
                <Button type="button" onClick={() => runBalance(seed)} disabled={present.size < 2}>
                  ⚖️ Розподілити ({present.size})
                </Button>
                <Button
                  type="button"
                  $variant="secondary"
                  onClick={() => runBalance(seed + 1)}
                  disabled={present.size < 2 || playerAssignments.length === 0}
                >
                  🔀 Інший варіант
                </Button>
              </ButtonGroup>
            </BalancerCard>
          )}

          {players.length === 0 && (
            <NoPlayers>
              ⚠️ Спочатку додайте гравців у розділі "Гравці"
            </NoPlayers>
          )}

          {playersByTeam.map(({ team, players: teamPlayers }) => (
            <TeamSection key={team.id}>
              <TeamHeader $color={team.color}>
                {team.name}
                <PlayerCountBadge>{teamPlayers.length}</PlayerCountBadge>
                {teamPlayers.length > 0 && (
                  <StrengthNote title="Середній рейтинг гравців команди">
                    ⭐ сер. {Math.round(teamPlayers.reduce((s, pa) => s + ratingOf(pa.playerId), 0) / teamPlayers.length)}
                  </StrengthNote>
                )}
              </TeamHeader>
              {teamPlayers.length === 0 ? (
                <NoPlayers>Немає гравців у цій команді</NoPlayers>
              ) : (
                teamPlayers.map(pa => (
                  <PlayerAssignment key={pa.index}>
                    <Select
                      value={pa.playerId}
                      onChange={e => handlePlayerChange(pa.index, e.target.value)}
                      style={{ flex: 2 }}
                    >
                      {players.map(player => {
                        const isAssignedElsewhere = 
                          assignedPlayerIds.has(player.id) && 
                          player.id !== pa.playerId;
                        return (
                          <option 
                            key={player.id} 
                            value={player.id}
                            disabled={isAssignedElsewhere}
                          >
                            {player.name}{isAssignedElsewhere ? ' (вже додано)' : ''}
                          </option>
                        );
                      })}
                    </Select>
                    <Select
                      value={pa.teamId}
                      onChange={e => handleTeamChange(pa.index, e.target.value)}
                      style={{ flex: 1 }}
                    >
                      {teams.map(team => (
                        <option key={team.id} value={team.id}>
                          {team.name}
                        </option>
                      ))}
                    </Select>
                    <Button
                      type="button"
                      $variant="danger"
                      $size="sm"
                      onClick={() => handleRemovePlayer(pa.index)}
                    >
                      ✕
                    </Button>
                  </PlayerAssignment>
                ))
              )}
            </TeamSection>
          ))}

          {lineupWarnings.length > 0 && (
            <LineupWarning role="status">
              <strong>⚠️ Неповний склад</strong>
              <ul>
                {lineupWarnings.map(w => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
              <span>Рейтинг і статистика дуетів рахуються лише для записаних гравців, тому вносьте всіх, хто грав.</span>
            </LineupWarning>
          )}

          <ButtonGroup style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border, #42433d)' }}>
            <Button type="submit">
              {isEditMode ? 'Зберегти зміни' : 'Створити ігровий день'}
            </Button>
            <Button
              type="button"
              $variant="ghost"
              onClick={() => navigate(isEditMode ? `/game-day/${id}` : '/')}
            >
              Скасувати
            </Button>
          </ButtonGroup>
        </form>
      </FormCard>
    </Container>
  );
};

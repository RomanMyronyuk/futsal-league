import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import styled, { css, keyframes } from 'styled-components';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Container, Card, Subtitle, Button, Select, Label, FormGroup, EmptyState, MobileStack } from '@/components/UI';
import { Goal, LiveMatch, Player } from '@/types';
import { getPlayerTeamAtTime, sortMatches } from '@/lib/stats';
import {
  addLiveGoal,
  formatClock,
  goalMinute,
  liveElapsedMs,
  newLiveMatch,
  pauseLive,
  resumeLive,
  suggestNextMatch,
  undoLastGoal,
  RotationMode,
  ROTATION_LABELS,
  crossedSignals,
} from '@/lib/live';
import { newId } from '@/lib/id';
import { playOneMinuteSignal, playTimeUpSignal, unlockAudio } from '@/lib/signals';

const DURATIONS = [5, 6, 7, 8, 10, 12, 15];
const DURATION_KEY = 'futsal-league:live-duration';
const ROTATION_KEY = 'futsal-league:live-rotation';
const SIGNALS_KEY = 'futsal-league:live-signals';

// --- hooks -------------------------------------------------------------------

/** Re-renders every `ms` while `active` (for the ticking clock). */
const useNow = (active: boolean, ms = 250) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [active, ms]);
  return now;
};

/** Keeps the phone screen on while a match is running (where supported). */
const useWakeLock = (active: boolean) => {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return;
    let lock: { release: () => Promise<void> } | null = null;
    const request = async () => {
      try {
        lock = await (navigator as Navigator & { wakeLock: { request: (t: 'screen') => Promise<typeof lock> } }).wakeLock.request('screen');
      } catch {
        // not allowed (battery saver, background tab) — the match still works
      }
    };
    request();
    const onVisible = () => document.visibilityState === 'visible' && request();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      lock?.release().catch(() => {});
    };
  }, [active]);
};

// --- styles ------------------------------------------------------------------

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`;

const LiveDot = styled.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.error};
  margin-right: 8px;
  animation: ${pulse} 1.2s ease-in-out infinite;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  h1 {
    font-size: 22px;
  }
  a {
    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: 14px;
    white-space: nowrap;
  }
`;

const Board = styled(Card)`
  text-align: center;
  padding: 24px 16px;
`;

const Teams = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
`;

const TeamName = styled.div<{ $color: string }>`
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: clamp(16px, 4vw, 24px);
  font-weight: 800;
  padding: 10px 8px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ $color }) => $color};
  color: #0e100f;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Score = styled.div`
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: clamp(56px, 16vw, 96px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;

  span {
    color: ${({ theme }) => theme.colors.text.disabled};
    margin: 0 4px;
  }
`;

const Clock = styled.div<{ $over: boolean; $paused: boolean }>`
  margin-top: 16px;
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: 40px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${({ $over, theme }) => ($over ? theme.colors.error : theme.colors.text.primary)};
  ${({ $paused }) =>
    $paused &&
    css`
      animation: ${pulse} 1.5s ease-in-out infinite;
    `}

  small {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: ${({ $over, theme }) => ($over ? theme.colors.error : theme.colors.text.secondary)};
    animation: none;
  }
`;

const GoalButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
`;

const BigButton = styled.button<{ $color?: string }>`
  min-height: 72px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background: ${({ $color, theme }) => $color ?? theme.colors.primary};
  color: #0e100f;
  font-size: 20px;
  font-weight: 800;
  font-family: ${({ theme }) => theme.typography.heading};
  cursor: pointer;
  touch-action: manipulation;

  &:active {
    transform: scale(0.98);
  }
  &:disabled {
    opacity: 0.5;
  }
`;

const Controls = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 16px;
`;

const Timeline = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const TimelineItem = styled.div<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border-left: 4px solid ${({ $color }) => $color};
  font-size: 15px;

  .minute {
    font-family: ${({ theme }) => theme.typography.heading};
    font-weight: 800;
    min-width: 36px;
  }
  .assist {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

const Sheet = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`;

const SheetBody = styled.div`
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.xl} ${({ theme }) => theme.borderRadius.xl} 0 0;
  padding: 20px 16px calc(20px + env(safe-area-inset-bottom));
`;

const Chips = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
  margin: 12px 0 16px;
`;

const Chip = styled.button<{ $muted?: boolean }>`
  min-height: 52px;
  padding: 8px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ $muted, theme }) => ($muted ? 'transparent' : theme.colors.backgroundSecondary)};
  color: ${({ $muted, theme }) => ($muted ? theme.colors.text.secondary : theme.colors.text.primary)};
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;

  &:active {
    background: ${({ theme }) => theme.colors.primaryLight};
  }
`;

const DurationChip = styled.button<{ $active: boolean }>`
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  border: 1px solid ${({ $active, theme }) => ($active ? theme.colors.primary : theme.colors.border)};
  background: ${({ $active, theme }) => ($active ? theme.colors.primaryLight : 'transparent')};
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: 600;
  cursor: pointer;
`;

const Reason = styled.p`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 14px;
  margin: 4px 0 16px;
`;

const RecentRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 14px;

  &:first-of-type {
    border-top: none;
  }
`;

// --- page --------------------------------------------------------------------

type Picker = { teamId: string; step: 'scorer' } | { teamId: string; step: 'assist'; scorerId: string };

export const LivePage: React.FC = () => {
  const { id = '' } = useParams<{ id: string }>();
  const { getGameDay, teams, players, updateLiveMatch, finishLiveMatch } = useApp();
  const { isAdmin } = useAuth();
  const gameDay = getGameDay(id);
  const live = gameDay?.liveMatch ?? null;

  const now = useNow(!!live && live.runningSince !== null);
  useWakeLock(!!live && isAdmin);

  // --- Timer signals (only on the admin's device that runs the match) ---
  const [signalsOn, setSignalsOnState] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SIGNALS_KEY) !== 'off';
    } catch {
      return true;
    }
  });
  const setSignalsOn = (on: boolean) => {
    setSignalsOnState(on);
    if (on) unlockAudio();
    try {
      localStorage.setItem(SIGNALS_KEY, on ? 'on' : 'off');
    } catch {
      // not remembered, fine
    }
  };

  // Browsers allow sound only after a tap: any tap on this page unlocks it
  useEffect(() => {
    if (!isAdmin) return;
    document.addEventListener('pointerdown', unlockAudio);
    return () => document.removeEventListener('pointerdown', unlockAudio);
  }, [isAdmin]);

  const remainingMs = live ? live.durationMin * 60000 - liveElapsedMs(live, now) : null;
  const prevRemaining = useRef<{ startedAt: number; ms: number } | null>(null);
  useEffect(() => {
    if (!live || remainingMs === null) {
      prevRemaining.current = null;
      return;
    }
    const prev = prevRemaining.current;
    prevRemaining.current = { startedAt: live.startedAt, ms: remainingMs };
    // first tick of this match on this device: just remember, don't fire
    if (!prev || prev.startedAt !== live.startedAt || !isAdmin || !signalsOn) return;
    crossedSignals(prev.ms, remainingMs, live.durationMin).forEach(signal =>
      signal === 'one-minute' ? playOneMinuteSignal() : playTimeUpSignal()
    );
  }, [live, remainingMs, isAdmin, signalsOn]);

  const [picker, setPicker] = useState<Picker | null>(null);
  const [busy, setBusy] = useState(false);
  const [rotation, setRotationState] = useState<RotationMode>(() => {
    try {
      return (localStorage.getItem(ROTATION_KEY) as RotationMode) === 'winner-stays' ? 'winner-stays' : 'round-robin';
    } catch {
      return 'round-robin';
    }
  });
  const setRotation = (mode: RotationMode) => {
    setRotationState(mode);
    try {
      localStorage.setItem(ROTATION_KEY, mode);
    } catch {
      // not remembered, fine
    }
  };
  const [duration, setDuration] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(DURATION_KEY)) || 7;
    } catch {
      return 7;
    }
  });

  const team = (tid: string) => teams.find(t => t.id === tid);
  const teamName = (tid: string) => team(tid)?.name ?? '?';
  const teamColor = (tid: string) => team(tid)?.color ?? '#8a8a7c';
  const playerName = (pid: string) => players.find(p => p.id === pid)?.name ?? '?';

  // Teams taking part today: with players assigned OR that already played today
  // (line-ups are often partial). All teams if that leaves fewer than two.
  const dayTeamIds = useMemo(() => {
    if (!gameDay) return [];
    const playing = teams
      .filter(
        t =>
          gameDay.playerTeamAssignments.some(pa => pa.teamId === t.id) ||
          gameDay.matches.some(m => m.team1Id === t.id || m.team2Id === t.id)
      )
      .map(t => t.id);
    return playing.length >= 2 ? playing : teams.map(t => t.id);
  }, [gameDay, teams]);

  const suggestion = gameDay ? suggestNextMatch(gameDay, dayTeamIds, rotation, teamName) : null;
  const [team1Id, setTeam1Id] = useState('');
  const [team2Id, setTeam2Id] = useState('');
  // Re-apply the suggestion whenever a match finishes
  const matchCount = gameDay?.matches.length ?? 0;
  useEffect(() => {
    if (suggestion) {
      setTeam1Id(suggestion.team1Id);
      setTeam2Id(suggestion.team2Id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchCount, rotation, suggestion?.team1Id, suggestion?.team2Id]);

  if (!gameDay) {
    return (
      <Container>
        <Card>
          <EmptyState>
            <p>Ігровий день не знайдено</p>
          </EmptyState>
        </Card>
      </Container>
    );
  }

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    try {
      await fn();
    } finally {
      setBusy(false);
    }
  };

  const start = () => {
    try {
      localStorage.setItem(DURATION_KEY, String(duration));
    } catch {
      // not remembered, fine
    }
    return run(() =>
      updateLiveMatch(gameDay.id, current => current ?? newLiveMatch(team1Id, team2Id, duration, Date.now()))
    );
  };

  const recordGoal = (teamId: string, scorerId: string, assistId?: string) => {
    setPicker(null);
    const at = Date.now();
    return run(() =>
      updateLiveMatch(gameDay.id, current => {
        if (!current) return current;
        const goal: Goal = {
          id: newId(),
          playerId: scorerId,
          teamId,
          minute: goalMinute(current, at),
          ...(assistId ? { assistPlayerId: assistId } : {}),
        };
        return addLiveGoal(current, goal);
      })
    );
  };

  const playersAtKickoff = (lm: LiveMatch, teamId: string): Player[] =>
    gameDay.playerTeamAssignments
      .filter(pa => getPlayerTeamAtTime(gameDay, pa.playerId, lm.startedAt) === teamId)
      .map(pa => players.find(p => p.id === pa.playerId))
      .filter((p): p is Player => Boolean(p))
      .sort((a, b) => a.name.localeCompare(b.name, 'uk'));

  const recent = sortMatches(gameDay.matches).slice(-5).reverse();

  // ---------------------------------------------------------------- no live match
  if (!live) {
    return (
      <Container>
        <Header>
          <h1>🔴 Live · {gameDay.name}</h1>
          <Link to={`/game-day/${gameDay.id}`}>← До дня</Link>
        </Header>

        {isAdmin ? (
          <Card>
            <Subtitle>Наступний матч #{gameDay.matches.length + 1}</Subtitle>
            <Controls style={{ justifyContent: 'flex-start', marginTop: 0, marginBottom: 8 }} role="radiogroup" aria-label="Система ротації">
              {(Object.keys(ROTATION_LABELS) as RotationMode[]).map(mode => (
                <DurationChip
                  key={mode}
                  role="radio"
                  aria-checked={rotation === mode}
                  $active={rotation === mode}
                  onClick={() => setRotation(mode)}
                >
                  {ROTATION_LABELS[mode]}
                </DurationChip>
              ))}
            </Controls>
            {suggestion && <Reason>💡 {suggestion.reason}</Reason>}
            <MobileStack style={{ marginBottom: 16 }}>
              <FormGroup style={{ flex: 1, margin: 0 }}>
                <Label>Команда 1</Label>
                <Select value={team1Id} onChange={e => setTeam1Id(e.target.value)} aria-label="Команда 1">
                  {teams.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </Select>
              </FormGroup>
              <FormGroup style={{ flex: 1, margin: 0 }}>
                <Label>Команда 2</Label>
                <Select value={team2Id} onChange={e => setTeam2Id(e.target.value)} aria-label="Команда 2">
                  {teams
                    .filter(t => t.id !== team1Id)
                    .map(t => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                </Select>
              </FormGroup>
            </MobileStack>
            <Label>Тривалість, хв</Label>
            <Controls style={{ justifyContent: 'flex-start', marginTop: 8, marginBottom: 20 }}>
              {DURATIONS.map(d => (
                <DurationChip key={d} $active={duration === d} onClick={() => setDuration(d)}>
                  {d}
                </DurationChip>
              ))}
            </Controls>
            <BigButton
              style={{ width: '100%' }}
              onClick={start}
              disabled={busy || !team1Id || !team2Id || team1Id === team2Id}
            >
              Почати матч
            </BigButton>
          </Card>
        ) : (
          <Card>
            <EmptyState>
              <p>Зараз матч не йде</p>
              <p>Сторінка оновиться сама, щойно почнеться наступний</p>
            </EmptyState>
          </Card>
        )}

        {recent.length > 0 && (
          <Card>
            <Subtitle>Останні матчі</Subtitle>
            {recent.map(m => (
              <RecentRow key={m.id}>
                <span>
                  {teamName(m.team1Id)} — {teamName(m.team2Id)}
                </span>
                <strong>
                  {m.score1}:{m.score2}
                </strong>
              </RecentRow>
            ))}
          </Card>
        )}
      </Container>
    );
  }

  // ---------------------------------------------------------------- live match
  const elapsed = liveElapsedMs(live, now);
  const remaining = live.durationMin * 60000 - elapsed;
  const over = remaining < 0;
  const paused = live.runningSince === null;

  return (
    <Container>
      <Header>
        <h1>
          <LiveDot />
          Матч #{gameDay.matches.length + 1}
        </h1>
        <Link to={`/game-day/${gameDay.id}`}>← До дня</Link>
      </Header>

      <Board>
        <Teams>
          <TeamName $color={teamColor(live.team1Id)}>{teamName(live.team1Id)}</TeamName>
          <Score aria-live="polite">
            {live.score1}
            <span>:</span>
            {live.score2}
          </Score>
          <TeamName $color={teamColor(live.team2Id)}>{teamName(live.team2Id)}</TeamName>
        </Teams>

        <Clock $over={over} $paused={paused} aria-label="Час матчу">
          {formatClock(elapsed)}
          <small>
            {paused ? '⏸ пауза · ' : ''}
            {over ? `час вийшов · +${formatClock(remaining)}` : `залишилось ${formatClock(remaining)}`}
          </small>
        </Clock>

        {isAdmin && (
          <>
            <GoalButtons>
              <BigButton $color={teamColor(live.team1Id)} onClick={() => setPicker({ teamId: live.team1Id, step: 'scorer' })} disabled={busy}>
                ⚽ Гол {teamName(live.team1Id)}
              </BigButton>
              <BigButton $color={teamColor(live.team2Id)} onClick={() => setPicker({ teamId: live.team2Id, step: 'scorer' })} disabled={busy}>
                ⚽ Гол {teamName(live.team2Id)}
              </BigButton>
            </GoalButtons>
            <Controls>
              {paused ? (
                <Button $variant="secondary" onClick={() => run(() => updateLiveMatch(gameDay.id, c => c && resumeLive(c, Date.now())))}>
                  ▶️ Продовжити
                </Button>
              ) : (
                <Button $variant="secondary" onClick={() => run(() => updateLiveMatch(gameDay.id, c => c && pauseLive(c, Date.now())))}>
                  ⏸ Пауза
                </Button>
              )}
              <Button
                $variant="ghost"
                disabled={live.goals.length === 0 || busy}
                onClick={() => run(() => updateLiveMatch(gameDay.id, c => c && undoLastGoal(c)))}
              >
                ↶ Скасувати гол
              </Button>
              <Button
                $variant="ghost"
                aria-pressed={signalsOn}
                title="Сигнал за 1 хвилину до кінця і фінальний свисток"
                onClick={() => setSignalsOn(!signalsOn)}
              >
                {signalsOn ? '🔔 Сигнали' : '🔕 Без сигналів'}
              </Button>
            </Controls>
          </>
        )}
      </Board>

      {live.goals.length > 0 && (
        <Card>
          <Subtitle>Голи</Subtitle>
          <Timeline>
            {[...live.goals].reverse().map(g => (
              <TimelineItem key={g.id} $color={teamColor(g.teamId)}>
                <span className="minute">{g.minute}'</span>
                <span>
                  ⚽ {g.playerId ? playerName(g.playerId) : 'Невідомий автор'}
                  {g.assistPlayerId && <span className="assist"> · 🅰️ {playerName(g.assistPlayerId)}</span>}
                </span>
              </TimelineItem>
            ))}
          </Timeline>
        </Card>
      )}

      {isAdmin && (
        <Card>
          <ButtonGroupWide>
            <BigButton
              onClick={() => window.confirm(`Завершити матч з рахунком ${live.score1}:${live.score2}?`) && run(() => finishLiveMatch(gameDay.id))}
              disabled={busy}
            >
              🏁 Завершити матч
            </BigButton>
            <Button
              $variant="ghost"
              onClick={() => window.confirm('Скасувати матч? Рахунок і голи не збережуться.') && run(() => updateLiveMatch(gameDay.id, () => null))}
              disabled={busy}
            >
              ✕ Скасувати матч
            </Button>
          </ButtonGroupWide>
        </Card>
      )}

      {picker && (
        <Sheet onClick={() => setPicker(null)}>
          <SheetBody onClick={e => e.stopPropagation()} role="dialog" aria-label="Гол">
            {picker.step === 'scorer' ? (
              <>
                <Subtitle style={{ marginBottom: 0 }}>Хто забив за «{teamName(picker.teamId)}»?</Subtitle>
                <Chips>
                  {playersAtKickoff(live, picker.teamId).map(p => (
                    <Chip key={p.id} onClick={() => setPicker({ teamId: picker.teamId, step: 'assist', scorerId: p.id })}>
                      {p.name}
                    </Chip>
                  ))}
                  <Chip $muted onClick={() => recordGoal(picker.teamId, '')}>
                    Невідомо
                  </Chip>
                </Chips>
              </>
            ) : (
              <>
                <Subtitle style={{ marginBottom: 0 }}>🅰️ Хто віддав пас на {playerName(picker.scorerId)}?</Subtitle>
                <Chips>
                  {playersAtKickoff(live, picker.teamId)
                    .filter(p => p.id !== picker.scorerId)
                    .map(p => (
                      <Chip key={p.id} onClick={() => recordGoal(picker.teamId, picker.scorerId, p.id)}>
                        {p.name}
                      </Chip>
                    ))}
                  <Chip $muted onClick={() => recordGoal(picker.teamId, picker.scorerId)}>
                    Без асиста
                  </Chip>
                </Chips>
              </>
            )}
            <Button $variant="ghost" onClick={() => setPicker(null)} style={{ width: '100%' }}>
              Скасувати
            </Button>
          </SheetBody>
        </Sheet>
      )}
    </Container>
  );
};

const ButtonGroupWide = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

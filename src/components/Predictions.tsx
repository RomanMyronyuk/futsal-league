import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Card, Subtitle, Select } from '@/components/UI';
import { TwoLineName } from '@/components/PlayerLink';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import { averageMatchesPerDay, dayWinChances, formatOdds, leagueDrawRate, teamRatings } from '@/lib/odds';
import { useDayPredictions, useMyPrediction } from '@/hooks/usePredictions';
import { GameDay, Player, Team } from '@/types';
import {
  CLOSE_AFTER_MATCHES,
  isDayFinished,
  scorePrediction,
  SCORER_POINTS,
  WINNER_POINTS,
} from '@/lib/predictions';

const WindowBox = styled.div<{ $open: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  margin: 4px 0 4px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};

  .head {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    font-weight: 600;
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ $open, theme }) => ($open ? theme.colors.online : theme.colors.text.secondary)};
  }
  .steps {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
  }
  .step {
    height: 6px;
    border-radius: 3px;
    background: ${({ theme }) => theme.colors.secondary};
  }
  .step.done {
    background: ${({ theme }) => theme.colors.text.secondary};
  }
  .note {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

/** "Відкрито · закриється після 3-го матчу" with a 3-step progress. */
export const PredictionWindow: React.FC<{ played: number }> = ({ played }) => {
  const left = Math.max(0, CLOSE_AFTER_MATCHES - played);
  const open = left > 0;
  return (
    <WindowBox $open={open} role="status">
      <span className="head">
        <span className="dot" aria-hidden="true" />
        {open
          ? `Прогнози відкриті · ще ${left} ${left === 1 ? 'матч' : 'матчі'} до закриття`
          : `Прогнози закрито після ${CLOSE_AFTER_MATCHES}-го матчу`}
      </span>
      <span className="steps" aria-hidden="true">
        {Array.from({ length: CLOSE_AFTER_MATCHES }, (_, i) => (
          <span key={i} className={i < played ? 'step done' : 'step'} />
        ))}
      </span>
      <span className="note">
        {open
          ? `Прогноз можна зробити або змінити, доки не записано ${CLOSE_AFTER_MATCHES}-й матч дня (зараз ${played} з ${CLOSE_AFTER_MATCHES}).`
          : 'Змінити прогноз уже не можна. Очки зʼявляться, щойно адмін завершить ігровий день (або автоматично наступного дня).'}
      </span>
    </WindowBox>
  );
};

const Hint = styled.p`
  font-size: 14px;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const Question = styled.p`
  font-size: 16px;
  font-weight: 600;
  margin: 20px 0 10px;
`;

const TeamPicks = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 8px;
`;

const TeamPick = styled.button<{ $color: string; $active: boolean }>`
  min-height: 56px;
  padding: 8px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 2px solid ${({ $color }) => $color};
  background: ${({ $active, $color }) => ($active ? $color : 'transparent')};
  color: ${({ $active, $color }) => ($active ? '#0e100f' : $color)};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;

  small {
    font-size: 12px;
    font-weight: 400;
    opacity: 0.8;
  }
  .odds {
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`;

const Status = styled.p`
  margin-top: 14px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};

  strong {
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 40px;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 15px;

  &:last-child {
    border-bottom: none;
  }

  .picks {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    font-size: 13px;
    text-align: right;
  }
  .miss {
    color: ${({ theme }) => theme.colors.text.secondary};
    text-decoration: line-through;
  }
  .points {
    text-align: right;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
`;

const Split = styled.div`
  display: flex;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  gap: 2px;
  margin: 8px 0 4px;
`;

const playersOfDay = (day: GameDay, players: Player[], teams: Team[]) =>
  teams
    .map(team => ({
      team,
      players: day.playerTeamAssignments
        .filter(pa => pa.teamId === team.id)
        .map(pa => players.find(p => p.id === pa.playerId))
        .filter((p): p is Player => !!p)
        .sort((a, b) => a.name.localeCompare(b.name, 'uk')),
    }))
    .filter(g => g.players.length > 0);

/** Shown while the window is open (before the 3rd match is recorded). */
export const PredictionCard: React.FC<{ day: GameDay; teams: Team[]; players: Player[] }> = ({ day, teams, players }) => {
  const { isAuthenticated } = useAuth();
  const { prediction, loaded, save, canPredict } = useMyPrediction(day.id);
  const [error, setError] = useState<string | null>(null);

  const groups = playersOfDay(day, players, teams);
  const dayTeams = groups.map(g => g.team);
  const played = day.matches.length;

  // Chances to win the day from today's line-ups (simulated round robin)
  const { elo, gameDays } = useApp();
  const teamKey = dayTeams.map(t => t.id).join(',');
  const odds = useMemo(
    () =>
      new Map(
        dayWinChances(teamKey.split(','), teamRatings(day, elo), {
          matches: averageMatchesPerDay(gameDays),
          drawRate: leagueDrawRate(gameDays),
        }).map(o => [o.teamId, o])
      ),
    [teamKey, day, elo, gameDays]
  );

  const submit = (winnerTeamId: string, topScorerId?: string) => {
    setError(null);
    save(winnerTeamId, topScorerId).catch(() =>
      setError('Не вдалося зберегти. Можливо, прогнози вже закрито (зіграно 3 матчі).')
    );
  };

  return (
    <Card>
      <Subtitle style={{ marginBottom: 6 }}>Прогноз дня</Subtitle>
      <Hint style={{ marginBottom: 12 }}>
        {WINNER_POINTS} очки за переможця дня, {SCORER_POINTS} за бомбардира.
      </Hint>
      <PredictionWindow played={played} />

      {!isAuthenticated ? (
        <Status>Увійди в акаунт (кнопка «Увійти» вгорі), щоб зробити прогноз.</Status>
      ) : !canPredict ? (
        <Status>Прогнози роблять гравці ліги: попроси адміністратора привʼязати твій акаунт до гравця.</Status>
      ) : !loaded ? null : (
        <>
          <Question>Хто виграє день?</Question>
          <Hint style={{ marginTop: -4, marginBottom: 10 }}>
            Шанси й коефіцієнти — за рейтингом гравців у сьогоднішніх складах.
          </Hint>
          <TeamPicks role="radiogroup" aria-label="Переможець дня">
            {dayTeams.map(team => {
              const count = groups.find(g => g.team.id === team.id)?.players.length ?? 0;
              const o = odds.get(team.id);
              return (
                <TeamPick
                  key={team.id}
                  role="radio"
                  aria-checked={prediction?.winnerTeamId === team.id}
                  $color={team.color}
                  $active={prediction?.winnerTeamId === team.id}
                  onClick={() => submit(team.id, prediction?.topScorerId)}
                >
                  {team.name}
                  {o && (
                    <span className="odds" title={`Середній рейтинг гравців: ${o.rating}`}>
                      {Math.round(o.chance * 100)}% · кф {formatOdds(o.odds)}
                    </span>
                  )}
                  <small>{count} гравців</small>
                </TeamPick>
              );
            })}
          </TeamPicks>

          <Question>Бомбардир дня</Question>
          <Select
            aria-label="Бомбардир дня"
            value={prediction?.topScorerId ?? ''}
            disabled={!prediction}
            onChange={e => prediction && submit(prediction.winnerTeamId, e.target.value || undefined)}
          >
            <option value="">{prediction ? '— не вибрано —' : 'Спершу обери переможця'}</option>
            {groups.map(g => (
              <optgroup key={g.team.id} label={g.team.name}>
                {g.players.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </Select>

          <Status role="status">
            {error ??
              (prediction ? (
                <>
                  Твій прогноз: <strong>{teams.find(t => t.id === prediction.winnerTeamId)?.name}</strong>
                  {prediction.topScorerId && (
                    <>
                      {' '}
                      · бомбардир <strong>{players.find(p => p.id === prediction.topScorerId)?.name}</strong>
                    </>
                  )}
                  . Чужі прогнози відкриються після {CLOSE_AFTER_MATCHES}-го матчу.
                </>
              ) : (
                'Ти ще не зробив прогноз.'
              ))}
          </Status>
        </>
      )}
    </Card>
  );
};

/** Shown after the window closes: everybody's picks and, when the day is over, the points. */
export const DayPredictions: React.FC<{ day: GameDay; teams: Team[]; players: Player[] }> = ({ day, teams, players }) => {
  const list = useDayPredictions(day);
  if (list.length === 0) return null;

  const finished = isDayFinished(day);
  const name = (id?: string) => players.find(p => p.id === id)?.name ?? '?';
  const team = (id: string) => teams.find(t => t.id === id);
  const rows = list
    .map(p => ({ p, s: scorePrediction(p, day, teams) }))
    .sort((a, b) => b.s.points - a.s.points || name(a.p.playerId).localeCompare(name(b.p.playerId), 'uk'));

  const votes = teams
    .map(t => ({ t, n: list.filter(p => p.winnerTeamId === t.id).length }))
    .filter(v => v.n > 0)
    .sort((a, b) => b.n - a.n);

  return (
    <Card>
      <Subtitle style={{ marginBottom: 6 }}>Прогнози ({list.length})</Subtitle>
      {!finished && <PredictionWindow played={day.matches.length} />}
      <Split aria-hidden="true">
        {votes.map(v => (
          <span key={v.t.id} style={{ flex: v.n, background: v.t.color }} />
        ))}
      </Split>
      <Hint>
        {votes.map(v => `${v.t.name} ${v.n}`).join(' · ')}

      </Hint>
      <div style={{ marginTop: 8 }}>
        {rows.map(({ p, s }) => (
          <Row key={p.uid}>
            <Link to={`/players/${p.playerId}`} style={{ color: 'inherit', textDecoration: 'none', fontWeight: 600 }}>
              <TwoLineName name={name(p.playerId)} />
            </Link>
            <span className="picks">
              <span className={finished && !s.winnerHit ? 'miss' : undefined} style={{ color: team(p.winnerTeamId)?.color }}>
                ● {team(p.winnerTeamId)?.name ?? '?'}
              </span>
              {p.topScorerId && (
                <span className={finished && s.scorerHit === false ? 'miss' : undefined}>⚽ {name(p.topScorerId)}</span>
              )}
            </span>
            <span className="points">{finished ? `+${s.points}` : '—'}</span>
          </Row>
        ))}
      </div>
    </Card>
  );
};

/** Upcoming day without teams yet: explain when predictions open. */
export const PredictionSoon: React.FC = () => (
  <Card>
    <Subtitle style={{ marginBottom: 6 }}>Прогноз дня</Subtitle>
    <Hint>
      Прогнози відкриються, щойно адміністратор сформує команди на цей день, і будуть відкриті до кінця{' '}
      {CLOSE_AFTER_MATCHES}-го матчу.
    </Hint>
  </Card>
);

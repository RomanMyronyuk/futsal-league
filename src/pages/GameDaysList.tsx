import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Container, Button, SectionLabel, EmptyState } from '@/components/UI';
import {
  CounterChip,
  daysWord,
  fmtMatchTime,
  GameDayCard,
  HeroMatch,
  MatchList,
  MatchRow,
  matchesWord,
} from '@/components/Scoreboard';
import { BibIcon, DuoIcon, PlusIcon } from '@/components/Icons';
import { sortGameDaysChronologically } from '@/lib/stats';

const PAGE = 12;

const Hero = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    gap: 16px;
    margin-bottom: 56px;
  }
`;

const Watermark = styled.span`
  position: absolute;
  left: -12px;
  top: -60px;
  font-size: 300px;
  font-weight: 600;
  font-style: italic;
  line-height: 0.8;
  letter-spacing: -0.04em;
  color: #151816;
  white-space: nowrap;
  pointer-events: none;
  user-select: none;

  @media (max-width: 900px) {
    display: none;
  }
`;

const Display = styled.h1`
  position: relative;
  margin: 0;
  font-size: clamp(56px, 11vw, 160px);
  font-weight: 600;
  font-style: italic;
  line-height: 0.9;
  letter-spacing: -0.02em;
`;

const Counters = styled.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  > span {
    background: ${({ theme }) => theme.colors.background};
  }
`;

const Actions = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const PrimaryPill = styled.button`
  flex: 1;
  max-width: 420px;
  height: 52px;
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.onPrimary};
  background: ${({ theme }) => theme.colors.primary};
  border: none;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;

  @media (max-width: 600px) {
    max-width: none;
  }
`;

const RoundLink = styled(Link)`
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 1px solid #2a2b27;
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text.primary};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    margin-bottom: 56px;
  }
`;

const SectionHead = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;

  p {
    margin: 0;
  }
  a {
    font-size: 14px;
    font-weight: 600;
    text-underline-offset: 4px;
    padding: 12px 0;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

export const GameDaysList: React.FC = () => {
  const { gameDays, teams } = useApp();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [shown, setShown] = useState(PAGE);

  const team = (id: string) => teams.find(t => t.id === id);

  const days = useMemo(() => sortGameDaysChronologically(gameDays).reverse(), [gameDays]);
  const totalMatches = gameDays.reduce((s, d) => s + d.matches.length, 0);

  // Latest matches across all days (newest first)
  const recent = useMemo(
    () =>
      days
        .flatMap(d => [...d.matches].sort((a, b) => b.timestamp - a.timestamp).map(m => ({ m, day: d })))
        .slice(0, 6),
    [days]
  );
  const liveDay = days.find(d => d.liveMatch);
  const [last, ...rest] = recent;

  // "Записати матч": today's game day if it exists, otherwise create one
  const today = new Date().toISOString().slice(0, 10);
  const todayDay = days.find(d => d.date === today);
  const recordMatch = () =>
    navigate(liveDay ? `/game-day/${liveDay.id}/live` : todayDay ? `/game-day/${todayDay.id}/live` : '/game-day/new');

  return (
    <Container>
      <Hero>
        <Watermark aria-hidden="true">FUTSAL</Watermark>
        <SectionLabel style={{ position: 'relative', margin: 0 }}>Ліга друзів</SectionLabel>
        <Display>Ігрові дні</Display>

        {days.length > 0 && (
          <Counters>
            <CounterChip value={days.length} label={daysWord(days.length)} />
            <CounterChip value={totalMatches} label={matchesWord(totalMatches)} />
          </Counters>
        )}

        {liveDay?.liveMatch ? (
          <div style={{ position: 'relative', paddingTop: 8 }}>
            <HeroMatch
              match={{ ...liveDay.liveMatch, id: 'live', gameDayId: liveDay.id, timestamp: liveDay.liveMatch.startedAt }}
              team1={team(liveDay.liveMatch.team1Id)}
              team2={team(liveDay.liveMatch.team2Id)}
              to={`/game-day/${liveDay.id}/live`}
              tag="Наживо"
              caption="Матч триває · дивитись"
            />
          </div>
        ) : (
          last && (
            <div style={{ position: 'relative', paddingTop: 8 }}>
              <HeroMatch
                match={last.m}
                team1={team(last.m.team1Id)}
                team2={team(last.m.team2Id)}
                to={`/game-day/${last.day.id}`}
              />
            </div>
          )
        )}

        <Actions>
          {isAdmin && (
            <PrimaryPill onClick={recordMatch}>
              <PlusIcon size={20} />
              {liveDay ? 'До матчу наживо' : 'Записати матч'}
            </PrimaryPill>
          )}
          <RoundLink to="/teams" aria-label="Команди" title="Команди">
            <BibIcon size={20} />
          </RoundLink>
          <RoundLink to="/duos" aria-label="Дуети" title="Дуети">
            <DuoIcon size={20} />
          </RoundLink>
        </Actions>
      </Hero>

      {rest.length > 0 && (
        <Section>
          <SectionHead>
            <SectionLabel>Останні матчі</SectionLabel>
            {last && <Link to={`/game-day/${last.day.id}`}>Усі</Link>}
          </SectionHead>
          <MatchList>
            {rest.map(({ m, day }) => (
              <MatchRow
                key={m.id}
                match={m}
                team1={team(m.team1Id)}
                team2={team(m.team2Id)}
                caption={fmtMatchTime(m.timestamp)}
                onClick={() => navigate(`/game-day/${day.id}`)}
              />
            ))}
          </MatchList>
        </Section>
      )}

      <Section>
        <SectionHead>
          <SectionLabel>Усі ігрові дні</SectionLabel>
          {isAdmin && days.length > 0 && (
            <Button $variant="secondary" onClick={() => navigate('/game-day/new')}>
              Новий ігровий день
            </Button>
          )}
        </SectionHead>

        {days.length === 0 ? (
          <EmptyState>
            <p>Перший ігровий день</p>
            <span>
              {isAdmin
                ? 'Створи день, поділи гравців на манішки і записуй рахунки прямо із залу.'
                : 'Ігрових днів ще немає. Щойно адміністратор створить перший, він зʼявиться тут.'}
            </span>
            {isAdmin && <Button onClick={() => navigate('/game-day/new')}>Створити день</Button>}
          </EmptyState>
        ) : (
          <>
            <Grid>
              {days.slice(0, shown).map(day => (
                <GameDayCard key={day.id} day={day} teams={teams} />
              ))}
            </Grid>
            {shown < days.length && (
              <Button $variant="secondary" onClick={() => setShown(shown + PAGE)} style={{ alignSelf: 'center' }}>
                Показати ще ({days.length - shown})
              </Button>
            )}
          </>
        )}
      </Section>
    </Container>
  );
};

import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Container, Button, SectionLabel, EmptyState } from '@/components/UI';
import {
  CounterChip,
  daysWord,
  fmtDaySub,
  fmtDayTitle,
  GameDayCard,
  HeroMatch,
  matchesWord,
} from '@/components/Scoreboard';
import { BibIcon, ChevronIcon, DuoIcon, PlusIcon } from '@/components/Icons';
import { StandingsTable } from '@/components/StandingsTable';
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

// Page title for screen readers only (the scoreboard is the visual headline)
const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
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

const LatestDay = styled(Link)`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid #2a2b27;
  color: ${({ theme }) => theme.colors.text.primary};
  text-decoration: none;
  transition: background 0.15s ease, border-color 0.15s ease;

  &:hover {
    background: #1f201e;
    border-color: ${({ theme }) => theme.colors.border};

    .open {
      background: ${({ theme }) => theme.colors.secondaryHover};
    }
  }

  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;

    > div {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
  }
  .kicker {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
  .title {
    font-size: 40px;
    font-weight: 600;
    font-style: italic;
    letter-spacing: -0.02em;
    line-height: 1;
  }
  .sub {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
  .chevron {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.secondary};
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .open {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 48px;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    background: ${({ theme }) => theme.colors.secondary};
    font-size: 16px;
    font-weight: 600;
    transition: background 0.15s ease;
  }

  @media (max-width: 600px) {
    padding: 16px 12px;

    .head {
      padding: 4px 4px 0;
    }
    .title {
      font-size: 33px;
    }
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
  const { gameDays, teams, getTeamDayStats } = useApp();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [shown, setShown] = useState(PAGE);

  const team = (id: string) => teams.find(t => t.id === id);

  const days = useMemo(() => sortGameDaysChronologically(gameDays).reverse(), [gameDays]);
  const totalMatches = gameDays.reduce((s, d) => s + d.matches.length, 0);

  const liveDay = days.find(d => d.liveMatch);
  // Most recent game day that has results: its table is the first thing on the page
  const latestDay = days.find(d => d.matches.length > 0);
  const latestTable = latestDay ? getTeamDayStats(latestDay.id).filter(t => t.matchesPlayed > 0) : [];

  // "Записати матч": today's game day if it exists, otherwise create one
  const today = new Date().toISOString().slice(0, 10);
  const todayDay = days.find(d => d.date === today);
  const recordMatch = () =>
    navigate(liveDay ? `/game-day/${liveDay.id}/live` : todayDay ? `/game-day/${todayDay.id}/live` : '/game-day/new');

  return (
    <Container>
      <Hero>
        <Watermark aria-hidden="true">FUTSAL</Watermark>
        <VisuallyHidden as="h1">Ігрові дні</VisuallyHidden>

        {latestDay && latestTable.length > 0 && (
          <LatestDay to={`/game-day/${latestDay.id}`} aria-label={`Відкрити ігровий день ${fmtDayTitle(latestDay.date)}`}>
            <div className="head">
              <div>
                <span className="kicker">Останній ігровий день</span>
                <span className="title">{fmtDayTitle(latestDay.date)}</span>
                <span className="sub">
                  {fmtDaySub(latestDay.date)} · {latestDay.matches.length} {matchesWord(latestDay.matches.length)}
                </span>
              </div>
              <span className="chevron" aria-hidden="true">
                <ChevronIcon />
              </span>
            </div>
            <StandingsTable stats={latestTable} />
            <span className="open">
              Відкрити день: матчі, голи, MVP
              <ChevronIcon size={18} />
            </span>
          </LatestDay>
        )}

        {liveDay?.liveMatch && (
          <HeroMatch
            match={{ ...liveDay.liveMatch, id: 'live', gameDayId: liveDay.id, timestamp: liveDay.liveMatch.startedAt }}
            team1={team(liveDay.liveMatch.team1Id)}
            team2={team(liveDay.liveMatch.team2Id)}
            to={`/game-day/${liveDay.id}/live`}
            tag="Наживо"
            caption="Матч триває · дивитись"
          />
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

      <Section>
        <SectionHead>
          <SectionLabel>Усі ігрові дні</SectionLabel>
          {isAdmin && days.length > 0 && (
            <Button $variant="secondary" onClick={() => navigate('/game-day/new')}>
              Новий ігровий день
            </Button>
          )}
        </SectionHead>

        {days.length > 0 && (
          <Counters>
            <CounterChip value={days.length} label={daysWord(days.length)} />
            <CounterChip value={totalMatches} label={matchesWord(totalMatches)} />
          </Counters>
        )}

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

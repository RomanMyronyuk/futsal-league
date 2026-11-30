import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useApp } from '@/context/AppContext';
import { Container, Title, Card, PageHeader, EmptyState } from '@/components/UI';
import { PlayerLink } from '@/components/PlayerLink';
import { SeasonSelector } from '@/components/SeasonSelector';
import { useSeasonData } from '@/hooks/useSeasonData';
import { computeRecords } from '@/lib/records';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const RecordCard = styled(Card)`
  margin: 0;
`;

const RecordTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 12px;

  .icon {
    font-size: 24px;
  }
`;

const Entry = styled.div<{ $first: boolean }>`
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  &:first-of-type {
    border-top: none;
  }

  .place {
    width: 22px;
    flex-shrink: 0;
    text-align: center;
  }
  .who {
    flex: 1;
    min-width: 0;
    font-weight: ${({ $first }) => ($first ? 700 : 500)};
    font-size: ${({ $first }) => ($first ? '16px' : '14px')};
  }
  .meta {
    font-size: 12px;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.text.secondary};

    a {
      color: inherit;
    }
  }
  .value {
    font-family: ${({ theme }) => theme.typography.heading};
    font-weight: 800;
    font-size: ${({ $first }) => ($first ? '20px' : '15px')};
    white-space: nowrap;
  }
`;

const fmt = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString('uk-UA', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

const MEDALS = ['🥇', '🥈', '🥉'];

export const RecordsPage: React.FC = () => {
  const { players, teams } = useApp();
  const { season, gameDays, elo } = useSeasonData();

  const records = useMemo(() => {
    const teamName = (id: string) => teams.find(t => t.id === id)?.name ?? '?';
    return computeRecords(gameDays, teamName, elo);
  }, [gameDays, teams, elo]);

  const name = (id: string) => players.find(p => p.id === id)?.name ?? '?';

  return (
    <Container>
      <PageHeader>
        <Title style={{ margin: 0 }}>🏆 Рекорди{season ? ` · ${season.name}` : ''}</Title>
        <SeasonSelector />
      </PageHeader>

      {records.length === 0 ? (
        <Card>
          <EmptyState>
            <p>Ще немає рекордів</p>
            <p>Зіграйте кілька матчів</p>
          </EmptyState>
        </Card>
      ) : (
        <Grid>
          {records.map(r => (
            <RecordCard key={r.id}>
              <RecordTitle>
                <span className="icon">{r.icon}</span>
                {r.title}
              </RecordTitle>
              {r.entries.map((e, i) => (
                <Entry key={i} $first={i === 0}>
                  <span className="place">{MEDALS[i]}</span>
                  <div className="who">
                    {e.playerIds.length > 0
                      ? e.playerIds.map(id => (
                          <PlayerLink key={id} playerId={id}>
                            {name(id)}
                          </PlayerLink>
                        ))
                      : e.detail}
                    <div className="meta">
                      {e.playerIds.length > 0 && e.detail && `${e.detail} · `}
                      {e.gameDayId ? <Link to={`/game-day/${e.gameDayId}`}>{fmt(e.date)}</Link> : fmt(e.date)}
                    </div>
                  </div>
                  <span className="value">{r.unit(e.value)}</span>
                </Entry>
              ))}
            </RecordCard>
          ))}
        </Grid>
      )}
    </Container>
  );
};

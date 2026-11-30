import React, { useMemo } from 'react';
import styled from 'styled-components';
import { useApp } from '@/context/AppContext';
import { Container, Title, Card, PageHeader, EmptyState, Table, TableWrapper, Th, Td, Tr } from '@/components/UI';
import { PlayerLink, TwoLineName } from '@/components/PlayerLink';
import { SeasonSelector } from '@/components/SeasonSelector';
import { useSeasonData } from '@/hooks/useSeasonData';
import { useAllPredictions } from '@/hooks/usePredictions';
import { CLOSE_AFTER_MATCHES, computeLeaderboard, SCORER_POINTS, WINNER_POINTS } from '@/lib/predictions';

const Rules = styled.p`
  font-size: 15px;
  line-height: 1.45;
  color: ${({ theme }) => theme.colors.text.muted};
  margin-bottom: 24px;
  max-width: 720px;
`;

const Board = styled(Table)`
  td,
  th {
    text-align: center;
  }
  td:nth-child(2),
  th:nth-child(2) {
    text-align: left;
  }
  .points {
    font-weight: 700;
    font-size: 18px;
  }

  @media (max-width: 600px) {
    th,
    td {
      padding: 10px 3px;
    }
  }
`;

export const PredictionsPage: React.FC = () => {
  const { players, teams } = useApp();
  const { gameDays, season } = useSeasonData();
  const { byDay, loading } = useAllPredictions(gameDays);
  const board = useMemo(() => computeLeaderboard(gameDays, byDay, teams), [gameDays, byDay, teams]);
  const name = (id: string) => players.find(p => p.id === id)?.name ?? '?';

  return (
    <Container>
      <PageHeader>
        <Title>Прогнози{season ? ` · ${season.name}` : ''}</Title>
        <SeasonSelector />
      </PageHeader>
      <Rules>
        Перед ігровим днем гравці ліги вгадують, яка команда виграє день ({WINNER_POINTS} очки) і хто стане бомбардиром дня (
        {SCORER_POINTS} очки). Прогноз можна змінювати до кінця {CLOSE_AFTER_MATCHES}-го матчу. Очки нараховуються, коли день
        завершився.
      </Rules>

      <Card>
        {loading ? (
          <p style={{ color: '#8a8a7c' }}>Завантаження…</p>
        ) : board.length === 0 ? (
          <EmptyState>
            <p>Ще немає результатів</p>
            <span>Зроби прогноз на сторінці найближчого ігрового дня — таблиця зʼявиться після його завершення.</span>
          </EmptyState>
        ) : (
          <TableWrapper>
            <Board>
              <thead>
                <tr>
                  <Th>#</Th>
                  <Th>Гравець</Th>
                  <Th title="Очки">О</Th>
                  <Th title="Скільки разів вгадав переможця дня">Перем.</Th>
                  <Th title="Скільки разів вгадав бомбардира">Бомб.</Th>
                  <Th title="Прогнозів зроблено">Прогн.</Th>
                  <Th title="Найдовша серія вгаданих переможців">Серія</Th>
                </tr>
              </thead>
              <tbody>
                {board.map((r, i) => (
                  <Tr key={r.playerId}>
                    <Td>{i + 1}</Td>
                    <Td>
                      <PlayerLink playerId={r.playerId}>
                        <TwoLineName name={name(r.playerId)} />
                      </PlayerLink>
                    </Td>
                    <Td className="points">{r.points}</Td>
                    <Td>{r.winnerHits}</Td>
                    <Td>{r.scorerHits}</Td>
                    <Td>{r.predictions}</Td>
                    <Td>{r.bestStreak}</Td>
                  </Tr>
                ))}
              </tbody>
            </Board>
          </TableWrapper>
        )}
      </Card>
    </Container>
  );
};

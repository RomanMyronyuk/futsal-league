import React, { useMemo, useState } from 'react';
import styled from 'styled-components';
import { useApp } from '@/context/AppContext';
import { Container, Title, Card, Subtitle, PageHeader, EmptyState, Select } from '@/components/UI';
import { PlayerLink, TwoLineName } from '@/components/PlayerLink';
import { SeasonSelector } from '@/components/SeasonSelector';
import { useSeasonData } from '@/hooks/useSeasonData';
import { Duo, getDuos, getPair, getPartners, winRate } from '@/lib/chemistry';
import { leagueWinRate } from '@/lib/stats';

const MIN_OPTIONS = [3, 5, 10];

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const Chip = styled.button<{ $active: boolean }>`
  padding: 6px 14px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  border: 1px solid ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.border)};
  background: ${({ theme, $active }) => ($active ? theme.colors.primaryLight : 'transparent')};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.text.secondary)};
  font-weight: 600;
  cursor: pointer;
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const DuoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

const DuoNames = styled.div`
  flex: 1;
  min-width: 0;
  font-size: 15px;
`;

const DuoMeta = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const Rate = styled.div<{ $value: number }>`
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: 20px;
  font-weight: 800;
  color: ${({ $value, theme }) =>
    $value >= 0.6 ? theme.colors.success : $value <= 0.4 ? theme.colors.error : theme.colors.text.primary};
`;

const MatrixWrapper = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`;

const Matrix = styled.table`
  border-collapse: separate;
  border-spacing: 3px;
  font-size: 12px;
`;

const RowHead = styled.th`
  text-align: right;
  padding-right: 8px;
  white-space: nowrap;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.secondary};
  position: sticky;
  left: 0;
  background: ${({ theme }) => theme.colors.surface};
  z-index: 1;
`;

const ColHead = styled.th`
  height: 90px;
  vertical-align: bottom;
  padding-bottom: 6px;

  span {
    display: inline-block;
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    white-space: nowrap;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

/**
 * Diverging scale centred on the league's average win rate (with 3 teams and draws it is
 * well below 50%): red = worse than usual, neutral = average, green = better.
 */
const cellStrength = (rate: number, baseline: number) => Math.max(-1, Math.min(1, (rate - baseline) / 0.3));

/** Better than average = cream, worse = muted coral; colour stays reserved for teams. */
const cellColor = (rate: number, baseline: number) => {
  const t = cellStrength(rate, baseline);
  return t >= 0 ? `rgba(255, 252, 225, ${0.08 + 0.8 * t})` : `rgba(255, 138, 122, ${0.08 + 0.55 * -t})`;
};

/** Dark text on strong cream cells, cream text otherwise (contrast). */
const cellInk = (rate: number, baseline: number) => (cellStrength(rate, baseline) > 0.45 ? '#0e100f' : '#fffce1');

const Cell = styled.td<{ $bg?: string; $ink?: string }>`
  width: 38px;
  min-width: 38px;
  height: 32px;
  text-align: center;
  border-radius: 6px;
  font-weight: 700;
  color: ${({ $ink, theme }) => $ink ?? theme.colors.text.primary};
  background: ${({ $bg, theme }) => $bg ?? theme.colors.backgroundSecondary};
`;

const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text.secondary};

  .bar {
    width: 140px;
    height: 8px;
    border-radius: 4px;
    background: linear-gradient(90deg, rgba(255, 138, 122, 0.63), rgba(255, 252, 225, 0.08), rgba(255, 252, 225, 0.88));
  }
`;

const MobileOnly = styled.div`
  @media (min-width: 768px) {
    display: none;
  }
`;

const DesktopOnly = styled.div`
  @media (max-width: 767px) {
    display: none;
  }
`;

const Hint = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-top: 12px;
`;

const PartnerRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 64px 44px;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  .who {
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: 16px;
  }
  .meta {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
  .bar {
    height: 6px;
    border-radius: 3px;
    background: ${({ theme }) => theme.colors.secondary};
    overflow: hidden;

    > span {
      display: block;
      height: 100%;
    }
  }
  .rate {
    text-align: right;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`;

const pct = (v: number) => `${Math.round(v * 100)}%`;

export const ChemistryPage: React.FC = () => {
  const { players } = useApp();
  const { chemistry, playerStats } = useSeasonData();
  const [minMatches, setMinMatches] = useState(3);

  const name = (id: string) => players.find(p => p.id === id)?.name ?? '?';

  const duos = useMemo(() => getDuos(chemistry, minMatches), [chemistry, minMatches]);
  const best = duos.slice(0, 5);
  // Never show the same pair in both lists
  const worst = duos.slice(Math.max(best.length, duos.length - 5)).reverse();

  // Matrix: active players ordered by matches played
  const matrixPlayers = [...playerStats]
    .filter(s => s.totalMatches > 0)
    .sort((a, b) => b.totalMatches - a.totalMatches)
    .map(s => s.playerId);

  // Phone view: partners of one player (defaults to the most active one)
  const [focusChoice, setFocusId] = useState('');
  const focusId = focusChoice || matrixPlayers[0] || '';
  const focusPartners = focusId ? getPartners(chemistry, focusId, minMatches) : [];

  // League-wide win rate per appearance, used as the neutral midpoint of the heatmap
  const baseline = leagueWinRate(playerStats);

  const renderDuo = (d: Duo) => (
    <DuoRow key={`${d.a}-${d.b}`}>
      <DuoNames>
        <PlayerLink playerId={d.a}>{name(d.a)}</PlayerLink> + <PlayerLink playerId={d.b}>{name(d.b)}</PlayerLink>
        <DuoMeta>
          {d.record.matches} матчів разом · {d.record.wins}В {d.record.draws}Н {d.record.losses}П
        </DuoMeta>
      </DuoNames>
      <Rate $value={winRate(d.record) - baseline + 0.5} title="Відсоток перемог разом">
        {pct(winRate(d.record))}
      </Rate>
    </DuoRow>
  );

  return (
    <Container>
      <PageHeader>
        <Title style={{ margin: 0 }}>Дуети</Title>
        <SeasonSelector />
      </PageHeader>

      <Card>
        <Controls>
          Мінімум матчів разом:
          {MIN_OPTIONS.map(n => (
            <Chip key={n} $active={minMatches === n} onClick={() => setMinMatches(n)}>
              {n}+
            </Chip>
          ))}
        </Controls>
      </Card>

      {duos.length === 0 ? (
        <Card>
          <EmptyState>
            <p>Замало даних</p>
            <p>Жодна пара ще не зіграла разом {minMatches}+ матчів</p>
          </EmptyState>
        </Card>
      ) : (
        <Columns>
          <Card>
            <Subtitle>Найкращі зв'язки</Subtitle>
            {best.map(renderDuo)}
          </Card>
          {worst.length > 0 && (
            <Card>
              <Subtitle>Не складається</Subtitle>
              {worst.map(renderDuo)}
            </Card>
          )}
        </Columns>
      )}

      {/* Phones: one player's partners as a list (the 15×15 map can't fit a phone) */}
      {matrixPlayers.length > 1 && (
        <MobileOnly>
          <Card>
            <Subtitle>З ким виграє</Subtitle>
            <Select
              aria-label="Гравець"
              value={focusId}
              onChange={e => setFocusId(e.target.value)}
              style={{ marginBottom: 12 }}
            >
              {matrixPlayers.map(id => (
                <option key={id} value={id}>
                  {name(id)}
                </option>
              ))}
            </Select>
            {focusPartners.length === 0 ? (
              <Hint>Немає партнерів з {minMatches}+ матчами разом</Hint>
            ) : (
              focusPartners.map(p => {
                const rate = winRate(p.together);
                return (
                  <PartnerRow key={p.otherId}>
                    <div className="who">
                      <PlayerLink playerId={p.otherId}><TwoLineName name={name(p.otherId)} /></PlayerLink>
                      <span className="meta">
                        {p.together.matches} матчів · {p.together.wins}В {p.together.draws}Н {p.together.losses}П
                      </span>
                    </div>
                    <span className="bar" aria-hidden="true">
                      <span style={{ width: `${Math.round(rate * 100)}%`, background: cellColor(rate, baseline) }} />
                    </span>
                    <span className="rate">{pct(rate)}</span>
                  </PartnerRow>
                );
              })
            )}
            <Hint>Середнє по лізі {pct(baseline)}. Повна карта всіх пар — на комп'ютері.</Hint>
          </Card>
        </MobileOnly>
      )}

      {matrixPlayers.length > 1 && (
        <DesktopOnly>
        <Card>
          <Subtitle>Карта: % перемог разом</Subtitle>
          <MatrixWrapper>
            <Matrix>
              <thead>
                <tr>
                  <th />
                  {matrixPlayers.map(id => (
                    <ColHead key={id}>
                      <span>{name(id)}</span>
                    </ColHead>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrixPlayers.map(rowId => (
                  <tr key={rowId}>
                    <RowHead>
                      <PlayerLink playerId={rowId}><TwoLineName name={name(rowId)} align="end" /></PlayerLink>
                    </RowHead>
                    {matrixPlayers.map(colId => {
                      if (rowId === colId) return <Cell key={colId} />;
                      const together = getPair(chemistry, rowId, colId)?.together;
                      if (!together || together.matches < minMatches) {
                        return (
                          <Cell key={colId} title={`${name(rowId)} + ${name(colId)}: ${together?.matches ?? 0} матчів`}>
                            ·
                          </Cell>
                        );
                      }
                      return (
                        <Cell
                          key={colId}
                          $bg={cellColor(winRate(together), baseline)}
                          $ink={cellInk(winRate(together), baseline)}
                          title={`${name(rowId)} + ${name(colId)}: ${together.wins}В ${together.draws}Н ${together.losses}П (${together.matches} матчів)`}
                        >
                          {Math.round(winRate(together) * 100)}
                        </Cell>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </Matrix>
          </MatrixWrapper>
          <Legend>
            гірше <span className="bar" /> краще · середнє по лізі {pct(baseline)} · «·» — менше {minMatches}{' '}
            матчів разом
          </Legend>
        </Card>
        </DesktopOnly>
      )}
    </Container>
  );
};

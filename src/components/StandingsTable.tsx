// Compact standings table: fits a 320px phone without horizontal scroll.
import React from 'react';
import styled from 'styled-components';
import { TeamDayStats } from '@/types';

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
  font-variant-numeric: tabular-nums;

  th,
  td {
    padding: 10px 6px;
    text-align: center;
    white-space: nowrap;
  }

  th {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.colors.text.secondary};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }

  td {
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .rank {
    width: 1%;
    color: ${({ theme }) => theme.colors.text.secondary};
  }

  .team {
    text-align: left;
    width: 100%;
    font-weight: 700;
  }

  .win {
    color: ${({ theme }) => theme.colors.success};
    font-weight: 600;
  }

  .loss {
    color: ${({ theme }) => theme.colors.error};
  }

  .goals {
    color: ${({ theme }) => theme.colors.text.secondary};
  }

  .points {
    font-family: ${({ theme }) => theme.typography.heading};
    font-weight: 800;
    font-size: 17px;
    color: ${({ theme }) => theme.colors.primary};
  }

  tr.leader td {
    background: ${({ theme }) => theme.colors.primaryLight};
  }

  @media (max-width: 480px) {
    font-size: 13px;

    th,
    td {
      padding: 8px 3px;
    }

    th {
      font-size: 10px;
    }

    .points {
      font-size: 15px;
    }
  }
`;

const TeamDot = styled.span<{ $color: string }>`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: 0;
  background: ${({ $color }) => $color};
`;


export const StandingsTable: React.FC<{ stats: TeamDayStats[] }> = ({ stats }) => (
  <Table>
    <thead>
      <tr>
        <th className="rank">#</th>
        <th className="team">Команда</th>
        <th title="Ігри">І</th>
        <th title="Перемоги">В</th>
        <th title="Нічиї">Н</th>
        <th title="Поразки">П</th>
        <th title="Забиті – пропущені м'ячі">М</th>
        <th title="Різниця м'ячів">РМ</th>
        <th title="Очки">О</th>
      </tr>
    </thead>
    <tbody>
      {stats.map((team, index) => {
        const leader = index === 0 && team.matchesPlayed > 0;
        return (
          <tr key={team.teamId} className={leader ? 'leader' : undefined}>
            <td className="rank">{leader ? '👑' : index + 1}</td>
            <td className="team">
              <TeamDot $color={team.teamColor} />
              {team.teamName}
            </td>
            <td>{team.matchesPlayed}</td>
            <td className="win">{team.wins}</td>
            <td>{team.draws}</td>
            <td className="loss">{team.losses}</td>
            <td className="goals">
              {team.goalsFor}–{team.goalsAgainst}
            </td>
            <td>{team.goalDifference > 0 ? `+${team.goalDifference}` : team.goalDifference}</td>
            <td className="points">{team.points}</td>
          </tr>
        );
      })}
    </tbody>
  </Table>
);

// Small builder helpers for tests.
import { GameDay, Goal, Match, Player, PlayerTeamAssignment, Team } from '@/types';

export const teams: Team[] = [
  { id: 'A', name: 'Сині', color: '#2196F3' },
  { id: 'B', name: 'Зелені', color: '#4CAF50' },
  { id: 'C', name: 'Червоні', color: '#F44336' },
];

export const player = (id: string): Player => ({ id, name: id.toUpperCase() });

let seq = 0;
export const goal = (playerId: string, teamId: string, assistPlayerId?: string): Goal => ({
  id: `g${++seq}`,
  playerId,
  teamId,
  ...(assistPlayerId ? { assistPlayerId } : {}),
});

export const match = (
  team1Id: string,
  score1: number,
  team2Id: string,
  score2: number,
  timestamp: number,
  goals: Goal[] = []
): Match => ({
  id: `m${++seq}`,
  gameDayId: 'x',
  team1Id,
  team2Id,
  score1,
  score2,
  goals,
  timestamp,
});

export const assign = (
  teamsByPlayer: Record<string, string>,
  transfers: Record<string, PlayerTeamAssignment['transfers']> = {}
): PlayerTeamAssignment[] =>
  Object.entries(teamsByPlayer).map(([playerId, teamId]) => ({
    playerId,
    teamId,
    ...(transfers[playerId] ? { transfers: transfers[playerId] } : {}),
  }));

export const gameDay = (
  id: string,
  date: string,
  playerTeamAssignments: PlayerTeamAssignment[],
  matches: Match[],
  extra: Partial<GameDay> = {}
): GameDay => ({
  id,
  date,
  name: id,
  isActive: false,
  playerTeamAssignments,
  matches,
  ...extra,
});

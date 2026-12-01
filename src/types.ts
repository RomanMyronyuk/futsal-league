// Основні типи даних

export interface Team {
  id: string;
  name: string;
  color: string;
}

export interface Player {
  id: string;
  name: string;
  /** Коли гравця додано (ms). Відсутнє в гравців, доданих до появи поля. */
  createdAt?: number;
}

export interface Goal {
  id: string;
  playerId: string;
  teamId: string;
  assistPlayerId?: string; // хто віддав передачу (необов'язково)
  minute?: number;
}

export interface Match {
  id: string;
  gameDayId: string;
  team1Id: string;
  team2Id: string;
  score1: number;
  score2: number;
  goals: Goal[];
  timestamp: number;
}

export interface PlayerTeamAssignment {
  playerId: string;
  teamId: string;
  // Для трекінгу трансферів під час дня
  transfers?: {
    fromTeamId: string;
    toTeamId: string;
    timestamp: number;
  }[];
}

export interface GameDay {
  id: string;
  date: string;
  name: string;
  playerTeamAssignments: PlayerTeamAssignment[];
  matches: Match[];
  isActive: boolean; // чи це поточний активний день
  mvpPlayerId?: string; // найкращий гравець дня (призначає адмін)
  liveMatch?: LiveMatch | null; // матч, що йде зараз (live-режим)
  finishedAt?: number | null; // коли адмін завершив день (результати прогнозів публікуються одразу)
}

// Матч, що триває зараз. Після завершення стає звичайним Match.
export interface LiveMatch {
  team1Id: string;
  team2Id: string;
  score1: number;
  score2: number;
  goals: Goal[];
  /** Коли таймер востаннє запущено (null = на паузі) */
  runningSince: number | null;
  /** Скільки мс зіграно до runningSince */
  elapsedMs: number;
  /** Тривалість матчу в хвилинах (для зворотного відліку) */
  durationMin: number;
  startedAt: number;
}

// Акаунт користувача (users/{uid})
export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string;
  /** Гравець, з яким пов'язаний акаунт (призначає адмін) */
  playerId?: string;
  createdAt: number;
}

// Сезон: діапазон дат для фільтрації статистики
export interface Season {
  id: string;
  name: string;
  startDate: string; // YYYY-MM-DD, включно
  endDate: string; // YYYY-MM-DD, включно
}

// Статистика команди (за один ігровий день)
export interface TeamDayStats {
  teamId: string;
  teamName: string;
  teamColor: string;
  matchesPlayed: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

// Статистика гравця (за весь час)
export interface PlayerStats {
  playerId: string;
  playerName: string;
  
  // Базові показники
  totalGoals: number;
  totalAssists: number;
  goalContributions: number; // голи + асисти
  totalMatches: number;
  gameDaysPlayed: number;
  goalsByTeam: {
    [teamId: string]: number;
  };
  
  // Результати матчів
  wins: number;
  draws: number;
  losses: number;
  
  // Командні показники (коли гравець на полі)
  teamGoalsFor: number;      // Забито командою
  teamGoalsAgainst: number;  // Пропущено командою
  
  // Розраховані коефіцієнти
  goalsPerMatch: number;     // Голів за матч
  assistsPerMatch: number;   // Асистів за матч
  goalsPerGameDay: number;   // Голів за ігровий день
  winRate: number;           // % перемог
  points: number;            // Очки (3 за перемогу, 1 за нічию)
  pointsPerMatch: number;    // Очків за матч
  goalDifference: number;    // Різниця голів команди
  cleanSheets: number;       // Сухі матчі (0 пропущено)
  mvpCount: number;          // Скільки разів був MVP дня
}



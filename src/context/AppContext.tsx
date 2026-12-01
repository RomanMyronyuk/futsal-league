import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  writeBatch,
  runTransaction,
  getDocFromCache,
  updateDoc,
  arrayUnion,
  arrayRemove,
  increment,
} from 'firebase/firestore';
import { db } from '@/config/firebase';
import { Team, Player, GameDay, Goal, Match, PlayerStats, TeamDayStats, Season, LiveMatch } from '@/types';
import { toMatch } from '@/lib/live';
import { computePlayerStats, computeTeamDayStats } from '@/lib/stats';
import { newId } from '@/lib/id';
import { bibColor } from '@/lib/teamColors';
import { computeElo, EloResult } from '@/lib/elo';
import { ChemistryIndex, computeChemistry } from '@/lib/chemistry';
import { AchievementEvent, computeAchievementEvents } from '@/lib/achievements';
import { backfillCreatedAt } from '@/lib/backfillCreatedAt';
import { useAuth } from '@/context/AuthContext';

interface AppContextType {
  // Loading state
  isLoading: boolean;
  isFirebaseConnected: boolean;

  // Teams
  teams: Team[];
  addTeam: (team: Omit<Team, 'id'>) => Promise<void>;
  updateTeam: (id: string, team: Partial<Team>) => Promise<void>;
  deleteTeam: (id: string) => Promise<void>;

  // Players
  players: Player[];
  addPlayer: (player: Omit<Player, 'id'>) => Promise<void>;
  updatePlayer: (id: string, player: Partial<Player>) => Promise<void>;
  deletePlayer: (id: string) => Promise<void>;

  // Game Days
  gameDays: GameDay[];
  addGameDay: (gameDay: Omit<GameDay, 'id'>) => Promise<GameDay>;
  updateGameDay: (id: string, gameDay: Partial<GameDay>) => Promise<void>;
  deleteGameDay: (id: string) => Promise<void>;
  getGameDay: (id: string) => GameDay | undefined;
  setActiveGameDay: (id: string) => Promise<void>;
  getActiveGameDay: () => GameDay | undefined;

  // Matches
  addMatch: (gameDayId: string, match: Omit<Match, 'id' | 'gameDayId'>) => Promise<void>;
  updateMatch: (gameDayId: string, matchId: string, match: Partial<Match>) => Promise<void>;
  deleteMatch: (gameDayId: string, matchId: string) => Promise<void>;

  // Live match. Optimistic: plain field writes that Firestore applies to the local cache
  // immediately (the UI updates before the server answers). Goals use atomic
  // arrayUnion/increment, so two phones recording at once don't overwrite each other.
  live: {
    start: (gameDayId: string, match: LiveMatch) => Promise<void>;
    addGoal: (gameDayId: string, goal: Goal, side: 1 | 2) => Promise<void>;
    removeGoal: (gameDayId: string, goal: Goal, side: 1 | 2) => Promise<void>;
    pause: (gameDayId: string, elapsedMs: number) => Promise<void>;
    resume: (gameDayId: string, now: number) => Promise<void>;
    /** Saves the live match as a regular match and clears it */
    finish: (gameDayId: string, match: LiveMatch) => Promise<void>;
    cancel: (gameDayId: string) => Promise<void>;
  };

  // Player transfers during game day
  transferPlayer: (gameDayId: string, playerId: string, fromTeamId: string, toTeamId: string) => Promise<void>;

  // Seasons
  seasons: Season[];
  addSeason: (season: Omit<Season, 'id'>) => Promise<void>;
  updateSeason: (id: string, season: Omit<Season, 'id'>) => Promise<void>;
  deleteSeason: (id: string) => Promise<void>;
  /** '' = весь час */
  selectedSeasonId: string;
  setSelectedSeasonId: (id: string) => void;

  // Statistics
  getTeamDayStats: (gameDayId: string) => TeamDayStats[];
  getPlayerStats: () => PlayerStats[];
  achievementEvents: AchievementEvent[];
  elo: EloResult;
  chemistry: ChemistryIndex;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const SEASON_KEY = 'futsal-league:season';

const DEFAULT_TEAMS: Team[] = [
  { id: '1', name: 'Сині', color: '#2196F3' },
  { id: '2', name: 'Зелені', color: '#4CAF50' },
  { id: '3', name: 'Червоні', color: '#F44336' },
];

const isOffline = () => typeof navigator !== 'undefined' && navigator.onLine === false;

const reportWriteError = (label: string, error: unknown) => {
  console.error(`Error: ${label}`, error);
  const code = (error as { code?: string })?.code;
  alert(
    code === 'permission-denied'
      ? 'Немає прав на редагування. Увійдіть як адміністратор.'
      : `Не вдалося зберегти зміни (${label}). Спробуйте ще раз.`
  );
};

/**
 * Runs a write and surfaces failures to the user instead of failing silently.
 * Offline, Firestore applies the write to the local cache immediately but the promise only
 * resolves after syncing with the server, so we don't wait for it (the UI updates from the
 * cache and the write is sent when the connection comes back).
 */
const write = async (label: string, fn: () => Promise<unknown>): Promise<void> => {
  if (isOffline()) {
    fn().catch(error => reportWriteError(label, error));
    return;
  }
  try {
    await fn();
  } catch (error) {
    reportWriteError(label, error);
    throw error;
  }
};

/**
 * Read-modify-write of a single game day inside a Firestore transaction.
 * Prevents two admins editing the same game day at once from overwriting each other.
 */
const mutateGameDay = async (gameDayId: string, mutate: (gameDay: GameDay) => Partial<GameDay>) => {
  const ref = doc(db, 'gameDays', gameDayId);
  // Transactions need the server. Offline, apply the change on top of the cached copy;
  // it is queued and synced automatically once online.
  if (isOffline()) {
    const snap = await getDocFromCache(ref);
    const current = { id: snap.id, ...snap.data() } as GameDay;
    return updateDoc(ref, mutate(current));
  }
  return runTransaction(db, async tx => {
    const snap = await tx.get(ref);
    if (!snap.exists()) throw new Error(`Game day ${gameDayId} not found`);
    const current = { id: snap.id, ...snap.data() } as GameDay;
    tx.update(ref, mutate(current));
  });
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [gameDays, setGameDays] = useState<GameDay[]>([]);
  const [seasons, setSeasons] = useState<Season[]>([]);
  const [loaded, setLoaded] = useState({ teams: false, players: false, gameDays: false, seasons: false });
  const [selectedSeasonId, setSelectedSeasonIdState] = useState<string>(() => {
    try {
      return localStorage.getItem(SEASON_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const setSelectedSeasonId = (id: string) => {
    setSelectedSeasonIdState(id);
    try {
      localStorage.setItem(SEASON_KEY, id);
    } catch {
      // storage unavailable (private mode): selection just isn't remembered
    }
  };
  const [isFirebaseConnected, setIsFirebaseConnected] = useState(false);
  const [isOnline, setIsOnline] = useState(() => !isOffline());

  useEffect(() => {
    const update = () => setIsOnline(!isOffline());
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  // Real-time listeners
  useEffect(() => {
    const markLoaded = (key: keyof typeof loaded) =>
      setLoaded(prev => (prev[key] ? prev : { ...prev, [key]: true }));

    const onError = (key: keyof typeof loaded) => (error: Error) => {
      console.error(`Firebase ${key} error:`, error);
      setIsFirebaseConnected(false);
      markLoaded(key);
    };

    const unsubTeams = onSnapshot(
      collection(db, 'teams'),
      { includeMetadataChanges: true },
      snapshot => {
        const raw = snapshot.empty
          ? DEFAULT_TEAMS
          : (snapshot.docs.map(d => ({ id: d.id, ...d.data() })) as Team[]);
        // Show teams in the design-system bib colours (stored data is not changed)
        setTeams(raw.map(t => ({ ...t, color: bibColor(t.name, t.color) })));
        setIsFirebaseConnected(!snapshot.metadata.fromCache);
        markLoaded('teams');
      },
      onError('teams')
    );

    const unsubPlayers = onSnapshot(
      collection(db, 'players'),
      snapshot => {
        setPlayers(snapshot.docs.map(d => ({ id: d.id, ...d.data() })) as Player[]);
        markLoaded('players');
      },
      onError('players')
    );

    const unsubGameDays = onSnapshot(
      collection(db, 'gameDays'),
      snapshot => {
        setGameDays(snapshot.docs.map(d => ({ id: d.id, ...d.data() })) as GameDay[]);
        markLoaded('gameDays');
      },
      onError('gameDays')
    );

    const unsubSeasons = onSnapshot(
      collection(db, 'seasons'),
      snapshot => {
        setSeasons(
          (snapshot.docs.map(d => ({ id: d.id, ...d.data() })) as Season[]).sort((a, b) =>
            a.startDate < b.startDate ? 1 : -1
          )
        );
        markLoaded('seasons');
      },
      onError('seasons')
    );

    return () => {
      unsubTeams();
      unsubPlayers();
      unsubGameDays();
      unsubSeasons();
    };
  }, []);

  const isLoading = !(loaded.teams && loaded.players && loaded.gameDays && loaded.seasons);

  // Players added before `createdAt` existed: fill it in once from Firestore's createTime
  const { isAdmin } = useAuth();
  const playersMissingCreatedAt = loaded.players ? players.filter(p => !p.createdAt).map(p => p.id).join(',') : '';
  useEffect(() => {
    if (!isAdmin || !playersMissingCreatedAt || isOffline()) return;
    backfillCreatedAt(db, 'players', playersMissingCreatedAt.split(',')).catch(err =>
      console.error('createdAt backfill failed:', err)
    );
  }, [isAdmin, playersMissingCreatedAt]);

  // A remembered season that no longer exists falls back to "all time"
  useEffect(() => {
    if (loaded.seasons && selectedSeasonId && !seasons.some(s => s.id === selectedSeasonId)) {
      setSelectedSeasonIdState('');
    }
  }, [loaded.seasons, seasons, selectedSeasonId]);

  // Teams
  const addTeam = (team: Omit<Team, 'id'>) =>
    write('додавання команди', () =>
      setDoc(doc(db, 'teams', newId()), { name: team.name, color: team.color })
    );

  const updateTeam = async (id: string, team: Partial<Team>) => {
    // Default teams may exist only locally until the first write
    const { id: _ignored, ...data } = { ...teams.find(t => t.id === id), ...team };
    await write('оновлення команди', () => setDoc(doc(db, 'teams', id), data, { merge: true }));
  };

  const deleteTeam = (id: string) =>
    write('видалення команди', () => deleteDoc(doc(db, 'teams', id)));

  // Players
  const addPlayer = (player: Omit<Player, 'id'>) =>
    write('додавання гравця', () => setDoc(doc(db, 'players', newId()), { name: player.name, createdAt: Date.now() }));

  const updatePlayer = (id: string, player: Partial<Player>) =>
    write('оновлення гравця', () => {
      const { id: _ignored, ...data } = player;
      return setDoc(doc(db, 'players', id), data, { merge: true });
    });

  const deletePlayer = (id: string) =>
    write('видалення гравця', () => deleteDoc(doc(db, 'players', id)));

  // Game days
  const addGameDay = async (gameDay: Omit<GameDay, 'id'>): Promise<GameDay> => {
    const id = newId();
    await write('створення ігрового дня', () => setDoc(doc(db, 'gameDays', id), gameDay));
    return { ...gameDay, id };
  };

  const updateGameDay = (id: string, gameDay: Partial<GameDay>) => {
    const { id: _id, ...fields } = gameDay;
    // Simple field changes (name, MVP, ...) are written directly: instant, no transaction
    if (!fields.playerTeamAssignments && !fields.matches) {
      return write('оновлення ігрового дня', () => updateDoc(doc(db, 'gameDays', id), fields));
    }
    return write('оновлення ігрового дня', () =>
      mutateGameDay(id, current => {
        const { id: _ignored, ...data } = gameDay;
        if (!data.playerTeamAssignments) return data;

        // The edit form shows each player's current team. If it was left unchanged,
        // keep the player's transfer history instead of silently wiping it.
        data.playerTeamAssignments = data.playerTeamAssignments.map(next => {
          const prev = current.playerTeamAssignments.find(pa => pa.playerId === next.playerId);
          return prev && prev.teamId === next.teamId ? prev : next;
        });
        return data;
      })
    );
  };

  const deleteGameDay = (id: string) =>
    write('видалення ігрового дня', () => deleteDoc(doc(db, 'gameDays', id)));

  const getGameDay = (id: string) => gameDays.find(gd => gd.id === id);

  const setActiveGameDay = (id: string) =>
    write('зміна активного дня', () => {
      const batch = writeBatch(db);
      gameDays.forEach(gd => batch.update(doc(db, 'gameDays', gd.id), { isActive: gd.id === id }));
      return batch.commit();
    });

  const getActiveGameDay = () => gameDays.find(gd => gd.isActive);

  // Matches
  // arrayUnion is atomic on the server and applied locally at once (optimistic)
  const addMatch = (gameDayId: string, match: Omit<Match, 'id' | 'gameDayId'>) =>
    write('додавання матчу', () =>
      updateDoc(doc(db, 'gameDays', gameDayId), { matches: arrayUnion({ ...match, id: newId(), gameDayId }) })
    );

  // Optimistic + concurrency-safe edits of array items: remove the exact stored element
  // and (for edits) add the new one in one batch. Firestore applies it locally at once;
  // other items added meanwhile on another phone are never overwritten.
  const replaceInArray = (gameDayId: string, field: 'matches' | 'playerTeamAssignments', oldItem: unknown, newItem: unknown) => {
    const ref = doc(db, 'gameDays', gameDayId);
    const batch = writeBatch(db);
    batch.update(ref, { [field]: arrayRemove(oldItem) });
    batch.update(ref, { [field]: arrayUnion(newItem) });
    return batch.commit();
  };

  const updateMatch = (gameDayId: string, matchId: string, match: Partial<Match>) => {
    const current = gameDays.find(gd => gd.id === gameDayId)?.matches.find(m => m.id === matchId);
    if (!current) return Promise.resolve();
    return write('оновлення матчу', () => replaceInArray(gameDayId, 'matches', current, { ...current, ...match }));
  };

  const deleteMatch = (gameDayId: string, matchId: string) => {
    const current = gameDays.find(gd => gd.id === gameDayId)?.matches.find(m => m.id === matchId);
    if (!current) return Promise.resolve();
    return write('видалення матчу', () =>
      updateDoc(doc(db, 'gameDays', gameDayId), { matches: arrayRemove(current) })
    );
  };

  const liveRef = (gameDayId: string) => doc(db, 'gameDays', gameDayId);
  const live: AppContextType['live'] = {
    start: (gameDayId, match) => write('початок матчу', () => updateDoc(liveRef(gameDayId), { liveMatch: match })),
    addGoal: (gameDayId, goal, side) =>
      write('гол', () =>
        updateDoc(liveRef(gameDayId), {
          'liveMatch.goals': arrayUnion(goal),
          [`liveMatch.score${side}`]: increment(1),
        })
      ),
    removeGoal: (gameDayId, goal, side) =>
      write('скасування голу', () =>
        updateDoc(liveRef(gameDayId), {
          'liveMatch.goals': arrayRemove(goal),
          [`liveMatch.score${side}`]: increment(-1),
        })
      ),
    pause: (gameDayId, elapsedMs) =>
      write('пауза', () =>
        updateDoc(liveRef(gameDayId), { 'liveMatch.runningSince': null, 'liveMatch.elapsedMs': elapsedMs })
      ),
    resume: (gameDayId, now) =>
      write('продовження', () => updateDoc(liveRef(gameDayId), { 'liveMatch.runningSince': now })),
    finish: (gameDayId, match) =>
      write('завершення матчу', () =>
        updateDoc(liveRef(gameDayId), {
          matches: arrayUnion(toMatch(match, newId(), gameDayId)),
          liveMatch: null,
        })
      ),
    cancel: gameDayId => write('скасування матчу', () => updateDoc(liveRef(gameDayId), { liveMatch: null })),
  };

  const transferPlayer = (gameDayId: string, playerId: string, fromTeamId: string, toTeamId: string) => {
    const current = gameDays.find(gd => gd.id === gameDayId)?.playerTeamAssignments.find(a => a.playerId === playerId);
    if (!current) return Promise.resolve();
    const next = {
      ...current,
      teamId: toTeamId,
      transfers: [...(current.transfers || []), { fromTeamId, toTeamId, timestamp: Date.now() }],
    };
    return write('трансфер', () => replaceInArray(gameDayId, 'playerTeamAssignments', current, next));
  };

  // Seasons
  const addSeason = (season: Omit<Season, 'id'>) =>
    write('створення сезону', () => setDoc(doc(db, 'seasons', newId()), season));
  const updateSeason = (id: string, season: Omit<Season, 'id'>) =>
    write('оновлення сезону', () => setDoc(doc(db, 'seasons', id), season));
  const deleteSeason = (id: string) =>
    write('видалення сезону', () => deleteDoc(doc(db, 'seasons', id)));

  // Statistics (memoized: recomputed only when data changes)
  const playerStats = useMemo(() => computePlayerStats(players, gameDays), [players, gameDays]);

  const chemistry = useMemo(() => computeChemistry(gameDays), [gameDays]);
  const elo = useMemo(() => computeElo(gameDays), [gameDays]);
  const achievementEvents = useMemo(() => computeAchievementEvents(gameDays), [gameDays]);

  const getTeamDayStats = (gameDayId: string): TeamDayStats[] => {
    const gameDay = getGameDay(gameDayId);
    return gameDay ? computeTeamDayStats(gameDay, teams) : [];
  };

  const getPlayerStats = () => playerStats;

  const value: AppContextType = {
    isLoading,
    isFirebaseConnected: isFirebaseConnected && isOnline,
    teams,
    addTeam,
    updateTeam,
    deleteTeam,
    players,
    addPlayer,
    updatePlayer,
    deletePlayer,
    gameDays,
    addGameDay,
    updateGameDay,
    deleteGameDay,
    getGameDay,
    setActiveGameDay,
    getActiveGameDay,
    addMatch,
    updateMatch,
    deleteMatch,
    transferPlayer,
    live,
    seasons,
    addSeason,
    updateSeason,
    deleteSeason,
    selectedSeasonId,
    setSelectedSeasonId,
    getTeamDayStats,
    getPlayerStats,
    achievementEvents,
    elo,
    chemistry,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

import { useEffect, useState } from 'react';
import { collection, deleteDoc, doc, getDocs, onSnapshot, serverTimestamp, setDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/config/firebase';
import { useAuth } from '@/context/AuthContext';
import { GameDay } from '@/types';
import { isPredictionOpen, Prediction } from '@/lib/predictions';

/** Predictions exist from this date on; older days are never queried. */
export const PREDICTIONS_SINCE = '2026-11-25';

const fromDoc = (id: string, data: Record<string, unknown>): Prediction => ({
  uid: id,
  playerId: data.playerId as string,
  winnerTeamId: data.winnerTeamId as string,
  topScorerId: (data.topScorerId as string | undefined) || undefined,
  updatedAt: data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : undefined,
});

const ref = (dayId: string, uid: string) => doc(db, 'gameDays', dayId, 'predictions', uid);

/** The signed-in user's own prediction for a day (live), plus save/remove. */
export const useMyPrediction = (dayId: string | undefined) => {
  const { user, profile } = useAuth();
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setPrediction(null);
    setLoaded(false);
    if (!dayId || !user) {
      setLoaded(true);
      return;
    }
    return onSnapshot(
      ref(dayId, user.uid),
      snap => {
        setPrediction(snap.exists() ? fromDoc(snap.id, snap.data()) : null);
        setLoaded(true);
      },
      () => setLoaded(true)
    );
  }, [dayId, user]);

  /** Optimistic: Firestore applies it locally at once and syncs in the background. */
  const save = (winnerTeamId: string, topScorerId?: string) => {
    if (!dayId || !user || !profile?.playerId) return Promise.resolve();
    return setDoc(ref(dayId, user.uid), {
      playerId: profile.playerId,
      winnerTeamId,
      ...(topScorerId ? { topScorerId } : {}),
      updatedAt: serverTimestamp(),
    });
  };

  const remove = () => (dayId && user ? deleteDoc(ref(dayId, user.uid)) : Promise.resolve());

  return { prediction, loaded, save, remove, canPredict: !!profile?.playerId };
};

/** Everybody's predictions for a day — readable only once the window has closed. */
export const useDayPredictions = (day: GameDay | undefined) => {
  const [list, setList] = useState<Prediction[]>([]);
  const closed = !!day && !isPredictionOpen(day) && day.date >= PREDICTIONS_SINCE;
  useEffect(() => {
    setList([]);
    if (!day || !closed) return;
    return onSnapshot(
      collection(db, 'gameDays', day.id, 'predictions'),
      snap => setList(snap.docs.map(d => fromDoc(d.id, d.data()))),
      () => setList([])
    );
  }, [day?.id, closed]); // eslint-disable-line react-hooks/exhaustive-deps
  return list;
};

/** Predictions of all closed days (for the leaderboard and profiles). */
export const useAllPredictions = (gameDays: GameDay[]) => {
  const [byDay, setByDay] = useState<Record<string, Prediction[]>>({});
  const [loading, setLoading] = useState(true);
  const closedIds = gameDays
    .filter(d => d.date >= PREDICTIONS_SINCE && !isPredictionOpen(d))
    .map(d => d.id)
    .sort()
    .join(',');

  useEffect(() => {
    let cancelled = false;
    const ids = closedIds ? closedIds.split(',') : [];
    setLoading(true);
    Promise.all(
      ids.map(async id => {
        try {
          const snap = await getDocs(collection(db, 'gameDays', id, 'predictions'));
          return [id, snap.docs.map(d => fromDoc(d.id, d.data()))] as const;
        } catch {
          return [id, []] as const;
        }
      })
    ).then(entries => {
      if (cancelled) return;
      setByDay(Object.fromEntries(entries));
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [closedIds]);

  return { byDay, loading };
};

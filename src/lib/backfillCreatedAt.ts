import { doc, writeBatch, Firestore } from 'firebase/firestore';
import { firebaseConfig, USE_EMULATOR } from '@/config/firebase';

/**
 * Firestore keeps each document's server-side `createTime`, but the web SDK does not expose
 * it. Docs created before we started writing `createdAt` get it filled in from the REST API.
 */
const fetchCreateTimes = async (collectionId: string): Promise<Map<string, number>> => {
  const base = USE_EMULATOR
    ? `http://localhost:8080/v1/projects/${firebaseConfig.projectId}`
    : `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}`;
  const times = new Map<string, number>();
  let pageToken = '';
  do {
    const url =
      `${base}/databases/(default)/documents/${collectionId}?pageSize=300&mask.fieldPaths=__name__` +
      `&key=${firebaseConfig.apiKey}` +
      (pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : '');
    const res = await fetch(url);
    if (!res.ok) throw new Error(`createTime fetch failed: ${res.status}`);
    const body: { documents?: { name: string; createTime: string }[]; nextPageToken?: string } = await res.json();
    for (const d of body.documents ?? []) {
      times.set(d.name.split('/').pop()!, Date.parse(d.createTime));
    }
    pageToken = body.nextPageToken ?? '';
  } while (pageToken);
  return times;
};

/** Writes `createdAt` for the given docs that lack it. Admin-only (needs write access). */
export const backfillCreatedAt = async (
  db: Firestore,
  collectionId: string,
  missingIds: string[]
): Promise<number> => {
  if (missingIds.length === 0) return 0;
  const times = await fetchCreateTimes(collectionId);
  const batch = writeBatch(db);
  let count = 0;
  for (const id of missingIds) {
    const t = times.get(id);
    if (t) {
      batch.set(doc(db, collectionId, id), { createdAt: t }, { merge: true });
      count++;
    }
  }
  if (count) await batch.commit();
  return count;
};

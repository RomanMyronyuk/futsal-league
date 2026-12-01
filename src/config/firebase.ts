import { initializeApp } from 'firebase/app';
import {
  connectFirestoreEmulator,
  initializeFirestore,
  memoryLocalCache,
  persistentLocalCache,
  persistentMultipleTabManager,
} from 'firebase/firestore';
import { connectAuthEmulator, getAuth } from 'firebase/auth';

/**
 * `npm run dev:emulator` sets VITE_USE_EMULATOR=true: the app talks to the local Firebase
 * emulators (Auth :9099, Firestore :8080) with a demo project, never to production.
 */
export const USE_EMULATOR = import.meta.env.VITE_USE_EMULATOR === 'true';

export const firebaseConfig = {
  apiKey: 'AIzaSyCfPO-haIfxOPeLZEcuTRwpAxDWWOflOsc',
  authDomain: 'futsal-league-67ce9.firebaseapp.com',
  projectId: USE_EMULATOR ? 'demo-futsal' : 'futsal-league-67ce9',
  storageBucket: 'futsal-league-67ce9.firebasestorage.app',
  messagingSenderId: '610277007826',
  appId: '1:610277007826:web:10c9b17f7229186c76e80b',
  measurementId: 'G-SB1MCZNKSM',
};

const app = initializeApp(firebaseConfig);

// ignoreUndefinedProperties: optional fields (e.g. goal.assistPlayerId) may be undefined.
// persistentLocalCache: data stays available offline (PWA) and offline writes are queued
// and synced when the connection comes back. The emulator uses an in-memory cache so a
// re-seeded emulator never mixes with stale local data.
export const db = initializeFirestore(app, {
  ignoreUndefinedProperties: true,
  localCache: USE_EMULATOR
    ? memoryLocalCache()
    : persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
});

export const auth = getAuth(app);

if (USE_EMULATOR) {
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
}

export default app;

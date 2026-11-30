import { initializeApp } from 'firebase/app';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCfPO-haIfxOPeLZEcuTRwpAxDWWOflOsc",
  authDomain: "futsal-league-67ce9.firebaseapp.com",
  projectId: "futsal-league-67ce9",
  storageBucket: "futsal-league-67ce9.firebasestorage.app",
  messagingSenderId: "610277007826",
  appId: "1:610277007826:web:10c9b17f7229186c76e80b",
  measurementId: "G-SB1MCZNKSM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore.
// ignoreUndefinedProperties: optional fields (e.g. goal.assistPlayerId) may be undefined.
// persistentLocalCache: data stays available offline (PWA) and offline writes are queued
// and synced automatically when the connection comes back.
export const db = initializeFirestore(app, {
  ignoreUndefinedProperties: true,
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
});

// Initialize Firebase Auth
export const auth = getAuth(app);

export default app;

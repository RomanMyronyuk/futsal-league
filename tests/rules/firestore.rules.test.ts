// Security rules tests. Run with `npm run test:rules` (starts the Firestore emulator).
import { readFileSync } from 'fs';
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import { deleteDoc, deleteField, doc, getDoc, getDocs, collection, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';

let env: RulesTestEnvironment;

const ADMIN = 'admin-uid';
const PLAYER = 'player-uid';
const OTHER = 'other-uid';

const as = (uid: string | null, email?: string) =>
  uid ? env.authenticatedContext(uid, { email: email ?? `${uid}@test.dev` }).firestore() : env.unauthenticatedContext().firestore();

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-futsal-rules',
    firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 },
  });
});

afterAll(() => env.cleanup());

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async ctx => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'admins', ADMIN), { email: 'admin-uid@test.dev' });
    await setDoc(doc(db, 'users', ADMIN), { email: 'admin-uid@test.dev', displayName: 'Admin', createdAt: 1 });
    await setDoc(doc(db, 'users', PLAYER), { email: 'player-uid@test.dev', displayName: 'Player', createdAt: 1 });
    await setDoc(doc(db, 'players', 'p1'), { name: 'Петро' });
    await setDoc(doc(db, 'gameDays', 'd1'), { name: 'День', date: '2026-01-01', matches: [], playerTeamAssignments: [], isActive: false });
    await setDoc(doc(db, 'seasons', 's1'), { name: '2026', startDate: '2026-01-01', endDate: '2026-12-31' });
  });
});

describe('league data', () => {
  it('anyone can read', async () => {
    await assertSucceeds(getDoc(doc(as(null), 'players', 'p1')));
    await assertSucceeds(getDoc(doc(as(null), 'gameDays', 'd1')));
    await assertSucceeds(getDoc(doc(as(null), 'seasons', 's1')));
  });

  it('only admins can write', async () => {
    await assertFails(setDoc(doc(as(null), 'players', 'x'), { name: 'x' }));
    await assertFails(setDoc(doc(as(PLAYER), 'players', 'x'), { name: 'x' }));
    await assertFails(updateDoc(doc(as(PLAYER), 'gameDays', 'd1'), { mvpPlayerId: 'p1' }));
    await assertSucceeds(setDoc(doc(as(ADMIN), 'players', 'x'), { name: 'x' }));
    await assertSucceeds(updateDoc(doc(as(ADMIN), 'gameDays', 'd1'), { mvpPlayerId: 'p1' }));
  });

  it('seasons are validated', async () => {
    await assertSucceeds(setDoc(doc(as(ADMIN), 'seasons', 's2'), { name: 'Осінь', startDate: '2026-09-01', endDate: '2026-11-30' }));
    await assertFails(setDoc(doc(as(ADMIN), 'seasons', 's3'), { name: 'Bad', startDate: '2026-12-01', endDate: '2026-01-01' }));
    await assertFails(setDoc(doc(as(ADMIN), 'seasons', 's4'), { name: 'X', startDate: '2026-01-01', endDate: '2026-02-01', extra: 1 }));
    await assertFails(setDoc(doc(as(PLAYER), 'seasons', 's5'), { name: 'X', startDate: '2026-01-01', endDate: '2026-02-01' }));
    await assertSucceeds(deleteDoc(doc(as(ADMIN), 'seasons', 's1')));
  });
});

describe('accounts', () => {
  it('a new user can create only their own profile', async () => {
    const db = as(OTHER);
    await assertSucceeds(setDoc(doc(db, 'users', OTHER), { email: 'other-uid@test.dev', displayName: 'Новий', createdAt: 5 }));
    await assertFails(setDoc(doc(db, 'users', 'someone-else'), { email: 'other-uid@test.dev', displayName: 'X', createdAt: 5 }));
  });

  it('cannot self-link to a player or fake an email on registration', async () => {
    const db = as(OTHER);
    await assertFails(setDoc(doc(db, 'users', OTHER), { email: 'other-uid@test.dev', displayName: 'X', createdAt: 5, playerId: 'p1' }));
    await assertFails(setDoc(doc(db, 'users', OTHER), { email: 'admin@futsal.dev', displayName: 'X', createdAt: 5 }));
  });

  it('owner can rename but not link a player', async () => {
    const db = as(PLAYER);
    await assertSucceeds(updateDoc(doc(db, 'users', PLAYER), { displayName: 'Петро Г.' }));
    await assertFails(updateDoc(doc(db, 'users', PLAYER), { playerId: 'p1' }));
    await assertFails(updateDoc(doc(db, 'users', PLAYER), { displayName: '' }));
  });

  it('users cannot read other profiles; admins can list all', async () => {
    await assertSucceeds(getDoc(doc(as(PLAYER), 'users', PLAYER)));
    await assertFails(getDoc(doc(as(PLAYER), 'users', ADMIN)));
    await assertFails(getDocs(collection(as(PLAYER), 'users')));
    await assertSucceeds(getDocs(collection(as(ADMIN), 'users')));
  });

  it('admin can link and unlink a player', async () => {
    await assertSucceeds(updateDoc(doc(as(ADMIN), 'users', PLAYER), { playerId: 'p1' }));
    await assertSucceeds(updateDoc(doc(as(ADMIN), 'users', PLAYER), { playerId: deleteField() }));
    await assertFails(updateDoc(doc(as(ADMIN), 'users', PLAYER), { email: 'changed@test.dev' }));
  });

  it('admin can delete other users but not themselves; users cannot delete anyone', async () => {
    await assertFails(deleteDoc(doc(as(PLAYER), 'users', PLAYER)));
    await assertFails(deleteDoc(doc(as(PLAYER), 'users', ADMIN)));
    await assertFails(deleteDoc(doc(as(ADMIN), 'users', ADMIN)));
    await assertSucceeds(deleteDoc(doc(as(ADMIN), 'users', PLAYER)));
  });
});

describe('roles', () => {
  it('a user cannot make themselves admin', async () => {
    await assertFails(setDoc(doc(as(PLAYER), 'admins', PLAYER), { email: 'player-uid@test.dev', grantedBy: PLAYER, grantedAt: 1 }));
  });

  it('admin can grant admin rights (grantedBy must be honest)', async () => {
    await assertFails(setDoc(doc(as(ADMIN), 'admins', PLAYER), { email: 'p', grantedBy: OTHER, grantedAt: 1 }));
    await assertSucceeds(setDoc(doc(as(ADMIN), 'admins', PLAYER), { email: 'p', grantedBy: ADMIN, grantedAt: 1 }));
    // The new admin can now write league data
    await assertSucceeds(setDoc(doc(as(PLAYER), 'players', 'y'), { name: 'y' }));
  });

  it('admin can revoke others but not themselves', async () => {
    await env.withSecurityRulesDisabled(ctx => setDoc(doc(ctx.firestore(), 'admins', PLAYER), { email: 'p' }));
    await assertSucceeds(deleteDoc(doc(as(ADMIN), 'admins', PLAYER)));
    await assertFails(deleteDoc(doc(as(ADMIN), 'admins', ADMIN)));
  });

  it('users can check only their own admin status', async () => {
    await assertSucceeds(getDoc(doc(as(PLAYER), 'admins', PLAYER)));
    await assertFails(getDoc(doc(as(PLAYER), 'admins', ADMIN)));
    await assertFails(getDoc(doc(as(null), 'admins', ADMIN)));
  });
});

describe('predictions', () => {
  const LINKED = 'linked-uid';
  const OTHER_LINKED = 'linked-2-uid';
  const m = (i: number) => ({ id: `m${i}`, team1Id: 'A', team2Id: 'B', score1: 1, score2: 0, goals: [], timestamp: i });
  const pick = (playerId: string) => ({ playerId, winnerTeamId: 'A', topScorerId: 'p1', updatedAt: serverTimestamp() });
  const setMatches = (n: number) =>
    env.withSecurityRulesDisabled(ctx => updateDoc(doc(ctx.firestore(), 'gameDays', 'd1'), { matches: Array.from({ length: n }, (_, i) => m(i)) }));

  beforeEach(async () => {
    await env.withSecurityRulesDisabled(async ctx => {
      const db = ctx.firestore();
      await setDoc(doc(db, 'users', LINKED), { email: 'linked-uid@test.dev', displayName: 'L', createdAt: 1, playerId: 'p1' });
      await setDoc(doc(db, 'users', OTHER_LINKED), { email: 'linked-2-uid@test.dev', displayName: 'L2', createdAt: 1, playerId: 'p2' });
    });
  });

  it('a linked user can predict and change it while fewer than 3 matches are played', async () => {
    const ref = doc(as(LINKED), 'gameDays', 'd1', 'predictions', LINKED);
    await assertSucceeds(setDoc(ref, pick('p1')));
    await setMatches(2);
    await assertSucceeds(setDoc(ref, { ...pick('p1'), winnerTeamId: 'B' }));
  });

  it('closes when an admin finishes the day', async () => {
    await env.withSecurityRulesDisabled(ctx => updateDoc(doc(ctx.firestore(), 'gameDays', 'd1'), { finishedAt: 1 }));
    await assertFails(setDoc(doc(as(LINKED), 'gameDays', 'd1', 'predictions', LINKED), pick('p1')));
    await assertSucceeds(getDocs(collection(as(null), 'gameDays', 'd1', 'predictions')));
  });

  it('closes once the 3rd match is recorded', async () => {
    await setMatches(3);
    await assertFails(setDoc(doc(as(LINKED), 'gameDays', 'd1', 'predictions', LINKED), pick('p1')));
  });

  it('only users linked to a player, only their own doc, only as their own player', async () => {
    await assertFails(setDoc(doc(as(PLAYER), 'gameDays', 'd1', 'predictions', PLAYER), pick('p1'))); // not linked
    await assertFails(setDoc(doc(as(LINKED), 'gameDays', 'd1', 'predictions', OTHER_LINKED), pick('p2'))); // someone else's doc
    await assertFails(setDoc(doc(as(LINKED), 'gameDays', 'd1', 'predictions', LINKED), pick('p2'))); // posing as another player
    await assertFails(setDoc(doc(as(LINKED), 'gameDays', 'd1', 'predictions', LINKED), { ...pick('p1'), updatedAt: 5 })); // fake time
    await assertFails(setDoc(doc(as(LINKED), 'gameDays', 'd1', 'predictions', LINKED), { ...pick('p1'), points: 99 })); // extra field
  });

  it('picks of others are hidden until the window closes', async () => {
    await setDoc(doc(as(LINKED), 'gameDays', 'd1', 'predictions', LINKED), pick('p1'));
    await assertSucceeds(getDoc(doc(as(LINKED), 'gameDays', 'd1', 'predictions', LINKED)));
    await assertFails(getDoc(doc(as(OTHER_LINKED), 'gameDays', 'd1', 'predictions', LINKED)));
    await assertFails(getDocs(collection(as(null), 'gameDays', 'd1', 'predictions')));
    await setMatches(3);
    await assertSucceeds(getDocs(collection(as(null), 'gameDays', 'd1', 'predictions')));
    await assertSucceeds(getDoc(doc(as(OTHER_LINKED), 'gameDays', 'd1', 'predictions', LINKED)));
  });

  it('admin can remove a prediction', async () => {
    await setDoc(doc(as(LINKED), 'gameDays', 'd1', 'predictions', LINKED), pick('p1'));
    await setMatches(3);
    await assertFails(deleteDoc(doc(as(LINKED), 'gameDays', 'd1', 'predictions', LINKED)));
    await assertSucceeds(deleteDoc(doc(as(ADMIN), 'gameDays', 'd1', 'predictions', LINKED)));
  });
});

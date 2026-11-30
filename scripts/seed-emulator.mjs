// Seeds the LOCAL Firebase emulators with a read-only copy of production league data
// (teams, players, gameDays — publicly readable) plus test accounts from emulator-users.json.
// Never writes to production.
import { readFileSync } from 'fs';

const PROJECT = 'demo-futsal';
const PROD = 'https://firestore.googleapis.com/v1/projects/futsal-league-67ce9/databases/(default)/documents';
const PROD_KEY = 'AIzaSyCfPO-haIfxOPeLZEcuTRwpAxDWWOflOsc';
const EMU_FS = `http://127.0.0.1:8080/v1/projects/${PROJECT}/databases/(default)/documents`;
const EMU_AUTH = 'http://127.0.0.1:9099';
const OWNER = { Authorization: 'Bearer owner', 'Content-Type': 'application/json' }; // emulator admin bypass

const fetchAll = async collection => {
  const docs = [];
  let pageToken = '';
  do {
    const res = await fetch(`${PROD}/${collection}?pageSize=300&key=${PROD_KEY}${pageToken ? `&pageToken=${pageToken}` : ''}`);
    const json = await res.json();
    docs.push(...(json.documents ?? []));
    pageToken = json.nextPageToken ?? '';
  } while (pageToken);
  return docs;
};

const putDoc = async (path, fields) => {
  const res = await fetch(`${EMU_FS}/${path}`, { method: 'PATCH', headers: OWNER, body: JSON.stringify({ fields }) });
  if (!res.ok) throw new Error(`${path}: ${res.status} ${await res.text()}`);
};

// Wipe emulator data first
await fetch(`http://127.0.0.1:8080/emulator/v1/projects/${PROJECT}/databases/(default)/documents`, { method: 'DELETE' });
await fetch(`${EMU_AUTH}/emulator/v1/projects/${PROJECT}/accounts`, { method: 'DELETE' });

for (const collection of ['teams', 'players', 'gameDays']) {
  const docs = await fetchAll(collection);
  // Skip leftovers of manual testing in production
  const keep = docs.filter(d => !(collection === 'gameDays' && d.fields?.name?.stringValue?.includes('ТЕСТ')));
  for (const d of keep) await putDoc(`${collection}/${d.name.split('/').pop()}`, d.fields ?? {});
  console.log(`copied ${keep.length} ${collection}`);
}

const { users } = JSON.parse(readFileSync(new URL('./emulator-users.json', import.meta.url), 'utf8'));
for (const u of users) {
  const res = await fetch(`${EMU_AUTH}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: u.email, password: u.password, displayName: u.displayName, returnSecureToken: true }),
  });
  const { localId } = await res.json();
  await putDoc(`users/${localId}`, {
    email: { stringValue: u.email },
    displayName: { stringValue: u.displayName },
    createdAt: { integerValue: String(Date.now()) },
  });
  if (u.admin) await putDoc(`admins/${localId}`, { email: { stringValue: u.email } });
  console.log(`user ${u.email}${u.admin ? ' (admin)' : ''}`);
}
console.log('Emulator seeded.');

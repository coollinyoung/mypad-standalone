/** Firebase 驗收先使用隔離資料與簽章測試；不冒充真人 Google／手機驗收。 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { generateKeyPair, SignJWT } from 'jose';
import { Authentication } from '../src/server/auth.mjs';
import { firebaseConfiguration, verifyFirebaseToken } from '../src/server/firebase-auth.mjs';
import { Store, randomId, hash, fileHash } from '../src/server/database.mjs';
import { BoardService } from '../src/server/boards.mjs';
import { startServer } from '../src/server/server.mjs';
import { validateBackup } from '../src/server/backup.mjs';
import { preserveLocalConfiguration } from '../src/server/backup-archive.mjs';
import { temporary, vault, png } from './helpers.mjs';

const origin = 'http://127.0.0.1:43110', projectId = 'mypad-isolated-test';
const web = { projectId, apiKey: 'AIza' + 'x'.repeat(35), appId: '1:123456:web:abcdef', authDomain: 'mypad-isolated-test.firebaseapp.com' };
const teacher = { sub: '100000000000000000001', email: 'teacher@example.test', name: '原授課老師' };
const student = { sub: '100000000000000000002', email: 'student@example.test', name: '原學生' };
const digest = value => createHash('sha256').update(value).digest('base64url');
const claimsFor = (identity = teacher) => {
  const now = Math.floor(Date.now() / 1000);
  return { sub: 'firebase-uid-is-not-google-sub', aud: projectId, iss: 'https://securetoken.google.com/' + projectId,
    exp: now + 3600, iat: now, auth_time: now, email: identity.email, email_verified: true, name: identity.name,
    firebase: { sign_in_provider: 'google.com', identities: { 'google.com': [identity.sub] } } };
};
function fixture(t, { empty = false } = {}) {
  const directory = temporary(), store = new Store(directory), boards = new BoardService(store);
  if (!empty) {
    boards.initialize(teacher);
    boards.call('', 'joinClass', [store.board('').meta.joinCode], student, origin);
  }
  let claims = claimsFor();
  const auth = new Authentication(store, boards, vault, { verifyFirebase: async () => claims });
  auth.configureFirebase({ firebaseConfig: web, teacherEmail: teacher.email });
  t.after(() => store.close());
  const start = (kind = 'login', token = null) => {
    const verifier = randomId(), r = auth.begin('', digest(verifier), origin, 'home', token, kind);
    return { ...r, verifier };
  };
  const finish = r => auth.completeFirebase('', r.requestId, 'opaque-test-id-token', r.verifier, origin);
  return { store, boards, auth, directory, start, finish, claims: v => { claims = v; } };
}

test('Firebase configuration excludes private keys and does not change original owner or legacy credentials', t => {
  const f = fixture(t), owner = f.store.setting('owner');
  f.store.setSetting('google', 'original-encrypted-config');
  assert.deepEqual(firebaseConfiguration(web), web);
  for (const changed of [{ private_key: 'secret' }, { type: 'service_account' }, { authDomain: 'evil.example' }, { projectId: '../other' }, { apiKey: 'x' }])
    assert.throws(() => firebaseConfiguration({ ...web, ...changed }));
  assert.throws(() => f.auth.configureFirebase({ ...web, teacherEmail: 'different@example.test' }));
  assert.deepEqual(f.store.setting('owner'), owner);
  assert.equal(f.store.setting('google'), 'original-encrypted-config');
  assert.equal(f.auth.providers().googleMode, 'firebase');
  assert.equal(Object.hasOwn(f.auth.providers().firebase, 'teacherEmail'), false);
});

test('Firebase signature verifies project, issuer, algorithm, expiration and tampering with real RS256 keys', async () => {
  const { privateKey, publicKey } = await generateKeyPair('RS256');
  const token = await new SignJWT(claimsFor()).setProtectedHeader({ alg: 'RS256', kid: 'test' }).sign(privateKey);
  assert.equal((await verifyFirebaseToken(token, projectId, publicKey)).sub, claimsFor().sub);
  await assert.rejects(() => verifyFirebaseToken(token, 'other-project', publicKey));
  const altered = token.split('.'); altered[1] = Buffer.from(JSON.stringify({ ...claimsFor(), email: 'attacker@example.test' })).toString('base64url');
  await assert.rejects(() => verifyFirebaseToken(altered.join('.'), projectId, publicKey));
  const expired = await new SignJWT({ ...claimsFor(), exp: 1 }).setProtectedHeader({ alg: 'RS256' }).sign(privateKey);
  await assert.rejects(() => verifyFirebaseToken(expired, projectId, publicKey));
});

test('Google sub survives Firebase login with board, comments, reactions, attachments, membership and NTPC binding intact', async t => {
  const f = fixture(t), call = (name, args, who = teacher) => f.boards.call('', name, args, who, origin);
  const attachment = call('uploadAttachment', [{ id: randomId(), name: '保存.png', mime: 'image/png', base64: png.toString('base64') }]);
  const p = call('submitPost', [{ operationId: randomId(), title: '原本課程貼文', body: '資料保留', sectionId: 'share', attachmentIds: [attachment.id] }]);
  call('addComment', [{ postId: p.id, operationId: randomId(), body: '學生原留言' }], student);
  call('setPostLike', [{ postId: p.id, operationId: randomId(), liked: true, reaction: 'heart', baseRevision: 0 }], student);
  f.auth.links.bind('ntpc', 'https://openid.ntpc.edu.tw/test/teacher', { name: teacher.name }, teacher);
  const fileId = f.store.db.prepare('SELECT id FROM files').get().id;
  const before = JSON.stringify(f.store.boards()), attachmentHash = fileHash(f.store.filePath(fileId));
  const signedTeacher = await f.finish(f.start());
  assert.equal(signedTeacher.identity.sub, teacher.sub);
  assert.equal(call('getBoard', [], signedTeacher.identity).role, 'teacher');
  f.claims(claimsFor(student));
  const signedStudent = await f.finish(f.start());
  assert.equal(signedStudent.identity.sub, student.sub);
  assert.equal(call('getBoard', [], signedStudent.identity).role, 'student');
  assert.throws(() => call('createBlankBoard', [{ operationId: randomId(), title: '非法學生看板' }], signedStudent.identity));
  assert.deepEqual(f.auth.links.providers(signedTeacher.identity), ['google', 'ntpc']);
  assert.equal(JSON.stringify(f.store.boards()), before);
  assert.equal(fileHash(f.store.filePath(fileId)), attachmentHash);
  const reopened = new Store(f.directory);
  try { assert.equal(JSON.stringify(reopened.boards()), before); } finally { reopened.close(); }
});

test('Firebase rejects non-Google, wrong project, unverified identity, stale auth, wrong origin/verifier and request replay', async t => {
  const f = fixture(t);
  for (const change of [{ aud: 'evil' }, { iss: 'https://evil.example' }, { email_verified: false },
    { auth_time: 1 }, { iat: 9999999999 }, { exp: 1 }, { firebase: null },
    { firebase: { sign_in_provider: 'password', identities: { 'google.com': [teacher.sub] } } },
    { firebase: { sign_in_provider: 'google.com', identities: { 'google.com': [teacher.sub, student.sub] } } }]) {
    f.claims({ ...claimsFor(), ...change });
    await assert.rejects(() => f.finish(f.start()), e => e.code === 'OAUTH');
  }
  f.claims(claimsFor()); const r = f.start();
  await assert.rejects(() => f.auth.completeFirebase('', r.requestId, 'token', r.verifier, 'http://evil.example'));
  await assert.rejects(() => f.auth.completeFirebase('', r.requestId, 'token', 'wrong', origin));
  await f.finish(r); await assert.rejects(() => f.finish(r));
});

test('Firebase first owner requires desktop-configured email and existing links still require explicit confirmation', async t => {
  const f = fixture(t, { empty: true });
  f.claims(claimsFor(student)); await assert.rejects(() => f.finish(f.start()), e => e.code === 'OWNER_SETUP');
  assert.equal(f.store.setting('owner'), null);
  f.claims(claimsFor()); await f.finish(f.start());
  assert.equal(f.store.setting('owner').sub, teacher.sub);
  const token = randomId(), ntpc = { sub: 'ntpc:' + hash('other'), name: '新北教師' };
  f.store.put('session', hash(token), { identity: ntpc }, 100000);
  const unusedGoogle = { sub: '100000000000000000003', email: 'new@example.test', name: '未使用的 Google' };
  f.claims(claimsFor(unusedGoogle));
  const result = await f.finish(f.start('link', token));
  assert.equal(result.confirmLink, true);
  assert.equal(f.auth.links.resolve('google', unusedGoogle.sub, unusedGoogle).sub, unusedGoogle.sub);
  f.auth.confirmLink(token, result.ticket);
  assert.equal(f.auth.links.resolve('google', unusedGoogle.sub, unusedGoogle).sub, ntpc.sub);
});

test('Firebase settings and session tokens are removed from portable backup; board data remains', t => {
  const f = fixture(t), folder = path.join(temporary(), 'backup');
  f.store.backup(folder); validateBackup(folder);
  const saved = new Store(folder);
  try {
    assert.equal(saved.setting('firebase'), null);
    assert.equal(saved.setting('googleLoginMode'), null);
    const expected = f.store.boards().map(row => ({ ...row, data: { ...row.data, assets: row.data.assets || [] } }));
    assert.deepEqual(saved.boards(), expected);
  } finally { saved.close(); }
  assert.equal(readFileSync(path.join(folder, 'mypad.sqlite')).includes(Buffer.from(web.apiKey)), false);
});

test('HTTP Firebase completion sets normal session cookie, protects APIs and limits CSP to configured auth host', async t => {
  const s = await startServer({ directory: temporary(), dist: path.resolve('dist'), host: '127.0.0.1', port: 0, vault,
    authOptions: { verifyFirebase: async () => claimsFor() } });
  t.after(() => s.close()); s.auth.configureFirebase({ ...web, teacherEmail: teacher.email });
  const rpc = async (name, args = [], headers = {}) => fetch(s.localUrl + 'api/rpc', { method: 'POST', headers: {
    'Content-Type': 'application/json', 'X-MyPad-Request': '1', ...headers }, body: JSON.stringify({ name, args }) });
  const verifier = randomId(), begin = await (await rpc('beginLogin', [digest(verifier), 'home'])).json();
  const completed = await rpc('completeFirebaseLogin', [begin.value.requestId, 'fake-test-token', verifier]);
  assert.match(completed.headers.get('set-cookie'), /HttpOnly/);
  const session = (await completed.json()).value;
  const resumed = await (await rpc('resumeLogin', [], { Cookie: completed.headers.get('set-cookie').split(';')[0] })).json();
  assert.equal(resumed.value.identity.sub, teacher.sub);
  assert.equal((await (await rpc('getBoard', [session.token])).json()).value.role, 'teacher');
  const denied = await rpc('completeFirebaseLogin', [], { Origin: 'https://evil.example' });
  assert.equal((await denied.json()).error.code, 'ORIGIN');
  const page = await fetch(s.localUrl);
  assert.ok(page.headers.get('content-security-policy').includes('https://' + web.authDomain));
  assert.ok(!page.headers.get('content-security-policy').includes('*.firebaseapp.com'));
});

test('Firebase restore retains destination login configuration and does not import source credentials', t => {
  const f = fixture(t), folder = path.join(temporary(), 'restored');
  f.store.backup(folder);
  const destination = { firebase: 'destination-encrypted-firebase', googleLoginMode: 'firebase', google: 'destination-encrypted-legacy' };
  preserveLocalConfiguration(folder, destination, teacher.email, teacher.email);
  const restored = new Store(folder);
  try {
    for (const [key, value] of Object.entries(destination)) assert.equal(restored.setting(key), value);
    assert.equal(restored.setting('owner').sub, teacher.sub);
  } finally { restored.close(); }
});

test('Firebase optional service grants bind Google subject, scopes and live MyPad session', async t => {
  const f = fixture(t), login = await f.finish(f.start());
  let response = { sub: teacher.sub, scope: 'openid email https://www.googleapis.com/auth/drive.file', expires_in: 3600 };
  f.auth.fetch = async () => ({ ok: true, json: async () => response });
  const connect = r => f.auth.completeFirebase('', r.requestId, 'id-token', r.verifier, origin, 'google-access-test-token');
  await connect(f.start('drive', login.token));
  assert.equal(f.auth.grant(login.token, 'drive'), 'google-access-test-token');
  response = { ...response, sub: student.sub };
  await assert.rejects(() => connect(f.start('drive', login.token)), e => e.code === 'OAUTH');
  response = { sub: teacher.sub, scope: 'openid email', expires_in: 3600 };
  await assert.rejects(() => connect(f.start('drive', login.token)), e => e.code === 'OAUTH');
  response = { ...response, scope: 'https://www.googleapis.com/auth/drive.file' };
  f.auth.fetch = async () => { f.auth.logout(login.token); return { ok: true, json: async () => response }; };
  await assert.rejects(() => connect(f.start('drive', login.token)), e => e.code === 'LOGIN_REQUIRED');
  assert.equal(f.store.record('grant-drive', hash(login.token)), null);
});

test('Switching Firebase projects or login modes invalidates optional grants without discarding the MyPad session', async t => {
  const f = fixture(t), login = await f.finish(f.start());
  const grant = { sub: teacher.sub, encrypted: vault.encrypt('test-token') };
  f.store.put('grant-drive', hash(login.token), grant, 60000);
  assert.throws(() => f.auth.grant(login.token, 'drive'), e => e.code === 'DRIVE_CONNECT');
  grant.googleMode = 'firebase'; grant.projectId = projectId;
  f.store.put('grant-drive', hash(login.token), grant, 60000);
  assert.equal(f.auth.grant(login.token, 'drive'), 'test-token');
  f.auth.configureFirebase({ ...web, projectId: 'other-project', teacherEmail: teacher.email });
  assert.throws(() => f.auth.grant(login.token, 'drive'), e => e.code === 'DRIVE_CONNECT');
  f.store.setSetting('googleLoginMode', 'legacy');
  assert.throws(() => f.auth.grant(login.token, 'drive'), e => e.code === 'DRIVE_CONNECT');
  assert.equal(f.auth.session(login.token).identity.sub, teacher.sub);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { model } from '../content/model/index.js';
import { plan, childOf, recordAnswer } from '../src/core/controller.js';
import { load, save, update, clearAll, emptyData, backupText, readBackup, backupName, KEY } from '../src/frame/storage.js';
import { cleanName, newChild, addChild, editChild, removeChild, resetLearning, restartToday, addPlayTime, timeLeft, playedToday,
  canAdd, MAX_CHILDREN, today, dayEnded, mayPlayAgain } from '../src/frame/children.js';
import { gateTask, solves, isOpen, open, close } from '../src/frame/gate.js';
import { followDevice } from '../src/frame/screen.js';
import { report, summaryLine, tipFor } from '../src/frame/report.js';
import { STATIONS, STATION_IDS, loadStation } from '../src/stations/index.js';
import { platformOf } from '../src/frame/install.js';
import { offlineFiles } from '../tools/offline-files.mjs';
import { seeded } from '../tools/simulate.mjs';

const memoryStore = () => {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m };
};
const child = (name = 'Mia', more = {}) => newChild({ name, age: 4, character: 'fox', ...more }, { id: `id-${name}`, now: 1 });

test('names are cleaned: letters, hyphen, space, at most 20', () => {
  assert.equal(cleanName('  Anna-Lena  <b>'), 'Anna-Lena b');
  assert.equal(cleanName('123'), '');
  assert.equal(cleanName('सीता'), 'सीता');
  assert.equal(cleanName('x'.repeat(30)).length, 20);
  assert.throws(() => newChild({ name: '  ' }));
});

test('a new child starts fresh, with the profile the controller reads', () => {
  const c = child();
  assert.deepEqual(c.state, { profile: { sayName: true, language: 'en', sex: null, age: 4, character: 'fox', countsTo: null }, knowledge: {}, anchors: {} });
  assert.equal(childOf(c.state).age, 4);
  assert.equal(newChild({ name: 'A', character: 'dragon', age: 9, minutes: 7 }).state.profile.character, 'smiley');
});

test('at most six children; edit, reset and remove touch only that child', () => {
  let d = emptyData();
  for (let i = 0; i < MAX_CHILDREN; i++) d = addChild(d, child(`Kid${'abcdef'[i]}`));
  assert.equal(canAdd(d), false);
  assert.throws(() => addChild(d, child('Seven')));
  const id = d.children[0].id;
  d = { ...d, children: d.children.map((c) => (c.id === id ? { ...c, state: recordAnswer(model, c.state, { question: 'N6-3:recognize', correct: true, day: '2026-12-08' }) } : c)) };
  d = editChild(d, id, { age: 5, character: 'bear', name: 'Mira' });
  assert.equal(d.children[0].name, 'Mira');
  assert.equal(d.children[0].state.profile.age, 5);
  assert.ok(Object.keys(d.children[0].state.knowledge).length, 'a new age keeps what the child has shown');
  d = resetLearning(d, id);
  assert.deepEqual(d.children[0].state.knowledge, {});
  assert.equal(d.children[0].name, 'Mira');
  d = removeChild(d, id);
  assert.equal(d.children.length, MAX_CHILDREN - 1);
});

test('play time counts per day and starts again the next day or from the parents', () => {
  const now = new Date(2026, 11, 8, 10);
  let d = addChild(emptyData(), child('Mia', { minutes: 5 }));
  d = addPlayTime(d, 'id-Mia', 3 * 60000, now);
  assert.equal(timeLeft(d.children[0], now), 2 * 60000);
  d = addPlayTime(d, 'id-Mia', 3 * 60000, now);
  assert.ok(timeLeft(d.children[0], now) <= 0);
  assert.equal(playedToday(d.children[0], new Date(2026, 11, 9, 8)), 0);
  assert.equal(timeLeft(restartToday(d, 'id-Mia').children[0], now), 5 * 60000);
  assert.equal(today(now), '2026-12-08');
});

test('play again today: offered when the time is over or the day ended at home with time left', () => {
  const now = new Date(2026, 11, 8, 10);
  const fresh = child('Mia', { minutes: 5 });
  assert.equal(mayPlayAgain(fresh, now), false);
  const ended = { ...fresh, memory: { ...fresh.memory, outing: { day: today(now), ended: true } } };
  assert.ok(timeLeft(ended, now) > 0);
  assert.equal(dayEnded(ended, now), true);
  assert.equal(mayPlayAgain(ended, now), true);
  // An ending from yesterday does not count: a new day begins a new outing.
  const old = { ...fresh, memory: { ...fresh.memory, outing: { day: '2026-12-07', ended: true } } };
  assert.equal(mayPlayAgain(old, now), false);
  const over = addPlayTime({ children: [fresh] }, 'id-Mia', 5 * 60000, now).children[0];
  assert.equal(mayPlayAgain(over, now), true);
  const again = restartToday({ children: [ended] }, 'id-Mia').children[0];
  assert.equal(mayPlayAgain(again, now), false);
});

test('storage: saves under pikoplay, keeps unreadable data aside, clears everything', () => {
  const s = memoryStore();
  assert.deepEqual(load(s), emptyData());
  save(addChild(emptyData(), child()), s);
  assert.equal(load(s).children[0].name, 'Mia');
  update((d) => addChild(d, child('Ben')), s);
  assert.equal(load(s).children.length, 2);
  s.setItem(KEY, '{broken');
  assert.deepEqual(load(s), emptyData());
  assert.equal(s.getItem(`${KEY}-unreadable`), '{broken');
  clearAll(s);
  assert.equal(s.m.size, 0);
});

test('a backup file round-trips; other files are refused', () => {
  const d = addChild(emptyData(), child());
  const back = readBackup(backupText(d, new Date('2026-12-08T10:00:00Z')));
  assert.equal(back.children[0].name, 'Mia');
  assert.equal(readBackup('{"kind":"eulentour-sicherung","daten":{}}'), null, 'no import from Eulentour');
  assert.equal(readBackup(backupText(emptyData())), null, 'a backup without a child is refused');
  assert.equal(readBackup('nonsense'), null);
  assert.equal(backupName(d, new Date('2026-12-08T10:00:00Z')), 'pikoplay-Mia-2026-12-08.json');
});

test('the parents\' gate: two numbers from 3 to 9, solved only with the product', () => {
  const r = seeded(4);
  for (let i = 0; i < 50; i++) {
    const t = gateTask(r);
    assert.ok(t.a >= 3 && t.a <= 9 && t.b >= 3 && t.b <= 9);
    assert.ok(solves(t, ` ${t.answer} `));
    assert.ok(!solves(t, String(t.answer + 1)));
    assert.ok(!solves(t, ''));
  }
  const s = memoryStore();
  assert.equal(isOpen(s), false);
  open(s, 1000);
  assert.equal(isOpen(s, 2000), true);
  assert.equal(isOpen(s, 1000 + 5 * 60000 + 1), false);
  close(s);
  assert.equal(isOpen(s, 2000), false);
});

test('the parents\' report speaks in skill names and has a tip', () => {
  const c = child();
  const fresh = report(model, c);
  assert.equal(fresh.played, false);
  assert.ok(fresh.tip.length > 10);
  assert.equal(summaryLine(model, c), 'Has not played yet.');
  const played = { ...c, state: recordAnswer(model, c.state, { question: 'N6-3:recognize', correct: false, day: '2026-12-08' }) };
  const r = report(model, played);
  assert.ok(r.played);
  assert.deepEqual(r.practising, [model.skill['N6-3'].name]);
  assert.ok(r.next.length <= 3);
  assert.equal(tipFor(model, 'no-such-skill'), model.activities[0].parents.tip);
});

test('every registered station is a station of the model, and the controller only plans those', async () => {
  for (const s of STATIONS) assert.ok(model.station[s.id], `${s.id} is in content/model/stations.js`);
  assert.equal(new Set(STATION_IDS).size, STATION_IDS.length);
  const p = plan(model, childOf(child().state), { stations: STATION_IDS, memory: {}, now: 0, random: seeded(1) });
  assert.ok(STATION_IDS.includes(p.station));
  assert.equal(await loadStation('no-such-station'), null);
});

test('install steps by platform', () => {
  assert.equal(platformOf('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)'), 'ios');
  assert.equal(platformOf('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5), 'ios');
  assert.equal(platformOf('Mozilla/5.0 (Linux; Android 14)'), 'android');
  assert.equal(platformOf('Mozilla/5.0 (Windows NT 10.0)'), 'desktop');
});

test('the offline list is complete and up to date (node tools/offline-files.mjs)', () => {
  const listed = JSON.parse(readFileSync('offline-files.json', 'utf8'));
  assert.deepEqual(listed, offlineFiles(), 'run node tools/offline-files.mjs');
  for (const f of listed.slice(1)) assert.ok(existsSync(f), f);
  for (const page of ['index.html', 'play.html', 'parents.html', 'install.html', 'manifest.webmanifest']) assert.ok(listed.includes(page));
});

test('the manifest opens the game full screen and does not fix the orientation for every page', () => {
  const m = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
  assert.equal(m.display, 'fullscreen');
  // A manifest orientation holds for the whole app, parents' area and landing page included. The game turns
  // to landscape by itself (screen.js, css/stage.css); the website pages stay upright when held upright.
  assert.equal(m.orientation, undefined);
  assert.equal(m.start_url, './play.html');
  for (const i of m.icons) assert.ok(existsSync(i.src), i.src);
});

test('the website pages ask for any orientation, and unlock where the lock is refused', async () => {
  const calls = [];
  await followDevice({ lock: async (o) => { calls.push(`lock ${o}`); }, unlock: () => calls.push('unlock') });
  assert.deepEqual(calls, ['lock any']);
  calls.length = 0;
  await followDevice({ lock: async () => { throw new Error('not full screen'); }, unlock: () => calls.push('unlock') });
  assert.deepEqual(calls, ['unlock']);
  await followDevice(undefined);
});

test('the landing page draws the crossroads with the friends, and a sign alone, without the DOM', async () => {
  const { crossroadsPicture, signPicture } = await import('../src/frame/scene.js');
  const pic = crossroadsPicture({ built: ['pond'] });
  assert.match(pic, /^<svg class="scene"/);
  assert.match(pic, /aria-hidden="true"/);
  assert.equal((pic.match(/class="way-sign grey"/g) ?? []).length, 3);
  assert.match(crossroadsPicture({ label: 'Piko' }), /role="img" aria-label="Piko"/);
  assert.match(signPicture('pond'), /#9fd3ea/);
  assert.match(signPicture('home', { grey: true }), /opacity=".35"/);
});

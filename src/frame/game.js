// The game page (play.html, docs/frame.md#the-game): the children of this device, then the game itself, full
// screen and in landscape. Which station comes next is the controller's choice among the stations that are
// built (src/stations/index.js); the frame loads that station, lets it play one visit, and saves.
//
//   ?fast  everything at 3 % of the time    ?mute  captions instead of speech    ?lang=de  in that language
//   ?run=<id>  a parent plays a thorough run (src/core/thorough.js) instead of a child: every question once,
//              no play time, nothing counts for any child; the report is in the parents' area
//   ?try=<age> a new run of all places for that age, then as ?run=<id>: parents play before there is a child
//   ?sim=<id>  a parent's simulation of a child (src/frame/sim-day.js): the game plays the child's days by
//              itself, the child's part included, on a copy of the child; after each day it asks whether to go on
//
// The cards are in the device's language; while a child plays, the child's own language holds
// (docs/languages.md).
import { model } from '../../content/model/index.js';
import { plan, rememberVisit, childOf } from '../core/controller.js';
import { ageGroup } from '../core/age-group.js';
import { Speaker } from '../stage/speech.js';
import { nextButton } from '../stage/things.js';
import { DRAWING } from '../stage/figures.js';
import { pikoRoom, playerRoom, starrySky } from '../stage/backdrops/evening.js';
import { STATION_IDS, PLACE_IDS, TREEHOUSE, loadStation, stationsNow, DAY_START } from '../stations/index.js';
import { SIGNS } from '../stage/backdrops/crossroads.js';
import { outingFor, guestKnobs, afterChoice, friendWish, placesOf, signOf, isTired, invites } from './day.js';
import { load, update, runById, keepRun, simById, keepSim } from './storage.js';
import { simulateDay, daySummary } from './sim-day.js';
import { thoroughPlan, afterVisit, openCount, newRun, openStations } from '../core/thorough.js';
import { isDayRun, dayOf, nextStep, openSigns, visited, PLAYER } from './run-day.js';
import { childById, timeLeft, addPlayTime, today, AGES } from './children.js';
import { face } from './faces.js';
import { enterFullscreen, KeepAwake } from './screen.js';
import { registerOffline } from './offline.js';
import { inAppBrowser, canSpeak, chromeLink, browserFor } from './device.js';
import { platformOf } from './install.js';
import { isStandalone } from './screen.js';
import { translatePage, deviceLanguage, childLanguage, keepAddressLanguage, t } from './i18n.js';
import { setLanguage } from '../core/languages.js';
import { useGreetings, greetingsNow, clearGreetings } from '../core/greeting-pattern.js';

const params = new URLSearchParams(location.search);
const speed = params.has('fast') ? 0.03 : 1;
const mute = params.has('mute');
const app = document.getElementById('app');
const awake = new KeepAwake();
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const HOUSE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24 24 10l16 14" fill="none" stroke="#5a3a22" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 22v16h8v-9h6v9h8V22" fill="#fff1c7" stroke="#5a3a22" stroke-width="4" stroke-linejoin="round"/></svg>';
const PARENTS = '<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#5a3a22" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="17" cy="14" r="6"/><path d="M6 40c0-8 5-14 11-14s11 6 11 14"/><circle cx="33" cy="17" r="5"/><path d="M27 29c2-2 4-3 6-3 5 0 9 5 9 12"/></svg>';

// ---------- Home: one big card per child, and "Parents"

function home() {
  awake.off();
  setLanguage(deviceLanguage());
  const { children } = load();
  app.className = 'frame home';
  app.innerHTML = children.length
    ? `<div class="pick-child">${children.map((c) => `<button class="child" data-id="${esc(c.id)}">${face(c.state.profile.character, { label: '' })}<b>${esc(c.name)}</b></button>`).join('')}</div>
       <a class="corner parents" href="parents.html" aria-label="${t('game.forParents')}">${PARENTS}<span>${t('nav.parents')}</span></a>
       <a class="corner site" href="./" aria-label="${t('game.website')}">${HOUSE}</a>`
    : `<div class="empty">${face('piko', { label: 'Piko' })}<h1>PikoPlay</h1><p>${t('game.empty')}</p>
       ${homeScreenTip()}<a class="big" href="parents.html#add">${t('game.add')}</a>${tryYourself()}<a class="small" href="./">${t('game.about')}</a></div>`;
  app.insertAdjacentHTML('beforeend', silentNote());
  keepAddressLanguage(app);
  for (const b of app.querySelectorAll('.child')) b.addEventListener('click', () => start(b.dataset.id));
}

// Before the first child, parents can play it themselves right away (docs/frame.md#playing-it-yourself): one
// button per age starts a run of all places, as "Play it yourself" in the parents' area does.
const tryYourself = () => `<div class="try"><p>${t('game.try')}</p>
  <div class="ages">${AGES.map((age) => `<a class="age" href="play.html?try=${age}">${t('overview.years', { age })}</a>`).join('')}</div></div>`;

// ?try=<age>: a new run of all places, kept like one started in the parents' area; the address becomes ?run=<id>,
// so loading the page again goes on with the same run instead of starting another.
function tryRun(age) {
  if (!AGES.includes(age)) return home();
  const run = newRun(model, { age, stations: STATION_IDS });
  update((d) => keepRun(d, run));
  params.delete('try');
  params.set('run', run.id);
  history.replaceState(null, '', `${location.pathname}?${params}`);
  runScreen(run.id);
}

// A note for the parents where the game would stay silent: an app's built-in browser, or a browser without
// speech output. It names Safari on iPhone and iPad, Chrome elsewhere; on Android a button opens the page in
// Chrome (docs/frame.md#what-a-device-needs).
function silentNote() {
  const inApp = inAppBrowser();
  if (!inApp && canSpeak()) return '';
  const chrome = chromeLink();
  return `<p class="silent-note" role="alert">${t(inApp ? 'game.inApp' : 'game.noVoice', { browser: browserFor() })}${chrome ? ` <a class="big" href="${esc(chrome)}">${t('game.openChrome')}</a>` : ''}</p>`;
}

// iPhone and iPad, in Safari, before the first child: the home screen first, because Safari and the home
// screen keep separate data and Safari may clear it after a week without a visit.
function homeScreenTip() {
  if (platformOf(navigator.userAgent, navigator.maxTouchPoints) !== 'ios' || isStandalone()) return '';
  return `<p class="tip">${t('game.homeScreenFirst')}</p>`;
}

// ---------- Playing

// A tap starts the game once. On Android the lock to landscape turns the page while the first tap is still
// being handled; a child who taps again would start a second visit beside the first, and two stations would
// talk at once over one picture. Going home loads the page fresh, so nothing needs to be reset.
let started = false;
async function startOnce(play) {
  if (started) return;
  started = true;
  // Speech, full screen and the screen lock only work inside a tap, so they come first. Speech before
  // anything is awaited: Safari lets a page speak only right inside the tap.
  new Speaker({ mute, tempo: speed }).wake();
  await enterFullscreen();
  awake.on();
  play();
}

const start = (id) => startOnce(() => visit(id));

// The game screen: the house to go home, and an empty stage for the station.
function gameScreen() {
  app.className = 'frame game';
  app.innerHTML = `<div id="stage"></div><button class="corner home-button" aria-label="${t('game.home')}">${HOUSE}</button>`;
  app.querySelector('.home-button').addEventListener('click', goHome);
  return app.querySelector('#stage');
}

let running = null; // { id, started }

// Home in the middle of a visit: the time played so far counts, the visit's answers are not kept, and the
// page loads fresh, so nothing of the running visit is left behind (no voice, no timer).
function goHome() {
  try { speechSynthesis.cancel(); } catch { /* no speech */ }
  if (running) update((d) => addPlayTime(d, running.id, Date.now() - running.started));
  running = null;
  location.replace(location.pathname + location.search);
}

// Today's memory of a child: the stations visited today start empty on a new day, and so does the outing.
function memoryOf(child) {
  const day = today();
  const memory = { ...child.memory, today: child.memory.day === day ? child.memory.today ?? [] : [], day };
  const profile = child.state.profile;
  return { ...memory, outing: outingFor(memory, day, { player: profile.character, sex: profile.sex ?? null }) };
}

// One visit. stations: the places behind the sign chosen at the signpost; without them the day begins at the
// crossroads (stationsNow). secret: the visit to the treehouse after the day ended at home (Piko's invitation).
async function visit(id, stations = null, { secret = false } = {}) {
  const data = load();
  const child = childById(data, id);
  if (!child) return home();
  setLanguage(childLanguage(child));
  const now = Date.now();
  const base = memoryOf(child);
  // After the goodbye the day shows only the evening pictures, until the parents give more time.
  if (!secret && (base.outing.ended || isTired(timeLeft(child), base.today))) return tired(child, null);
  // The guest of the day comes along to every place, or nobody does.
  const memory = { ...base, knobs: guestKnobs(model, base.knobs, base.outing.guest, now) };
  const p = plan(model, childOf(child.state), { stations: stations ?? stationsNow(memory), memory, now });
  // The treehouse after the day too: the guest of the day comes up with us (exactly one guest, the treehouse included).
  if (p) p.guest = memory.outing.guest;
  // The friends call the child by name when they ask it something, unless the parents switched that off.
  if (p) p.callName = child.state?.profile?.sayName === false ? null : child.name;
  const root = gameScreen();
  const station = p && (await loadStation(p.station));
  if (!station) return notReady(child);
  running = { id, started: Date.now() };
  let state = child.state, brought = memory.brought, claims = memory.claims, stay = false, treehouse = false, kept = null;
  // Whoever greets in this visit counts on in their own pattern (src/core/greeting-pattern.js).
  useGreetings(memory.greetings, child.state?.profile?.age);
  const left = () => timeLeft(child) - (Date.now() - (running?.started ?? Date.now()));
  try {
    const result = await station.play({
      root, child: { ...child, memory }, model, plan: p, speed, mute, timeLeft: left,
      // At home, Piko asks at the end whether we go out again, unless the friends are about to get tired.
      askOut: () => !isTired(left(), [...memory.today, p.station]),
      // When the child ends the day, Piko may invite it to the treehouse first.
      invite: invites(memory.outing),
    });
    state = result?.state ?? state;
    brought = result?.brought ?? brought;
    claims = result?.claims ?? claims;
    stay = Boolean(result?.stay);
    treehouse = stay && Boolean(result?.toTreehouse);
    // What the treehouse remembers over the days: the stars on its chalkboards; and the baby frog's names.
    if (result?.treehouse) kept = { ...kept, treehouse: result.treehouse };
    if (result?.frogName) kept = { ...kept, frogName: result.frogName };
  } catch (e) {
    console.error(e); // a broken visit must not lose what was played before
  }
  kept = { ...kept, greetings: greetingsNow() };
  const played = Date.now() - running.started;
  running = null;
  // We stay at home: the goodbye was there, so the day ends with the evening pictures.
  const outing = stay ? { ...memory.outing, ended: true, endings: (memory.outing.endings ?? 0) + 1 } : memory.outing;
  const saved = update((d) => {
    const next = addPlayTime(d, id, played);
    return { ...next, children: next.children.map((c) => (c.id === id ? { ...c, state, memory: rememberVisit(model, { ...memory, outing, ...(brought ? { brought } : {}), ...(claims ? { claims } : {}), ...(kept ?? {}) }, p, Date.now()) } : c)) };
  });
  const after = childById(saved, id);
  if (!after) return home();
  if (treehouse) return visit(id, [TREEHOUSE], { secret: true });
  if (stay || secret) return tired(after, p.station);
  if (isTired(timeLeft(after), memoryOf(after).today)) return tired(after, p.station);
  signpost(id, p.station);
}

// The signs of the places that can be played, and the side the group comes back from (null: from the morning
// at the crossroads, where everybody already stands at the signpost).
const signsHere = () => [...new Set(PLACE_IDS.filter((s) => s !== DAY_START).map(signOf))].filter((s) => SIGNS[s]);
const sideOf = (from) => (!from || from === DAY_START ? null : SIGNS[signOf(from)]?.points ?? null);

// Back at the signpost (docs/station-plans.md, "The day"): the child and a friend choose the next place in
// turn, and the visit there follows. from: the station the group comes back from.
async function signpost(id, from) {
  const child = childById(load(), id);
  if (!child) return home();
  const memory = memoryOf(child);
  const { outing } = memory;
  const crossroads = await loadStation(DAY_START);
  if (!crossroads?.signpost) return between(id);
  const places = PLACE_IDS.filter((s) => s !== DAY_START);
  const signs = signsHere();
  const wish = outing.turn === 'friend' ? friendWish(model, childOf(child.state), { stations: places, memory }) : [];
  const side = sideOf(from);
  const root = gameScreen();
  running = { id, started: Date.now() };
  useGreetings(memory.greetings, child.state?.profile?.age);
  let chosen = null;
  try {
    chosen = await crossroads.signpost({
      root, child: { ...child, memory }, outing, from: side,
      signs, wish, speed, mute,
    });
  } catch (e) {
    console.error(e);
  }
  const played = Date.now() - running.started;
  running = null;
  update((d) => {
    const next = addPlayTime(d, id, played);
    return { ...next, children: next.children.map((c) => (c.id === id ? { ...c, memory: { ...memory, greetings: greetingsNow(), outing: chosen ? afterChoice(outing, chosen.who, { returned: Boolean(side) }) : outing } } : c)) };
  });
  if (!chosen) return between(id);
  visit(id, placesOf(chosen.sign, places));
}

// Only when the signpost cannot be played: a big round arrow for the next visit. Nothing to read.
function between(id) {
  app.className = 'frame game between';
  app.innerHTML = `<div class="again"><button class="round" aria-label="${t('game.playOn')}">${nextButton()}</button></div><button class="corner home-button" aria-label="${t('game.home')}">${HOUSE}</button>`;
  app.querySelector('.again .round').addEventListener('click', () => visit(id));
  app.querySelector('.home-button').addEventListener('click', home);
}

// The play time is over (docs/station-plans.md, "The day"): back at the signpost the friends get tired and say
// goodbye until tomorrow. Then three quiet pictures close the day: Piko at home with a big ball, the child's
// character at home with a big ball, and the starry sky. The last one stays until the house is tapped. After the
// goodbye (here or at home), the same day shows only the pictures. Parents can give more time in their area.
// from: the station the group comes back from; null when the day is picked up again.
async function tired(child, from) {
  setLanguage(childLanguage(child));
  const memory = memoryOf(child);
  const me = child.state.profile.character;
  const crossroads = !memory.outing.ended && (await loadStation(DAY_START));
  if (crossroads?.tired) {
    const root = gameScreen();
    awake.on();
    useGreetings(memory.greetings, child.state?.profile?.age);
    try {
      await crossroads.tired({ root, child: { ...child, memory }, outing: memory.outing, from: sideOf(from), signs: signsHere(), speed, mute });
    } catch (e) {
      console.error(e);
    }
    update((d) => ({ ...d, children: d.children.map((c) => (c.id === child.id ? { ...c, memory: { ...memory, greetings: greetingsNow(), outing: { ...memory.outing, ended: true } } } : c)) }));
  } else if (!memory.outing.ended) {
    await sleepyFaces(child);
  }
  awake.off();
  app.className = 'frame game tired-screen';
  if (!app.querySelector('.home-button')) app.innerHTML = `<button class="corner home-button" aria-label="${t('game.home')}">${HOUSE}</button>`;
  app.querySelector('.home-button').onclick = home;
  await evening(me);
}

// Only when the signpost cannot be played: Piko and the child's character with closed eyes, and Piko says
// goodbye until tomorrow.
async function sleepyFaces(child) {
  app.className = 'frame game tired-screen';
  const me = child.state.profile.character;
  const who = ['piko', me].filter((c, i, a) => a.indexOf(c) === i && DRAWING[c]);
  app.innerHTML = `<div class="sleepy">${who.map((c) => `<svg viewBox="-130 -265 260 275" class="tired yawns" aria-hidden="true">${DRAWING[c]()}</svg>`).join('')}</div>
    <button class="corner home-button" aria-label="${t('game.home')}">${HOUSE}</button>`;
  const speaker = new Speaker({ mute, tempo: speed, group: ageGroup(child.state.profile.age) });
  await speaker.speak('piko', t('game.tired', { name: child.name }));
}

// One picture after the other, each fading in over the one before.
const EVENING_PAUSE = 1500, EVENING_PICTURE = 7000;
async function evening(me) {
  const wait = (ms) => new Promise((done) => setTimeout(done, ms * speed));
  const pictures = [pikoRoom(), ...(DRAWING[me] && me !== 'piko' ? [playerRoom(me)] : []), starrySky()];
  await wait(EVENING_PAUSE);
  if (!app.classList.contains('tired-screen')) return; // the child went home meanwhile
  const box = document.createElement('div');
  box.className = 'evening';
  box.innerHTML = pictures.join('');
  app.append(box);
  const shown = [...box.children];
  for (const [i, picture] of shown.entries()) {
    if (!box.isConnected) return;
    if (i) await wait(EVENING_PICTURE);
    requestAnimationFrame(() => picture.classList.add('shown'));
  }
}

// The controller chose a station whose script is not there yet.
function notReady(child) {
  app.className = 'frame game';
  app.innerHTML = `<div class="empty">${face('piko', { label: 'Piko' })}<p>${t('game.notReady')}</p><button class="big">${t('game.back')}</button></div>`;
  app.querySelector('.big').addEventListener('click', home);
  console.warn(`No playable station for ${child.name}; registered: ${STATION_IDS.join(', ')}`);
}

// ---------- A parent plays it themselves (docs/frame.md#playing-it-yourself)

const reportLink = (run) => `parents.html#run/${encodeURIComponent(run.id)}`;
const dayRun = (run) => isDayRun(run, PLACE_IDS);

// Before the first visit and between days: the round arrow plays on, a small line says how many questions
// are still open, and the report can be opened at any time.
function runScreen(id) {
  awake.off();
  setLanguage(deviceLanguage());
  const run = runById(load(), id);
  if (!run) return home();
  const left = openCount(run);
  app.className = 'frame game between';
  app.innerHTML = left
    ? `<div class="again run"><button class="round" aria-label="${t('game.playOn')}">${nextButton()}</button>
        <p>${t('run.open', { n: left })}</p><a class="small" href="${reportLink(run)}">${t('run.toReport')}</a></div>
       <a class="corner home-button" href="parents.html" aria-label="${t('game.forParents')}">${HOUSE}</a>`
    : `<div class="empty">${face('piko', { label: 'Piko' })}<p>${t('run.done')}</p><a class="big" href="${reportLink(run)}">${t('run.toReport')}</a></div>`;
  keepAddressLanguage(app);
  started = false; // between two visits of a run the button may start the next one
  app.querySelector('.again .round')?.addEventListener('click', () => startOnce(() => runStart(id)));
}

// A run of all places goes on with its day, a run of one place with its next visit.
function runStart(id) {
  const run = runById(load(), id);
  if (!run) return home();
  return dayRun(run) ? runDay(id) : runVisit(id);
}

// The parent plays as Smiley, in the language of this device, with a fresh state: nothing is kept but the run.
const runChild = (run, memory) => ({ id: run.id, name: '', state: { profile: { age: run.age, character: PLAYER, countsTo: null, sex: null, language: deviceLanguage() }, knowledge: {}, anchors: {} }, memory });

// The run as a day (src/frame/run-day.js): what comes next on today's day.
async function runDay(id) {
  const run = runById(load(), id);
  if (!run) return home();
  setLanguage(deviceLanguage());
  const day = dayOf(run);
  if (day !== run.memory?.day) update((d) => keepRun(d, { ...runById(d, id), memory: { ...(runById(d, id)?.memory ?? {}), day } }));
  const step = nextStep(run, day, { signs: signsHere(), places: PLACE_IDS.filter((s) => s !== DAY_START) });
  if (step.kind === 'morning') return runVisit(id, { stations: [DAY_START] });
  if (step.kind === 'signpost') return runSignpost(id, step.signs);
  if (step.kind === 'treehouse') return runVisit(id, { stations: [TREEHOUSE] });
  return runTired(id);
}

// The day of a run is kept in the run (memory.day); the station's own memory (brought, claims, treehouse) too.
const keepDay = (id, change) => update((d) => {
  const run = runById(d, id);
  return run ? keepRun(d, { ...run, memory: { ...(run.memory ?? {}), day: change(run.memory?.day ?? dayOf(run)) } }) : d;
});

// One visit of a run. In a day run, stations: where the visit may be (the morning, the places behind the
// chosen sign, the treehouse); then the day goes on by itself. Otherwise the run screen follows.
async function runVisit(id, { stations = null } = {}) {
  const run = runById(load(), id);
  if (!run) return home();
  setLanguage(deviceLanguage());
  const asDay = dayRun(run);
  const memory = run.memory ?? {};
  const day = asDay ? dayOf(run) : null;
  const now = Date.now();
  // The guest of the day comes along to every place, as on a child's day.
  const planMemory = day ? { ...memory, knobs: guestKnobs(model, memory.knobs, day.outing.guest, now) } : memory;
  const p = thoroughPlan(model, run, { memory: planMemory, now, stations });
  if (!p) return asDay ? runDay(id) : runScreen(id);
  if (day) p.guest = day.outing.guest;
  const root = gameScreen();
  const station = await loadStation(p.station);
  if (!station) return runScreen(id);
  running = null; // no play time: going home simply leaves the visit
  clearGreetings(); // everybody greets with their own words: the run keeps nothing
  const elsewhere = () => openSigns(runById(load(), id) ?? run, signsHere(), PLACE_IDS.filter((s) => s !== DAY_START && s !== p.station)).length > 0;
  let visit = { answers: [], events: [] }, brought = memory.brought, claims = memory.claims, kept = null, stay = false, toTreehouse = false;
  try {
    const result = await station.play({
      root, child: runChild(run, { ...memory, ...(day ? { today: day.today, outing: day.outing } : {}) }), model, plan: p, speed, mute,
      timeLeft: () => Infinity,
      // At home, Piko asks whether we go out again while another place still has a game open; when we stay, she
      // invites us to the treehouse while it still has one.
      askOut: () => Boolean(day) && elsewhere(),
      invite: Boolean(day) && openStations(runById(load(), id) ?? run).includes(TREEHOUSE),
    });
    visit = { answers: result?.state?.answers ?? [], events: result?.state?.events ?? [] };
    brought = result?.brought ?? brought;
    claims = result?.claims ?? claims;
    if (result?.treehouse) kept = { ...kept, treehouse: result.treehouse };
    if (result?.frogName) kept = { ...kept, frogName: result.frogName };
    stay = Boolean(result?.stay);
    toTreehouse = stay && Boolean(result?.toTreehouse);
  } catch (e) {
    console.error(e);
  }
  update((d) => {
    const now = runById(d, id);
    if (!now) return d;
    const next = afterVisit(model, now, p, visit, Date.now());
    const mem = { ...(now.memory ?? {}), ...(brought ? { brought } : {}), ...(claims ? { claims } : {}), ...(kept ?? {}) };
    if (day) mem.day = { ...visited(mem.day ?? day, p.station), ...(p.station === TREEHOUSE || (stay && !toTreehouse) ? { ended: true } : {}) };
    return keepRun(d, { ...next, memory: mem });
  });
  if (!day) return runScreen(id);
  if (toTreehouse) return runVisit(id, { stations: [TREEHOUSE] });
  if (p.station === TREEHOUSE || stay) return runEvening(id);
  runDay(id);
}

// Back at the signpost on a run's day: the child and a friend choose in turn, among the signs that still lead
// to a game; the friend wishes for one of them.
async function runSignpost(id, signs) {
  const run = runById(load(), id);
  const crossroads = await loadStation(DAY_START);
  if (!run || !crossroads?.signpost) return runVisit(id, { stations: PLACE_IDS.filter((s) => s !== DAY_START) });
  const day = dayOf(run);
  const { outing } = day;
  const last = day.today.at(-1);
  const side = last && last !== DAY_START ? sideOf(last) : null;
  const wish = outing.turn === 'friend' ? [signs[Math.floor(Math.random() * signs.length)]] : [];
  const root = gameScreen();
  clearGreetings();
  let chosen = null;
  try {
    chosen = await crossroads.signpost({ root, child: runChild(run, { ...(run.memory ?? {}), today: day.today, outing }), outing, from: side, signs, wish, speed, mute });
  } catch (e) {
    console.error(e);
  }
  if (!chosen) return runScreen(id);
  keepDay(id, (d) => ({ ...d, outing: afterChoice(d.outing, chosen.who, { returned: Boolean(side) }) }));
  runVisit(id, { stations: placesOf(chosen.sign, PLACE_IDS.filter((s) => s !== DAY_START)) });
}

// Nothing is left for today: the friends get tired at the signpost and say goodbye, then the evening pictures.
async function runTired(id) {
  const run = runById(load(), id);
  if (!run) return home();
  const day = dayOf(run);
  const crossroads = await loadStation(DAY_START);
  if (crossroads?.tired) {
    const root = gameScreen();
    awake.on();
    clearGreetings();
    const last = day.today.at(-1);
    try {
      await crossroads.tired({ root, child: runChild(run, { ...(run.memory ?? {}), today: day.today, outing: day.outing }), outing: day.outing, from: last && last !== DAY_START ? sideOf(last) : null, signs: signsHere(), speed, mute });
    } catch (e) {
      console.error(e);
    }
  }
  keepDay(id, (d) => ({ ...d, ended: true }));
  runEvening(id);
}

// The evening pictures close a run's day. The house leads to the run screen: the next day, or the report.
async function runEvening(id) {
  awake.off();
  app.className = 'frame game tired-screen';
  if (!app.querySelector('.home-button')) app.innerHTML = `<button class="corner home-button" aria-label="${t('game.home')}">${HOUSE}</button>`;
  app.querySelector('.home-button').onclick = () => location.replace(location.pathname + location.search);
  await evening(PLAYER);
}

translatePage();
registerOffline();
// ---------- A parent's simulation of a child (docs/frame.md#simulation)

// Before the first day and after each day: what the day brought, and whether the simulation goes on. In the
// language of this device: this screen is for the parents.
function simScreen(id) {
  awake.off();
  setLanguage(deviceLanguage());
  const s = simById(load(), id);
  if (!s) return home();
  const last = s.days.at(-1);
  const x = last && daySummary(last);
  app.className = 'frame game between sim';
  app.innerHTML = `<div class="empty sim-card">${face(s.state.profile.character ?? 'smiley', { label: '' })}
      ${x ? `<h2>${t('sim.dayOver', { n: x.n })}</h2>
        <p>${t('sim.daySummary', { questions: x.questions, fitted: x.fitted, secure: x.secure, newly: x.newlySecure, practising: x.practising })}</p>
        ${x.errors ? `<p class="small">${t('sim.errors', { n: x.errors })}</p>` : ''}`
      : `<h2>${t('sim.title', { n: 1 })}</h2><p>${t('sim.start', { name: esc(s.name) })}</p>`}
      <button class="big next-day">${x ? t('sim.next') : t('sim.begin')}</button>
      ${x ? `<a class="small" href="parents.html#sim/${encodeURIComponent(id)}">${t('sim.toReport')}</a>` : ''}
      <a class="small" href="parents.html">${t('sim.end')}</a></div>`;
  keepAddressLanguage(app);
  started = false; // the next day starts with a tap again (speech and full screen need it)
  app.querySelector('.next-day').addEventListener('click', () => startOnce(() => simDay(id)));
}

// One simulated day on the real stage, with a small sign that it is a simulation. Going home leaves the day:
// nothing of it is kept.
async function simDay(id) {
  const s = simById(load(), id);
  if (!s) return home();
  const n = s.days.length + 1;
  const me = s.state.profile.character;
  running = null;
  const root = () => {
    const stage = gameScreen();
    app.insertAdjacentHTML('beforeend', `<p class="sim-badge" aria-hidden="true">${esc(t('sim.title', { n }))}</p>`);
    return stage;
  };
  const after = await simulateDay(model, s, {
    quiet: false, root, speed, mute,
    evening: async () => {
      app.className = 'frame game tired-screen';
      if (!app.querySelector('.home-button')) app.innerHTML = `<button class="corner home-button" aria-label="${t('game.home')}">${HOUSE}</button>`;
      app.querySelector('.home-button').onclick = goHome;
      await evening(me);
      await new Promise((done) => setTimeout(done, EVENING_PICTURE * speed));
    },
  });
  update((d) => keepSim(d, after));
  simScreen(id);
}

if (params.get('sim')) simScreen(params.get('sim'));
else if (params.get('run')) runScreen(params.get('run'));
else if (params.get('try')) tryRun(Number(params.get('try')));
else home();

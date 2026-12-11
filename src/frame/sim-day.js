// A parent's simulation (docs/frame.md#simulation): the game plays a child's days by itself, the child's part
// included. It plays on a copy of the child: it starts from what the child has shown, and nothing goes back into
// the child's profile. Each day is played as the game plays a child's day (src/frame/game.js): the morning at
// the crossroads, the signpost, the places, home, the treehouse when Piko invites us, the goodbye. No DOM and no
// storage here: the game page and the parents' area keep the simulation (src/frame/storage.js, sims).
//
// A simulation:
//   { id, child, name, kind, minutes, started, date, state, memory, sim, days }
//     child    the id of the child it was copied from     name, minutes: the child's, at the copy
//     date     the day the first simulated day is played on; every further day is the next one
//     state    the copy's state (profile, knowledge, anchors, tasks), after the latest simulated day
//     memory   the copy's memory (the world's memory: last places, knobs, the guest's claims, the baby frog ...)
//     sim      the simulated child (src/play/sim-child.js): its kind and what it has practised
//     days     [{ n, date, played, visits, answers, errors, secure, newlySecure, practising, shaky, tasks }]
import { plan, rememberVisit, childOf, status } from '../core/controller.js';
import { setLanguage } from '../core/languages.js';
import { useGreetings, greetingsNow } from '../core/greeting-pattern.js';
import { newSimChild, simAnswer } from '../play/sim-child.js';
import { PLACE_IDS, TREEHOUSE, DAY_START, loadStation, stationsNow } from '../stations/index.js';
import { SIGNS } from '../stage/backdrops/crossroads.js';
import { outingFor, guestKnobs, afterChoice, friendWish, placesOf, signOf, isTired, invites } from './day.js';
import { childLanguage } from './i18n.js';

// How long a line takes on the quiet stage (ms): about as long as the friends speak a sentence.
export const SPEAKING = 2500;
// How long a movement takes there (ms): a duck swimming over, a thing taken out of a backpack.
export const ACTING = 800;
// At most this many visits in a simulated day, whatever happens (a day has five or six).
export const MOST_VISITS = 12;
// A simulated day begins at nine in the morning.
const MORNING = 9 * 3600000;
const DAY_MS = 24 * 3600000;

export const nextDate = (date) => new Date(Date.parse(date) + DAY_MS).toISOString().slice(0, 10);
const copy = (x) => JSON.parse(JSON.stringify(x ?? {}));

// A new simulation of this child. The copy keeps what the child has shown and the world's memory, but begins a
// day of its own: no places visited yet and a new guest.
export function newSim(child, { kind = 'learning', now = Date.now(), id = `s${now.toString(36)}`, date = new Date(now).toISOString().slice(0, 10) } = {}) {
  const { today, day, outing, ...memory } = copy(child.memory);
  return {
    id, child: child.id, name: child.name, kind, minutes: child.minutes, started: now, date,
    state: copy(child.state), memory, sim: newSimChild(kind), days: [],
  };
}

// The date the next simulated day is played on.
export const nextDay = (s) => (s.days.length ? nextDate(s.days.at(-1).date) : s.date);

// The signs of the places that can be played, and the side the group comes back from (as in game.js).
const signsHere = () => [...new Set(PLACE_IDS.filter((p) => p !== DAY_START).map(signOf))].filter((x) => SIGNS[x]);
const sideOf = (from) => (!from || from === DAY_START ? null : SIGNS[signOf(from)]?.points ?? null);

// What the child has shown, by status, for the day's summary.
function skillsOf(model, state) {
  const by = { secure: [], practising: [], shaky: [] };
  for (const skill of Object.keys(state.knowledge ?? {})) by[status(model, state.knowledge, skill)]?.push(skill);
  return by;
}

// Plays the next day of the simulation and resolves to the simulation with that day added.
//   random   randomness from outside, so that a simulation repeats with a seed
//   quiet    true: without pictures, on the quiet stage, in a moment. false: on the real stage (root()), where
//            the play time is the real time the day took (divided by speed in a fast run)
//   root     () => the element a visit plays in, for a simulation with pictures
//   evening  async () => the evening pictures after the goodbye, for a simulation with pictures
export async function simulateDay(model, s, { random = Math.random, quiet = true, root = () => null, speed = 1, mute = false, evening = async () => {} } = {}) {
  const sim = copy(s);
  const date = nextDay(sim);
  const profile = sim.state.profile;
  const player = profile.character ?? 'smiley';
  const child = { id: sim.child, name: sim.name, minutes: sim.minutes, state: sim.state };
  setLanguage(childLanguage(child, { search: '' }));
  const answer = simAnswer(model, sim.sim, { age: profile.age, random });
  let stage = null;
  const simulated = quiet ? { quiet: true, answer, speaking: SPEAKING, acting: ACTING, onStage: (x) => { stage = x; } } : { answer };
  let played = 0;
  // Plays one scene and adds the time it took to the day's play time.
  const timed = async (f) => {
    stage = null;
    const t0 = Date.now();
    try {
      return await f();
    } finally {
      played += quiet ? stage?.now() ?? 0 : (Date.now() - t0) / speed;
    }
  };
  const left = () => sim.minutes * 60000 - played;
  const now = () => Date.parse(date) + MORNING + played;
  const before = new Set(skillsOf(model, sim.state).secure);
  const day = { n: sim.days.length + 1, date, played: 0, visits: [], answers: [], errors: [] };
  let memory = { ...sim.memory, today: [], day: date };
  memory.outing = outingFor(memory, date, { player, sex: profile.sex ?? null, random });
  const kid = () => ({ ...child, state: sim.state, memory });

  // The friends get tired and say goodbye at the signpost, unless the goodbye was already at home.
  const tired = async (from) => {
    if (!memory.outing.ended) {
      const crossroads = await loadStation(DAY_START);
      if (crossroads?.tired) {
        useGreetings(memory.greetings, profile.age);
        try {
          await timed(() => crossroads.tired({ root: root(), child: kid(), outing: memory.outing, from: sideOf(from), signs: signsHere(), speed, mute, random, sim: simulated }));
        } catch (e) {
          day.errors.push({ where: 'tired', error: String(e?.stack ?? e) });
        }
      }
      memory = { ...memory, greetings: greetingsNow(), outing: { ...memory.outing, ended: true } };
    }
    await evening();
    return null;
  };

  // The next place: the child and a friend choose in turn at the signpost.
  const signpost = async (from) => {
    const crossroads = await loadStation(DAY_START);
    const places = PLACE_IDS.filter((p) => p !== DAY_START);
    if (!crossroads?.signpost) return { stations: null };
    const wish = memory.outing.turn === 'friend' ? friendWish(model, childOf(sim.state), { stations: places, memory, random }) : [];
    const side = sideOf(from);
    useGreetings(memory.greetings, profile.age);
    let chosen = null;
    try {
      chosen = await timed(() => crossroads.signpost({ root: root(), child: kid(), outing: memory.outing, from: side, signs: signsHere(), wish, speed, mute, random, sim: simulated }));
    } catch (e) {
      day.errors.push({ where: 'signpost', error: String(e?.stack ?? e) });
    }
    memory = { ...memory, greetings: greetingsNow(), outing: chosen ? afterChoice(memory.outing, chosen.who, { returned: Boolean(side) }) : memory.outing };
    return { stations: chosen ? placesOf(chosen.sign, places) : null };
  };

  // One visit, as visit() in game.js plays it. Resolves to what comes next.
  const visit = async (stations, secret) => {
    if (!secret && (memory.outing.ended || isTired(left(), memory.today))) return { tired: null };
    const mem = { ...memory, knobs: guestKnobs(model, memory.knobs, memory.outing.guest, now()) };
    const p = plan(model, childOf(sim.state), { stations: stations ?? stationsNow(mem), memory: mem, now: now(), random });
    const station = p && (await loadStation(p.station));
    if (!station) {
      day.errors.push({ where: p?.station ?? 'plan', error: 'no playable station' });
      return { tired: null };
    }
    p.guest = mem.outing.guest;
    p.callName = profile.sayName === false ? null : sim.name;
    p.record = true;
    useGreetings(mem.greetings, profile.age);
    let result = null;
    try {
      result = await timed(() => station.play({
        root: root(), child: { ...child, state: sim.state, memory: mem }, model, plan: p, speed, mute, random,
        timeLeft: left, day: date, sim: simulated,
        askOut: () => !isTired(left(), [...mem.today, p.station]),
        invite: invites(mem.outing, random),
      }));
    } catch (e) {
      day.errors.push({ where: p.activity, error: String(e?.stack ?? e) });
    }
    let kept = {};
    if (result?.state) {
      const { answers = [], events, ...state } = result.state;
      sim.state = state;
      day.answers.push(...answers.map((a) => ({ ...a, station: p.station, activity: p.activity })));
    }
    if (result?.treehouse) kept.treehouse = result.treehouse;
    if (result?.frogName) kept.frogName = result.frogName;
    const stay = Boolean(result?.stay);
    const outing = stay ? { ...mem.outing, ended: true, endings: (mem.outing.endings ?? 0) + 1 } : mem.outing;
    memory = rememberVisit(model, {
      ...mem, outing, greetings: greetingsNow(), ...kept,
      ...(result?.brought ? { brought: result.brought } : {}), ...(result?.claims ? { claims: result.claims } : {}),
    }, p, now());
    day.visits.push({ station: p.station, activity: p.activity, questions: result?.state?.answers?.length ?? 0 });
    if (stay && result?.toTreehouse) return { visit: [TREEHOUSE], secret: true };
    if (stay || secret || isTired(left(), memory.today)) return { tired: p.station };
    return { signpost: p.station };
  };

  // The day: the morning at the crossroads, then the signpost and the places in turn, until the goodbye.
  let next = { visit: null };
  for (let i = 0; next && i < MOST_VISITS * 2; i++) {
    if ('tired' in next) next = await tired(next.tired);
    else if ('signpost' in next) next = { visit: (await signpost(next.signpost)).stations };
    else next = await visit(next.visit, Boolean(next.secret));
  }
  if (next) await tired(null);

  const after = skillsOf(model, sim.state);
  Object.assign(day, {
    played: Math.round(played),
    secure: after.secure, practising: after.practising, shaky: after.shaky,
    newlySecure: after.secure.filter((x) => !before.has(x)),
    tasks: copy(sim.state.tasks),
  });
  sim.memory = memory;
  sim.days.push(day);
  return sim;
}

// A short line about a day, for the card at its end and the tool: how many questions, how many fitted.
export function daySummary(day) {
  const answered = day.answers.filter((a) => !a.none);
  return {
    n: day.n, date: day.date, minutes: Math.round(day.played / 60000),
    places: [...new Set(day.visits.map((v) => v.station))],
    questions: day.answers.length, fitted: answered.filter((a) => a.correct).length, silent: day.answers.length - answered.length,
    secure: day.secure.length, newlySecure: day.newlySecure.length, practising: day.practising.length, shaky: day.shaky.length,
    errors: day.errors.length,
  };
}

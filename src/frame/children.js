// The children of this device (docs/frame.md#children): up to six, each with a name, an age, a character,
// a play time and its own knowledge state. Pure: no DOM, no storage.
//
// A child:
//   id        never changes; made when the child is added
//   name      how the friends call the child
//   minutes   play time per day; after it the group gets tired
//   state     what the controller reads (childOf in src/core/controller.js): profile, knowledge, anchors
//             profile: { age, character, countsTo, sex, language, sayName }; sex: 'girl', 'boy' or null (not
//             given): the voice of the player's character; language: what the friends speak with the child
//             (src/core/languages.js)
//   memory    what the world remembers (rememberVisit): stations visited, knobs
//   today     { day, ms }: how long the child played today
import { PICKABLE } from '../../content/characters.js';
import { SEXES } from '../stage/voices.js';
import { SOURCE, cleanLanguage } from '../core/languages.js';

export { SEXES };

export const MAX_CHILDREN = 6;
export const AGES = [3, 4, 5, 6];
export const MINUTES = [5, 10, 15, 20];
// "Counts safely up to": optional, only where the counting probe starts (0: do not know).
export const COUNTS_TO = [0, 3, 5, 10, 20];
export const NAME_LENGTH = 20;

// The name as the friends say it: no space at the edges, at most 20 characters, only letters (with their
// marks, so names in other scripts stay whole), hyphen and space. Empty means: not valid.
export function cleanName(text) {
  return String(text ?? '').replace(/[^\p{L}\p{M}\- ]/gu, '').replace(/\s+/g, ' ').trim().slice(0, NAME_LENGTH).trim();
}

export const today = (now = new Date()) => {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);

// A new child. Throws when there is no valid name: the form never sends one without.
export function newChild({ name, age = 4, character = 'smiley', minutes = 10, countsTo = 0, sex = null, language = SOURCE, sayName = true }, { id, now = Date.now() } = {}) {
  const clean = cleanName(name);
  if (!clean) throw new Error('A child needs a name');
  return {
    id: id ?? `c${now.toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`,
    name: clean,
    minutes: pick(minutes, MINUTES, 10),
    created: now,
    state: { profile: profileOf({ age, character, countsTo, sex, language, sayName }), knowledge: {}, anchors: {} },
    memory: {},
    today: null,
  };
}

function profileOf({ age, character, countsTo, sex, language, sayName }) {
  return {
    // The friends call the child by name, unless the parents switched it off because the device voice says the
    // name wrongly (docs/concept.md, "Everyone asks").
    sayName: sayName !== false,
    language: cleanLanguage(language) ?? SOURCE,
    sex: SEXES.includes(sex) ? sex : null,
    age: pick(age, AGES, 4),
    character: pick(character, PICKABLE, 'smiley'),
    countsTo: countsTo ? pick(countsTo, COUNTS_TO, null) : null,
  };
}

// What is usable of a child read from storage or a backup, or null.
export function cleanChild(c) {
  if (!c || typeof c !== 'object' || typeof c.id !== 'string' || !cleanName(c.name) || !c.state?.profile) return null;
  const s = c.state;
  return {
    id: c.id,
    name: cleanName(c.name),
    minutes: pick(c.minutes, MINUTES, 10),
    created: Number(c.created) || 0,
    state: { ...s, profile: profileOf(s.profile), knowledge: s.knowledge ?? {}, anchors: s.anchors ?? {} },
    memory: c.memory ?? {},
    today: c.today?.day ? { day: String(c.today.day), ms: Number(c.today.ms) || 0 } : null,
  };
}

export const childById = (data, id) => data.children.find((c) => c.id === id) ?? null;
export const canAdd = (data) => data.children.length < MAX_CHILDREN;

// Two children with the same name cannot be told apart on the home screen, so a name is used only once per
// device (case and spaces do not count). exceptId: the child being edited may keep its own name.
const sameName = (a, b) => cleanName(a).toLocaleLowerCase() === cleanName(b).toLocaleLowerCase();
export const nameTaken = (data, name, exceptId = null) => data.children.some((c) => c.id !== exceptId && sameName(c.name, name));

// A child whose name is already taken is not added a second time: a double tap on "Add" sends the form twice,
// and each send would make a new child with a new id.
export function addChild(data, child) {
  if (nameTaken(data, child.name)) return data;
  if (!canAdd(data)) throw new Error(`At most ${MAX_CHILDREN} children per device`);
  return { ...data, children: [...data.children, child] };
}

// A child that never played: nothing learnt, nothing remembered, no play time.
const untouched = (c) => !Object.keys(c.state.knowledge).length && !Object.keys(c.state.anchors).length && !Object.keys(c.memory).length && !c.today;

// Children stored twice under the same name (an "Add" sent twice before names had to differ): of each name
// the twins that never played go, as long as one child of that name stays. Twins that both played stay;
// the parents remove one in the parents' area.
export function withoutTwins(children) {
  return children.filter((c) => {
    const twins = children.filter((o) => sameName(o.name, c.name));
    if (twins.length < 2 || !untouched(c)) return true;
    const played = twins.filter((o) => !untouched(o));
    // Of untouched twins with no played one, the first stays.
    return !played.length && twins.find(untouched) === c;
  });
}

const replace = (data, id, f) => ({ ...data, children: data.children.map((c) => (c.id === id ? f(c) : c)) });

// Changes name, age, character, sex, language, play time or "counts to". What the child has shown stays: the controller
// reads the new age as a new starting point, its knowledge state wins over the age anyway.
export function editChild(data, id, { name, age, character, minutes, countsTo, sex, language, sayName }) {
  return replace(data, id, (c) => ({
    ...c,
    name: cleanName(name) || c.name,
    minutes: pick(minutes, MINUTES, c.minutes),
    state: { ...c.state, profile: profileOf({ ...c.state.profile, ...defined({ age, character, countsTo, sex, language, sayName }) }) },
  }));
}

const defined = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

// Starts the knowledge state from nothing, as when the child was added. Name, age, character and play
// time stay.
export const resetLearning = (data, id) => replace(data, id, (c) => ({ ...c, state: { profile: c.state.profile, knowledge: {}, anchors: {} }, memory: {} }));

// The child's simulations (src/frame/sim-day.js) go with it.
export const removeChild = (data, id) => ({ ...data, children: data.children.filter((c) => c.id !== id), sims: (data.sims ?? []).filter((s) => s.child !== id) });

// ---------- Play time per day

// How long the child played today, in milliseconds.
export const playedToday = (child, now = new Date()) => (child.today?.day === today(now) ? child.today.ms : 0);

// Milliseconds left today; 0 or less: the group is tired.
export const timeLeft = (child, now = new Date()) => child.minutes * 60000 - playedToday(child, now);

export function addPlayTime(data, id, ms, now = new Date()) {
  return replace(data, id, (c) => ({ ...c, today: { day: today(now), ms: playedToday(c, now) + Math.max(0, ms) } }));
}

// The friends said goodbye today (memory.outing.ended, src/frame/day.js): the game shows only the evening
// pictures, even when play time is left, because the child ended the day at home itself.
export const dayEnded = (child, now = new Date()) => Boolean(child.memory?.outing?.ended && child.memory.outing.day === today(now));

// The parents' area offers "Play again today" when the game shows only the evening: the play time is over, or
// the day ended with the goodbye.
export const mayPlayAgain = (child, now = new Date()) => timeLeft(child, now) <= 0 || dayEnded(child, now);

// "Play again today", from the parents' area: today's time starts again, and a day that ended with the goodbye
// opens again (memory.outing.ended, src/frame/day.js). The knowledge state stays.
export const restartToday = (data, id) => replace(data, id, (c) => ({
  ...c, today: null, ...(c.memory?.outing ? { memory: { ...c.memory, outing: { ...c.memory.outing, ended: false } } } : {}),
}));

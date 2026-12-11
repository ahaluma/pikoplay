// The simulated child of a parent's simulation: it answers every question in place of the child's finger.
// Pure apart from the callbacks of the answer it gives (onPut, onFeed, onCount ...), which the station passed;
// no DOM. Randomness comes from outside.
//
// It decides first whether its answer fits, then how: a wrong answer is a typical child's mistake (one more or
// one less, stopping early, a neighbour picked), never a wild number, so the world plays it out and the friends
// show the solution as they do for a real child (docs/concept.md, "Mistakes are allowed").
//
//   a simulated child: { kind, practice }   kept between days, so it can be stored with the simulation
//     kind      one of KINDS
//     practice  { skill id: answers given so far }   a learning child gets better with practice
//
//   simAnswer(model, child, { age, random }) -> answer(spec, first, stage)
//     the answer function of the stage (the quiet stage, src/stage/quiet-stage.js, and later the real one)
//     spec      what the stage asks: kind, options or ids, and for a question to the child (src/play/visit.js)
//               question, correct and check
//     first     the stage's default answer for kinds this file leaves to it
//     stage     the stage, for its clock: stage.wait(ms) is the child thinking; stage.touch(id), where there is
//               one, shows the thing the child touches
import { SLOW_MS } from './visit.js';

export const KINDS = ['learning', 'knows', 'half', 'guesses', 'hesitant'];
// How likely a fitting answer is, for the kinds with a fixed chance.
const FIXED = { knows: 0.9, half: 0.5, guesses: 0.25, hesitant: 0.75 };
// A hesitant child gives no answer this often: then the help shows (glow, hand, Piko counts alone).
export const SILENT = 0.15;
// A child takes this long to answer (ms): a few seconds, sometimes long (then the answer counts as slow).
const THINK = [1500, 6000];
const LONG = 0.1;
// A tap while counting by hand, at a child's pace.
const TAP = [500, 1200];

export const newSimChild = (kind = 'learning') => ({ kind: KINDS.includes(kind) ? kind : 'learning', practice: {} });

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

// The chance that the answer to this question fits. A learning child knows what lies two years below its age,
// rarely what lies above it, and every answer to a skill makes the next one a little more likely to fit.
export function chance(model, child, question, age) {
  if (FIXED[child.kind] != null) return FIXED[child.kind];
  const skill = question ? model.skill[model.question[question]?.skill] : null;
  if (!skill) return 0.75;
  const ahead = (skill.age ?? age) - age;
  return clamp(0.7 - 0.25 * ahead + 0.05 * (child.practice[skill.id] ?? 0), 0.1, 0.95);
}

// What the child means to do: 'fit', 'miss' or 'none' (no answer).
export function intent(model, child, spec, { age, random }) {
  if (child.kind === 'hesitant' && random() < SILENT) return 'none';
  return random() < chance(model, child, spec.question, age) ? 'fit' : 'miss';
}

// Whether a value fits the question: true, false, or null when the stage was not told (a choice outside a
// question to the child: the signpost, going out again).
const fits = (spec, v) => {
  if (typeof spec.check === 'function') {
    try { return Boolean(spec.check(v)); } catch { return false; }
  }
  return spec.correct !== undefined ? v === spec.correct : null;
};

// What can be chosen, for the kinds that choose.
function choices(spec) {
  switch (spec.kind) {
    case 'number': case 'picture': return (spec.options ?? []).map((o) => o?.value ?? o);
    case 'yesno': return [true, false];
    case 'side': return Object.keys(spec.areas ?? { left: 1, right: 1 });
    case 'pick': return [...(spec.ids ?? [])];
    default: return null;
  }
}

const any = (list, random) => list[Math.floor(random() * list.length)];

// A choice that fits or not. A wrong number is mostly one off the fitting one (one counted twice or one
// forgotten); a wrong pick is any other. Without a known solution the child chooses as it likes; a yes comes
// a little more often (going out again, coming along to the treehouse).
export function choose(spec, want, random) {
  const all = choices(spec);
  if (!all?.length) return null;
  const marked = all.map((v) => [v, fits(spec, v)]);
  if (marked.every(([, f]) => f === null)) return spec.kind === 'yesno' ? random() < 0.6 : any(all, random);
  const good = marked.filter(([, f]) => f).map(([v]) => v);
  const bad = marked.filter(([, f]) => !f).map(([v]) => v);
  if (want === 'fit' && good.length) return any(good, random);
  if (!bad.length) return any(all, random);
  const target = typeof spec.correct === 'number' ? spec.correct : good.find((v) => typeof v === 'number');
  const near = typeof target === 'number' ? bad.filter((v) => typeof v === 'number' && Math.abs(v - target) === 1) : [];
  return near.length && random() < 0.7 ? any(near, random) : any(bad, random);
}

const think = (stage, random, ms = THINK) => stage?.wait?.(ms[0] + random() * (ms[1] - ms[0]));

export function simAnswer(model, child, { age, random }) {
  return async (spec, first, stage) => {
    const want = intent(model, child, spec, { age, random });
    if (spec.question) {
      const skill = model.question[spec.question]?.skill;
      if (skill) child.practice[skill] = (child.practice[skill] ?? 0) + 1;
    }
    if (want === 'none') {
      await stage?.wait?.(spec.wait ?? 30000);
      return null;
    }
    await think(stage, random, random() < LONG ? [SLOW_MS + 1000, SLOW_MS + 6000] : THINK);
    switch (spec.kind) {
      case 'number': case 'picture': case 'yesno': case 'side': case 'pick': {
        const v = choose(spec, want, random);
        return v ?? first(spec);
      }
      case 'anywhere': return true;
      case 'countAlong': {
        // Every tap counts the next one; a child who stops before the end leaves the rest to Piko.
        const stop = want === 'fit' ? spec.ids.length : Math.floor(random() * spec.ids.length);
        for (const [i, id] of spec.ids.entries()) {
          if (spec.until?.()) break;
          if (i >= stop) return null;
          await think(stage, random, TAP);
          stage?.touch?.(id);
          await spec.onCount?.(i + 1);
          await spec.onTap?.(id);
        }
        return { counted: spec.ids.length };
      }
      case 'tapEach': {
        // A wrong try forgets the last one.
        const ids = want === 'fit' ? spec.ids : spec.ids.slice(0, -1);
        let seen = 0;
        for (const id of ids) {
          if (spec.until?.()) break;
          await think(stage, random, TAP);
          seen += 1;
          stage?.touch?.(id);
          await spec.onTap?.(id);
          await spec.onCount?.(seen);
        }
        return spec.free ? null : { doubles: 0, missed: spec.ids.length - seen };
      }
      case 'putOut': return putOut(spec, want, random, stage);
      case 'feed': {
        // One piece after the other to whoever still waits; a wrong try takes them in any order.
        while (!spec.until?.() && spec.things().length && spec.targets().length) {
          await think(stage, random, TAP);
          const things = spec.things(), targets = spec.targets();
          const target = want === 'fit' ? targets[0] : any(targets, random);
          stage?.touch?.(target);
          await spec.onFeed(want === 'fit' ? things.at(-1) : any(things, random), target);
        }
        return true;
      }
      case 'split': {
        const n = spec.ids.length;
        const all = Array.from({ length: n + 1 }, (_, left) => ({ left, right: n - left }));
        const good = all.filter((v) => fits(spec, v));
        if (want === 'fit' && good.length) return any(good, random);
        const bad = all.filter((v) => !fits(spec, v));
        return any(bad.length ? bad : all, random);
      }
      default: return first(spec);
    }
  };
}

// Putting things out one by one (bread on the board, eggs in the carton). The question's check looks at the
// world, so the child puts one out and looks again: a fitting answer stops when it fits, a wrong one stops
// early or puts one more. Without a check (no question to the child) it puts out a few.
async function putOut(spec, want, random, stage) {
  const max = spec.max ?? 10;
  const checks = typeof spec.check === 'function';
  const done = () => { try { return Boolean(spec.check()); } catch { return false; } };
  const few = 1 + Math.floor(random() * Math.min(max, 5));
  const oneMore = random() < 0.5;
  let count = 0;
  while (count < max) {
    if (checks && want === 'fit' && done()) break;
    if (checks && want === 'miss') {
      if (done()) { if (oneMore) { count += 1; await spec.onPut?.(null); } break; }
      if (!oneMore && count > 0 && random() < 0.3) break;
    }
    if (!checks && count >= few) break;
    await think(stage, random, TAP);
    count += 1;
    await spec.onPut?.(null);
  }
  return count;
}

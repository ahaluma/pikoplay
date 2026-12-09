// Mending the railing (content/model/activities.js): the bridge at the brook from Eulentour W1, the railing
// part, kept small (docs/station-plans.md, the brook). The flood took slats out of the railing. Whoever's turn
// it is gets the slats out of the bridge box; they are sorted by colour; then the gaps are filled after the
// plan, or the plan stops and the row goes on, or one slat is swapped, or there are no red ones left and we
// take other colours. Afterwards: which part comes again and again, and which slat wobbles. Then everybody
// walks across.
//
// Nobody judges an answer. Every answer plays out: a slat the child puts in stays there, a slat the child picks
// goes in, and the railing shows whether it fits. Then somebody compares, slat by slat, and swaps what does not
// fit (docs/concept.md, "Every answer counts"). The child puts every slat in by tap or drag.
import { linesFor, text as storyText, talk as storyTalk } from '../story.js';
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { SLATS, STAND, OFF, SLOT, PLAN, MAT, SHELF, BOX, DECK, PICTURES, SIZE, onMat, askew } from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];
const MOVE = 360;

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
const shuffle = (ctx, list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(ctx.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// The patterns: two colours taking turns, then three-part ones (docs/station-plans.md).
const SHORT = [0, 1];
const LONG = [[0, 0, 1], [0, 1, 1], [0, 1, 2]];

// How the railing is broken, by the question asked; without a question to the child, by age.
const MODE = {
  'P2:do': 'copy', 'P2:check': 'copy',
  'P3:do': 'continue', 'P3:recognize': 'continue', 'P3:predict': 'continue', 'P3:check': 'continue',
  'P5:do': 'continue-long', 'P5:recognize': 'continue-long', 'P5:predict': 'continue-long', 'P5:check': 'continue-long',
  'P4:do': 'gap', 'P4:recognize': 'swapped', 'P4:check': 'swapped',
  'P6:do': 'transfer', 'P6:check': 'transfer',
};
const BY_AGE = { little: 'copy', middle: 'continue', big: 'swapped', school: 'transfer' };
const modeFor = (ctx, type) => MODE[type] ?? BY_AGE[ctx.plan.group] ?? 'copy';

// ---------- Slats

const colourOf = (ctx, id) => ctx.bridge.colour[id];
async function newSlat(ctx, c, at, { small = false, from = BOX } = {}) {
  const b = ctx.bridge, id = `slat-${(b.next += 1)}`;
  b.colour[id] = c;
  await ctx.stage.add(id, small ? PICTURES.small(c) : PICTURES.slat(c), from ?? at, { size: small ? SIZE.small : SIZE.slat, layer: small ? 'front' : 'back' });
  if (from) await ctx.stage.move(id, at, MOVE);
  return id;
}
async function gone(ctx, id) {
  await ctx.stage.move(id, BOX, MOVE);
  ctx.stage.remove(id);
  delete ctx.bridge.colour[id];
}

// A gap in the railing shows as an outline (gap:i), so the child sees where a slat goes and can drop it there.
function markGap(ctx, i) {
  if (ctx.bridge.gaps.has(i)) return null;
  ctx.bridge.gaps.add(i);
  return ctx.stage.add(`gap:${i}`, PICTURES.gap(), SLOT[i], { size: SIZE.gap, layer: 'back' });
}
function unmarkGap(ctx, i) {
  if (!ctx.bridge.gaps.delete(i)) return;
  ctx.stage.remove(`gap:${i}`);
}

// A slat into place i of the railing: from the grass, or from the box.
async function putIn(ctx, i, id) {
  const b = ctx.bridge;
  b.supply = b.supply.filter((s) => s !== id);
  if (b.have[i]) await gone(ctx, b.have[i]);
  unmarkGap(ctx, i);
  b.have[i] = id;
  ctx.stage.change(id, PICTURES.slat(colourOf(ctx, id)));
  await ctx.stage.move(id, SLOT[i], MOVE);
}
const fits = (ctx, i) => ctx.bridge.have[i] && colourOf(ctx, ctx.bridge.have[i]) === ctx.bridge.want[i];
const wrongOnes = (ctx) => ctx.bridge.want.map((_, i) => i).filter((i) => ctx.bridge.have[i] && !fits(ctx, i));
const empty = (ctx) => ctx.bridge.want.map((_, i) => i).filter((i) => !ctx.bridge.have[i]);
const whole = (ctx) => ctx.bridge.want.every((_, i) => fits(ctx, i));

// The slats lying on the grass to choose from. When the slats were sorted, they come from their cloth, so the
// sorting was good for something; otherwise out of the box.
const sortedAt = (ctx, c) => { const m = ctx.bridge.sorting?.colours.indexOf(c) ?? -1; return m >= 0 ? MAT[m] : BOX; };
async function lay(ctx, colours) {
  for (const [k, c] of colours.entries()) ctx.bridge.supply.push(await newSlat(ctx, c, SHELF[k], { small: true, from: sortedAt(ctx, c) }));
}
async function clearSupply(ctx) {
  for (const id of ctx.bridge.supply.splice(0)) await gone(ctx, id);
}

// The plan in the box lid: all of it, only the start, or none.
async function showPlan(ctx, upto) {
  const b = ctx.bridge;
  for (const id of b.planIds.splice(0)) ctx.stage.remove(id);
  if (upto === 0) return;
  for (let i = 0; i < SLATS; i++) {
    const id = `plan:${i}`;
    b.planIds.push(id);
    const shown = b.planColours ?? b.want;
    await ctx.stage.add(id, i < upto ? PICTURES.small(shown[i]) : PICTURES.grey(), PLAN[i], { size: SIZE.small, layer: 'front' });
  }
}

// ---------- The railing as the flood left it

// Builds the railing for a way it is broken: which slats belong where (want), which are there, which colour
// a slat that does not belong has. Everything that was there before goes away first.
async function build(ctx, mode) {
  const b = ctx.bridge;
  for (const id of b.have.filter(Boolean)) { ctx.stage.remove(id); delete b.colour[id]; }
  for (const i of [...b.gaps]) unmarkGap(ctx, i);
  await clearSupply(ctx);
  const colours = shuffle(ctx, [0, 1, 2, 3]);
  const core = mode === 'continue-long' || (mode === 'swapped' && ctx.plan.group === 'school') ? ctx.pick(LONG) : SHORT;
  Object.assign(b, { mode, core, colours, foreign: colours[new Set(core).size], planColours: null });
  b.want = Array.from({ length: SLATS }, (_, i) => colours[core[i % core.length]]);
  b.have = Array(SLATS).fill(null);
  let missing = [], swap = null, plan = SLATS;
  if (mode === 'copy') missing = shuffle(ctx, [1, 2, 3, 4, 5, 6]).slice(0, ctx.plan.group === 'little' ? 2 : 3).sort();
  else if (mode === 'continue' || mode === 'continue-long') {
    missing = core.length === 2 ? [6, 7] : [5, 6, 7];
    plan = missing[0];
  } else if (mode === 'gap') { missing = [2 + Math.floor(ctx.random() * 4)]; plan = 0; } else if (mode === 'swapped') { swap = 2 + Math.floor(ctx.random() * 4); plan = 0; } else if (mode === 'transfer') {
    // The colour of the first part has run out: the plan shows it, the railing gets the new colour.
    b.planColours = [...b.want];
    missing = b.want.map((c, i) => (c === colours[core[0]] ? i : null)).filter((i) => i !== null);
    b.want = b.want.map((c) => (c === colours[core[0]] ? b.foreign : c));
  }
  b.missing = missing;
  b.swap = swap;
  b.plan = plan;
  for (let i = 0; i < SLATS; i++) {
    if (missing.includes(i)) { await markGap(ctx, i); continue; }
    const c = i === swap ? colours[core.find((k) => colours[k] !== b.want[i])] : b.want[i];
    b.have[i] = await newSlat(ctx, c, SLOT[i], { from: null });
  }
}

// ---------- Checking and filling

// After an answer done by hand that did not fit (react() only speaks after spoken answers): "Let's check."
// The player's character says it only with Piko alone; then Piko checks (docs/concept.md).
async function letsCheck(ctx) {
  const fr = friends(ctx);
  const says = fr.length >= 2 ? ctx.friend() : 'player';
  ctx.checker = fr.length >= 2 ? ctx.friend(says) : fr[0] ?? 'piko';
  ctx.checkSaidBy = says;
  await ctx.say(says, talkLines().letsCheck);
  ctx.checking = true;
}

// Somebody compares, slat by slat, and swaps what does not fit; then the gaps are filled. The first one is
// talked about; after that it is clear what happens.
async function sortRailing(ctx, who = ctx.shower()) {
  const b = ctx.bridge;
  let talked = false;
  for (const i of wrongOnes(ctx)) {
    ctx.stage.point?.(b.have[i]);
    if (!talked) await ctx.say(who, b.mode === 'transfer' ? L().whereWas(b.colours[b.core[0]], b.foreign) : b.plan > i ? L().planHere(b.want[i]) : b.mode.startsWith('continue') ? L().then(b.want[i]) : L().swapThis);
    talked = true;
    await putIn(ctx, i, await newSlat(ctx, b.want[i], SLOT[i]));
  }
  const left = empty(ctx);
  if (left.length) {
    // "The others" only when some are in already; otherwise nobody has put one in yet.
    await ctx.say(who, talked || b.missing.some((i) => b.have[i]) ? L().rest : L().iPutIn);
    for (const i of left) await putIn(ctx, i, await newSlat(ctx, b.want[i], SLOT[i]));
  }
  await clearSupply(ctx);
}

// The child fills the gaps by hand: drags a slat onto a gap, or taps a slat and then a gap.
const fillSpec = (ctx, wait) => ({
  kind: 'feed', wait,
  things: () => [...ctx.bridge.supply],
  targets: () => empty(ctx).map((i) => `gap:${i}`),
  onFeed: (id, gap) => putIn(ctx, Number(gap.slice(4)), id),
  until: () => !empty(ctx).length || !ctx.bridge.supply.length,
});

// The questions of the repair need the railing; before it is built for the question they only say what kind
// of answer they take (src/play/visit.js asks for the types before prepare). Afterwards only the question it
// was built for is there: without a question to the child, the friends mend it themselves.
const stub = (kind) => ({ answer: { kind } });
const ready = (ctx, type) => (ctx.bridge.prepared ? ctx.bridge.type === type : null);

// ---------- The events

const events = {};

// The slats in the box are all mixed up. Same colours together, onto the cloths (Eulentour W1.sortieren).
events['mend-railing.sort'] = {
  async show(ctx) {
    const b = ctx.bridge;
    const colours = shuffle(ctx, [0, 1, 2, 3]).slice(0, ctx.plan.group === 'little' ? 2 : 3);
    const n = colours.length === 2 ? 5 : 6;
    const mixed = shuffle(ctx, Array.from({ length: n }, (_, k) => colours[k % colours.length]));
    b.sorting = { colours, ids: [], on: {}, mats: colours.map((_, m) => `mat-${m}`) };
    for (const [m, c] of colours.entries()) await ctx.stage.add(`mat-${m}`, PICTURES.mat(c), MAT[m], { size: SIZE.mat, layer: 'things' });
    for (const [k, c] of mixed.entries()) b.sorting.ids.push(await newSlat(ctx, c, SHELF[k], { small: true }));
    await tell(ctx, 'muddled');
    return { coin: ctx.random() };
  },
  async prepare(ctx, type) {
    if (type === 'P1:do') return;
    // The friends sort; for the claim, one slat may end up on the wrong cloth.
    const s = ctx.bridge.sorting, who = ctx.friend();
    ctx.bridge.sorter = who;
    await ctx.say(who, ctx.pick(L().iSort));
    const slip = type === 'P1:check' && ctx.facts.coin < 0.5 ? s.ids[0] : null;
    for (const id of s.ids) {
      const c = colourOf(ctx, id), m = s.colours.indexOf(c);
      await toMat(ctx, id, id === slip ? (m + 1) % s.colours.length : m);
    }
  },
  questions: {
    'P1:do': (ctx) => ({
      answer: {
        kind: 'feed',
        things: () => ctx.bridge.sorting.ids.filter((id) => !(id in ctx.bridge.sorting.on)),
        targets: () => ctx.bridge.sorting.mats,
        onFeed: (id, mat) => toMat(ctx, id, Number(mat.slice(4))),
        until: () => ctx.bridge.sorting.ids.every((id) => id in ctx.bridge.sorting.on),
      },
      check: () => sortedRight(ctx),
    }),
    'P1:check': (ctx) => ({
      who: ctx.bridge.sorter ?? ctx.friend(), claim: L().claimSorted,
      answer: { kind: 'yesno' }, correct: sortedRight(ctx), say: (v) => L().right(v),
    }),
  },
  async reveal(ctx, result) {
    const s = ctx.bridge.sorting;
    if (result?.mine && !result.correct && !ctx.checking && !result.none) await letsCheck(ctx);
    // Whatever is still on the grass or on the wrong cloth goes where it belongs.
    const wrong = s.ids.filter((id) => s.on[id] !== s.colours.indexOf(colourOf(ctx, id)));
    if (wrong.length) {
      const who = ctx.shower();
      await ctx.say(who, L().toItsOwn(colourOf(ctx, wrong[0])));
      for (const id of wrong) await toMat(ctx, id, s.colours.indexOf(colourOf(ctx, id)));
    }
    await ctx.anyone(L().sorted(s.colours[0]));
  },
};

async function toMat(ctx, id, m) {
  const s = ctx.bridge.sorting;
  s.on[id] = m;
  const k = s.ids.filter((x) => s.on[x] === m).indexOf(id);
  await ctx.stage.move(id, onMat(m, k), MOVE);
}
const sortedRight = (ctx) => ctx.bridge.sorting.ids.every((id) => ctx.bridge.sorting.on[id] === ctx.bridge.sorting.colours.indexOf(colourOf(ctx, id)));

// Slats are missing in the railing. After the plan, or the plan stops, or one is swapped, or other colours.
events['mend-railing.repair'] = {
  async show(ctx) {
    return { coin: ctx.random(), at: ctx.random() };
  },
  async prepare(ctx, type) {
    const b = ctx.bridge, mode = modeFor(ctx, type);
    if (mode !== b.mode) await build(ctx, mode);
    b.prepared = true;
    b.type = type;
    // The box lid: the plan, the start of it, or nothing (Eulentour kiste.plan, gel.planHoert, gel.keinPlan).
    await showPlan(ctx, b.plan);
    if (mode === 'copy') await tell(ctx, 'plan');
    else if (mode.startsWith('continue')) { await tell(ctx, 'plan'); await ctx.anyone(L().planStops); } else if (mode === 'gap') { await ctx.anyone(L().noPlan); await ctx.anyone(L().oneGap); } else if (mode === 'swapped') { await ctx.anyone(L().noPlan); await ctx.anyone(L().swapped); } else if (mode === 'transfer') {
      await tell(ctx, 'plan');
      await ctx.anyone(L().noneLeft(b.colours[b.core[0]]));
      await ctx.anyone(L().takeOther(b.foreign));
    }
    const f = ctx.facts, kind = type?.split(':')[1];
    // What lies on the grass to choose from.
    if (['do', null, undefined].includes(kind) || type === null) {
      if (mode === 'gap') await lay(ctx, shuffle(ctx, [...new Set([b.want[b.missing[0]], ...b.colours.slice(0, 3)])].slice(0, 3)));
      else if (mode === 'transfer') await lay(ctx, shuffle(ctx, [...b.missing.map((i) => b.want[i]), b.colours[b.core[1]]]).slice(0, 6));
      else if (mode !== 'swapped') await lay(ctx, shuffle(ctx, [...b.missing.map((i) => b.want[i]), b.foreign]).slice(0, 6));
    } else if (kind === 'recognize' || kind === 'predict') {
      if (mode.startsWith('continue')) {
        const target = kind === 'recognize' ? b.missing[0] : b.missing.at(-1);
        b.target = target;
        await lay(ctx, shuffle(ctx, [b.want[target], ...b.colours.filter((c) => c !== b.want[target])].slice(0, 3)));
      }
    } else if (kind === 'check') {
      // A friend's work or a friend's claim. Half of the time something does not fit.
      const who = ctx.friend();
      b.claimant = who;
      b.slip = f.coin < 0.5;
      if (mode === 'copy' || mode === 'transfer') {
        await ctx.say(who, L().iPutIn);
        const slipAt = b.missing[Math.floor(f.at * b.missing.length)];
        for (const i of b.missing) {
          const c = b.slip && i === slipAt ? b.colours.find((x) => x !== b.want[i] && (mode !== 'transfer' || x !== b.planColours[i])) : b.want[i];
          await putIn(ctx, i, await newSlat(ctx, c, SLOT[i]));
        }
      } else if (mode.startsWith('continue')) {
        b.target = b.missing[0];
        b.claimColour = b.slip ? b.colours.find((c) => c !== b.want[b.target] && b.want.includes(c)) : b.want[b.target];
      } else if (mode === 'swapped') {
        b.claimAt = b.slip ? [1, 2, 3, 4, 5, 6].find((i) => i !== b.swap && Math.abs(i - b.swap) > 1) : b.swap;
      }
    }
  },
  questions: {
    'P2:do': (ctx) => (ready(ctx, 'P2:do') === false ? null : { answer: fillSpec(ctx), check: () => whole(ctx) }),
    'P2:check': (ctx) => (ready(ctx, 'P2:check') === false ? null : !ctx.bridge.prepared ? stub('yesno') : {
      who: ctx.bridge.claimant, claim: L().claimLikePlan, answer: { kind: 'yesno' }, correct: !ctx.bridge.slip, say: (v) => L().right(v),
    }),
    'P3:do': (ctx) => (ready(ctx, 'P3:do') === false ? null : { answer: fillSpec(ctx), check: () => whole(ctx) }),
    'P3:recognize': (ctx) => choose(ctx, 'P3:recognize'),
    'P3:predict': (ctx) => choose(ctx, 'P3:predict', true),
    'P3:check': (ctx) => claimNext(ctx, 'P3:check'),
    'P5:do': (ctx) => (ready(ctx, 'P5:do') === false ? null : { answer: fillSpec(ctx), check: () => whole(ctx) }),
    'P5:recognize': (ctx) => choose(ctx, 'P5:recognize'),
    'P5:predict': (ctx) => choose(ctx, 'P5:predict', true),
    'P5:check': (ctx) => claimNext(ctx, 'P5:check'),
    'P4:do': (ctx) => (ready(ctx, 'P4:do') === false ? null : { answer: fillSpec(ctx), check: () => whole(ctx) }),
    'P4:recognize': (ctx) => {
      const b = ctx.bridge, r = ready(ctx, 'P4:recognize');
      if (r === false) return null;
      if (r === null) return stub('pick');
      return { answer: { kind: 'pick', ids: b.have.filter(Boolean) }, correct: b.have[b.swap], say: () => L().thisOne, pointAt: (v) => v };
    },
    'P4:check': (ctx) => {
      const b = ctx.bridge, r = ready(ctx, 'P4:check');
      if (r === false) return null;
      if (r === null) return stub('yesno');
      return {
        who: b.claimant, claim: L().claimWrong, before: () => ctx.stage.point?.(b.have[b.claimAt]),
        answer: { kind: 'yesno' }, correct: b.claimAt === b.swap, say: (v) => L().right(v),
      };
    },
    'P6:do': (ctx) => (ready(ctx, 'P6:do') === false ? null : { answer: fillSpec(ctx), check: () => whole(ctx) }),
    'P6:check': (ctx) => (ready(ctx, 'P6:check') === false ? null : !ctx.bridge.prepared ? stub('yesno') : {
      who: ctx.bridge.claimant, claim: L().claimSame(ctx.bridge.foreign), answer: { kind: 'yesno' }, correct: !ctx.bridge.slip, say: (v) => L().right(v),
    }),
  },
  async reveal(ctx, result) {
    const b = ctx.bridge, kind = result?.type?.split(':')[1];
    // What the child chose goes in: the picked slat, or the colour somebody claimed comes next.
    if (result && (kind === 'recognize' || kind === 'predict') && b.mode.startsWith('continue')) {
      const id = result.mine ? result.value : b.supply.find((s) => colourOf(ctx, s) === b.want[b.target]);
      if (id) await putIn(ctx, b.target, id);
    } else if (result && kind === 'check' && b.mode.startsWith('continue')) {
      const c = result.mine && result.value === true ? b.claimColour : b.want[b.target];
      await putIn(ctx, b.target, await newSlat(ctx, c, SLOT[b.target]));
    } else if (result?.type === 'P4:recognize' && result.value) {
      ctx.stage.point?.(result.value);
    }
    // The child did it by hand and it does not fit yet: "Let's check." Nothing came: a friend does it.
    if (result?.mine && !result.correct && !ctx.checking && !result.none) await letsCheck(ctx);
    if (!whole(ctx)) await sortRailing(ctx);
    else await clearSupply(ctx);
    await ctx.anyone(b.plan > 0 && !b.planColours ? L().likePlan : L().whole);
  },
};

// Which slat comes next, or right at the end? The child taps one of three on the grass.
function choose(ctx, type, end = false) {
  const b = ctx.bridge, r = ready(ctx, type);
  if (r === false) return null;
  if (r === null) return stub('pick');
  const target = end ? b.missing.at(-1) : b.missing[0];
  return {
    answer: { kind: 'pick', ids: [...b.supply] },
    correct: b.supply.find((id) => colourOf(ctx, id) === b.want[target]),
    say: (v) => L().colourSay(colourOf(ctx, v)), pointAt: (v) => v,
    before: end ? () => ctx.stage.point?.(`gap:${target}`) : undefined,
  };
}

// A friend says which colour comes next.
function claimNext(ctx, type) {
  const b = ctx.bridge, r = ready(ctx, type);
  if (r === false) return null;
  if (r === null) return stub('yesno');
  return {
    who: b.claimant, claim: L().claimNext(b.claimColour),
    answer: { kind: 'yesno' }, correct: b.claimColour === b.want[b.target], say: (v) => L().right(v),
  };
}

// The railing is whole again. Which part comes again and again? (Eulentour W1.kern)
events['mend-railing.core'] = {
  async show(ctx) {
    const b = ctx.bridge;
    if (!whole(ctx)) await sortRailing(ctx, ctx.friend());
    const core = b.want.slice(0, b.core.length);
    const [x, y] = [b.want[0], b.want.find((c) => c !== b.want[0])];
    const z = b.colours.find((c) => !b.want.includes(c));
    const key = (cs) => cs.join('');
    const others = shuffle(ctx, [[x, y], [x, x, y], [x, y, y], [x, y, z]].filter((cs) => key(cs) !== key(core))).slice(0, 2);
    const parts = shuffle(ctx, [core, ...others]);
    const ids = [];
    for (const [k, cs] of parts.entries()) {
      ids.push(`part-${k}`);
      await ctx.stage.add(`part-${k}`, PICTURES.part(cs), SHELF[k], { size: SIZE.part, layer: 'front' });
    }
    const claim = ctx.random() < 0.5 ? core : others[0];
    return { core, parts, ids, claim, claimant: ctx.friend() };
  },
  questions: {
    'P7:recognize': (ctx) => {
      const f = ctx.facts;
      return {
        answer: { kind: 'pick', ids: [...f.ids] }, correct: f.ids[f.parts.indexOf(f.core)],
        say: (v) => L().coreSay(f.parts[f.ids.indexOf(v)]), pointAt: (v) => v,
      };
    },
    'P7:check': (ctx) => ({
      who: ctx.facts.claimant, claim: L().claimCore(ctx.facts.claim),
      answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.core, say: (v) => L().right(v),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    if (!ctx.agreed) {
      // Somebody shows it along the railing: the part, then again the part (Eulentour gel.kern2, gel.kern3).
      const who = ctx.shower();
      for (const id of ctx.bridge.have.slice(0, 2 * f.core.length)) ctx.stage.point?.(id);
      await ctx.say(who, L().core(f.core));
    }
    for (const id of f.ids) ctx.stage.remove(id);
  },
};

// One slat wobbles. A friend leans on the railing and feels which one: "The third from the left." Which slat is
// that? The child taps it, and that slat is tried: a wrong one holds, then somebody counts from the first to the
// loose one (Eulentour W1.wackelt, asked the other way round so the child answers by tapping, not reading).
events['mend-railing.wobble'] = {
  async show(ctx) {
    const b = ctx.bridge;
    if (!whole(ctx)) await sortRailing(ctx, ctx.friend());
    const k = 1 + Math.floor(ctx.random() * 4);
    const feeler = ctx.friend();
    await ctx.say(feeler, L().feelsLoose(k));
    return { k, feeler, vars: { place: L().ordinal(k) } };
  },
  questions: {
    'N11:recognize': (ctx) => {
      const { k, feeler } = ctx.facts, b = ctx.bridge;
      return {
        who: feeler, answer: { kind: 'pick', ids: [...b.have] },
        correct: b.have[k], say: (v) => L().thisOne, pointAt: (v) => v,
      };
    },
  },
  async reveal(ctx, result) {
    const { k, feeler } = ctx.facts, b = ctx.bridge, loose = b.have[k];
    const who = ctx.shower(feeler);
    // The slat the child chose is tried first. A wrong one holds.
    const tried = result?.value;
    if (tried && tried !== loose) {
      ctx.stage.point?.(tried);
      await ctx.say(who, L().thisHolds);
    }
    if (!ctx.agreed && result) {
      // Counted from the first slat: first, second, third ...
      for (let i = 0; i <= k; i++) {
        ctx.stage.point?.(b.have[i]);
        await ctx.say(who, L().countOrdinal(i));
      }
    }
    // The loose one wobbles when somebody tries it, then it is fixed.
    await ctx.stage.move(loose, askew(k), 200);
    await ctx.stage.wait?.(400);
    await ctx.stage.move(loose, SLOT[k], 200);
    await ctx.say(who, L().wasLoose(k));
  },
};

// ---------- Arriving and going across

// The way the railing is broken today: as the first repair question the controller wants for this child
// (chooseQuestion takes the first possible one), or by age; prepare() builds it again if another comes.
function plannedMode(ctx) {
  const repair = ctx.model.activity['mend-railing'].events.find((e) => e.id === 'mend-railing.repair').questions;
  const q = ctx.plan.questions?.find((id) => repair.includes(id));
  return modeFor(ctx, q ? ctx.model.question[q].type : null);
}

export default {
  activity: 'mend-railing',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    ctx.bridge = { next: 0, colour: {}, have: Array(SLATS).fill(null), want: [], gaps: new Set(), supply: [], planIds: [], mode: null, prepared: false };
    stage.backdrop();
    await stage.add('box', PICTURES.box(), BOX, { size: SIZE.box, layer: 'things' });
    await build(ctx, plannedMode(ctx));
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // The flood broke the bridge (Eulentour ankommen.*, schaden.*).
    await talk(ctx, 'arrive');
    await tell(ctx, ctx.bridge.mode === 'swapped' ? 'damageSwapped' : 'damage');
    // Who gets the slats out: it rotates through everybody, the player's character too (it only asks).
    const getter = ctx.brings('slats');
    if (getter === 'player') await talk(ctx, 'getMine');
    else await tell(ctx, 'get', getter);
    stage.change('box', PICTURES.boxOpen());
  },
  async end(ctx) {
    const { stage } = ctx, b = ctx.bridge;
    if (!whole(ctx)) await sortRailing(ctx, ctx.friend());
    await clearSupply(ctx);
    for (const id of b.planIds.splice(0)) stage.remove(id);
    for (const id of b.sorting?.ids ?? []) stage.remove(id);
    for (const id of b.sorting?.mats ?? []) stage.remove(id);
    stage.change('box', PICTURES.box());
    await talk(ctx, 'moveOn');
    // Everybody tries the bridge: it holds (Eulentour hin.haelt). The playground behind it is for another
    // outing, so they walk back the way they came, to the signpost.
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: DECK.middle.x - i * 70, y: DECK.middle.y }, 1600 + i * 250)));
    await tell(ctx, 'holds');
    await talk(ctx, 'goBack');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y })));
  },
  events,
};

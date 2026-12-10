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
//
// Piko as teacher (decided 9 December 2026, plans/brook-teacher-report.md, section A): every answer is tried
// out, and the result is said after every answer. When a slat breaks the row, the guest notices it, Piko and the
// child say the colours together from the left (every tap the next slat and its colour), Piko takes out what
// does not fit and the child puts slats in again by hand; the guest helps only after a pause. The guest
// fetches, sorts and claims; Piko never claims.
import { TEACHER, PARTNER } from '../../core/cast.js';
import { HAND_WAIT_MS } from '../../play/visit.js';
import { linesFor, text as storyText, talk as storyTalk } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { SLATS, STAND, OFF, SLOT, PLAN, MAT, SHELF, BOX, DECK, PICTURES, SIZE, onMat, askew } from './scene.js';

const L = () => linesFor(LINES);
const MOVE = 360;

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend(piko(ctx)));
// One of several wordings (a list is picked); a sentence the speaker says of themselves stays with them.
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const guestSays = (ctx, v) => ctx.say(guest(ctx), one(ctx, v), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), one(ctx, v), { keep: true });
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

// The colours said together, from the left (plans/brook-teacher-report.md, "Saying the colours together"): every
// tap anywhere makes the next slat light up and Piko says its colour, so the child sets the pace and hits nothing.
// After a while without a tap Piko goes on alone. It is counting by hand with a colour instead of a number.
async function sayColours(ctx, ids) {
  const who = piko(ctx);
  ctx.byHand = true;
  ctx.checker = who;
  await pikoSays(ctx, L().sayTogether);
  ctx.invited = true;
  ctx.countAlongSaid = true;
  const colour = (i) => ctx.stage.say(ctx.character(who), L().colourSay(colourOf(ctx, ids[i])));
  const got = await ctx.stage.answer({ kind: 'countAlong', ids: [...ids], wait: HAND_WAIT_MS, onCount: (i) => colour(i - 1) });
  if (got !== null) return;
  for (const [i, id] of ids.entries()) {
    ctx.stage.point?.(id);
    await colour(i);
  }
}

// After an answer: the gaps still open are filled by the guest, as they belong. If a slat breaks the row, the
// guest notices it, the colours are said together up to it, Piko takes out what does not fit, and the child
// puts slats in again by hand; after a pause the guest helps. mistake: the guest's own slip, named afterwards.
async function mendTogether(ctx, { two = false, mistake = false } = {}) {
  const b = ctx.bridge;
  const left = empty(ctx);
  if (left.length) {
    await guestSays(ctx, b.missing.some((i) => b.have[i]) ? L().rest : L().iPutIn);
    for (const i of left) await putIn(ctx, i, await newSlat(ctx, b.want[i], SLOT[i]));
  }
  const wrong = wrongOnes(ctx);
  await clearSupply(ctx);
  if (!wrong.length) return;
  ctx.stage.point?.(b.have[wrong[0]]);
  await guestSays(ctx, two && wrong.length > 1 ? L().noticeTwo : b.mode === 'copy' && b.plan > wrong[0] ? L().noticePlan : L().noticeRow);
  await sayColours(ctx, b.have.slice(0, wrong.at(-1) + 1));
  // Piko takes out what does not fit; the right colours lie on the grass, with one other to choose from.
  await pikoSays(ctx, wrong.length === 1 ? L().outThis : L().outThese);
  for (const i of wrong) {
    await gone(ctx, b.have[i]);
    b.have[i] = null;
    await markGap(ctx, i);
  }
  const other = b.colours.find((c) => !wrong.some((i) => b.want[i] === c)) ?? b.foreign;
  await lay(ctx, shuffle(ctx, [...wrong.map((i) => b.want[i]), other]));
  await pikoSays(ctx, L().fillAgain);
  await ctx.stage.answer(fillSpec(ctx, HAND_WAIT_MS));
  if (!whole(ctx)) {
    await guestSays(ctx, L().iHelp);
    for (const i of b.want.map((_, k) => k).filter((k) => !fits(ctx, k))) await putIn(ctx, i, await newSlat(ctx, b.want[i], SLOT[i]));
  }
  await clearSupply(ctx);
  if (mistake) await guestSays(ctx, L().mistakeMixed);
}

// The result, said after every answer: the row up to the slat it was about, or that it looks like the plan.
async function rowResult(ctx) {
  const b = ctx.bridge, kind = b.type?.split(':')[1];
  if (b.mode === 'copy') return pikoSays(ctx, L().likePlan);
  if (b.mode === 'transfer') return pikoSays(ctx, L().transferDone(b.colours[b.core[0]], b.foreign));
  if (b.mode === 'swapped') return pikoSays(ctx, L().rowFits(b.want.slice(0, Math.max(b.swap + 1, 2 * b.core.length))));
  if (kind === 'predict') return pikoSays(ctx, L().atEnd(b.want.slice(0, SLATS - 1), b.want[SLATS - 1]));
  const t = b.missing[0];
  return pikoSays(ctx, L().rowThen(b.want.slice(0, t), b.want[t]));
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

// The slats in the box are all mixed up. Every colour goes onto its own cloth, so that we find the right slat
// quickly when mending (Eulentour W1.sortieren). Then the guest takes the cloths to the railing, and a slat on
// the wrong cloth shows: the guest notices it, and the child moves it.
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
    await pikoSays(ctx, L().ownCloth);
    return {};
  },
  async prepare(ctx, type) {
    if (type === 'P1:do') return;
    // The guest sorts; about half the time one slat ends up on the cloth next to its own (ctx.guestRight()).
    const s = ctx.bridge.sorting, who = guest(ctx);
    ctx.bridge.sorter = who;
    await guestSays(ctx, L().iSort);
    const slip = type === 'P1:check' && !ctx.guestRight() ? s.ids[0] : null;
    ctx.bridge.sortSlip = slip;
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
      who: guest(ctx), claim: ctx.pick(L().claimSorted),
      answer: { kind: 'yesno' }, correct: sortedRight(ctx), say: (v) => L().sortedSay(v),
    }),
  },
  async reveal(ctx, result) {
    const s = ctx.bridge.sorting;
    const own = (id) => s.colours.indexOf(colourOf(ctx, id));
    // Slats still on the grass (the child stopped): the guest puts them on their cloths.
    const loose = s.ids.filter((id) => !(id in s.on));
    if (loose.length) {
      await guestSays(ctx, L().iSortRest);
      for (const id of loose) await toMat(ctx, id, own(id));
    }
    // The guest takes the cloths to the railing; a slat on the wrong cloth shows.
    await guestSays(ctx, L().takeCloths);
    const wrong = () => s.ids.filter((id) => s.on[id] !== own(id));
    const first = wrong()[0];
    if (first) {
      ctx.stage.point?.(first);
      await guestSays(ctx, L().noticeCloth(colourOf(ctx, first), s.colours[s.on[first]]));
      await pikoSays(ctx, L().lookCloths);
      ctx.invited = true;
      // The child moves it onto its own cloth; after a pause, or a few tries, the guest does.
      let tries = 0;
      await ctx.stage.answer({
        kind: 'feed', wait: HAND_WAIT_MS,
        things: () => wrong(), targets: () => [...s.mats],
        onFeed: (id, mat) => { tries += 1; return toMat(ctx, id, Number(mat.slice(4))); },
        until: () => !wrong().length || tries >= 3,
      });
      if (wrong().length) {
        await guestSays(ctx, L().toItsOwn(colourOf(ctx, wrong()[0])));
        for (const id of wrong()) await toMat(ctx, id, own(id));
      }
      if (ctx.bridge.sortSlip && wrong().length === 0) await guestSays(ctx, L().mistakeMixed);
    }
    await pikoSays(ctx, L().sorted(s.colours));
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
        // Why we need to know: the guest fetches the next slat; the last one holds the railing at the post.
        if (kind === 'recognize') await guestSays(ctx, L().fetchNext);
        else await pikoSays(ctx, L().endFirst);
      }
    } else if (kind === 'check') {
      // The guest's work or the guest's claim, right about half the time (ctx.guestRight()).
      const who = guest(ctx);
      b.claimant = who;
      b.slip = !ctx.guestRight();
      if (mode === 'copy' || mode === 'transfer') {
        await guestSays(ctx, L().iPutIn);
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
      who: ctx.bridge.claimant, claim: L().claimLikePlan, answer: { kind: 'yesno' }, correct: !ctx.bridge.slip, say: (v) => L().likePlanSay(v),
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
        answer: { kind: 'yesno' }, correct: b.claimAt === b.swap, say: (v) => L().wrongSay(v),
      };
    },
    'P6:do': (ctx) => (ready(ctx, 'P6:do') === false ? null : { answer: fillSpec(ctx), check: () => whole(ctx) }),
    'P6:check': (ctx) => (ready(ctx, 'P6:check') === false ? null : !ctx.bridge.prepared ? stub('yesno') : {
      who: ctx.bridge.claimant, claim: L().claimSame(ctx.bridge.foreign), answer: { kind: 'yesno' }, correct: !ctx.bridge.slip, say: (v) => L().samePatternSay(v),
    }),
  },
  async reveal(ctx, result) {
    const b = ctx.bridge, kind = result?.type?.split(':')[1];
    // Without a question to the child the friends mend it themselves.
    if (!result) {
      if (!whole(ctx)) await sortRailing(ctx);
      else await clearSupply(ctx);
      await ctx.anyone(b.plan > 0 && !b.planColours ? L().likePlan : L().whole);
      return;
    }
    let two = false;
    if ((kind === 'recognize' || kind === 'predict') && b.mode.startsWith('continue')) {
      // The guest puts in the slat the child picked.
      const id = result.value ?? b.supply.find((x) => colourOf(ctx, x) === b.want[b.target]);
      if (id) await putIn(ctx, b.target, id);
    } else if (kind === 'check') {
      // The guest's claim. After a yes it goes on with it; after a doubt the colours are looked at first.
      const yes = result.value === true;
      if (b.mode.startsWith('continue')) {
        if (!yes) await sayColours(ctx, b.have.slice(0, b.target));
        await putIn(ctx, b.target, await newSlat(ctx, yes ? b.claimColour : b.want[b.target], SLOT[b.target]));
        if (!yes && b.slip) await guestSays(ctx, L().mistakeMixed);
      } else if (b.mode === 'swapped') {
        if (yes) {
          // The guest swaps the slat it pointed at; if that was a right one, now two break the row.
          const i = b.claimAt, now = colourOf(ctx, b.have[i]);
          const other = i === b.swap ? b.want[i] : b.colours[b.core.find((k) => b.colours[k] !== now)];
          ctx.stage.point?.(b.have[i]);
          await guestSays(ctx, L().iSwap);
          await putIn(ctx, i, await newSlat(ctx, other, SLOT[i]));
          two = true;
        }
      } else {
        // Next to the plan it shows: the guest holds it up after a yes, Piko after a doubt.
        if (yes) await guestSays(ctx, L().holdPlan);
        else await pikoSays(ctx, L().pikoHoldsPlan);
      }
      await mendTogether(ctx, { two, mistake: yes && b.slip });
      await rowResult(ctx);
      return;
    } else if (result.type === 'P4:recognize' && result.value) {
      // The guest swaps the slat the child picked for another colour. If it was a right one, now two break the row.
      const i = b.have.indexOf(result.value);
      const now = colourOf(ctx, result.value);
      const other = i === b.swap ? b.want[i] : b.colours[b.core.find((k) => b.colours[k] !== now)];
      ctx.stage.point?.(result.value);
      await guestSays(ctx, L().iSwap);
      await putIn(ctx, i, await newSlat(ctx, other, SLOT[i]));
      two = true;
    }
    await mendTogether(ctx, { two });
    await rowResult(ctx);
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
    answer: { kind: 'yesno' }, correct: b.claimColour === b.want[b.target], say: (v) => L().nextSay(v, b.claimColour),
  };
}

// The railing is whole again. For the next flood we keep spare slats in the box, tied in bundles: one bundle is
// the piece that comes again and again (Eulentour W1.kern, with a practical problem, plans/brook-teacher-report.md
// A3). The bundle the child picks, or the guest's, is laid along the railing from the left, again and again; where
// it stops matching, the guest notices, and the right one is laid along. Then it goes into the box.
const bundleFits = (cs, want) => want.every((c, i) => c === cs[i % cs.length]);
// Where a bundle lies along the railing the k-th time: under its slats.
function alongAt(k, len) {
  const from = Math.min(k * len, SLATS - 1), to = Math.min(from + len, SLATS) - 1;
  return { x: (SLOT[from].x + SLOT[to].x) / 2, y: SLOT[from].y + 60 };
}
// Lays a bundle along the railing until it stops matching (or to the end). Returns whether it matched all along.
async function layAlong(ctx, id, cs) {
  const want = ctx.bridge.want;
  const bad = want.findIndex((c, i) => c !== cs[i % cs.length]);
  const times = bad < 0 ? Math.ceil(SLATS / cs.length) : Math.floor(bad / cs.length) + 1;
  for (let k = 0; k < times; k++) await ctx.stage.move(id, alongAt(k, cs.length), MOVE);
  return bad < 0;
}

events['mend-railing.core'] = {
  async show(ctx) {
    const b = ctx.bridge;
    if (!whole(ctx)) await sortRailing(ctx, guest(ctx));
    const core = b.want.slice(0, b.core.length);
    const [x, y] = [b.want[0], b.want.find((c) => c !== b.want[0])];
    const z = b.colours.find((c) => !b.want.includes(c));
    const key = (cs) => cs.join('');
    const others = shuffle(ctx, [[x, y], [x, x, y], [x, y, y], [x, y, z]].filter((cs) => key(cs) !== key(core) && !bundleFits(cs, b.want))).slice(0, 2);
    const parts = shuffle(ctx, [core, ...others]);
    const ids = [];
    await pikoSays(ctx, L().bundles);
    for (const [k, cs] of parts.entries()) {
      ids.push(`part-${k}`);
      await ctx.stage.add(`part-${k}`, PICTURES.part(cs), SHELF[k], { size: SIZE.part, layer: 'front' });
    }
    // The guest's bundle for the claim: right about half the time.
    const claim = ctx.guestRight() ? core : others[0];
    return { core, parts, ids, claim, claimant: guest(ctx) };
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
      before: () => ctx.stage.point?.(ctx.facts.ids[ctx.facts.parts.indexOf(ctx.facts.claim)]),
      answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.core, say: (v) => L().coreClaimSay(v),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    const right = f.ids[f.parts.indexOf(f.core)];
    // Which bundle is laid along: the child's, or the guest's after its claim (whatever the answer).
    const tried = result?.type === 'P7:check' ? f.ids[f.parts.indexOf(f.claim)] : result?.value ?? right;
    if (result) {
      await guestSays(ctx, L().layAlong);
      const ok = await layAlong(ctx, tried, f.parts[f.ids.indexOf(tried)]);
      if (!ok) {
        await guestSays(ctx, L().noticeBundle);
        await ctx.stage.move(tried, SHELF[f.ids.indexOf(tried)], MOVE);
        await pikoSays(ctx, L().layRight);
        await layAlong(ctx, right, f.core);
        if (result.type === 'P7:check') await guestSays(ctx, L().mistakeBundle);
      }
    }
    await pikoSays(ctx, L().core(f.core));
    // The right bundle goes into the box, for the next flood; the others are untied again.
    for (const id of f.ids) ctx.stage.remove(id);
  },
};

// One slat wobbles. The guest leans on the railing and feels which one: "The third from the left." Piko will
// knock it tight, so which one is it? The child taps it, and Piko tries that slat: the loose one wobbles; another
// one holds, the guest notices, and the child counts from the first with Piko (Eulentour W1.wackelt, asked the
// other way round so the child answers by tapping, not reading).
events['mend-railing.wobble'] = {
  async show(ctx) {
    if (!whole(ctx)) await sortRailing(ctx, guest(ctx));
    const k = 1 + Math.floor(ctx.random() * 4);
    const feeler = guest(ctx);
    await ctx.say(feeler, L().feelsLoose(k), { keep: true });
    await pikoSays(ctx, L().knockTight);
    return { k, feeler, vars: { place: L().ordinal(k) } };
  },
  questions: {
    'N11:recognize': (ctx) => {
      const { k } = ctx.facts, b = ctx.bridge;
      return {
        answer: { kind: 'pick', ids: [...b.have] },
        correct: b.have[k], say: () => L().thisOne, pointAt: (v) => v,
      };
    },
  },
  async reveal(ctx, result) {
    const { k } = ctx.facts, b = ctx.bridge, loose = b.have[k];
    // The slat the child chose is tried first. Another one holds.
    const tried = result?.value;
    if (tried && tried !== loose) {
      ctx.stage.point?.(tried);
      await guestSays(ctx, L().thisHolds);
      // Counted together from the first slat: the child taps, Piko says first, second, third.
      const who = piko(ctx);
      ctx.byHand = true;
      await pikoSays(ctx, L().countFromLeft);
      const ids = b.have.slice(0, k + 1);
      const got = await ctx.stage.answer({ kind: 'countAlong', ids, wait: HAND_WAIT_MS, onCount: (i) => ctx.stage.say(ctx.character(who), L().countOrdinal(i - 1)) });
      if (got === null) {
        for (const [i, id] of ids.entries()) {
          ctx.stage.point?.(id);
          await ctx.stage.say(ctx.character(who), L().countOrdinal(i));
        }
      }
    }
    // The loose one wobbles when Piko tries it, then she knocks it tight.
    await ctx.stage.move(loose, askew(k), 200);
    await ctx.stage.wait?.(400);
    await ctx.stage.move(loose, SLOT[k], 200);
    await pikoSays(ctx, L().wasLoose(k));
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

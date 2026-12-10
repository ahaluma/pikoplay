// Someone walks along (station 1b, plans/grober-verlauf-stationen.md): the morning at the signpost. Everybody
// already has a pretzel for the way when somebody passing by stops and walks with us for a bit. Is there still
// a pretzel for them? Piko breaks it down: how many are we now (the child's part, one more, N9), the guest takes
// out the rest, and Piko brings it together: "There are four of us, four pretzels. One stays in the bag." Before
// we set off we sit on the bench, still wet with dew, and the one passing by goes on: one fewer (N9). The
// child's number is how many places the guest wipes dry.
//
// Every answer is acted on in the world. Somebody without a pretzel, a pretzel left in the guest's hand,
// somebody sitting in the wet or a dry place left over shows how it fits; the guest notices, we count us
// together, and Piko says the result. The one passing by is the further character the task needs: counted, but
// never claims, counts or answers.
import { PARTNER } from '../../core/cast.js';
import { stamp } from '../../stage/figures.js';
import { numberCards } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { STAND, MORNING, MORNING_SIZE, BENCH_PLACES, ASIDE, ON_PLACE } from './scene.js';
import {
  L, tell, talk, cards, weAre, piko, guestSays, pikoSays, said, countTogether, giveOut, ending, handed, order, rowRoles,
  pretzelBag, walkWith, comesAlong, leave, arrive, setOff,
} from './morning.js';

const events = {};

// Somebody passing by joins us and should get a pretzel too. How many are we now? The child's number is how many
// pretzels are handed out now in all.
events['who-comes-along.arrives'] = {
  async show(ctx) {
    const m = ctx.roles.length;
    await comesAlong(ctx, ctx.pick(Object.keys(L().to).filter((d) => d !== 'mill')));
    await talk(ctx, 'joins');
    await guestSays(ctx, L().visitorToo);
    await ctx.say('player', ctx.pick(L().enoughStill));
    return { m, total: m + 1, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N9-more:recognize': (ctx) => ({ vars: { n: ctx.facts.m }, answer: { kind: 'number', options: cards(ctx, ctx.facts.total) }, correct: ctx.facts.total, say: weAre }),
  },
  async reveal(ctx, result) {
    const v = typeof said(result) === 'number' ? said(result) : ctx.facts.total;
    if (v > handed(ctx)) await guestSays(ctx, L().takeOut(v - handed(ctx)));
    await giveOut(ctx, v);
    await ending(ctx);
  },
};

// Before we set off we sit on the bench, still wet with dew, and the guest wipes one place dry for each of us.
// The one passing by goes on. Before: how many will we be then? After: how many are we now? The child's number
// is how many places are wiped dry (A6).
const PLACES = BENCH_PLACES.length;
const benchCards = (ctx) => numberCards(ctx.facts.total, ctx.facts.shift ?? 1, { min: 1, max: PLACES });
events['who-comes-along.leaves'] = {
  async show(ctx) {
    const n = ctx.roles.length;
    await ctx.say('visitor', L().mustGo(L().to[ctx.cross.dest]));
    for (let i = 0; i < PLACES; i++) await ctx.stage.add(`place-${i}`, MORNING.wet, BENCH_PLACES[i], { size: MORNING_SIZE.place, layer: 'back' });
    ctx.cross.bench = true;
    await guestSays(ctx, L().wetBench);
    // Everybody steps aside, so the whole bench can be seen.
    await Promise.all(rowRoles(ctx).map((r) => walkWith(ctx, r, ASIDE[r] ?? STAND[r])));
    ctx.cross.aside = true;
    return { n, total: n - 1, shift: Math.floor(ctx.random() * 3) };
  },
  // Only "how many will we be then?" is asked before they go; everything else after.
  async prepare(ctx, type) {
    if (type !== 'N9-fewer:predict') await leave(ctx);
  },
  questions: {
    // At most as many as there are places on the bench, so that every answer can be wiped dry.
    'N9-fewer:predict': (ctx) => (ctx.cross.left ? null
      : { vars: { n: ctx.facts.n }, answer: { kind: 'number', options: benchCards(ctx) }, correct: ctx.facts.total, say: (v) => L().areLeft(v) }),
    'N9-fewer:recognize': (ctx) => ({ vars: { n: ctx.facts.n }, answer: { kind: 'number', options: benchCards(ctx) }, correct: ctx.facts.total, say: weAre }),
  },
  async reveal(ctx, result) {
    const total = ctx.facts.total, v = said(result) ?? total;
    await leave(ctx);
    await guestSays(ctx, L().wipe(Math.min(v, PLACES)));
    await wipeDry(ctx, Math.min(v, PLACES));
    await tell(ctx, 'sitDown', piko(ctx));
    await sitDown(ctx);
    const x = ctx.cross, wet = x.seated.filter((s) => !x.dry.has(s.place)), free = [...x.dry].filter((i) => !x.seated.some((s) => s.place === i));
    let counted = false;
    if (wet.length) {
      for (const s of wet) await ctx.stage.add(`drips-${s.role}`, MORNING.drips, { x: ON_PLACE(s.place).x + 26, y: ON_PLACE(s.place).y + 4 }, { size: MORNING_SIZE.drips, layer: 'front' });
      await guestSays(ctx, wet.length === 1 && wet[0].role === PARTNER ? L().noticeWetMine : L().noticeWet(wet.length));
      await ctx.lookTogether();
      await countTogether(ctx);
      counted = true;
      await guestSays(ctx, L().wipeMore(wet.length));
      // The guest wipes the wet ones dry, and whoever sat there stays.
      for (const s of wet) { ctx.stage.remove(`drips-${s.role}`); await dry(ctx, s.place); }
    }
    if (free.length) {
      for (const i of free) ctx.stage.point?.(`place-${i}`);
      await guestSays(ctx, L().noticeDryLeft(free.length));
      if (!counted) {
        await ctx.lookTogether();
        await countTogether(ctx);
      }
    }
    await pikoSays(ctx, L().resultPlace(total));
    // One came, one went: as many as before (Eulentour geht.kamGing, geht.wieVorher).
    await ctx.anyone(L().asBefore(total), ctx.roles.filter((r) => r !== 'visitor'));
  },
};

// The guest wipes places dry, from the left.
async function dry(ctx, i) {
  ctx.cross.dry.add(i);
  ctx.stage.change(`place-${i}`, MORNING.dry);
}
async function wipeDry(ctx, k) {
  for (let i = 0; i < k; i++) await dry(ctx, i);
}
// Everybody takes a place on the bench, from the left, the dry places first; the guest takes one last. Whoever
// finds no dry place takes a wet one. Each one's face on the place shows who sits there.
async function sitDown(ctx) {
  const x = ctx.cross;
  const roles = order(ctx), dryOnes = [...x.dry].sort((a, b) => a - b), wetOnes = [...Array(PLACES).keys()].filter((i) => !x.dry.has(i));
  x.seated = roles.map((role, j) => ({ role, place: j < dryOnes.length ? dryOnes[j] : wetOnes[j - dryOnes.length] ?? wetOnes.at(-1) }));
  for (const s of x.seated) {
    await ctx.stage.add(`face-${s.role}`, stamp(ctx.character(s.role)), ASIDE[s.role] ?? STAND[s.role], { size: [27, 27], layer: 'front' });
    await ctx.stage.move(`face-${s.role}`, ON_PLACE(s.place), 450);
  }
}

export default {
  activity: 'who-comes-along',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  // Arriving, and the pretzels are handed out without a question: one for each of us.
  async begin(ctx) {
    await arrive(ctx);
    await pretzelBag(ctx);
    await giveOut(ctx, ctx.roles.length);
  },
  async end(ctx) {
    await leave(ctx);
    // Up from the bench.
    const x = ctx.cross;
    for (const s of x.seated) { ctx.stage.remove(`face-${s.role}`); ctx.stage.remove(`drips-${s.role}`); }
    if (x.aside) await Promise.all(rowRoles(ctx).map((r) => walkWith(ctx, r, STAND[r])));
    if (x.bench) for (let i = 0; i < PLACES; i++) ctx.stage.remove(`place-${i}`);
    await setOff(ctx);
  },
  events,
};

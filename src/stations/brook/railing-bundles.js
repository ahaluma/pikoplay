// A long piece of railing is missing (station 7c of the flow of 10 December 2026, plans/grober-verlauf-stationen.md,
// from 5½). Slat by slat would take too long, so we always take a whole bundle out of the box: which bundle fits
// again and again (P7)? The plan in the box lid shows how the railing looked. The bundle the child picks (or the
// guest's, after its claim) is laid into the gap from the left, again and again; where a slat does not match the
// plan, the guest notices, those slats come out again, and Piko lays in the right bundle. "Red, blue, yellow, and
// again, and again. The railing is whole."
//
// The short frame: one line on arriving, the box stands there, the maths, one closing line, go across.
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { SLATS, STAND, OFF, SLOT, BUNDLE, BOX, DECK, PICTURES, SIZE, partSize } from './scene.js';
import { L, tell, guest, guestSays, pikoSays, shuffle, SHORT, LONG, MOVE, newSlat, gone, markGap, putIn, showPlan, sortRailing, whole } from './mend-railing.js';

const bundleFits = (cs, want, from) => want.every((c, i) => i < from || c === cs[(i - from) % cs.length]);

// Lays a bundle into the gap from the left, slat by slat, again and again, and stops after the first slat that
// does not match the plan. Returns the places it filled and whether all of them match.
async function layIn(ctx, part, cs) {
  const b = ctx.bridge, placed = [];
  await ctx.stage.move(part, { x: SLOT[b.from].x, y: SLOT[b.from].y + 70 }, MOVE);
  for (let i = b.from; i < SLATS; i++) {
    const c = cs[(i - b.from) % cs.length];
    await putIn(ctx, i, await newSlat(ctx, c, SLOT[i], { from: ctx.stage.where?.(part) ?? BOX }));
    placed.push(i);
    if (c !== b.want[i]) return { placed, ok: false };
  }
  return { placed, ok: true };
}

// The slats a bundle put in come out again, and the gap is open as before.
async function takeOut(ctx, places) {
  const b = ctx.bridge;
  for (const i of places) {
    if (b.have[i]) await gone(ctx, b.have[i]);
    b.have[i] = null;
    await markGap(ctx, i);
  }
}

const events = {};

events['railing-bundles.bundle'] = {
  async show(ctx) {
    const b = ctx.bridge, core = b.want.slice(0, b.core.length);
    const [x, y] = [b.want[0], b.want.find((c) => c !== b.want[0])];
    const z = b.colours.find((c) => !b.want.includes(c));
    const key = (cs) => cs.join('');
    const others = shuffle(ctx, [[x, y], [x, x, y], [x, y, y], [x, y, z], [y, x]].filter((cs) => key(cs) !== key(core) && !bundleFits(cs, b.want, b.from))).slice(0, 2);
    const parts = shuffle(ctx, [core, ...others]);
    const ids = [];
    await pikoSays(ctx, L().bundlesLong);
    for (const [k, cs] of parts.entries()) {
      ids.push(`part-${k}`);
      // The bundles lie in a row below the box, apart from each other, so each one is easy to tap.
      await ctx.stage.add(`part-${k}`, PICTURES.part(cs), BUNDLE[k], { size: partSize(cs), layer: 'front' });
    }
    // The guest's bundle for the claim: right about half the time.
    const claim = ctx.guestRight() ? core : others[0];
    return { core, parts, ids, claim, claimant: guest(ctx) };
  },
  questions: {
    'P7:recognize': (ctx, f = ctx.facts) => ({
      answer: { kind: 'pick', ids: [...f.ids] }, correct: f.ids[f.parts.indexOf(f.core)],
      say: (v) => L().coreSay(f.parts[f.ids.indexOf(v)]), pointAt: (v) => v,
    }),
    'P7:check': (ctx, f = ctx.facts) => ({
      who: f.claimant, claim: L().claimCore(f.claim),
      before: () => ctx.stage.point?.(f.ids[f.parts.indexOf(f.claim)]),
      answer: { kind: 'yesno' }, correct: f.claim === f.core, say: (v) => L().coreClaimSay(v),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    const right = f.ids[f.parts.indexOf(f.core)];
    // Which bundle is laid in: the child's, or the guest's after its claim (whatever the answer).
    const tried = result?.type === 'P7:check' ? f.ids[f.parts.indexOf(f.claim)] : result?.mine && result.value ? result.value : right;
    await guestSays(ctx, L().layAlong);
    const { placed, ok } = await layIn(ctx, tried, f.parts[f.ids.indexOf(tried)]);
    if (!ok) {
      ctx.stage.point?.(ctx.bridge.have[placed.at(-1)]);
      await guestSays(ctx, L().noticeBundle);
      await guestSays(ctx, L().outAgain);
      await takeOut(ctx, placed);
      await ctx.stage.move(tried, BUNDLE[f.ids.indexOf(tried)], MOVE);
      await pikoSays(ctx, L().layRight);
      await layIn(ctx, right, f.core);
      if (result?.type === 'P7:check') await guestSays(ctx, L().mistakeBundle);
    }
    await pikoSays(ctx, L().bundleResult(f.core));
    for (const id of f.ids) ctx.stage.remove(id);
  },
};

export default {
  activity: 'railing-bundles',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    const colours = shuffle(ctx, [0, 1, 2, 3]);
    const core = ctx.pick([SHORT, ...LONG]);
    const want = Array.from({ length: SLATS }, (_, i) => colours[core[i % core.length]]);
    // The railing keeps its first part; from there on a long piece is gone.
    const from = core.length;
    ctx.bridge = { next: 0, colour: {}, have: Array(SLATS).fill(null), want, gaps: new Set(), supply: [], planIds: [], mode: 'bundles', prepared: true,
      core, colours, missing: Array.from({ length: SLATS - from }, (_, k) => from + k), plan: SLATS, from };
    stage.backdrop();
    await stage.add('box', PICTURES.box(), BOX, { size: SIZE.box, layer: 'things' });
    for (let i = 0; i < SLATS; i++) {
      if (i >= from) await markGap(ctx, i);
      else ctx.bridge.have[i] = await newSlat(ctx, want[i], SLOT[i], { from: null });
    }
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    await tell(ctx, 'damageLong', ctx.friend());
    ctx.brings('slats');
    stage.change('box', PICTURES.boxOpen());
    // The plan in the box lid shows how the railing looked.
    await showPlan(ctx, SLATS);
  },
  async end(ctx) {
    const { stage } = ctx, b = ctx.bridge;
    if (!whole(ctx)) await sortRailing(ctx, ctx.friend());
    for (const id of b.planIds.splice(0)) stage.remove(id);
    stage.change('box', PICTURES.box());
    await tell(ctx, 'holdOn', ctx.friend());
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: DECK.middle.x - i * 70, y: DECK.middle.y }, 1600 + i * 250)));
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y })));
  },
  events,
};

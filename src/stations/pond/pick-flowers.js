// Flowers by the path (station 3a of the flow of 10 December 2026, plans/grober-verlauf-stationen.md).
// The problem: we want to pick a big bunch. Flowers bloom on two meadows by the path, both on our side of the
// ditch, so both can be reached. The child's sub-task: where are more flowers (N1-more:recognize), or is the
// guest right that there are more on one side (N1-more:check, right about half the time)?
//
// Every answer is tried out: everybody goes to the side that was said and picks. Where there are fewer, the
// hands stay nearly empty: the guest notices, Piko shows both meadows, and we go over to the other one. Piko
// brings it together: "Here are many more. That makes a big bunch."
//
// When the child says the side with fewer, the levels down help within the visit: we go there and the guest sees
// only a few, and the child says again; then the flowers stand in two rows side by side. Above it, from about 5½:
// across the meadow where there are fewer (3c, cross-meadow.js), on two new meadows further on.
//
// A short visit: arrive with one line, the meadows are just there, the maths, one closing line, leave.
import { TEACHER, PARTNER } from '../../core/cast.js';
import { linesFor, text as storyText } from '../story.js';
import { LINES } from './ditch-lines.js';
import PHRASINGS from './ditch-phrasings.js';
import { OFF, HERE } from './ditch-scene.js';
import { MEADOW, SIDES, plantMeadows, flowerId } from './meadows.js';
import { crossScene } from './cross-meadow.js';
import { takeUp } from '../../play/visit.js';

const L = () => linesFor(LINES);
const tell = (ctx, key, who = null) => { const t = storyText(ctx, LINES, key); return who ? ctx.say(who, t) : ctx.anyone(t); };
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend(piko(ctx)));
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const guestSays = (ctx, v) => ctx.say(guest(ctx), one(ctx, v), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), one(ctx, v), { keep: true });
const walk = (ctx, who, at, ms = 800) => ctx.stage.walk(ctx.character(who), at, ms);


// Everybody walks to a meadow and picks: every friend takes flowers in turn until there are none left or each
// has three. Returns how many each got at most.
async function pick(ctx, side) {
  const v = ctx.v, m = MEADOW[side];
  const spot = (i) => ({ x: m.x - 60 + i * 60, y: HERE.piko.y });
  await Promise.all(ctx.roles.map((r, i) => walk(ctx, r, spot(i), 700)));
  const hands = Object.fromEntries(ctx.roles.map((r) => [r, 0]));
  for (let round = 0; round < 3; round++) {
    for (const [i, r] of ctx.roles.entries()) {
      const id = v.left[side].pop();
      if (!id) break;
      hands[r] += 1;
      // Into the hands of whoever picks it.
      await ctx.stage.move(id, { x: spot(i).x + 14, y: spot(i).y - 40 }, 250);
      ctx.stage.remove(id);
    }
  }
  return Math.max(...Object.values(hands));
}

const events = {};

events['pick-flowers.where'] = {
  async show(ctx) {
    // The guest's claim: right (the side with more) or wrong (the other), half and half.
    const side = ctx.guestRight() ? ctx.v.more : SIDES.find((s) => s !== ctx.v.more);
    await guestSays(ctx, L().wantBunch);
    return { side, vars: { things: L().things.flowers } };
  },
  questions: {
    'N1-more:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: SIDES.map((s) => `meadow-${s}`) },
      correct: `meadow-${ctx.v.more}`, say: (id) => L().sideSay[id.split('-')[1]], pointAt: (id) => id,
    }),
    'N1-more:check': (ctx) => ({
      who: guest(ctx), claim: one(ctx, L().claimMore),
      before: async () => { ctx.stage.point?.(`meadow-${ctx.facts.side}`); },
      answer: { kind: 'yesno' }, correct: ctx.facts.side === ctx.v.more, say: (yes) => L().rightSay(yes),
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, f = ctx.facts, other = (s) => SIDES.find((x) => x !== s);
    // Where we pick first: the side the child said, the guest's side when the child agreed, the other side when
    // the child doubted it; without an answer, the side with more.
    let side = v.more;
    if (result?.type === 'N1-more:recognize' && typeof result.value === 'string') side = result.value.split('-')[1];
    if (result?.type === 'N1-more:check' && typeof result.value === 'boolean') side = result.value ? f.side : other(f.side);
    const byHand = result?.mine && result.type === 'N1-more:recognize';
    if (side !== v.more && byHand) {
      // The levels down, help within the visit. Level 1: we go there, and the guest sees only a few; the child
      // says again where we pick (not scored).
      await goTo(ctx, side);
      await guestSays(ctx, L().onlyFew);
      const again = await ctx.stage.answer({ kind: 'pick', ids: SIDES.map((s) => `meadow-${s}`), wait: 15000 });
      if (again) { await ctx.say('player', L().sideSay[String(again).split('-')[1]]); await pikoSays(ctx, takeUp(ctx, again)); }
      if (!again || String(again).split('-')[1] !== v.more) {
        // Level 2: the flowers stand in two rows side by side, one next to the other; the longer row has more.
        await ctx.lookTogether();
        await pikoSays(ctx, storyText(ctx, LINES, 'twoRows'));
        await twoRows(ctx);
        ctx.stage.point?.(`meadow-${v.more}`);
        await pikoSays(ctx, storyText(ctx, LINES, 'lotsThere'));
      }
      await tell(ctx, 'goOver');
    } else if (side !== v.more) {
      await pick(ctx, side);
      // The hands stay nearly empty: the guest notices, and Piko shows both meadows.
      await guestSays(ctx, L().tinyBunch);
      if (result?.type === 'N1-more:check' && side === f.side) await guestSays(ctx, L().thoughtMore);
      ctx.stage.point?.(`meadow-${side}`);
      await pikoSays(ctx, L().fewHere(v.count[side]));
      ctx.stage.point?.(`meadow-${v.more}`);
      await pikoSays(ctx, storyText(ctx, LINES, 'lotsThere'));
      await tell(ctx, 'goOver');
    }
    await pick(ctx, v.more);
    await pikoSays(ctx, L().bigBunch);
  },
};

// Everybody walks to a meadow, without picking yet.
async function goTo(ctx, side) {
  const m = MEADOW[side];
  await Promise.all(ctx.roles.map((r, i) => walk(ctx, r, { x: m.x - 60 + i * 60, y: HERE.piko.y }, 700)));
}
// The flowers of both meadows stand in two rows, one under the other, flower next to flower.
async function twoRows(ctx) {
  const v = ctx.v;
  for (const [k, side] of SIDES.entries()) {
    await Promise.all(v.left[side].map((id, i) => ctx.stage.move(id, { x: 90 + i * 40, y: 330 + k * 46 }, 400)));
  }
}

// The level up (3c, from about 5½): on the way on, the path crosses two other meadows. We want to squash as few
// flowers as we can: where are fewer? The scene is that of across the meadow (cross-meadow.js), on new meadows.
events['pick-flowers.cross'] = {
  ...crossScene,
  async show(ctx) {
    await clearMeadows(ctx);
    ctx.v = await plantMeadows(ctx);
    await tell(ctx, 'meadowArrive');
    return crossScene.show(ctx);
  },
};
async function clearMeadows(ctx) {
  for (const side of SIDES) {
    for (let i = 0; i < 10; i++) ctx.stage.remove(flowerId(side, i));
    ctx.stage.remove(`meadow-${side}`);
  }
  await Promise.all(ctx.roles.map((r) => walk(ctx, r, HERE[r] ?? HERE.piko, 600)));
}

export default {
  activity: 'pick-flowers',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.flowerWords])),
  phrasings: PHRASINGS,
  unstaged: {},
  // The level up (where are fewer) from about 5½.
  leaveOut: (ctx, event) => event === 'pick-flowers.cross' && !['big', 'school'].includes(ctx.plan.group),
  async begin(ctx) {
    const { stage } = ctx;
    stage.backdrop();
    ctx.v = await plantMeadows(ctx);
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), HERE[r], 1400 + i * 250)));
    await tell(ctx, 'flowersArrive');
  },
  async end(ctx) {
    const { stage } = ctx;
    await tell(ctx, 'flowersClosing');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2200)));
  },
  events,
};

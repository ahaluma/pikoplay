// Across the meadow (station 3c, added on 10 December 2026 after the flow of that morning): the way to the pond
// goes across one of the two meadows by the path, and we want to trample as few flowers as possible. The
// child's sub-task: where are fewer flowers (N1-fewer:recognize), or is the guest right that there are fewer on
// one side (N1-fewer:check, right about half the time)?
//
// Every answer is tried out: everybody walks onto the meadow that was said. Where there are many, flowers get
// trodden flat: the guest notices, everybody steps back, Piko shows both meadows, and the flowers stand up
// again. Then we cross where there are fewer, carefully between them, and Piko brings it together: "Here are
// fewer flowers. We can walk between them."
//
// A short visit: arrive with one line, the meadows are just there, the maths, one closing line, leave.
import { TEACHER, PARTNER } from '../../core/cast.js';
import { linesFor, text as storyText } from '../story.js';
import { LINES } from './ditch-lines.js';
import PHRASINGS from './ditch-phrasings.js';
import { OFF, HERE } from './ditch-scene.js';
import { MEADOW, SIDES, other, flowerPicture, FLAT, plantMeadows } from './meadows.js';

const L = () => linesFor(LINES);
const tell = (ctx, key, who = null) => { const t = storyText(ctx, LINES, key); return who ? ctx.say(who, t) : ctx.anyone(t); };
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend(piko(ctx)));
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const guestSays = (ctx, v) => ctx.say(guest(ctx), one(ctx, v), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), one(ctx, v), { keep: true });

// Where each friend steps on a meadow, side by side across its middle.
const spot = (side, i) => ({ x: MEADOW[side].x - 60 + i * 60, y: MEADOW[side].y + 10 });

// Everybody walks onto a meadow. Where there are many flowers, the ones nearest the friends get trodden flat
// (one for each friend, as far as there are flowers to tread on). Returns the ids trodden flat.
async function stepOn(ctx, side) {
  await Promise.all(ctx.roles.map((r, i) => ctx.stage.walk(ctx.character(r), spot(side, i), 800)));
  if (side !== ctx.v.more) return [];
  const flat = ctx.v.left[side].slice(-ctx.roles.length);
  for (const id of flat) ctx.stage.change(id, FLAT);
  return flat;
}

const events = {};

events['cross-meadow.where'] = {
  async show(ctx) {
    // The guest's claim: right (the side with fewer) or wrong (the other), half and half.
    const side = ctx.guestRight() ? ctx.v.fewer : ctx.v.more;
    return { side, vars: { things: L().things.flowers } };
  },
  questions: {
    'N1-fewer:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: SIDES.map((s) => `meadow-${s}`) },
      correct: `meadow-${ctx.v.fewer}`, say: (id) => L().sideSay[id.split('-')[1]], pointAt: (id) => id,
    }),
    'N1-fewer:check': (ctx) => ({
      who: guest(ctx), claim: one(ctx, L().claimFewer),
      before: async () => { ctx.stage.point?.(`meadow-${ctx.facts.side}`); },
      answer: { kind: 'yesno' }, correct: ctx.facts.side === ctx.v.fewer, say: (yes) => L().rightSay(yes),
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, f = ctx.facts;
    // Where we step first: the side the child said, the guest's side when the child agreed, the other side when
    // the child doubted it; without an answer, the side with fewer.
    let side = v.fewer;
    if (result?.type === 'N1-fewer:recognize' && typeof result.value === 'string') side = result.value.split('-')[1];
    if (result?.type === 'N1-fewer:check' && typeof result.value === 'boolean') side = result.value ? f.side : other(f.side);
    if (side === v.more) {
      const flat = await stepOn(ctx, side);
      // Flowers trodden flat: the guest notices, everybody steps back, and Piko shows both meadows.
      await guestSays(ctx, L().trodden);
      if (result?.type === 'N1-fewer:check' && side === f.side) await guestSays(ctx, L().thoughtFewer);
      await Promise.all(ctx.roles.map((r) => ctx.stage.walk(ctx.character(r), HERE[r] ?? HERE.piko, 600)));
      for (const id of flat) { const [, s, i] = id.split('-'); ctx.stage.change(id, flowerPicture(s, Number(i))); }
      await guestSays(ctx, L().standUp);
      ctx.stage.point?.(`meadow-${v.more}`);
      await pikoSays(ctx, L().manyHere);
      ctx.stage.point?.(`meadow-${v.fewer}`);
      await pikoSays(ctx, L().fewThere(v.count[v.fewer]));
      await tell(ctx, 'crossThere');
    }
    await stepOn(ctx, v.fewer);
    ctx.stage.point?.(`meadow-${v.fewer}`);
    await pikoSays(ctx, L().fewerResult);
  },
};

export default {
  activity: 'cross-meadow',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.flowerWords])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    stage.backdrop();
    ctx.v = await plantMeadows(ctx);
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), HERE[r], 1400 + i * 250)));
    await tell(ctx, 'meadowArrive', piko(ctx));
  },
  async end(ctx) {
    const { stage } = ctx;
    await tell(ctx, 'meadowClosing');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.right.x + i * 120, y: OFF.right.y }, 2200)));
  },
  events,
};

// Ducks diving (station 2b of the flow of 10 December 2026, plans/grober-verlauf-stationen.md).
// The problem: we throw the bread only when all the ducks are back on top. As we arrive some are under the
// water, diving for water plants. The child's sub-task (the controller plans it from about 4½, when N7 starts): how many ducks will there be when they are
// all up (N7:predict), or is the guest right when it puts out bread for the ones on top only (N7:check)? The
// child's number is the bread on the board; the divers come up, the feeding shows how it fits, and Piko brings
// it together: "Three on top, two under the water. Five ducks."
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { L, text, numberCards, guestSays, pikoSays, countTogether, breadOnBoard, handOut, pluralDucks, said, surface, arrive, leave } from './ducks.js';

const events = {};

events['dive-ducks.wait'] = {
  async show(ctx) {
    const p = ctx.pond, n = p.ducks.length, k = p.under, m = n - k;
    // The guest's claim, right about half the time; wrong, it forgets the ones under the water.
    const claim = ctx.guestRight() ? n : m;
    // The rule, before any question: the bread comes when they are all up.
    await pikoSays(ctx, text(ctx, 'waitForAll'), { under: p.ducks.slice(0, k) });
    return { n, k, m, ids: p.ducks.slice(0, k), claim };
  },
  questions: {
    'N7:predict': ({ facts: f }) => ({ answer: { kind: 'number', options: numberCards(f.n, 1, { min: 1 }) }, correct: f.n, say: pluralDucks }),
    'N7:check': ({ facts: f }) => ({ claim: L().claimAll(f.claim), vars: { n: f.claim }, answer: { kind: 'yesno' }, correct: f.claim === f.n, say: (v) => L().right(v) }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, p = ctx.pond, type = result?.type, v = said(result);
    let bread = f.n;
    if (type === 'N7:predict' && typeof v === 'number') bread = v;
    if (type === 'N7:check') {
      bread = f.claim;
      if (v === true && f.claim !== f.n) p.mistake = 'forgot';
    }
    // The bread goes on the board first (the child's number), then the divers come up and the feeding shows how it fits.
    if (type !== 'N7:check' || v !== false) {
      await guestSays(ctx, L().putOutN(bread));
      await breadOnBoard(ctx, bread);
      await surface(ctx, f.ids);
      await guestSays(ctx, L().allBack);
    } else {
      // A doubt: wait until they are all up, and count them together before the bread goes out.
      await surface(ctx, f.ids);
      await guestSays(ctx, L().allBack);
      await countTogether(ctx, p.ducks);
      await pikoSays(ctx, L().ducks(f.n));
      if (f.claim !== f.n) await guestSays(ctx, L().mistake.forgot);
      await guestSays(ctx, L().putOutN(f.n));
      await breadOnBoard(ctx, f.n);
    }
    await handOut(ctx);
    // Piko brings the sub-tasks together.
    await pikoSays(ctx, L().topUnderAll(f.m, f.k, f.n));
  },
};

export default {
  activity: 'dive-ducks',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const n = ctx.world.ducks;
    // One or two dive at small numbers, up to three from five ducks; at least two stay on top.
    const k = Math.max(1, Math.min(n - 2, 1 + Math.floor(ctx.random() * (n >= 5 ? 3 : 2))));
    await arrive(ctx, n, { line: 'arriveDiving', under: k });
    ctx.pond.under = k;
  },
  end: leave,
  events,
};

// Pretzels for the way (station 1a, plans/grober-verlauf-stationen.md): the morning at the signpost. Whoever
// brings the bag today wants everybody to get one pretzel. Is the bag enough? Piko breaks it down: how many are
// we (the child's part, N6, or whether the guest counted each of us once, N4), then the guest takes that many
// out and hands them out, and Piko brings it together: "There are three of us, three pretzels. One stays in the
// bag."
//
// Every answer is acted on: the child's number is how many the guest takes out of the bag. Somebody without a
// pretzel, or one left in the guest's hand, shows it; the guest notices, we count us together, and Piko says
// the result. The guest's own count is right about half the time; otherwise it forgets itself, as children do,
// and says so after the count.
import { PARTNER } from '../../core/cast.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { L, cards, weAre, countUs, guestSays, pikoSays, said, countTogether, giveOut, ending, pretzelBag, arrive, setOff } from './morning.js';

const events = {};

events['pretzels.how-many'] = {
  async show(ctx) {
    await pretzelBag(ctx);
    const n = ctx.roles.length, claims = ctx.roles.includes(PARTNER), right = claims ? ctx.guestRight() : true;
    return { n, claims, forgets: !right, said: right ? n : n - 1, shift: Math.floor(ctx.random() * 3) };
  },
  // Piko gives the guest the job; the guest needs to know how many to take out and asks the child (the user's
  // duck example of 10 December 2026). The guest's own count (N4:check) brings its own lead-in.
  async prepare(ctx, type) {
    if (type !== 'N6:recognize' || !ctx.facts.claims) return;
    await pikoSays(ctx, L().handOutAsk);
    await guestSays(ctx, L().howManyOut);
  },
  questions: {
    'N6:recognize': (ctx) => ({ who: ctx.facts.claims ? 'piko' : undefined, answer: { kind: 'number', options: cards(ctx, ctx.facts.n) }, correct: ctx.facts.n, say: weAre }),
    // The guest counts us to know how many to take out; did it count each of us once?
    'N4:check': (ctx) => {
      const f = ctx.facts;
      if (!f.claims) return null;
      return {
        who: PARTNER, claim: L().claimUs(f.said),
        before: async () => { await guestSays(ctx, L().countFirst); await countUs(ctx, PARTNER, f.forgets); },
        answer: { kind: 'yesno' }, correct: !f.forgets, say: (v) => L().right(v),
      };
    },
  },
  async reveal(ctx, result) {
    const f = ctx.facts, v = said(result);
    if (result?.type === 'N4:check') {
      // Believed or doubted, the guest's number is tried out: its pretzels, to everybody else first and to itself
      // last. Somebody without one or one left over shows it, and only then do we count us (ending). Nobody
      // counts before trying (the user's feedback of 10 December 2026).
      ctx.invited = false;
      await guestSays(ctx, L().takeOut(f.said));
      await giveOut(ctx, f.said);
      await ending(ctx, { mistake: f.forgets ? 'forgotMe' : null });
      return;
    }
    const n = typeof v === 'number' ? v : f.n;
    await guestSays(ctx, L().takeOut(n));
    await giveOut(ctx, n);
    await ending(ctx);
  },
};

export default {
  activity: 'pretzels',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  begin: arrive,
  async end(ctx) {
    await setOff(ctx);
  },
  events,
};

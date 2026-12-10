// Feeding the ducks (station 2a of the flow of 10 December 2026, plans/grober-verlauf-stationen.md).
// The problem: every duck should get one piece of bread. The child's sub-task is one of two per visit: how many
// ducks are there (the guest fetches that many pieces), or how many pieces do we need (or put them out, or is
// the guest's bread right). Piko brings it together after the feeding: "Five ducks, five pieces. One for each."
//
// A short visit: arrive with one line, the board and the bag are just there, the maths, one closing line, leave.
// Diving and sharing between two ducks are stations of their own (dive-ducks.js, share-crumbs.js); ducks no
// longer land or fly away here (one more and one fewer are at the slide, adding to and taking away at the pasture).
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { PICTURES, BAG } from './scene.js';
import { L, text, tell, host, piko, guest, numberCards, ducksOnPond, guestSays, pikoSays, breadOnBoard, handOut, pluralDucks, said, arrive, leave } from './ducks.js';

// ---------- The events

// "How many ducks?" or the bread question first: whichever of the two comes first among the child's open
// questions (placement questions first, then goals). When it is a bread question (how many pieces, put them
// out, is it enough), "how many ducks" is not asked, neither of the child nor among the friends: the bread
// question is the practical problem itself (docs/concept.md), and the child's number of ducks would answer it.
const BREAD = /^(N8-same|N5)-\d+:(apply|check)$/;
const DUCKS = /^N6-\d+:recognize$/;
function breadWanted(ctx) {
  const first = [...(ctx.plan.anchorQuestions ?? []), ...(ctx.plan.questions ?? [])].find((q) => !ctx.asked.includes(q) && (BREAD.test(q) || DUCKS.test(q)));
  return Boolean(first && BREAD.test(first));
}

const events = {};

// The guest's name as Piko calls it: "Pinguin", "Penguin".
const callGuest = (ctx) => { const n = ctx.name(guest(ctx)); return n.name ?? String(n).replace(/^the /, '').replace(/^./, (c) => c.toUpperCase()); };

// How many ducks are there? Piko says the problem (every duck gets one piece) and asks the guest to put the bread
// out. The guest is unsure: it needs to know how many ducks there are, and asks the child. The child says a
// number straight away (the ducks are there to see); the guest puts that many pieces on the board, and the
// feeding shows how it fits. Only when it does not fit do we count the ducks together, one by one (handOut):
// counting is for when the number is not clear at a glance (the user's feedback of 10 December 2026). Counting
// along up front and picking one of three bags are struck.
events['feed-ducks.how-many'] = {
  async show(ctx) {
    await ducksOnPond(ctx, ctx.world.ducks);
    return { n: ctx.world.ducks, shift: Math.floor(ctx.random() * 3) };
  },
  async prepare(ctx, type) {
    // Why we need to know: the guest is to put the bread out (the question never comes from nowhere).
    if (!type || breadWanted(ctx)) return;
    await pikoSays(ctx, text(ctx, 'onePieceEach'));
    await pikoSays(ctx, L().askGuest(callGuest(ctx)));
    await guestSays(ctx, L().guestUnsure);
  },
  questions: {
    // The guest asks (spec.who: not Piko), because it needs the number.
    'N6:recognize': (ctx, f = ctx.facts) => (breadWanted(ctx) ? null : { who: piko(ctx), vars: { place: L().words.place }, answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }) }, correct: f.n, say: pluralDucks }),
  },
  async reveal(ctx, result) {
    // The number that was said is the number of pieces the guest puts out, whatever it was. Asked among the
    // friends too, so that a visit has one of the two questions (the flow of 10 December 2026).
    const v = said(result);
    if (typeof v === 'number') {
      await guestSays(ctx, L().putOutN(v));
      await breadOnBoard(ctx, v);
      ctx.pond.given = true;
    }
  },
};

// One piece of bread for each duck. How many pieces do we need (the child's number goes on the board)? Or the
// child puts the bread out; or the guest puts some out first and says how many, or that it is enough. Then the
// child feeds the ducks, and the ending shows how it fits (handOut). When the child already gave the number
// (how many ducks), nothing more is asked here: the feeding shows it.
events['feed-ducks.bread'] = {
  async show(ctx) {
    const p = ctx.pond, n = p.ducks.length;
    p.food = 'pieces';
    // The guest's claim: right about half the time (ctx.guestRight()). Wrong, one piece is missing.
    const right = ctx.guestRight();
    return { n, right, bread: right ? n : n - 1, enough: text(ctx, 'claimEnough') };
  },
  async prepare(ctx, type) {
    const f = ctx.facts, p = ctx.pond;
    if (p.given) return;
    // Asked how many pieces we need, or putting them out: the question itself says "one piece for each duck",
    // so the lead-in only opens the bag; the board stays empty for the child.
    if (type === 'N8-same:apply' || type === 'N5:apply') return tell(ctx, 'breadTime', host(ctx));
    // A wrong count may also be one too many.
    if (type === 'N5:check' && !f.right && ctx.random() < 0.5) f.bread = f.n + 1;
    // Piko says the problem and asks the guest to put the bread out; the guest puts some out and says how much.
    await pikoSays(ctx, text(ctx, 'onePieceEach'));
    await pikoSays(ctx, L().askGuest(callGuest(ctx)));
    await guestSays(ctx, L().tryFirst);
    await breadOnBoard(ctx, f.bread);
    f.tried = true;
  },
  questions: {
    'N8-same:apply': (ctx) => (ctx.pond.given || ctx.facts.tried ? null
      : { vars: { n: ctx.facts.n }, answer: { kind: 'number', options: numberCards(ctx.facts.n, Math.floor(ctx.random() * 3), { min: 1, max: 11 }) }, correct: ctx.facts.n, say: (v) => L().pieces(v) }),
    'N5:apply': (ctx) => (ctx.pond.given || ctx.facts.tried ? null
      : { vars: { n: ctx.facts.n }, answer: { kind: 'putOut', from: 'bag', to: 'board', picture: PICTURES.bread(ctx.pond.shape), max: 10, onPut: (at) => breadOnBoard(ctx, ctx.pond.board.length + 1, at ?? BAG) }, check: (v) => v === ctx.facts.n }),
    // The guest claims; it asks the child for help (src/play/visit.js).
    'N5:check': (ctx, f = ctx.facts) => (ctx.pond.given ? null
      : { claim: L().claimPieces(f.n), vars: { n: f.n, things: L().words.bread(f.n) }, answer: { kind: 'yesno' }, correct: f.bread === f.n, say: (v) => L().right(v) }),
    'N8-same:check': (ctx, f = ctx.facts) => (ctx.pond.given ? null
      : { claim: f.enough, answer: { kind: 'yesno' }, correct: f.bread >= f.n, say: (v) => L().right(v) }),
  },
  async reveal(ctx, result) {
    const p = ctx.pond, f = ctx.facts, type = result?.type, v = said(result);
    // How many pieces we need: the number that was said goes on the board, whatever it was.
    if (type === 'N8-same:apply' && typeof v === 'number') {
      await guestSays(ctx, L().putOutN(v));
      await breadOnBoard(ctx, v);
    }
    // The guest's claim, believed or doubted, is tried out: the ducks are fed with the bread the guest put out,
    // and the feeding shows whether it fits. Only then, if a duck waits or a piece is left, do we count; the
    // guest names its mistake after the count (handOut).
    if (['N5:check', 'N8-same:check'].includes(type)) {
      // "Then let's see together" was the feeding, not a count: a count after it is invited afresh.
      ctx.invited = false;
      const fits = type === 'N5:check' ? f.bread === f.n : f.bread >= f.n;
      if (!fits) p.mistake = type === 'N5:check' ? 'miscounted' : 'guessed';
    }
    // Nothing on the board yet (nothing asked, nothing answered): the guest tries first.
    if (!p.board.length) {
      await guestSays(ctx, L().tryFirst);
      await breadOnBoard(ctx, f.bread);
    }
    await handOut(ctx);
    p.given = false;
  },
};

// Some ducks dive for the crumbs. We wait until they are all back up. While they are under water: how many dived
// (ages 3 and 4: one or two dive), how many are we still waiting for, how many are there in all, and is the
// guest's claim right? The divers always come back up one by one at the end (plans/pond-teacher-report.md, A3).

export default {
  activity: 'feed-ducks',
  // The words the questions fill in, per language: things, singular, figure (src/play/visit.js).
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  // The pond's own wording of the questions whose shared wording fits another scene (phrasings.js).
  phrasings: PHRASINGS,
  unstaged: {},
  begin: (ctx) => arrive(ctx, ctx.world.ducks),
  end: leave,
  events,
};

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
import { PICTURES, SIZE, BAG, BAGS } from './scene.js';
import { L, text, tell, host, numberCards, ducksOnPond, guestSays, pikoSays, countTogether, breadOnBoard, handOut, pluralDucks, said, arrive, leave } from './ducks.js';

// ---------- The events

// "How many ducks?" or the bread question first: whichever of the two comes first among the child's open
// questions (placement questions first, then goals). When it is a bread question (how many pieces, put them
// out, is it enough), "how many ducks" is not asked, neither of the child nor among the friends: the bread
// question is the practical problem itself (docs/concept.md), and the child's number of ducks would answer it.
const BREAD = /^(N8-same|N5)-\d+:(apply|check)$/;
const DUCKS = /^(N6-\d+:(recognize|apply)|N4-\d+:do)$/;
function breadWanted(ctx) {
  const first = [...(ctx.plan.anchorQuestions ?? []), ...(ctx.plan.questions ?? [])].find((q) => !ctx.asked.includes(q) && (BREAD.test(q) || DUCKS.test(q)));
  return Boolean(first && BREAD.test(first));
}

const events = {};

// How many ducks are there? The guest is about to fetch bread, one piece for each duck: the child's number
// (or the bag the child picks, or the ducks the child counts) becomes the bread on the board, and the feeding
// shows how it fits (plans/pond-teacher-report.md, A1).
events['feed-ducks.how-many'] = {
  async show(ctx) {
    await ducksOnPond(ctx, ctx.world.ducks);
    const n = ctx.world.ducks, shift = Math.floor(ctx.random() * 3);
    // The three bags Piko brought: n-1, n and n+1 pieces, in an order that comes from the facts.
    const bags = numberCards(n, shift, { min: 1, max: 12 });
    return { n, shift, bags };
  },
  async prepare(ctx, type) {
    const f = ctx.facts;
    if (type === 'N6:apply') {
      await pikoSays(ctx, L().bagsBrought);
      for (const [i, k] of f.bags.entries()) await ctx.stage.add(`bread-bag-${i}`, PICTURES.breadBag(k), BAGS[i], { size: SIZE.breadBag, layer: 'front' });
      return;
    }
    // Why we need to know: the guest is about to fetch the bread (the question never comes from nowhere).
    if (type) await guestSays(ctx, L().getBreadEach);
  },
  questions: {
    'N6:recognize': (ctx, f = ctx.facts) => (breadWanted(ctx) ? null : { vars: { place: L().words.place }, answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }) }, correct: f.n, say: pluralDucks }),
    // Which bag has one piece for each duck? Only the child picks a bag; the bags are not there otherwise.
    'N6:apply': (ctx, f = ctx.facts) => (breadWanted(ctx) ? null : {
      childOnly: true, answer: { kind: 'pick', ids: f.bags.map((_, i) => `bread-bag-${i}`) },
      correct: `bread-bag-${f.bags.indexOf(f.n)}`, say: () => L().thisBag, pointAt: (v) => v,
    }),
    // Counting along (docs/concept.md, "Counting by hand"): every tap anywhere is the next duck; counted to the end.
    'N4:do': (ctx) => (breadWanted(ctx) ? null : { answer: { kind: 'countAlong', ids: [...ctx.pond.ducks], countAloud: true }, check: (v) => v.counted === ctx.pond.ducks.length }),
  },
  async reveal(ctx, result) {
    const p = ctx.pond, f = ctx.facts;
    if (result?.type === 'N6:apply') {
      const i = f.bags.findIndex((_, j) => `bread-bag-${j}` === result.value);
      const k = i >= 0 ? f.bags[i] : f.bags[1];
      await guestSays(ctx, L().emptyBag);
      for (const [j] of f.bags.entries()) if (j !== i) ctx.stage.remove(`bread-bag-${j}`);
      await breadOnBoard(ctx, k, BAGS[Math.max(0, i)]);
      ctx.stage.remove(`bread-bag-${i}`);
      p.given = true;
      return;
    }
    if (result?.type === 'N4:do') {
      await pikoSays(ctx, L().ducks(f.n));
      await guestSays(ctx, L().putOutThen(f.n));
      await breadOnBoard(ctx, f.n);
      p.given = true;
      return;
    }
    // How many ducks: the number that was said is the number of pieces the guest puts out, whatever it was.
    // Asked among the friends too, so that a visit has one of the two questions (the flow of 10 December 2026).
    const v = said(result);
    if (typeof v === 'number') {
      await guestSays(ctx, L().putOutN(v));
      await breadOnBoard(ctx, v);
      p.given = true;
    }
  },
};

// One piece of bread for each duck. How many pieces do we need (the child's number goes on the board)? Or the
// child puts the bread out; or the guest puts some out first and says how many, or that it is enough. Then the
// child feeds the ducks, and the ending shows how it fits (handOut). When the child already gave the number
// (how many ducks, which bag, a duck landed), nothing more is asked here: the feeding shows it.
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
    // Piko says the rule, the guest tries first.
    await pikoSays(ctx, text(ctx, 'onePieceEach'));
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
    // A claim the child doubted: count together, and the guest puts it right.
    if (type === 'N5:check' && v === false) {
      await countTogether(ctx, [...p.board]);
      await pikoSays(ctx, L().pieces(p.board.length));
      if (p.board.length !== f.n) {
        await guestSays(ctx, L().mistake.miscounted);
        await guestSays(ctx, p.board.length < f.n ? L().getMore(f.n - p.board.length) : L().putBack(p.board.length - f.n));
        await breadOnBoard(ctx, f.n);
      }
    } else if (type === 'N8-same:check' && v === false) {
      await countTogether(ctx, p.ducks);
      await pikoSays(ctx, L().breadAndDucks(p.board.length, f.n));
      if (p.board.length < f.n) {
        await guestSays(ctx, L().mistake.guessed);
        await guestSays(ctx, L().getMore(f.n - p.board.length));
        await breadOnBoard(ctx, f.n);
      }
    } else if (['N5:check', 'N8-same:check'].includes(type) && v === true && !result.spec.correct) {
      // The child went along with a wrong claim: what the guest claimed happens, and the world shows it.
      p.mistake = type === 'N5:check' ? 'miscounted' : 'guessed';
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

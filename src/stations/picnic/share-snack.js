// Sharing fairly (station 4b of the flow of 10 December 2026, plans/grober-verlauf-stationen.md). Everybody
// should get the same number, and one piece is always left for the mole that lives here. So the tray never holds
// a number that shares out exactly among the three of us (4, 5, 7 or 8; content/model/states/picnic.js).
//
// The child's sub-task: sharing out onto the three plates by hand (N12). From 5: how many will be left for the
// mole when everybody gets the same (N17); the guest shares out and puts the child's number by the molehill.
// From 6: before sharing, count the full bowl (N21) or estimate it (N22). Piko brings it together: "Seven
// strawberries. Two, two, two. One is left for the mole." At the end the mole comes out of its hill and takes it.
//
// Nobody says the sharing was wrong: when the plates do not come out the same, it shows on the plates before
// the rest goes to the mole. The guest notices, everything goes back onto the tray, and the child shares again,
// with more help each time (plans/hauptaufgabe-stufen-konzept.md): 1. just again, 2. take turns, one each,
// 3. everybody has a plate, and Piko lays the first round (what was "Plates for everybody", 4a). If it still
// does not come out the same, the plates are counted together and the child evens them out (or the friends sort
// it out).
import { numberCards } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { T, text, plateId, guestSays, pikoSays, said, countTogether, sharing, fair, snackWords, fillTray, keepForLater, roundRobin, friendsShare,
  shareSpec, done, allBack, firstRound, evenSpec, sortOut, noticeUnfair, plateSays, toMole, shareResult, arrive, finish } from './picnic.js';

// Of 5, 10 and 20, the one nearest to n.
const PACK_SIZES = [5, 10, 20];
const about = (n) => PACK_SIZES.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));

const events = {};

// The child shares out what is on the tray; the guest helps with the rest when nothing happens for a while.
async function shareOut(ctx) {
  if (!done(ctx)) await ctx.stage.answer(shareSpec(ctx, 15000));
  if (!done(ctx)) {
    await guestSays(ctx, T(ctx).iHelp);
    await roundRobin(ctx);
  }
}

// The plates did not come out the same: the guest notices, all go back onto the tray, and the child shares
// again, with more help each time. Stops as soon as the plates are the same.
const HELP = ['again', 'takeTurns', 'firstRound'];
async function shareAgain(ctx) {
  for (const help of HELP) {
    if (fair(ctx)) return;
    await noticeUnfair(ctx);
    if (help !== 'again') await ctx.lookTogether();
    await pikoSays(ctx, text(ctx, 'allBack'));
    await allBack(ctx);
    if (help === 'takeTurns') await pikoSays(ctx, text(ctx, 'takeTurns'));
    if (help === 'firstRound') {
      for (const r of sharing(ctx)) ctx.stage.point?.(plateId(r));
      await pikoSays(ctx, text(ctx, 'eachPlate'));
      await pikoSays(ctx, text(ctx, 'firstRound'));
      await firstRound(ctx);
      if (!done(ctx)) await pikoSays(ctx, text(ctx, 'goOn'));
    }
    await shareOut(ctx);
  }
}

// The full bowl (from 6): before we share, how many have we got? Counted by hand, or estimated and then counted
// together. More than we share now go back into the box for later.
events['share-snack.bowl'] = {
  async show(ctx) {
    await fillTray(ctx);
    return { n: ctx.world.tray };
  },
  questions: {
    'N21:do': (ctx) => (ctx.facts.n < 10 ? null : {
      vars: { things: snackWords(ctx).things },
      answer: { kind: 'countAlong', ids: [...ctx.pic.tray], countAloud: true }, check: (v) => v.counted === ctx.facts.n,
    }),
    'N22:recognize': (ctx) => (ctx.facts.n < 10 ? null : {
      vars: { things: snackWords(ctx).things },
      answer: { kind: 'number', options: PACK_SIZES }, correct: about(ctx.facts.n), say: (v) => T(ctx).about(v),
    }),
  },
  async reveal(ctx, result) {
    const n = ctx.facts.n, kind = ctx.pic.kind;
    // Counted by the child: the count has just ended; Piko says the total.
    if (result?.type === 'N21:do') await pikoSays(ctx, T(ctx).pieces(n, kind));
    // Estimated: whatever the child said, we count together, and Piko says how close "about" is.
    if (result?.type === 'N22:recognize') {
      await countTogether(ctx, [...ctx.pic.tray]);
      await pikoSays(ctx, T(ctx).aboutIs(n, about(n)));
    }
    await keepForLater(ctx);
  },
};

// Everybody should get the same number. The child shares out by hand; or (from 5) the child says how many will
// be left for the mole, the guest shares out, one for you, one for me, and puts the child's number by the
// molehill, where it shows whether that fits.
events['share-snack.share'] = {
  async show(ctx) {
    await fillTray(ctx);
    await keepForLater(ctx);
    const w = ctx.world;
    return { n: w.share, each: w.each, rest: w.rest, shift: Math.floor(ctx.random() * 3) };
  },
  async prepare(ctx, type) {
    ctx.pic.sharedBy = type === 'N17:predict' ? 'friends' : 'child';
    // Nothing asked: the child shares out all the same, and a friend says so.
    if (!type) await pikoSays(ctx, text(ctx, 'youShare'));
  },
  questions: {
    'N12:do': (ctx) => ({ vars: { things: snackWords(ctx).things }, answer: shareSpec(ctx, undefined), check: () => fair(ctx) }),
    'N17:predict': (ctx, f = ctx.facts) => ({
      vars: { n: f.n, k: f.each, things: snackWords(ctx).things },
      answer: { kind: 'number', options: numberCards(f.rest, f.shift, { min: 0, max: 10 }) },
      correct: f.rest, say: (v) => T(ctx).forMole(v),
    }),
  },
  async reveal(ctx, result) {
    const p = ctx.pic, f = ctx.facts;
    if (p.sharedBy === 'friends') {
      await friendsShare(ctx);
      const rest = p.tray.length, v = said(result) ?? rest;
      // The guest puts the child's number by the molehill, from the tray.
      await guestSays(ctx, T(ctx).toMole(v));
      await toMole(ctx, v);
      if (v < rest) {
        // Still some on the tray: the guest notices, we count all that is left, and they go to the mole too.
        for (const id of p.tray) ctx.stage.point?.(id);
        await guestSays(ctx, T(ctx).stillOnTray(rest - v));
        await countTogether(ctx, [...p.mole, ...p.tray]);
        await pikoSays(ctx, T(ctx).forMole(rest));
      } else if (v > rest) {
        // The guest reaches for one more, and the tray is empty: we count what lies by the molehill.
        ctx.stage.point?.('tray');
        await guestSays(ctx, T(ctx).noMore);
        await countTogether(ctx, [...p.mole]);
        await pikoSays(ctx, T(ctx).forMole(rest));
      }
      await shareResult(ctx);
      return;
    }
    // The child shares by hand, also when nobody asked it as a question; the guest helps when nothing happens
    // for a while.
    if (result?.type !== 'N12:do') await shareOut(ctx);
    else if (!done(ctx)) {
      await guestSays(ctx, T(ctx).iHelp);
      await roundRobin(ctx);
    }
    await shareAgain(ctx);
    if (fair(ctx)) await guestSays(ctx, ctx.pick(T(ctx).thanks));
    else {
      // Still not the same after all the help: the guest notices, we count every plate together, and the child
      // evens it out by hand.
      // If nothing happens for a while, the friends sort it out (Eulentour 6d, einigen.*).
      await noticeUnfair(ctx);
      for (const r of sharing(ctx)) {
        await countTogether(ctx, [...p.plates[r]]);
        await pikoSays(ctx, plateSays(ctx, r, p.plates[r].length));
      }
      await pikoSays(ctx, text(ctx, 'evenOut'));
      await ctx.stage.answer(evenSpec(ctx, f.each, 15000));
      await sortOut(ctx);
    }
    await shareResult(ctx);
  },
};

export default {
  activity: 'share-snack',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  begin: (ctx) => arrive(ctx, { plates: true }),
  end: finish,
  events,
};

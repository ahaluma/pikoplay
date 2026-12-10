// Feeding the ducks (station 2a), as a ladder (plans/hauptaufgabe-stufen-konzept.md, content/model/main-tasks.js).
//
// The main task: every duck should get one piece of bread, and the child puts the bread on the board itself (or,
// about every second visit, the guest puts some out and asks whether it is enough). Then the ducks are fed, and the
// feeding shows how it fits. When it does not fit, the visit goes down as help, one level at a time:
//   1  the guest needs to know how many ducks there are; the child says the number, and the guest makes the bread
//      on the board come to that number
//   2  the guest is all mixed up; the child counts the ducks with Piko, and puts out what is missing
//   3  who has something, and who not? The child brings each waiting duck its piece, Piko counts along.
// The lowest level cannot go wrong. A child who starts lower (3: counting, 4 and 5: the number) starts the visit on
// that level, without a try before. At the end Piko says the result, the same sentence whatever happened.
//
// A short visit: arrive with one line, the board and the bag are just there, the maths, one closing line, leave.
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { PICTURES, BAG } from './scene.js';
import { L, text, tell, host, piko, guest, numberCards, ducksOnPond, guestSays, pikoSays, breadOnBoard, pluralDucks, said, arrive, leave, comeToBank, feeding, feed, hungry } from './ducks.js';
import { Word } from '../../play/visit.js';

const events = {};

// The guest's name as Piko calls it: "Pinguin", "Penguin".
const callGuest = (ctx) => { const n = ctx.name(guest(ctx)); return n.name ?? String(n).replace(/^the /, '').replace(/^./, (c) => c.toUpperCase()); };

// Bread from the bag onto the board, one piece per tap (or drag).
const putOutAnswer = (ctx) => ({ kind: 'putOut', from: 'bag', to: 'board', picture: PICTURES.bread(ctx.pond.shape), max: 10, onPut: (at) => breadOnBoard(ctx, ctx.pond.board.length + 1, at ?? BAG) });

// The ducks that have not eaten come to the bank and get what lies on the board. Returns whether it fits: no duck
// waits and no piece is left. The guest notices what does not fit (an observation, never a verdict).
async function feedRound(ctx) {
  const p = ctx.pond;
  if (!p.called) {
    p.called = true;
    await Promise.all([comeToBank(ctx), ctx.say(piko(ctx), text(ctx, 'feedNow'))]);
  } else await comeToBank(ctx);
  await feeding(ctx);
  const waiting = hungry(ctx).length, left = p.board.length;
  if (waiting) {
    for (const d of hungry(ctx)) ctx.stage.point?.(d);
    await guestSays(ctx, L().noticeWaiting(waiting));
  } else if (left) {
    await guestSays(ctx, L().noticeLeft(left));
  } else await tell(ctx, 'eaten', guest(ctx));
  return !waiting && !left;
}

// The bread given so far: eaten and still on the board.
const given = (ctx) => ctx.pond.fed.size + ctx.pond.board.length;

events['feed-ducks.feed'] = {
  ladder: true,
  async show(ctx) {
    await ducksOnPond(ctx, ctx.world.ducks);
    ctx.pond.fed.clear();
    ctx.pond.away.clear();
    const n = ctx.world.ducks;
    // The guest's try (about every second visit on the main task): right about half the time, otherwise one off.
    const right = ctx.guestRight();
    const off = n > 1 && ctx.random() < 0.5 ? -1 : 1;
    return { n, shift: Math.floor(ctx.random() * 3), right, bread: right ? n : n + off };
  },

  // Each level: on the way down, the guest says what it needs; a level the visit starts on says the problem first.
  async level(ctx, level, { type, first }) {
    const f = ctx.facts;
    if (level === 0) {
      if (type === 'N8-same:check') {
        await pikoSays(ctx, text(ctx, 'onePieceEach'));
        await pikoSays(ctx, L().askGuest(callGuest(ctx)));
        await guestSays(ctx, L().tryFirst);
        await breadOnBoard(ctx, f.bread);
        ctx.pond.mistake = f.right ? null : f.bread < f.n ? 'guessed' : 'miscounted';
        return;
      }
      // The question itself says the problem (one piece for every duck); the friend with the bag opens it.
      return tell(ctx, 'breadTime', host(ctx));
    }
    if (first) {
      // Starting on a lower level: the problem, and the guest who is to put the bread out needs to know first.
      await pikoSays(ctx, text(ctx, 'onePieceEach'));
      await pikoSays(ctx, L().askGuest(callGuest(ctx)));
      await guestSays(ctx, L().guestUnsure);
      return;
    }
    if (level === 1) return guestSays(ctx, L().hintHowMany);
    if (level === 2) return ctx.pond.doubted ? null : guestSays(ctx, L().hintCount);
    // The lowest level: only when a duck still waits; a piece too many is simply kept (reveal).
    if (!hungry(ctx).length) return;
    await guestSays(ctx, L().hintEach);
    await pikoSays(ctx, L().eachTogether);
  },

  questions: {
    'N8-same:apply': (ctx) => ({ vars: { n: ctx.facts.n }, answer: putOutAnswer(ctx), check: () => ctx.pond.board.length === ctx.facts.n }),
    // The guest claims and asks the child for help (src/play/visit.js).
    'N8-same:check': (ctx, f = ctx.facts) => ({ claim: text(ctx, 'claimEnough'), answer: { kind: 'yesno' }, correct: f.bread === f.n, say: (v) => L().right(v) }),
    // The guest needs the number; it asks (spec.who: not Piko).
    'N6:recognize': (ctx, f = ctx.facts) => ({ who: piko(ctx), vars: { place: L().words.place }, answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }) }, correct: f.n, say: pluralDucks }),
    // Counting together: every tap anywhere is the next duck, Piko counts along, and the count ends with the total.
    'N4:do': (ctx) => ({ answer: { kind: 'countAlong', ids: [...ctx.pond.ducks], countAloud: true }, check: (v) => v?.counted === ctx.facts.n }),
  },

  // Plays the answer out. true: solved; false: the next level down; a number: go on with that level.
  async reveal(ctx, result) {
    const p = ctx.pond, f = ctx.facts, level = ctx.level, v = said(result);
    if (level === 0 && result?.type === 'N8-same:check') {
      // A doubt: the player's character said so, Piko takes it up, and we count (level 2).
      if (v === false) { p.doubted = true; return 2; }
      const fits = await feedRound(ctx);
      if (!fits && p.mistake) await guestSays(ctx, L().mistake[p.mistake]);
      p.mistake = null;
      return fits;
    }
    if (level === 0) return feedRound(ctx);
    if (level === 1) {
      // The bread given comes to the child's number: the guest puts more out, or takes some back from the board.
      if (typeof v === 'number') {
        const diff = v - given(ctx);
        if (diff > 0) {
          await guestSays(ctx, ctx.task.start === 1 ? L().putOutN(diff) : L().addN(diff));
          await breadOnBoard(ctx, p.board.length + diff);
        } else if (diff < 0 && p.board.length) {
          const k = Math.min(-diff, p.board.length);
          await guestSays(ctx, L().takeN(k));
          await breadOnBoard(ctx, p.board.length - k);
        }
      }
      const fits = await feedRound(ctx);
      // Every duck has eaten and nothing is left, but more had eaten than the number said: the guest is mixed up
      // (level 2), because the number and the ducks do not agree.
      return fits && (v === f.n || typeof v !== 'number') ? true : false;
    }
    if (level === 2) {
      // The count ends with the total, and Piko says what we need.
      await pikoSays(ctx, L().ducks(f.n));
      await pikoSays(ctx, L().needN(f.n));
      const need = hungry(ctx).length;
      // Every duck has eaten already and nothing is left: the count was all that was missing.
      if (!need && !p.board.length) return true;
      if (p.board.length > need) {
        await guestSays(ctx, L().putBack(p.board.length - need));
        await breadOnBoard(ctx, need);
      } else if (ctx.task.start === 2 && !p.fed.size) {
        // Starting here: the guest puts out what was counted.
        await guestSays(ctx, L().putOutN(need));
        await breadOnBoard(ctx, need);
      } else if (p.board.length < need) {
        // The child puts out what is missing; the guest helps when nothing happens for a while.
        await guestSays(ctx, L().fetchMore);
        await ctx.stage.answer({ ...putOutAnswer(ctx), wait: 15000 });
        if (!p.board.length) {
          await guestSays(ctx, L().getMore(need));
          await breadOnBoard(ctx, need);
        }
      }
      return feedRound(ctx);
    }
    // The lowest level: what is too much is kept for later, and each waiting duck gets its piece, one by one, while
    // Piko counts the ducks along. It always ends with every duck fed.
    if (p.board.length > hungry(ctx).length) {
      await guestSays(ctx, L().keepIt);
      await breadOnBoard(ctx, hungry(ctx).length);
    }
    if (hungry(ctx).length) {
      await comeToBank(ctx);
      await breadOnBoard(ctx, hungry(ctx).length);
      const count = () => ctx.say(piko(ctx), `${Word(p.fed.size)}.`, { keep: true });
      await ctx.stage.answer({ kind: 'feed', wait: 15000, things: () => [...p.board], targets: () => hungry(ctx), onFeed: async (id, duck) => { if (await feed(ctx, duck, id)) await count(); }, until: () => !p.board.length || !hungry(ctx).length });
      for (const d of hungry(ctx)) { if (!p.board.length) await breadOnBoard(ctx, 1); if (await feed(ctx, d)) await count(); }
      await Promise.all(p.swimming.splice(0));
    }
    return true;
  },

  // A doubt about the guest's wrong try is the main task solved: checking it is one of its two views. The count
  // afterwards only shows it.
  solvedOn: (ctx, level) => (ctx.pond.doubted && !ctx.facts.right ? 0 : level),

  // Piko brings it together: the same sentence whatever happened. What lies on the board is kept.
  async solved(ctx) {
    const p = ctx.pond;
    if (p.board.length) {
      await guestSays(ctx, L().keepIt);
      await breadOnBoard(ctx, 0);
    }
    await pikoSays(ctx, L().result(p.ducks.length, 'pieces'));
  },
};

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

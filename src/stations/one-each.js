// The ladder of "one for each" (content/model/main-tasks.js, type 'one-each'; plans/hauptaufgabe-stufen-konzept.md),
// shared by every station where each one should get one thing: the ducks a piece of bread, us a pretzel, the sheep
// an apple piece, each child a mat or a cone, each place a plate.
//
// The main task: the child gets the things ready on a place apart from those who get them (the board, the bench,
// the tray), as many as are needed, and then everybody takes one (N8-same:apply). About every second visit on the
// main task the guest gets them ready first and asks whether it is enough, right about half the time
// (N8-same:check); a doubt goes straight to counting. Handing out shows how it fits. When it does not, the visit goes
// down as help, one level at a time:
//   1  the guest needs to know how many there are; the child says the number (N6:recognize), and the guest makes
//      what was given come to that number
//   2  the guest is all mixed up; the child counts with Piko (N4:do), Piko says what we need, and the child gets
//      what is missing
//   3  who has one, and who not? Each who waits gets theirs, one by one, while Piko counts along (not scored)
// The lowest level cannot go wrong. At the end Piko says the result, the same sentence whatever happened.
//
// A station gives the scene its world (an adapter, all functions of ctx):
//   setUp(ctx)          the situation appears; returns n, how many get one
//   ready(ctx)          how many things lie ready (on the board)
//   received(ctx)       how many have got one already
//   waiting(ctx)        the ids of those still waiting
//   recipients(ctx)     the ids counted at level 2, in counting order
//   setReady(ctx, k)    puts things ready or takes them back until k lie ready
//   putOut(ctx)         the answer spec for the child getting things ready ({ kind: 'putOut', … })
//   handOut(ctx)        everybody who waits takes one of those ready (the child may help)
//   oneEach(ctx, count) the lowest level: each who waits gets theirs; count() after each one
//   piko(ctx), guest(ctx), say(ctx, who, v)   who speaks, and a line said by them (a list is picked)
//   callGuest(ctx)      the guest's name as Piko calls it
//   line(ctx, key, ...args)                   the station's line (a function is called with args; age tables picked)
//   numberSay(n, ctx)   how a friend says the number ("Four ducks.", "Three of us.")
//   opening(ctx)        optional: before the child gets things ready (the bag is opened)
//   vars(ctx)           optional: values for the phrasings
//   done(ctx)           optional: after the result (the animals go back onto the meadow)
// The lines: problem, askGuest(name), guestUnsure, tryFirst, claimEnough, right(yes), noticeWaiting(k),
// noticeLeft(k), fits, mistake.{guessed,miscounted}, hintHowMany, hintCount, hintEach, eachTogether, total(n),
// needN(n), addN(k), takeN(k), putOutN(n), putBack(k), fetchMore, getMore(k), keepIt, result(n).
import { numberCards } from './story.js';
import { Word } from '../play/visit.js';

const pickOne = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);

export function oneEachScene(A) {
  const say = (ctx, who, key, ...args) => A.say(ctx, who, A.line(ctx, key, ...args));
  // The same, pointing (src/play/visit.js, ctx.say): at a thing, a list of things, or { name: id }.
  const sayAt = (ctx, who, at, key, ...args) => A.say(ctx, who, A.line(ctx, key, ...args), { at });
  const piko = (ctx, key, ...args) => say(ctx, A.piko(ctx), key, ...args);
  const guest = (ctx, key, ...args) => say(ctx, A.guest(ctx), key, ...args);

  // Everybody who waits takes one; whether it fits: nobody waits and nothing is left. The guest notices what does
  // not fit (an observation, never a verdict).
  async function round(ctx) {
    await A.handOut(ctx);
    const waiting = A.waiting(ctx).length, left = A.ready(ctx);
    if (waiting) {
      const w = A.waiting(ctx);
      await sayAt(ctx, A.guest(ctx), w.length === 1 ? w[0] : w, 'noticeWaiting', waiting);
    } else if (left) await guest(ctx, 'noticeLeft', left);
    else await guest(ctx, 'fits');
    return !waiting && !left;
  }
  const given = (ctx) => A.received(ctx) + A.ready(ctx);

  return {
    ladder: true,
    async show(ctx) {
      const n = await A.setUp(ctx);
      ctx.oneEach = { doubted: false, mistake: null };
      // The guest's try: right about half the time, otherwise one off.
      const right = ctx.guestRight();
      const off = n > 1 && ctx.random() < 0.5 ? -1 : 1;
      return { n, shift: Math.floor(ctx.random() * 3), right, ready: right ? n : n + off };
    },

    // On the way down, the guest says what it needs; a level the visit starts on says the problem first.
    async level(ctx, level, { type, first }) {
      const f = ctx.facts, o = ctx.oneEach;
      if (level === 0) {
        if (type === 'N8-same:check') {
          await piko(ctx, 'problem');
          await piko(ctx, 'askGuest', A.callGuest(ctx));
          await guest(ctx, 'tryFirst');
          await A.setReady(ctx, f.ready);
          o.mistake = f.right ? null : f.ready < f.n ? 'guessed' : 'miscounted';
          return;
        }
        // The question itself says the problem.
        return A.opening?.(ctx);
      }
      if (first) {
        // Starting on a lower level: the problem, and the guest who is to get things ready needs to know first.
        await piko(ctx, 'problem');
        await piko(ctx, 'askGuest', A.callGuest(ctx));
        await guest(ctx, 'guestUnsure');
        return;
      }
      if (level === 1) return guest(ctx, 'hintHowMany');
      if (level === 2) return o.doubted ? null : guest(ctx, 'hintCount');
      // The lowest level: only when somebody still waits; something too many is simply kept (reveal).
      if (!A.waiting(ctx).length) return;
      await guest(ctx, 'hintEach');
      // "One for this one, one for that one": the first two that wait.
      const w = A.waiting(ctx);
      await sayAt(ctx, A.piko(ctx), { a: w[0], b: w[1] }, 'eachTogether');
    },

    questions: {
      'N8-same:apply': (ctx) => ({ vars: { n: ctx.facts.n, ...A.vars?.(ctx) }, answer: A.putOut(ctx), check: () => A.ready(ctx) === ctx.facts.n }),
      // The guest claims and asks the child for help (src/play/visit.js).
      'N8-same:check': (ctx, f = ctx.facts) => ({ vars: A.vars?.(ctx), claim: pickOne(ctx, A.line(ctx, 'claimEnough')), answer: { kind: 'yesno' }, correct: f.ready === f.n, say: (v) => A.line(ctx, 'right', v) }),
      // The guest needs the number; it asks (spec.who: not Piko).
      'N6:recognize': (ctx, f = ctx.facts) => ({ who: A.piko(ctx), vars: A.vars?.(ctx), answer: { kind: 'number', options: A.cards?.(ctx, f) ?? numberCards(f.n, f.shift, { min: 1 }) }, correct: f.n, say: (n) => A.numberSay(n, ctx) }),
      // Counting together: every tap anywhere is the next one, Piko counts along, the count ends with the total.
      'N4:do': (ctx) => ({ vars: A.vars?.(ctx), answer: { kind: 'countAlong', ids: [...A.recipients(ctx)], countAloud: true }, check: (v) => v?.counted === ctx.facts.n }),
    },

    // Plays the answer out. true: solved; false: the next level down; a number: go on with that level.
    async reveal(ctx, result) {
      const f = ctx.facts, o = ctx.oneEach, level = ctx.level, v = result && !result.none ? result.value : null;
      if (level === 0 && result?.type === 'N8-same:check') {
        // A doubt: the player's character said so, Piko takes it up, and we count (level 2).
        if (v === false) { o.doubted = true; return 2; }
        const fits = await round(ctx);
        if (!fits && o.mistake) await A.say(ctx, A.guest(ctx), A.line(ctx, 'mistake')[o.mistake]);
        return fits;
      }
      if (level === 0) return round(ctx);
      if (level === 1) {
        // What was given comes to the child's number: the guest gets more ready, or takes some back.
        if (typeof v === 'number') {
          const diff = v - given(ctx);
          if (diff > 0) {
            await guest(ctx, ctx.task.start === 1 ? 'putOutN' : 'addN', diff);
            await A.setReady(ctx, A.ready(ctx) + diff);
          } else if (diff < 0 && A.ready(ctx)) {
            const k = Math.min(-diff, A.ready(ctx));
            await guest(ctx, 'takeN', k);
            await A.setReady(ctx, A.ready(ctx) - k);
          }
        }
        const fits = await round(ctx);
        // Everybody has one and nothing is left, but more got one than the number said: the guest is mixed up
        // (level 2), because the number and what it sees do not agree.
        return fits && (typeof v !== 'number' || v === f.n);
      }
      if (level === 2) {
        // The count ends with the total, and Piko says what we need.
        await piko(ctx, 'total', f.n);
        await piko(ctx, 'needN', f.n);
        const need = A.waiting(ctx).length;
        // Everybody has one already and nothing is left: the count was all that was missing.
        if (!need && !A.ready(ctx)) return true;
        if (A.ready(ctx) > need) {
          await guest(ctx, 'putBack', A.ready(ctx) - need);
          await A.setReady(ctx, need);
        } else if (ctx.task.start === 2 && !A.received(ctx)) {
          // Starting here: the guest gets ready what was counted.
          await guest(ctx, 'putOutN', need);
          await A.setReady(ctx, need);
        } else if (A.ready(ctx) < need) {
          // The child gets what is missing; the guest helps when nothing happens for a while.
          await guest(ctx, 'fetchMore');
          await ctx.stage.answer({ ...A.putOut(ctx), wait: 15000 });
          if (!A.ready(ctx)) {
            await guest(ctx, 'getMore', need);
            await A.setReady(ctx, need);
          }
        }
        return round(ctx);
      }
      // The lowest level: what is too much is kept for later, and each who waits gets theirs, one by one, while
      // Piko counts along. It always ends with everybody served.
      const waiting = A.waiting(ctx).length;
      if (A.ready(ctx) > waiting) {
        await guest(ctx, 'keepIt');
        await A.setReady(ctx, waiting);
      }
      if (waiting) {
        let k = A.received(ctx);
        await A.oneEach(ctx, () => { k += 1; return ctx.say(A.piko(ctx), `${Word(k)}.`, { keep: true }); });
      }
      return true;
    },

    // A doubt about the guest's wrong try is the main task solved: checking it is one of its two views. The count
    // afterwards only shows it.
    solvedOn: (ctx, level) => (ctx.oneEach.doubted && !ctx.facts.right ? 0 : level),

    // Piko brings it together: the same sentence whatever happened. What is left ready is kept.
    async solved(ctx) {
      if (A.ready(ctx)) {
        await guest(ctx, 'keepIt');
        await A.setReady(ctx, 0);
      }
      await piko(ctx, 'result', ctx.facts.n);
      await A.done?.(ctx);
    },
  };
}

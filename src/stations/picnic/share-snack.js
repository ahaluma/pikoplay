// Sharing the snack (content/model/activities.js): the picnic from Eulentour PK, kept small
// (docs/station-plans.md). The friends find a spot, spread the blanket and unpack. Whoever's turn it is
// brought the snack; it goes on the tray. How many are there? The child shares them out onto the plates by
// hand, and the friends talk about how it came out: who has more, do we all have the same number, what happens
// with one more, and is a spread-out plate more? Then everybody eats, the napkins go into the bin, and we tidy up.
//
// Piko as teacher (decided 9 December 2026, plans/picnic-teacher-report.md): every question is a practical
// problem that is tried out in the world. On the tray every piece goes into a paper case the guest brought: the
// child's number is how many cases the guest takes, and the tray shows how it fits. The child shares by hand and
// evens it out by hand when it did not come out the same; what is left over goes back into the box, as many as
// the child says. Piko asks, takes up the answer without a verdict, invites the child to count together and says
// the result after every answer ("Five strawberries, five cases."). The guest fetches, tries first, notices what
// does not fit, and makes every claim (right about half the time, ctx.guestRight()): we all have the same (it
// may forget Piko), and spreading out its pieces made more. Before we eat, the guest may eat one too early and a
// sparrow comes: whoever has more gives it a piece. We eat together, one bite at a time, so fewer shows.
import { linesFor, fillLine, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { STAND, OFF, BLANKET, TRAY, BOX, BIN, PLATE, NAPKIN, SNACKS, PICTURES, SIZE, CASES, PACKS, SPARROW, SPARROW_SKY, trayPlace, platePlace, spreadPlace, besideBox } from './scene.js';
import { packUp, takeOut, putIn } from './packs.js';
import { TEACHER, PARTNER } from '../../core/cast.js';

const L = () => linesFor(LINES);
const MOVE = 320;

// The snack's words in the language that holds: { snacks, Snacks } for the story lines, things for questions.
const SNACK_WORDS = (ctx) => L().snack[ctx.pic.kind];
const GENDER = (ctx) => L().gender(ctx.pic.kind);
const snackWords = (ctx) => {
  const w = SNACK_WORDS(ctx);
  return { snacks: w.plural, Snacks: w.plural.charAt(0).toUpperCase() + w.plural.slice(1), things: w.plural };
};
const names = (ctx, more = {}) => ({ ...snackWords(ctx), ...GENDER(ctx), ...more });
// The lines with today's snack filled in: T(ctx).forYou, T(ctx).leftOver(2).
const T = (ctx) => {
  const f = (t) => (typeof t === 'string' ? fillLine(ctx, t, names(ctx)) : t);
  return new Proxy(L(), { get: (o, k) => { const v = o[k]; return typeof v === 'function' ? (...a) => f(v(...a)) : Array.isArray(v) ? v.map(f) : f(v); } });
};
const text = (ctx, key, vars) => storyText(ctx, LINES, key, names(ctx, vars));
const tell = (ctx, key, who = null, vars = {}) => (who ? ctx.say(who, text(ctx, key, vars)) : ctx.anyone(text(ctx, key, vars)));
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars: names(ctx, vars) });

// ---------- Who does what (docs/concept.md, "Who says what")

// Piko asks, takes up, invites to count, counts along and says the result. The guest fetches, tries first,
// notices what does not fit. Without one of them (never at the picnic), another friend.
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend());
// The guest notices something or speaks of itself: the sentence stays with the guest.
const guestSays = (ctx, t) => ctx.say(guest(ctx), t, { keep: true });
const pikoSays = (ctx, t) => ctx.say(piko(ctx), t, { keep: true });
const pickLine = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);

// The child counts, Piko counts along (every tap anywhere is the next one); the script says the total next.
async function countTogether(ctx, ids) {
  ctx.byHand = true;
  if (!ctx.checker || !ctx.roles.includes(ctx.checker)) ctx.checker = piko(ctx);
  await ctx.count(piko(ctx), ids);
}

const plateId = (role) => `plate:${role}`;
const sharing = (ctx) => ctx.roles.filter((r) => PLATE[r]);
const counts = (ctx) => Object.fromEntries(sharing(ctx).map((r) => [r, ctx.pic.plates[r].length]));
const fair = (ctx) => new Set(Object.values(counts(ctx))).size === 1;
const cards = (ctx, n, min = 1) => numberCards(n, ctx.facts.shift ?? 1, { min, max: 20 });
const newId = (ctx) => `snack-${(ctx.pic.next += 1)}`;

// ---------- Moving the snack

// A piece from the box onto the tray, into the next free place.
async function toTray(ctx) {
  const id = newId(ctx);
  await ctx.stage.add(id, PICTURES.snack(ctx.pic.kind), BOX, { size: SIZE.snack, layer: 'front' });
  await ctx.stage.move(id, trayPlace(ctx.pic.tray.length), MOVE);
  ctx.pic.tray.push(id);
}

// The last pieces on the tray go back into the box.
async function backToBox(ctx, n) {
  for (let i = 0; i < n && ctx.pic.tray.length; i++) {
    const id = ctx.pic.tray.pop();
    await ctx.stage.move(id, BOX, MOVE);
    ctx.stage.remove(id);
  }
}

// Lays out a plate again: the pieces close together from the left, or spread out over the plate.
async function layPlate(ctx, role, spread = false) {
  const ids = ctx.pic.plates[role];
  await Promise.all(ids.map((id, i) => ctx.stage.move(id, spread ? spreadPlace(role, i) : platePlace(role, i), MOVE)));
}

// A piece goes onto a plate: from the tray (the child's piece, or the last one), from the box, or from
// another plate.
async function give(ctx, role, { piece = null, from = 'tray' } = {}) {
  const p = ctx.pic;
  let id;
  if (from === 'box') {
    id = newId(ctx);
    await ctx.stage.add(id, PICTURES.snack(p.kind, p.cased, p.next), BOX, { size: SIZE.snack, layer: 'front' });
  } else {
    const list = from === 'tray' ? p.tray : p.plates[from];
    if (!list.length) return false;
    id = list.includes(piece) ? piece : list.at(-1);
    list.splice(list.indexOf(id), 1);
  }
  p.plates[role].push(id);
  await ctx.stage.move(id, platePlace(role, p.plates[role].length - 1), MOVE);
  if (from === 'tray') await Promise.all(p.tray.map((t, i) => ctx.stage.move(t, trayPlace(i), 200)));
  else if (from !== 'box') await layPlate(ctx, from);
  return true;
}

// One for you, one for me: the friends share out what is on the tray, round by round, as long as everybody
// can still get one.
async function roundRobin(ctx) {
  const who = sharing(ctx);
  while (ctx.pic.tray.length >= who.length) for (const r of who) await give(ctx, r);
}

// The child shares out by hand: drags a piece onto a plate, or taps a piece and then a plate, or just taps a
// plate (docs/concept.md, "Moving things"). It is over when the tray is empty, or when everybody has the same
// number and there is not enough left for another round.
const shareSpec = (ctx, wait) => ({
  kind: 'feed', wait,
  things: () => [...ctx.pic.tray],
  targets: () => sharing(ctx).map(plateId),
  onFeed: (piece, plate) => give(ctx, plate.slice('plate:'.length), { piece }),
  until: () => done(ctx),
});
const done = (ctx) => !ctx.pic.tray.length || (fair(ctx) && ctx.pic.tray.length < sharing(ctx).length && Object.values(counts(ctx))[0] > 0);

// The friends sort it out (Eulentour 6d, einigen.*): whoever has two more gives one over; then whoever has
// one more puts it back on the tray, so everybody has the same number. Nobody says the sharing was wrong.
async function sortOut(ctx) {
  for (let guard = 0; guard < 12; guard++) {
    const c = counts(ctx), rs = Object.keys(c);
    const most = rs.reduce((a, b) => (c[b] > c[a] ? b : a)), least = rs.reduce((a, b) => (c[b] < c[a] ? b : a));
    if (c[most] - c[least] < 1) return;
    if (c[most] - c[least] >= 2) {
      // The player's character only asks: when it has the most, the one with the fewest asks for one. The
      // first two passes are talked about; after that it is clear what happens.
      if (guard < 2) {
        if (most === 'player') await ctx.say(least, ctx.pick(T(ctx).canIHaveOne));
        else await ctx.say(most, least === 'player' ? T(ctx).forYou : T(ctx).forName(ctx.name(least)));
      }
      await give(ctx, least, { from: most });
      continue;
    }
    // One more than the others: those back on the tray.
    const low = c[least], extra = rs.filter((r) => c[r] > low), short = rs.filter((r) => c[r] === low);
    // Enough on the tray for those with one fewer: they get one each, and nothing goes back.
    if (ctx.pic.tray.length >= short.length) {
      for (const r of short) await give(ctx, r);
      continue;
    }
    await ctx.anyone(text(ctx, extra.length > 1 ? 'putBackMany' : 'putBack', { k: low }));
    for (const r of extra) {
      const id = ctx.pic.plates[r].pop();
      ctx.pic.tray.push(id);
      await ctx.stage.move(id, trayPlace(ctx.pic.tray.length - 1), MOVE);
    }
  }
}

// ---------- The paper cases (plans/picnic-teacher-report.md, A1)

const PACK_SIZES = [5, 10, 20];
const packId = (k) => `case-pack:${k}`;

// The guest takes a thing out of its backpack and lays it at `at`.
async function fromGuest(ctx, id, picture, at, size) {
  await ctx.stage.add(id, picture, at, { size, layer: 'things' });
  ctx.stage.show(id, false);
  await takeOut(ctx, id, guest(ctx), at);
}

// The guest slips a case under the first k pieces on the tray (those without one yet); cases beyond the pieces
// lie empty on the next places. from: where the cases come from (the stack, or a pack).
async function casesOnTray(ctx, k, from = CASES) {
  const p = ctx.pic, n = p.tray.length;
  for (const [i, id] of p.tray.slice(0, Math.min(k, n)).entries()) {
    if (p.inCase.has(id)) continue;
    p.inCase.add(id);
    ctx.stage.change(id, PICTURES.snack(p.kind, true, i));
    await ctx.stage.wait(120);
  }
  for (let j = p.empty.length; j < k - n; j++) {
    const id = `case-${j}`;
    await ctx.stage.add(id, PICTURES.paperCase(n + j), from, { size: SIZE.paperCase, layer: 'front' });
    await ctx.stage.move(id, trayPlace(n + j), MOVE);
    p.empty.push(id);
  }
}

// The empty cases go back where they came from.
async function emptyBack(ctx, to = CASES) {
  for (const id of ctx.pic.empty.splice(0)) {
    await ctx.stage.move(id, to, 240);
    ctx.stage.remove(id);
  }
}

// ---------- The events

const events = {};

// The snack goes on the tray. Every piece goes into a paper case the guest brought, so we need to know how many
// there are: the child's number (or the count, or the pack the child's estimate opens) is how many cases the
// guest takes, and the tray shows how it fits.
events['share-snack.tray'] = {
  async show(ctx) {
    const n = ctx.world.tray;
    ctx.stage.change('box', PICTURES.boxOpen());
    await tell(ctx, 'onTray', ctx.pic.speaker);
    for (let i = 0; i < n; i++) await toTray(ctx);
    if (n >= 10) await tell(ctx, 'soMany');
    return { n, shift: Math.floor(ctx.random() * 3) };
  },
  // Why we need to know (the question never comes from nowhere): the guest brought paper cases, one for every
  // piece; for estimating, three packs of about five, ten and twenty.
  async prepare(ctx, type) {
    if (type === 'N22:recognize') {
      await guestSays(ctx, text(ctx, 'packsBrought'));
      for (const [i, k] of PACK_SIZES.entries()) await fromGuest(ctx, packId(k), PICTURES.casePack(k), PACKS[i], SIZE.casePack);
      ctx.pic.packs = true;
      return;
    }
    await fromGuest(ctx, 'case-stack', PICTURES.caseStack(), CASES, SIZE.caseStack);
    await guestSays(ctx, text(ctx, 'casesBrought'));
  },
  questions: {
    'N6:recognize': (ctx) => (ctx.facts.n > 10 ? null : {
      vars: { place: T(ctx).words.onTray, things: snackWords(ctx).things },
      answer: { kind: 'number', options: cards(ctx, ctx.facts.n) }, correct: ctx.facts.n, say: (v) => T(ctx).pieces(v, ctx.pic.kind),
    }),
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
    const p = ctx.pic, n = ctx.facts.n, type = result?.type;
    const v = result?.mine && typeof result.value === 'number' ? result.value : null;
    const estimate = Boolean(p.packs);
    // Counted by the child: the count has just ended; Piko says the total.
    if (type === 'N21:do') await pikoSays(ctx, T(ctx).pieces(n, p.kind));
    // How many cases the guest takes: the child's number, the pack the child's estimate names, or (nothing
    // asked of the child) as many as there are.
    const k = estimate ? v ?? about(n) : v ?? n;
    const from = estimate ? PACKS[PACK_SIZES.indexOf(k)] : CASES;
    if (estimate) {
      await guestSays(ctx, T(ctx).openPack(k));
      for (const other of PACK_SIZES) if (other !== k) await putIn(ctx, packId(other), guest(ctx));
    } else await guestSays(ctx, T(ctx).casesOn(k));
    await casesOnTray(ctx, k, from);
    let counted = false;
    const countTray = async () => {
      await countTogether(ctx, [...p.tray]);
      await pikoSays(ctx, estimate ? T(ctx).aboutIs(n, about(n)) : T(ctx).pieces(n, p.kind));
      counted = true;
    };
    if (k < n) {
      // A piece without a case: the guest notices, we count together, the guest takes the missing ones.
      for (const id of p.tray.filter((t) => !p.inCase.has(t))) ctx.stage.point?.(id);
      await guestSays(ctx, T(ctx).noCase(n - k));
      await countTray();
      await guestSays(ctx, T(ctx).moreCases(n - k));
      await casesOnTray(ctx, n, from);
    } else if (k > n) {
      // An empty case: the guest notices, we count together, the empty ones go back.
      for (const id of p.empty) ctx.stage.point?.(id);
      await guestSays(ctx, T(ctx).emptyCase(k - n));
      await countTray();
      await guestSays(ctx, T(ctx).casesBack(k - n, estimate));
      await emptyBack(ctx, from);
    }
    // Estimating always ends with the count: how close "about" was.
    if (estimate && !counted) await countTray();
    await pikoSays(ctx, T(ctx).casesResult(n, p.kind));
    p.cased = true;
    if (estimate) await putIn(ctx, packId(k), guest(ctx));
    else await putIn(ctx, 'case-stack', guest(ctx));
    // More than everybody gets: the rest stays in the box for later.
    const extra = n - ctx.world.share;
    if (extra > 0) {
      await tell(ctx, 'keepForLater', ctx.pic.bringer === 'player' ? null : ctx.pic.bringer, { k: extra });
      await backToBox(ctx, extra);
    }
  },
};

// Of 5, 10 and 20, the one nearest to n.
const about = (n) => [5, 10, 20].reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));

// ---------- Sharing (plans/picnic-teacher-report.md, A2)

// A piece goes from a plate back onto the tray, into the next free place.
async function backOnTray(ctx, from, piece) {
  const list = ctx.pic.plates[from];
  const id = list.includes(piece) ? piece : list.at(-1);
  list.splice(list.indexOf(id), 1);
  ctx.pic.tray.push(id);
  await ctx.stage.move(id, trayPlace(ctx.pic.tray.length - 1), MOVE);
  await layPlate(ctx, from);
}

// Whose plate (or the tray) a piece lies on.
const ownerOf = (ctx, id) => (ctx.pic.tray.includes(id) ? 'tray' : sharing(ctx).find((r) => ctx.pic.plates[r].includes(id)));

// The child evens the plates out by hand: a piece from a plate with more goes to a plate with fewer (or from the
// tray to a plate with fewer, or back onto the tray when nobody has fewer). Over when every plate has `even`.
const evenSpec = (ctx, even, wait) => ({
  kind: 'feed', wait,
  things: () => {
    const c = counts(ctx), short = sharing(ctx).some((r) => c[r] < even);
    return [...sharing(ctx).filter((r) => c[r] > even).flatMap((r) => ctx.pic.plates[r]), ...(short ? ctx.pic.tray : [])];
  },
  targets: () => {
    const c = counts(ctx), short = sharing(ctx).filter((r) => c[r] < even);
    return short.length ? short.map(plateId) : ['tray'];
  },
  onFeed: (piece, target) => {
    const from = ownerOf(ctx, piece);
    if (!from) return false;
    if (target === 'tray') return from === 'tray' ? false : backOnTray(ctx, from, piece);
    return give(ctx, target.slice('plate:'.length), { piece, from });
  },
  until: () => sharing(ctx).every((r) => counts(ctx)[r] === even),
});

// The plates did not come out the same: the guest notices it (about itself, or about who has fewer).
async function noticeUnfair(ctx) {
  const c = counts(ctx), rs = sharing(ctx);
  const low = Math.min(...rs.map((r) => c[r])), high = Math.max(...rs.map((r) => c[r]));
  const poor = rs.includes(PARTNER) && c[PARTNER] === low ? PARTNER : rs.find((r) => c[r] === low);
  const rich = rs.includes('player') && c.player === high ? 'player' : rs.find((r) => c[r] === high);
  for (const r of [poor, rich]) ctx.stage.point?.(plateId(r));
  if (poor === guest(ctx)) await guestSays(ctx, T(ctx).moreThanMe(rich === 'player' ? null : ctx.name(rich)));
  else await guestSays(ctx, T(ctx).fewerThan(poor === 'player' ? null : ctx.name(poor)));
}

// What is on a plate, after counting it: "You have three.", "I have one.", "Pip has two."
const plateSays = (ctx, r, n) => (n === 0 ? T(ctx).hasNone(r === 'player' ? null : r === piko(ctx) ? 'me' : ctx.name(r)) : r === 'player' ? T(ctx).youHave(n) : r === piko(ctx) ? T(ctx).iHave(n) : T(ctx).hasN(ctx.name(r), n));

// The result after the sharing, the same sentence whatever happened: "Everybody has two. One is left over."
async function shareResult(ctx) {
  const k = Object.values(counts(ctx))[0] ?? 0, left = ctx.pic.tray.length;
  const each = text(ctx, 'eachHas', { k });
  await pikoSays(ctx, left ? `${each} ${T(ctx).leftOver(left)}` : each);
}

// Everybody should get the same number. The child shares them out by hand; or the guest shares them out, one
// for you, one for me, and what is left over goes back into the box: the child says how many, and that many go
// next to the box, where we can count them.
events['share-snack.share'] = {
  async show(ctx) {
    const w = ctx.world;
    return { each: w.each, rest: w.rest, share: w.share, coin: ctx.random(), shift: Math.floor(ctx.random() * 2) };
  },
  async prepare(ctx, type) {
    const f = ctx.facts;
    const friends = type === 'N12:apply' || (type === null && f.rest > 0 && f.coin < 0.5);
    ctx.pic.sharedBy = friends ? 'friends' : 'child';
    if (friends) {
      // The guest tries first: it shares out round and round.
      await guestSays(ctx, ctx.pick(T(ctx).iShare));
      await roundRobin(ctx);
      if (type === 'N12:apply') await pikoSays(ctx, text(ctx, 'restToBox'));
      else await ctx.anyone(text(ctx, 'eachHas', { k: f.each }));
      return;
    }
    // The child shares out. Asked as a question, the question says so; otherwise a friend does (Eulentour
    // verteilen.*).
    await tell(ctx, 'hungry');
    if (type !== 'N12:do') await talk(ctx, 'youShare');
  },
  questions: {
    'N12:do': (ctx) => (ctx.pic.sharedBy === 'friends' ? null
      : { vars: { things: snackWords(ctx).things }, answer: shareSpec(ctx, undefined), check: () => fair(ctx) }),
    // Before anybody shares, both are possible; afterwards only the one that fits how it was shared.
    'N12:apply': (ctx) => (ctx.pic.sharedBy === 'child' ? null : {
      vars: { k: ctx.facts.each, things: snackWords(ctx).things },
      answer: { kind: 'number', options: numberCards(ctx.facts.rest, ctx.facts.shift, { min: 0, max: 20 }) },
      correct: ctx.facts.rest, say: (v) => T(ctx).leftOver(v),
    }),
  },
  async reveal(ctx, result) {
    const p = ctx.pic;
    if (p.sharedBy === 'friends') {
      // Nothing asked: what is left stays on the tray and goes along at the end.
      if (!result) return;
      const rest = p.tray.length;
      const v = result.mine && typeof result.value === 'number' ? result.value : rest;
      // The guest puts the child's number next to the box, from the tray.
      await guestSays(ctx, T(ctx).besideBox(v));
      const beside = [];
      const toBeside = async (k) => {
        for (let i = 0; i < k && p.tray.length; i++) {
          const id = p.tray.pop();
          beside.push(id);
          await ctx.stage.move(id, besideBox(beside.length - 1), MOVE);
        }
      };
      await toBeside(v);
      if (v < rest) {
        // Still some on the tray: the guest notices, we count all that is left, and they go next to the box too.
        for (const id of p.tray) ctx.stage.point?.(id);
        await guestSays(ctx, T(ctx).stillOnTray(rest - v));
        await countTogether(ctx, [...beside, ...p.tray]);
        await pikoSays(ctx, T(ctx).leftOver(rest));
        await toBeside(rest - v);
      } else if (v > rest) {
        // The guest reaches for one more, and the tray is empty.
        ctx.stage.point?.('tray');
        await guestSays(ctx, T(ctx).noMore);
        await countTogether(ctx, beside);
        await pikoSays(ctx, T(ctx).leftOver(rest));
      }
      if (beside.length) {
        await guestSays(ctx, pickLine(ctx, T(ctx).intoBox));
        for (const id of beside) { await ctx.stage.move(id, BOX, MOVE); ctx.stage.remove(id); }
      }
      await shareResult(ctx);
      return;
    }
    // The child shares by hand, also when nobody asked it as a question; the guest helps when nothing happens
    // for a while.
    if (result?.type !== 'N12:do' && !done(ctx)) await ctx.stage.answer(shareSpec(ctx, 15000));
    if (!done(ctx)) {
      await guestSays(ctx, ctx.pick(T(ctx).iHelp));
      await roundRobin(ctx);
    }
    if (fair(ctx)) await guestSays(ctx, ctx.pick(T(ctx).thanks));
    else {
      // Not the same: the guest notices, we count every plate together, and the child evens it out by hand.
      // If nothing happens for a while, the friends sort it out (Eulentour 6d, einigen.*).
      await noticeUnfair(ctx);
      for (const r of sharing(ctx)) {
        await countTogether(ctx, [...p.plates[r]]);
        await pikoSays(ctx, plateSays(ctx, r, p.plates[r].length));
      }
      const total = sharing(ctx).reduce((n, r) => n + p.plates[r].length, p.tray.length);
      const even = Math.floor(total / sharing(ctx).length);
      await pikoSays(ctx, pickLine(ctx, text(ctx, 'evenOut')));
      await ctx.stage.answer(evenSpec(ctx, even, 15000));
      await sortOut(ctx);
    }
    // What everybody has now, as the plates show it (not what was planned), and what is left over.
    await shareResult(ctx);
  },
};

// ---------- One more, comparing, spreading out (plans/picnic-teacher-report.md, A3 to A5)

// A piece leaves a plate: it goes back into the box, or (to: a place) is taken there, and goes.
async function offPlate(ctx, role, to = BOX) {
  const id = ctx.pic.plates[role].pop();
  if (!id) return;
  await ctx.stage.move(id, to, MOVE);
  ctx.stage.remove(id);
  await layPlate(ctx, role);
}

// Makes a plate hold k: more from the box, or the extra back into the box.
async function plateTo(ctx, role, k) {
  while (ctx.pic.plates[role].length < k) await give(ctx, role, { from: 'box' });
  while (ctx.pic.plates[role].length > k) await offPlate(ctx, role);
}

// We eat together, one bite at a time: a piece leaves every plate that still has one, all at once. Stops when
// one plate is empty while others still have some (and returns that plate's role), or when all are empty.
async function eatTogether(ctx) {
  const p = ctx.pic;
  p.eaten = true;
  for (let guard = 0; guard < 12; guard++) {
    const full = sharing(ctx).filter((r) => p.plates[r].length);
    if (!full.length) return null;
    const empty = sharing(ctx).find((r) => !p.plates[r].length);
    if (empty) return empty;
    for (const r of full) ctx.stage.remove(p.plates[r].pop());
    await ctx.stage.wait(400);
  }
  return null;
}

// Somebody gives the child one more: the guest takes its own first, because it wants just as many as the child
// will have. The child's prediction is how many the guest takes for itself and for Piko; then the child gets
// its one, and the plates side by side show how it fits.
events['share-snack.one-more'] = {
  async show(ctx) {
    const n = ctx.pic.plates.player.length;
    await guestSays(ctx, ctx.pick(T(ctx).oneMoreAll));
    return { giver: guest(ctx), n, total: n + 1, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    // Only the child is asked (childOnly): "you" is the child.
    'N9-more:predict': (ctx) => ({
      childOnly: true, who: ctx.facts.giver, vars: { n: ctx.facts.n, things: snackWords(ctx).things },
      answer: { kind: 'number', options: cards(ctx, ctx.facts.total) }, correct: ctx.facts.total, say: (v) => T(ctx).thenIHave(v),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, others = sharing(ctx).filter((r) => r !== 'player');
    const v = result?.mine && typeof result.value === 'number' ? result.value : f.total;
    // The guest and Piko take as many as the child said, then the child gets its one.
    await guestSays(ctx, T(ctx).fillTo(v, ctx.name(piko(ctx))));
    for (const r of others) await plateTo(ctx, r, v);
    await guestSays(ctx, T(ctx).forYou);
    await give(ctx, 'player', { from: 'box' });
    if (v !== f.total) {
      // Not the same: the guest notices, we count the child's plate together, and the guest and Piko put right.
      for (const r of sharing(ctx)) ctx.stage.point?.(plateId(r));
      await guestSays(ctx, v > f.total ? T(ctx).fewerThanUs : T(ctx).iHaveFewer);
      await countTogether(ctx, [...ctx.pic.plates.player]);
      await pikoSays(ctx, T(ctx).youHave(f.total));
      await guestSays(ctx, v > f.total ? T(ctx).weTakeBack(v - f.total, ctx.name(piko(ctx))) : T(ctx).weTakeMore(f.total - v, ctx.name(piko(ctx))));
      for (const r of others) await plateTo(ctx, r, f.total);
    }
    await pikoSays(ctx, T(ctx).oneMoreResult(f.n, f.total));
  },
};

// What a question of the comparing scene is before the scene is set: it can be asked, nothing more.
const PROVISIONAL = { answer: { kind: 'none' } };

// Comparing, always just before we eat (A4). Either the guest has eaten one already and a sparrow comes: whoever
// has more gives it a piece (who has more, you or the guest?); or the guest hands out one more for everybody,
// forgetting Piko about half the time, and says we all have the same, so we can eat (is that right?). The eating
// shows it: a plate with fewer is empty first.
events['share-snack.compare'] = {
  async show(ctx) {
    return { shift: Math.floor(ctx.random() * 3), coin: ctx.random() };
  },
  async prepare(ctx, type) {
    const f = ctx.facts, p = ctx.pic, g = guest(ctx);
    f.scene = type === 'N8-more:recognize' ? 'sparrow' : type === 'N8-same:check' || f.coin < 0.5 ? 'same' : 'none';
    if (f.scene === 'sparrow') {
      // The guest could not wait; then a sparrow hops onto the blanket.
      await guestSays(ctx, ctx.pick(T(ctx).ateOne));
      ctx.stage.remove(p.plates[g].pop());
      await layPlate(ctx, g);
      await ctx.stage.add('sparrow', PICTURES.sparrow(true), SPARROW_SKY, { size: SIZE.sparrow, layer: 'front' });
      await ctx.stage.move('sparrow', SPARROW, 1100);
      ctx.stage.change('sparrow', PICTURES.sparrow());
      await guestSays(ctx, ctx.pick(T(ctx).sparrowCame));
      await pikoSays(ctx, ctx.pick(T(ctx).sparrowRule));
      Object.assign(f, { other: g, mine: p.plates.player.length, theirs: p.plates[g].length });
      return;
    }
    if (f.scene === 'same') {
      // The guest hands out one more for everybody; wrong (half the time), it forgets Piko.
      f.right = ctx.guestRight();
      f.forgot = f.right ? null : piko(ctx);
      await guestSays(ctx, ctx.pick(T(ctx).oneMoreEach));
      for (const r of sharing(ctx)) if (r !== f.forgot) await give(ctx, r, { from: 'box' });
      f.same = fair(ctx);
    }
  },
  questions: {
    // Before the scene is set (prepare), both can still be asked; afterwards only the one the scene is for.
    'N8-more:recognize': (ctx) => {
      const f = ctx.facts;
      if (!f.scene) return PROVISIONAL;
      if (f.scene !== 'sparrow' || f.mine === f.theirs) return null;
      return {
        childOnly: true, who: f.other, vars: { figure: ctx.name(f.other), things: snackWords(ctx).things },
        answer: { kind: 'pick', ids: [plateId('player'), plateId(f.other)] },
        correct: f.mine > f.theirs ? plateId('player') : plateId(f.other),
        say: (v) => (v === plateId('player') ? T(ctx).iHaveMore : T(ctx).hasMore(ctx.name(f.other))), pointAt: (v) => v,
      };
    },
    // The guest claims; it asks the child for help (src/play/visit.js).
    'N8-same:check': (ctx) => (!ctx.facts.scene ? PROVISIONAL : ctx.facts.scene !== 'same' ? null : {
      who: guest(ctx), claim: ctx.pick(T(ctx).claimSameEat), vars: { things: snackWords(ctx).things },
      answer: { kind: 'yesno' }, correct: ctx.facts.same, say: (v) => T(ctx).right(v),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    if (f.scene === 'sparrow') return sparrowEnding(ctx, result);
    if (f.scene === 'same') return sameEnding(ctx, result);
    await ctx.anyone(text(ctx, 'eachHas', { k: Object.values(counts(ctx))[0] ?? 0 }));
  },
};

// Whoever the child picked gives the sparrow a piece. If that was the one with fewer, the gap grows: the one
// with fewer notices, both plates are counted together, and the one with more gives one over. Piko gives the
// sparrow a piece too, so we all have the same. "Two and two. The same."
async function sparrowEnding(ctx, result) {
  const f = ctx.facts, p = ctx.pic, g = f.other;
  const rich = f.mine > f.theirs ? 'player' : g;
  const picked = result?.mine && result.value ? (result.value === plateId('player') ? 'player' : g) : rich;
  if (picked !== 'player') await guestSays(ctx, ctx.pick(T(ctx).hereSparrow));
  await offPlate(ctx, picked, SPARROW);
  if (picked !== rich) {
    const poor = picked;
    for (const r of ['player', g]) ctx.stage.point?.(plateId(r));
    await guestSays(ctx, T(ctx).evenFewer(poor === g));
    await countTogether(ctx, [...p.plates.player]);
    await countTogether(ctx, [...p.plates[g]]);
    await pikoSays(ctx, T(ctx).bothHave(p.plates.player.length, ctx.name(g), p.plates[g].length));
    // The one with more gives one over: the child by hand (the guest asks after a while), or the guest.
    if (rich === 'player') {
      await guestSays(ctx, ctx.pick(T(ctx).canIHaveOne));
      await ctx.stage.answer({ kind: 'feed', wait: 15000, things: () => [...p.plates.player], targets: () => [plateId(g)],
        onFeed: (piece) => give(ctx, g, { piece, from: 'player' }), until: () => p.plates[g].length >= p.plates.player.length });
      if (p.plates[g].length < p.plates.player.length) await give(ctx, g, { from: 'player' });
    } else {
      await guestSays(ctx, T(ctx).forYou);
      await give(ctx, 'player', { from: g });
    }
  }
  // Piko gives the sparrow a piece too, so we all have the same; then it flies off.
  const pk = piko(ctx);
  if (p.plates[pk].length > p.plates.player.length) {
    await pikoSays(ctx, T(ctx).pikoToo);
    while (p.plates[pk].length > p.plates.player.length) await offPlate(ctx, pk, SPARROW);
  }
  await pikoSays(ctx, T(ctx).sameBoth(p.plates.player.length));
  ctx.stage.change('sparrow', PICTURES.sparrow(true));
  await ctx.stage.move('sparrow', SPARROW_SKY, 1100);
  ctx.stage.remove('sparrow');
}

// The guest said we all have the same, so we can eat. Yes: we eat together, and a forgotten plate is empty
// first; the guest notices, the plates still left are counted together, and the guest names its mistake. No:
// every plate is counted together first. Either way the forgotten one gets its piece, and we eat it up.
async function sameEnding(ctx, result) {
  const f = ctx.facts, p = ctx.pic, g = guest(ctx);
  const yes = !result || result.value !== false;
  const each = Math.max(...sharing(ctx).map((r) => p.plates[r].length));
  if (yes) {
    await tell(ctx, 'appetit', piko(ctx));
    const empty = await eatTogether(ctx);
    if (empty) {
      ctx.stage.point?.(plateId(empty));
      await guestSays(ctx, T(ctx).noneLeftFirst(ctx.name(empty)));
      await countTogether(ctx, [...p.plates[g]]);
      await pikoSays(ctx, T(ctx).pieces(p.plates[g].length, p.kind));
    }
  } else {
    for (const r of sharing(ctx)) {
      await countTogether(ctx, [...p.plates[r]]);
      await pikoSays(ctx, plateSays(ctx, r, p.plates[r].length));
    }
  }
  if (f.forgot) {
    await guestSays(ctx, T(ctx).forgot(ctx.name(f.forgot)));
    await guestSays(ctx, T(ctx).forName(ctx.name(f.forgot)));
    await give(ctx, f.forgot, { from: 'box' });
  }
  if (!yes) await tell(ctx, 'appetit', piko(ctx));
  await eatTogether(ctx);
  if (!f.forgot) await guestSays(ctx, ctx.pick(T(ctx).allGone));
  await pikoSays(ctx, T(ctx).hadEach(each));
}

// The guest spreads its pieces out and says how many it has now (Eulentour 6e): right about half the time
// (still three), otherwise one more, because it looks like more, and then it gives the child one to be fair.
events['share-snack.spread'] = {
  async show(ctx) {
    const g = guest(ctx), n = ctx.pic.plates[g].length;
    await guestSays(ctx, T(ctx).spreadMine);
    await layPlate(ctx, g, true);
    const right = ctx.guestRight();
    return { spreader: g, n, right, claim: right ? n : n + 1 };
  },
  questions: {
    'N7:check': (ctx, f = ctx.facts) => ({
      who: f.spreader, claim: f.right ? T(ctx).claimSpreadRight(f.n) : T(ctx).claimSpreadWrong(f.claim),
      vars: { n: f.claim, things: snackWords(ctx).things }, answer: { kind: 'yesno' }, correct: f.right, say: (v) => T(ctx).right(v),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, p = ctx.pic, g = f.spreader;
    const yes = result ? result.value !== false : true;
    if (result && yes && !f.right) {
      // The child went along: the guest gives the child one, and now its plate looks empty. We count it together.
      await give(ctx, 'player', { from: g });
      await layPlate(ctx, g, true);
      ctx.stage.point?.(plateId(g));
      await guestSays(ctx, T(ctx).looksEmpty);
      await countTogether(ctx, [...p.plates[g]]);
      await pikoSays(ctx, T(ctx).pieces(p.plates[g].length, p.kind));
      await guestSays(ctx, T(ctx).miscounted);
      await guestSays(ctx, T(ctx).giveBack);
      await give(ctx, g, { from: 'player' });
      await layPlate(ctx, g, true);
    } else if (result && !yes) {
      // The child doubted: we count the guest's plate together.
      await countTogether(ctx, [...p.plates[g]]);
      await pikoSays(ctx, T(ctx).pieces(f.n, p.kind));
      if (!f.right) await guestSays(ctx, T(ctx).miscounted);
    }
    await pikoSays(ctx, T(ctx).stillN(f.n));
    await layPlate(ctx, g);
  },
};

// ---------- Arriving, eating, tidying up

// The snack of the day: never the same as on the two visits before (Eulentour besuch.js).
function chooseSnack(ctx) {
  const before = ctx.brought.filter((b) => String(b.item).startsWith('snack:')).slice(-2).map((b) => b.item.slice(6));
  return ctx.pick(SNACKS.filter((s) => !before.includes(s)));
}

export default {
  activity: 'share-snack',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    const kind = chooseSnack(ctx);
    ctx.pic = { kind, tray: [], plates: Object.fromEntries(ctx.roles.map((r) => [r, []])), next: 0, sharedBy: null, inCase: new Set(), empty: [], cased: false, packs: false, eaten: false };
    stage.backdrop();
    await stage.add('blanket', PICTURES.blanket(), BLANKET, { size: SIZE.blanket, layer: 'back' });
    await stage.add('tray', PICTURES.tray(), TRAY, { size: SIZE.tray, layer: 'things' });
    await stage.add('box', PICTURES.box(), BOX, { size: SIZE.box, layer: 'things' });
    await stage.add('bin', PICTURES.bin(), BIN, { size: SIZE.bin, layer: 'things' });
    for (const r of sharing(ctx)) {
      await stage.add(plateId(r), PICTURES.plate(), PLATE[r], { size: SIZE.plate, layer: 'things' });
      await stage.add(`napkin:${r}`, PICTURES.napkin(), NAPKIN[r], { size: SIZE.napkin, layer: 'things' });
    }
    for (const id of ['blanket', 'tray', 'box', ...sharing(ctx).flatMap((r) => [plateId(r), `napkin:${r}`])]) stage.show(id, false);
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    // Everybody brings a backpack (src/stations/picnic/packs.js); who carries the blanket and the tray is chance.
    const packs = packUp(ctx, ['blanket', 'tray']);
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // Finding a spot, spreading the blanket, unpacking (Eulentour ankommen.*, decke.*, auspacken.*). Whoever
    // carried the blanket takes it out and talks about it; everybody unpacks their own plate and napkin.
    await talk(ctx, 'arrive');
    await Promise.all([talk(ctx, 'blanket', packs.blanket), takeOut(ctx, 'blanket', packs.blanket, BLANKET)]);
    // The plates and napkins come out while the friends talk about them, so what they say can be seen.
    await Promise.all([
      talk(ctx, 'unpack'),
      ...sharing(ctx).map(async (r) => { await takeOut(ctx, plateId(r), r, PLATE[r]); await takeOut(ctx, `napkin:${r}`, r, NAPKIN[r]); }),
    ]);
    await takeOut(ctx, 'tray', packs.tray, TRAY);
    // Who brought the snack today: it rotates through everybody, the player's character too. It only asks, so
    // when it brought the snack, a friend says so (Eulentour tablett.*).
    const bringer = ctx.brings(`snack:${kind}`);
    ctx.pic.bringer = bringer;
    ctx.pic.speaker = bringer === 'player' ? ctx.friend() : bringer;
    await takeOut(ctx, 'box', bringer, BOX);
    // The box is open when somebody says what is in it.
    stage.change('box', PICTURES.boxOpen());
    await talk(ctx, bringer === 'player' ? 'broughtMine' : 'brought', ctx.pic.speaker);
  },
  async end(ctx) {
    const { stage } = ctx, p = ctx.pic;
    // What is still on the tray we take along (Eulentour einigen.D1).
    if (p.tray.length) {
      await tell(ctx, 'takeRest');
      await backToBox(ctx, p.tray.length);
    }
    // We eat together, one bite at a time (unless we already did, when comparing).
    if (!p.eaten) {
      await tell(ctx, 'appetit');
      await eatTogether(ctx);
    }
    for (const r of sharing(ctx)) for (const id of p.plates[r].splice(0)) stage.remove(id);
    await tell(ctx, 'full');
    // The napkins go into the bin (Eulentour tuecher.*): the child brings their own; the friends bring theirs.
    for (const r of sharing(ctx)) stage.change(`napkin:${r}`, PICTURES.crumpled());
    await talk(ctx, 'napkins');
    const thrown = new Set();
    const toBin = async (r) => { thrown.add(r); await stage.move(`napkin:${r}`, BIN, 500); stage.remove(`napkin:${r}`); };
    await stage.answer({ kind: 'feed', wait: 15000, things: () => (thrown.has('player') ? [] : ['napkin:player']), targets: () => ['bin'], onFeed: () => toBin('player'), until: () => thrown.has('player') });
    for (const r of sharing(ctx)) if (!thrown.has(r)) await toBin(r);
    // Tidying up and going on (Eulentour aufraeumen.*, deckeEin.*, weiter.*).
    // Everything goes back into the backpack it came out of.
    await talk(ctx, 'tidy');
    stage.change('box', PICTURES.box());
    await Promise.all([putIn(ctx, 'tray', ctx.packs.tray), putIn(ctx, 'box', p.bringer), ...sharing(ctx).map((r) => putIn(ctx, plateId(r), r))]);
    await putIn(ctx, 'blanket', ctx.packs.blanket);
    await talk(ctx, 'moveOn');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.right.x + i * 120, y: STAND.player.y })));
  },
  events,
};

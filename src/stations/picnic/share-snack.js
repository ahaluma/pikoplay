// Sharing the snack (content/model/activities.js): the picnic from Eulentour PK, kept small
// (docs/station-plans.md). The friends find a spot, spread the blanket and unpack. Whoever's turn it is
// brought the snack; it goes on the tray. How many are there? The child shares them out onto the plates by
// hand, and the friends talk about how it came out: who has more, do we all have the same number, what happens
// with one more, and is a spread-out plate more? Then everybody eats, the napkins go into the bin, and we tidy up.
//
// Nobody judges an answer. Every answer plays out, and afterwards somebody shows how it is (docs/concept.md,
// "Every answer counts"). The child's sharing is never wrong: if one plate has more, the friends sort it out.
import { linesFor, fillLine, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { STAND, OFF, BLANKET, TRAY, BOX, BIN, PLATE, NAPKIN, SNACKS, PICTURES, SIZE, trayPlace, platePlace, spreadPlace } from './scene.js';
import { packUp, takeOut, putIn } from './packs.js';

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
    await ctx.stage.add(id, PICTURES.snack(p.kind), BOX, { size: SIZE.snack, layer: 'front' });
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

// After an answer, how it is: nothing more when a friend already agreed; otherwise the one whose turn it is
// counts the pieces and says how many. Nobody says right or wrong.
async function confirmOrCount(ctx, result, ids, line) {
  if (ctx.agreed) return;
  const who = ctx.shower();
  if (result?.mine && result.correct) {
    ctx.stage.nod?.(ctx.character(who));
    await ctx.say(who, line);
    return;
  }
  if (!ctx.checking) await ctx.say(who, T(ctx).letUsCount);
  await ctx.count(who, ids);
  await ctx.say(who, line);
}

// ---------- The events

const events = {};

// The snack goes on the tray. How many are there? With a full tray: count them all, or about how many?
events['share-snack.tray'] = {
  async show(ctx) {
    const n = ctx.world.tray;
    ctx.stage.change('box', PICTURES.boxOpen());
    await tell(ctx, 'onTray', ctx.pic.speaker);
    for (let i = 0; i < n; i++) await toTray(ctx);
    // Why we count: everybody should get some (the question never comes from nowhere).
    await tell(ctx, n >= 10 ? 'soMany' : 'whyCount');
    return { n, shift: Math.floor(ctx.random() * 3) };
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
      answer: { kind: 'number', options: [5, 10, 20] }, correct: about(ctx.facts.n), say: (v) => T(ctx).about(v),
    }),
  },
  async reveal(ctx, result) {
    const n = ctx.facts.n, pieces = T(ctx).pieces(n, ctx.pic.kind);
    if (result?.mine && result.type === 'N21:do' && result.correct) await ctx.say(ctx.shower(), T(ctx).countedAll(n));
    else if (result?.type === 'N22:recognize') {
      // Estimating: somebody counts afterwards anyway, so everybody sees how close it was.
      const who = ctx.shower();
      if (!ctx.checking) await ctx.say(who, T(ctx).letUsCount);
      await ctx.count(who, ctx.pic.tray);
      await ctx.say(who, T(ctx).aboutIs(n, about(n)));
    } else await confirmOrCount(ctx, result, ctx.pic.tray, pieces);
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

// Everybody should get the same number. The child shares them out; or a friend shares them out, one round at a
// time, and asks how many are left over.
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
      const who = ctx.friend();
      await ctx.say(who, ctx.pick(T(ctx).iShare));
      await roundRobin(ctx);
      await ctx.anyone(text(ctx, 'eachHas', { k: f.each }));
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
    const p = ctx.pic, f = ctx.facts;
    if (p.sharedBy === 'friends') {
      if (!ctx.agreed && result) {
        const who = ctx.shower();
        if (!ctx.checking) await ctx.say(who, T(ctx).letUsCount);
        if (p.tray.length) await ctx.count(who, p.tray);
        await ctx.say(who, T(ctx).leftOver(p.tray.length));
      }
      return;
    }
    // The child shares by hand, also when nobody asked it as a question; a friend helps when nothing happens
    // for a while.
    if (result?.type !== 'N12:do' && !done(ctx)) await ctx.stage.answer(shareSpec(ctx, 15000));
    if (!done(ctx)) {
      await ctx.say(ctx.friend(), ctx.pick(T(ctx).iHelp));
      await roundRobin(ctx);
    }
    await reaction(ctx);
    await sortOut(ctx);
    // What everybody has now, as the plates show it (not what was planned).
    await ctx.anyone(text(ctx, 'eachHas', { k: Object.values(counts(ctx))[0] ?? f.each }));
    if (p.tray.length) await ctx.anyone(T(ctx).leftOver(p.tray.length));
  },
};

// How the plates came out, in the friends' words (Eulentour 6c): the same for all, or somebody has more.
async function reaction(ctx) {
  const c = counts(ctx), values = Object.values(c);
  if (fair(ctx)) {
    await ctx.say(ctx.friend(), ctx.pick(T(ctx).thanks));
    return;
  }
  const most = Math.max(...values);
  const rich = Object.keys(c).find((r) => c[r] === most);
  const poor = ctx.roles.find((r) => r !== 'player' && r !== rich && c[r] < most);
  if (!poor) return;
  await ctx.say(poor, rich === 'player' ? T(ctx).youHaveMore : T(ctx).hasMore(ctx.name(rich)));
}

// Somebody gives the child one more: what is left on the tray, or one from the box. How many will you have?
events['share-snack.one-more'] = {
  async show(ctx) {
    const giver = ctx.friend();
    const n = ctx.pic.plates.player.length;
    const from = ctx.pic.tray.length ? 'tray' : 'box';
    await ctx.say(giver, from === 'box' ? T(ctx).moreInBox : ctx.pic.tray.length > 1 ? T(ctx).someLeft : T(ctx).oneLeft);
    return { giver, n, total: n + 1, from, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    // Only the child is asked (childOnly): "you" is the child; the friends would talk about their own plates.
    'N9-more:predict': (ctx) => ({
      childOnly: true, who: ctx.facts.giver, vars: { n: ctx.facts.n, things: snackWords(ctx).things },
      answer: { kind: 'number', options: cards(ctx, ctx.facts.total) }, correct: ctx.facts.total, say: (v) => T(ctx).thenIHave(v),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    // After the child's answer the one who checks goes on; otherwise the giver says it.
    if (!ctx.checking) await ctx.say(f.giver, T(ctx).forYou);
    await give(ctx, 'player', { from: f.from });
    await confirmOrCount(ctx, result, ctx.pic.plates.player, T(ctx).youHave(f.total));
  },
};

// Who has more, you or a friend? Do we all have the same number? How many are on your plate?
events['share-snack.compare'] = {
  async show(ctx) {
    const c = counts(ctx);
    const others = sharing(ctx).filter((r) => r !== 'player');
    const other = others.find((r) => c[r] !== c.player) ?? ctx.pick(others);
    await tell(ctx, 'lookPlates');
    return { mine: c.player, other, theirs: c[other], same: fair(ctx), claimant: ctx.friend(), shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N6:recognize': (ctx) => ({
      childOnly: true, vars: { place: T(ctx).words.onYourPlate, things: snackWords(ctx).things },
      answer: { kind: 'number', options: cards(ctx, ctx.facts.mine) }, correct: ctx.facts.mine, say: (v) => T(ctx).iHave(v),
      pointAt: () => plateId('player'),
    }),
    'N8-more:recognize': (ctx) => {
      const f = ctx.facts;
      if (f.mine === f.theirs) return null;
      // The other one does not ask (nobody names themselves); alone with Piko, Piko asks "you or me?".
      const alone = sharing(ctx).length === 2;
      return {
        childOnly: true, who: alone ? null : f.other, vars: { figure: alone ? T(ctx).me : ctx.name(f.other), things: snackWords(ctx).things },
        answer: { kind: 'pick', ids: [plateId('player'), plateId(f.other)] },
        correct: f.mine > f.theirs ? plateId('player') : plateId(f.other),
        say: (v) => (v === plateId('player') ? T(ctx).iHaveMore : T(ctx).hasMore(ctx.name(f.other))), pointAt: (v) => v,
      };
    },
    'N8-same:check': (ctx) => ({
      who: ctx.facts.claimant, claim: ctx.pick(T(ctx).claimSame), vars: { things: snackWords(ctx).things },
      answer: { kind: 'yesno' }, correct: ctx.facts.same, say: (v) => T(ctx).right(v),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, p = ctx.pic;
    if (result && !ctx.agreed) {
      // Somebody counts the two plates, the child's and the other one.
      const who = ctx.shower();
      if (!ctx.checking) await ctx.say(who, T(ctx).letUsCount);
      await ctx.count(who, p.plates.player);
      if (result.type !== 'N6:recognize') await ctx.count(who, p.plates[f.other], { from: 1 });
      await ctx.say(who, result.type === 'N6:recognize' ? T(ctx).youHave(f.mine) : T(ctx).bothHave(f.mine, ctx.name(f.other), f.theirs));
    }
    // Nobody was asked: somebody says how it came out.
    if (!result) await ctx.anyone(f.same ? text(ctx, 'eachHas', { k: f.mine }) : T(ctx).bothHave(f.mine, ctx.name(f.other), f.theirs));
    // The child had one more: the others take one more from the box, so it is fair again (Eulentour einigen.A1).
    const c = counts(ctx);
    const behind = sharing(ctx).filter((r) => c[r] < c.player);
    if (behind.length) {
      await ctx.say(behind.find((r) => r !== 'player') ?? ctx.friend(), T(ctx).meToo);
      for (const r of behind) await give(ctx, r, { from: 'box' });
      await ctx.anyone(text(ctx, 'eachHas', { k: c.player }));
    }
  },
};

// A friend spreads out their pieces and says how many they have now (Eulentour 6e). Is that right?
events['share-snack.spread'] = {
  async show(ctx) {
    const spreader = sharing(ctx).filter((r) => r !== 'player').sort((a, b) => ctx.pic.plates[b].length - ctx.pic.plates[a].length)[0];
    const n = ctx.pic.plates[spreader].length;
    await ctx.say(spreader, T(ctx).spreadMine);
    await layPlate(ctx, spreader, true);
    // The claim: as many as before, or one more, because it looks like more.
    const claim = ctx.random() < 0.5 ? n : n + 1;
    return { spreader, n, claim };
  },
  questions: {
    'N7:check': (ctx) => ({
      who: ctx.facts.spreader, claim: T(ctx).claimSpread(ctx.facts.claim), vars: { n: ctx.facts.claim, things: snackWords(ctx).things },
      answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.n, say: (v) => T(ctx).right(v),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    if (result && !ctx.agreed) {
      const who = ctx.shower(f.spreader);
      if (!ctx.checking) await ctx.say(who, T(ctx).letUsCount);
      await ctx.count(who, ctx.pic.plates[f.spreader]);
      await ctx.say(who, T(ctx).stillN(f.n));
    } else if (!result) await ctx.say(f.spreader, T(ctx).stillN(f.n));
    await layPlate(ctx, f.spreader);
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
    ctx.pic = { kind, tray: [], plates: Object.fromEntries(ctx.roles.map((r) => [r, []])), next: 0, sharedBy: null };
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
    await tell(ctx, 'appetit');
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

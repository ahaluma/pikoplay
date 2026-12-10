// The picnic with the snack, as stations 4a and 4b share it (the flow of 10 December 2026,
// plans/grober-verlauf-stationen.md, "4. Wiese: Picknick"). In both stations the whole picnic runs: arrive,
// unpack, plates, share, eat, the mole fetches its piece, pack up. Only the child's sub-task changes: how many
// plates (plates.js) or sharing fairly (share-snack.js).
//
// The short frame: one line on arriving, the molehill and one line about the mole ("A mole lives here. We always
// leave a piece for it."), the things come out of the backpacks without talk, the maths, then we eat, the mole
// looks out of its hill and takes what was left for it (it has no lines), one line to pack up and one to go.
//
// Piko as teacher (docs/concept.md, "Who says what"): Piko asks, takes up the answer without a verdict, invites
// the child to count together and says the result. The guest fetches, tries first and notices what does not fit.
import { linesFor, fillLine, text as storyText } from '../story.js';
import { LINES } from './lines.js';
import { STAND, OFF, BLANKET, TRAY, BOX, BIN, PLATE, NAPKIN, SNACKS, PICTURES, SIZE, MOLE, PLATE_BASKET, trayPlace, platePlace, byMole } from './scene.js';
import { packUp, takeOut, putIn } from './packs.js';
import { TEACHER, PARTNER } from '../../core/cast.js';

export const L = () => linesFor(LINES);
export const MOVE = 320;

// The snack's words in the language that holds: { snacks, Snacks } for the story lines, things for questions.
const SNACK_WORDS = (ctx) => L().snack[ctx.pic.kind];
const GENDER = (ctx) => L().gender(ctx.pic.kind);
export const snackWords = (ctx) => {
  const w = SNACK_WORDS(ctx);
  return { snacks: w.plural, Snacks: w.plural.charAt(0).toUpperCase() + w.plural.slice(1), things: w.plural };
};
const names = (ctx, more = {}) => ({ ...snackWords(ctx), ...GENDER(ctx), ...more });
// The lines with today's snack filled in: T(ctx).forYou, T(ctx).forMole(2).
export const T = (ctx) => {
  const f = (t) => (typeof t === 'string' ? fillLine(ctx, t, names(ctx)) : t);
  return new Proxy(L(), { get: (o, k) => { const v = o[k]; return typeof v === 'function' ? (...a) => f(v(...a)) : Array.isArray(v) ? v.map(f) : f(v); } });
};
export const text = (ctx, key, vars) => storyText(ctx, LINES, key, names(ctx, vars));
export const tell = (ctx, key, who = null, vars = {}) => (who ? ctx.say(who, text(ctx, key, vars)) : ctx.anyone(text(ctx, key, vars)));

// ---------- Who does what

export const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
export const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend());
export const guestSays = (ctx, t) => ctx.say(guest(ctx), Array.isArray(t) ? ctx.pick(t) : t, { keep: true });
export const pikoSays = (ctx, t) => ctx.say(piko(ctx), Array.isArray(t) ? ctx.pick(t) : t, { keep: true });
export const said = (result) => (result?.mine && typeof result.value === 'number' ? result.value : null);

// The child counts, Piko counts along (every tap anywhere is the next one); the script says the total next.
export async function countTogether(ctx, ids) {
  ctx.byHand = true;
  if (!ctx.checker || !ctx.roles.includes(ctx.checker)) ctx.checker = piko(ctx);
  await ctx.count(piko(ctx), ids);
}

export const plateId = (role) => `plate:${role}`;
export const sharing = (ctx) => ctx.roles.filter((r) => PLATE[r]);
export const counts = (ctx) => Object.fromEntries(sharing(ctx).map((r) => [r, ctx.pic.plates[r].length]));
export const fair = (ctx) => new Set(Object.values(counts(ctx))).size === 1;
const newId = (ctx) => `snack-${(ctx.pic.next += 1)}`;

// ---------- Moving the snack

// The pieces for today go from the box onto the tray (once): all of them, and when that is more than we share
// now, the others go back into the box for later.
export async function fillTray(ctx) {
  const p = ctx.pic;
  if (p.filled) return;
  p.filled = true;
  ctx.stage.change('box', PICTURES.boxOpen());
  for (let i = 0; i < ctx.world.tray; i++) {
    const id = newId(ctx);
    await ctx.stage.add(id, PICTURES.snack(p.kind), BOX, { size: SIZE.snack, layer: 'front' });
    await ctx.stage.move(id, trayPlace(p.tray.length), MOVE);
    p.tray.push(id);
  }
}

// More than we share now: the others go back into the box for later.
export async function keepForLater(ctx) {
  const p = ctx.pic, extra = p.tray.length - ctx.world.share;
  if (extra <= 0 || p.kept) return;
  p.kept = true;
  await tell(ctx, 'keepForLater', piko(ctx));
  for (let i = 0; i < extra; i++) {
    const id = p.tray.pop();
    await ctx.stage.move(id, BOX, MOVE);
    ctx.stage.remove(id);
  }
}

// Lays out a plate again: the pieces close together from the left.
export async function layPlate(ctx, role) {
  await Promise.all(ctx.pic.plates[role].map((id, i) => ctx.stage.move(id, platePlace(role, i), MOVE)));
}

// A piece goes onto a plate: from the tray (the child's piece, or the last one) or from another plate.
export async function give(ctx, role, { piece = null, from = 'tray' } = {}) {
  const p = ctx.pic;
  const list = from === 'tray' ? p.tray : p.plates[from];
  if (!list.length) return false;
  const id = list.includes(piece) ? piece : list.at(-1);
  list.splice(list.indexOf(id), 1);
  p.plates[role].push(id);
  await ctx.stage.move(id, platePlace(role, p.plates[role].length - 1), MOVE);
  if (from === 'tray') await Promise.all(p.tray.map((t, i) => ctx.stage.move(t, trayPlace(i), 200)));
  else await layPlate(ctx, from);
  return true;
}

// One for you, one for me: the guest shares out what is on the tray, round by round, as long as everybody can
// still get one.
export async function roundRobin(ctx) {
  const who = sharing(ctx);
  while (ctx.pic.tray.length >= who.length) for (const r of who) await give(ctx, r);
}

// The guest shares out (stations 4a, and 4b when the child works out what is left for the mole).
export async function friendsShare(ctx) {
  await guestSays(ctx, T(ctx).iShare);
  await roundRobin(ctx);
}

// The child shares out by hand: drags a piece onto a plate, or taps a piece and then a plate, or just taps a
// plate (docs/concept.md, "Moving things"). It is over when the tray is empty, or when everybody has the same
// number and there is not enough left for another round.
export const shareSpec = (ctx, wait) => ({
  kind: 'feed', wait,
  things: () => [...ctx.pic.tray],
  targets: () => sharing(ctx).map(plateId),
  onFeed: (piece, plate) => give(ctx, plate.slice('plate:'.length), { piece }),
  until: () => done(ctx),
});
export const done = (ctx) => !ctx.pic.tray.length || (fair(ctx) && ctx.pic.tray.length < sharing(ctx).length && Object.values(counts(ctx))[0] > 0);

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
export const evenSpec = (ctx, even, wait) => ({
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

// The friends sort it out (Eulentour 6d, einigen.*): whoever has two more gives one over; then whoever has
// one more puts it back on the tray, so everybody has the same number. Nobody says the sharing was wrong.
export async function sortOut(ctx) {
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

// The plates did not come out the same: the guest notices it (about itself, or about who has fewer).
export async function noticeUnfair(ctx) {
  const c = counts(ctx), rs = sharing(ctx);
  const low = Math.min(...rs.map((r) => c[r])), high = Math.max(...rs.map((r) => c[r]));
  const poor = rs.includes(PARTNER) && c[PARTNER] === low ? PARTNER : rs.find((r) => c[r] === low);
  const rich = rs.includes('player') && c.player === high ? 'player' : rs.find((r) => c[r] === high);
  for (const r of [poor, rich]) ctx.stage.point?.(plateId(r));
  if (poor === guest(ctx)) await guestSays(ctx, T(ctx).moreThanMe(rich === 'player' ? null : ctx.name(rich)));
  else await guestSays(ctx, T(ctx).fewerThan(poor === 'player' ? null : ctx.name(poor)));
}

// What is on a plate, after counting it: "You have three.", "I have one.", "Pip has two."
export const plateSays = (ctx, r, n) => (n === 0 ? T(ctx).hasNone(r === 'player' ? null : r === piko(ctx) ? 'me' : ctx.name(r)) : r === 'player' ? T(ctx).youHave(n) : r === piko(ctx) ? T(ctx).iHave(n) : T(ctx).hasN(ctx.name(r), n));

// ---------- What is left goes to the mole

// k pieces go from the tray next to the molehill, in a row.
export async function toMole(ctx, k) {
  const p = ctx.pic;
  for (let i = 0; i < k && p.tray.length; i++) {
    const id = p.tray.pop();
    p.mole.push(id);
    await ctx.stage.move(id, byMole(p.mole.length - 1), MOVE);
  }
}

// After the sharing: what is still on the tray goes to the mole, and Piko brings it together. "Seven
// strawberries. Two, two, two. One is left for the mole." The numbers are what the plates show.
export async function shareResult(ctx) {
  const p = ctx.pic;
  await toMole(ctx, p.tray.length);
  const each = Object.values(counts(ctx))[0] ?? 0, rest = p.mole.length;
  const n = each * sharing(ctx).length + rest;
  await pikoSays(ctx, T(ctx).result(n, each, sharing(ctx).length, rest, p.kind));
}

// ---------- Arriving, eating, packing up

// The snack of the day: never the same as on the two visits before (Eulentour besuch.js).
function chooseSnack(ctx) {
  const before = ctx.brought.filter((b) => String(b.item).startsWith('snack:')).slice(-2).map((b) => b.item.slice(6));
  return ctx.pick(SNACKS.filter((s) => !before.includes(s)));
}

// Arriving: everybody walks up with a backpack, one line, the molehill and one line about the mole, then "Let's
// unpack" and the things come out without talk. plates: everybody takes out their own plate (station 4b);
// otherwise the plates stay in the basket for the child's question (station 4a).
export async function arrive(ctx, { plates = true } = {}) {
  const { stage } = ctx;
  const kind = chooseSnack(ctx);
  ctx.pic = { kind, tray: [], plates: Object.fromEntries(ctx.roles.map((r) => [r, []])), next: 0, mole: [], filled: false, kept: false, ownPlates: plates, laid: [] };
  stage.backdrop();
  await stage.add('mole', PICTURES.mole(), MOLE, { size: SIZE.mole, layer: 'things' });
  await stage.add('blanket', PICTURES.blanket(), BLANKET, { size: SIZE.blanket, layer: 'back' });
  await stage.add('tray', PICTURES.tray(), TRAY, { size: SIZE.tray, layer: 'things' });
  await stage.add('box', PICTURES.box(), BOX, { size: SIZE.box, layer: 'things' });
  await stage.add('bin', PICTURES.bin(), BIN, { size: SIZE.bin, layer: 'things' });
  const shown = ['blanket', 'tray', 'box'];
  if (!plates) {
    await stage.add('basket', PICTURES.basket(), PLATE_BASKET, { size: SIZE.basket, layer: 'things' });
    shown.push('basket');
  }
  for (const r of sharing(ctx)) {
    if (plates) {
      await stage.add(plateId(r), PICTURES.plate(), PLATE[r], { size: SIZE.plate, layer: 'things' });
      shown.push(plateId(r));
    }
    await stage.add(`napkin:${r}`, PICTURES.napkin(), NAPKIN[r], { size: SIZE.napkin, layer: 'things' });
    shown.push(`napkin:${r}`);
  }
  for (const id of shown) stage.show(id, false);
  for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
  // Everybody brings a backpack (src/stations/picnic/packs.js); who carries the blanket, the tray and the basket
  // is chance.
  const packs = packUp(ctx, plates ? ['blanket', 'tray'] : ['blanket', 'tray', 'basket']);
  await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
  await tell(ctx, 'arrive', ctx.friend());
  ctx.stage.point?.('mole');
  await pikoSays(ctx, text(ctx, 'moleLives'));
  await tell(ctx, 'unpack', ctx.friend());
  // Who brought the snack today: it rotates through everybody, the player's character too.
  const bringer = ctx.brings(`snack:${kind}`);
  ctx.pic.bringer = bringer;
  await takeOut(ctx, 'blanket', packs.blanket, BLANKET);
  await Promise.all([
    takeOut(ctx, 'tray', packs.tray, TRAY),
    takeOut(ctx, 'box', bringer, BOX),
    ...(plates ? [] : [takeOut(ctx, 'basket', packs.basket, PLATE_BASKET)]),
    ...sharing(ctx).map(async (r) => {
      if (plates) await takeOut(ctx, plateId(r), r, PLATE[r]);
      await takeOut(ctx, `napkin:${r}`, r, NAPKIN[r]);
    }),
  ]);
}

// We eat together, one bite at a time: a piece leaves every plate that still has one, all at once.
async function eatTogether(ctx) {
  const p = ctx.pic;
  for (let guard = 0; guard < 12 && sharing(ctx).some((r) => p.plates[r].length); guard++) {
    for (const r of sharing(ctx)) if (p.plates[r].length) ctx.stage.remove(p.plates[r].pop());
    await ctx.stage.wait(400);
  }
}

// The mole looks out of its hill, takes what was left for it, and is gone again. It has no lines.
async function moleFetches(ctx) {
  const p = ctx.pic;
  if (!p.mole.length) return;
  ctx.stage.change('mole', PICTURES.mole(true));
  await ctx.stage.wait(600);
  for (const id of p.mole.splice(0)) {
    await ctx.stage.move(id, MOLE, 420);
    ctx.stage.remove(id);
  }
  await ctx.stage.wait(500);
  ctx.stage.change('mole', PICTURES.mole(false));
}

// Eating, the mole, packing up and going on. Whatever is still on the tray goes to the mole first.
export async function finish(ctx) {
  const { stage } = ctx, p = ctx.pic;
  await toMole(ctx, p.tray.length);
  await tell(ctx, 'appetit', piko(ctx));
  await eatTogether(ctx);
  await moleFetches(ctx);
  // The napkins go into the bin (Eulentour tuecher.*): the child brings their own; the friends bring theirs.
  for (const r of sharing(ctx)) stage.change(`napkin:${r}`, PICTURES.crumpled());
  await tell(ctx, 'packUp', ctx.friend());
  const thrown = new Set();
  const toBin = async (r) => { thrown.add(r); await stage.move(`napkin:${r}`, BIN, 500); stage.remove(`napkin:${r}`); };
  await stage.answer({ kind: 'feed', wait: 15000, things: () => (thrown.has('player') ? [] : ['napkin:player']), targets: () => ['bin'], onFeed: () => toBin('player'), until: () => thrown.has('player') });
  for (const r of sharing(ctx)) if (!thrown.has(r)) await toBin(r);
  // Everything goes back into the backpack it came out of; plates from the basket go back into the basket.
  stage.change('box', PICTURES.box());
  const plates = p.ownPlates ? sharing(ctx).map((r) => putIn(ctx, plateId(r), r)) : [];
  if (!p.ownPlates) for (const id of p.laid) { await stage.move(id, PLATE_BASKET, 300); stage.remove(id); }
  await Promise.all([putIn(ctx, 'tray', ctx.packs.tray), putIn(ctx, 'box', p.bringer), ...plates, ...(p.ownPlates ? [] : [putIn(ctx, 'basket', ctx.packs.basket)])]);
  await putIn(ctx, 'blanket', ctx.packs.blanket);
  await tell(ctx, 'goOn', ctx.friend());
  await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.right.x + i * 120, y: STAND.player.y })));
}

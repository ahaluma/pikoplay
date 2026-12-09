// Everybody comes to the picnic with a backpack, the player's character too; the kangaroo carries its things in
// its pouch. What a friend brings comes out of their own backpack and goes back in when we tidy up: their own
// plate and napkin, and whatever shared thing they carried today. Who carries which shared thing (the blanket,
// the tray, the basket) is chance on every visit. The snack and the juice still rotate (ctx.brings), so whoever
// brought them takes them out of their backpack.
import { PACK_COLOURS, standsOut } from '../../stage/packs.js';

const shuffled = (ctx, list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(ctx.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Everybody puts on a backpack in a colour of its own, and the shared things are handed out by chance: one
// friend each as long as there are friends without one. The blanket goes to a friend other than the player's
// character, because that friend talks about it, and the player's character only asks. Returns
// { thing: role } and keeps it in ctx.packs.
export function packUp(ctx, shared) {
  // Each takes a colour nobody else has that stands out on them (falling back to any colour left).
  const free = shuffled(ctx, PACK_COLOURS);
  for (const r of ctx.roles) {
    const c = ctx.character(r), i = Math.max(0, free.findIndex((k) => standsOut(c, k)));
    ctx.stage.wear(c, free.splice(i, 1)[0] ?? PACK_COLOURS[0]);
  }
  const order = shuffled(ctx, ctx.roles), load = Object.fromEntries(ctx.roles.map((r) => [r, 0]));
  const carries = {};
  for (const thing of shared) {
    const may = thing === 'blanket' && order.some((r) => r !== 'player') ? order.filter((r) => r !== 'player') : order;
    const least = Math.min(...may.map((r) => load[r]));
    const who = may.find((r) => load[r] === least);
    carries[thing] = who;
    load[who] += 1;
  }
  ctx.packs = carries;
  return carries;
}

// The thing comes out of the backpack of `who` and goes to `at`; it goes back in with putIn.
export const takeOut = (ctx, id, who, at) => ctx.stage.takeOut(id, ctx.character(who), at);
export const putIn = (ctx, id, who) => ctx.stage.putIn(id, ctx.character(who));

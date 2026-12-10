// What the small stations of the morning share (the flow of 10 December 2026, plans/grober-verlauf-stationen.md):
// the row of friends at the signpost, the bag of pretzels and handing them out, the ending that shows how the
// pretzels fit, the one passing by, and the short frame of a visit. Piko and the player's character arrive, the
// guest gets up from the bench and says one line; at the end one closing line, and everybody stays at the
// signpost (where we go next is chosen there, src/stations/crossroads/signpost.js).
//
// Piko as teacher (plans/crossroads-teacher-report.md, A): every question is tried out in the world, and Piko
// says the result after every answer. The guest hands things out, makes the claims (right about half the time),
// notices what does not fit and names its own mistake. The one passing by never claims, counts or answers
// (ctx.join, maths: false).
import { PICKABLE } from '../../../content/characters.js';
import { TEACHER, PARTNER } from '../../core/cast.js';
import { characterName } from '../../play/visit.js';
import { linesFor, lineOf, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './lines.js';
import { STAND, ROW, BENCH, OFF, MARKS, SIDE, MORNING, MORNING_SIZE, HAND } from './scene.js';

export const L = () => linesFor(LINES);
export const text = (ctx, key) => storyText(ctx, LINES, key, names(ctx));
// A story line said by `who`, or by the least talkative of the group (not the one passing by).
export const tell = (ctx, key, who = null) => (who ? ctx.say(who, text(ctx, key)) : ctx.anyone(text(ctx, key), ctx.roles.filter((r) => r !== 'visitor')));
// A conversation; 'b' is never the visitor, who has a slot of their own.
export const talk = (ctx, key, a = ctx.friend('visitor'), except = ['visitor']) => storyTalk(ctx, LINES, key, { a, vars: names(ctx), except });

// How the friends call the guest and the visitor ("Good morning, Bear.").
export const callName = (ctx, role) => {
  const c = ctx.character(role);
  return c && c !== role ? L().call(String(characterName(c)), c) : '';
};
export const names = (ctx) => ({ guest: callName(ctx, 'guest'), visitor: callName(ctx, 'visitor'), to: ctx.cross?.dest ? L().to[ctx.cross.dest] : '' });

// Everybody present, from left to right as they stand (by drawing, for pointing and counting).
export const row = (ctx) => ROW.filter((r) => ctx.roles.includes(r)).map((r) => ctx.character(r));
export const rowRoles = (ctx) => ROW.filter((r) => ctx.roles.includes(r));

export const weAre = (n) => L().weAre(n);
// Number cards around n, never more than there are pretzels (so every answer can be handed out).
export const cards = (ctx, n) => numberCards(n, ctx.facts.shift ?? 1, { min: 1, max: Math.min(6, pretzelsInAll(ctx)) });

// ---------- Who does what (docs/concept.md, "Who says what")

// Piko asks, takes up, invites to count, counts along and says the result. The guest hands things out, claims,
// notices and names its own mistake. Without a guest (never at the crossroads by the setup), another friend.
export const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
export const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend());
export const one = (ctx, v) => lineOf(ctx, v, names(ctx));
// The guest notices something or speaks of itself, Piko says the result: those sentences stay with them.
export const guestSays = (ctx, v) => ctx.say(guest(ctx), one(ctx, v), { keep: true });
export const pikoSays = (ctx, v) => ctx.say(piko(ctx), one(ctx, v), { keep: true });
// What was answered: the child's answer, or the friend's in a group question; null when nothing was asked.
export const said = (result) => (result && !result.none ? result.value : null);

// ---------- Pretzels: one for each of us
//
// ctx.cross.has: { role: id } of whoever holds one; ctx.cross.spare: ids left over in the guest's hand;
// ctx.cross.bag: how many are still in the bag. The guest gives to everybody else first and to itself last, so
// whoever goes without is the guest, or the one who just joined us.

export const handOf = (ctx, role) => HAND(STAND[role], ctx.character(role));
export const order = (ctx) => [...rowRoles(ctx).filter((r) => r !== PARTNER && r !== 'visitor'), ...rowRoles(ctx).filter((r) => r === 'visitor'), ...rowRoles(ctx).filter((r) => r === PARTNER)];
export const without = (ctx) => order(ctx).filter((r) => !ctx.cross.has[r]);
export const handed = (ctx) => Object.keys(ctx.cross.has).filter((r) => ctx.roles.includes(r)).length;
export const pretzelsInAll = (ctx) => (ctx.cross ? handed(ctx) + ctx.cross.spare.length + ctx.cross.bag : 6);

// The bag of pretzels: whoever brings it today shows it (bringing rotates, the player's character too), says
// what it is for, and the guest takes it to hand them out. The bag holds one or two more than we are.
export async function pretzelBag(ctx) {
  const who = ctx.brings('pretzels'), at = STAND[who] ?? STAND.piko;
  ctx.cross.bag = ctx.roles.length + 1 + Math.floor(ctx.random() * 2);
  await ctx.stage.add('pretzel-bag', MORNING.bag, HAND(at, ctx.character(who)), { size: MORNING_SIZE.bag, layer: 'front' });
  if (who === 'player') await talk(ctx, 'pretzelsMine', piko(ctx));
  else await tell(ctx, 'pretzels', who);
  if (who !== PARTNER) await ctx.stage.move('pretzel-bag', bagAt(ctx, STAND.guest), 600);
}

// Where the guest holds the bag of pretzels, standing at `at`.
export const bagAt = (ctx, at) => ({ x: at.x - 46, y: HAND(at, ctx.character(guest(ctx))).y });

// What everybody holds, shown or not (not while they stand with their backs to us).
export function showHeld(ctx, visible) {
  for (const id of Object.values(ctx.cross.has)) ctx.stage.show(id, visible);
  ctx.stage.show('pretzel-bag', visible);
}

// Somebody walks: whatever they hold goes along.
export async function walkWith(ctx, role, at) {
  const c = ctx.character(role), id = ctx.cross.has[role];
  await Promise.all([
    ctx.stage.walk(c, at),
    id ? ctx.stage.move(id, HAND(at, c), 700) : null,
    // The guest keeps the bag of pretzels.
    role === PARTNER && ctx.stage.where?.('pretzel-bag') ? ctx.stage.move('pretzel-bag', bagAt(ctx, at), 700) : null,
  ]);
}

// ---------- The one passing by

// Somebody comes along the path from the right and stops with us. They never claim, count or
// answer (exactly one guest): the hiker of the way to the mill.
export async function comesAlong(ctx, dest) {
  const x = ctx.cross;
  const taken = ctx.roles.map((r) => ctx.character(r));
  x.visitor = ctx.pick(PICKABLE.filter((c) => !taken.includes(c)));
  x.dest = dest;
  await ctx.stage.addCharacter(x.visitor, OFF.right, 'visitor', { standing: true });
  await tell(ctx, 'someoneComing');
  await ctx.stage.walk(x.visitor, STAND.visitor);
  ctx.join('visitor', x.visitor, { maths: false });
}

// The one passing by says goodbye and goes the way the signpost showed, taking their pretzel along.
export async function leave(ctx) {
  const x = ctx.cross;
  if (x.left || !x.visitor) return;
  x.left = true;
  await ctx.say('visitor', ctx.pick(L().bye));
  await ctx.anyone(L().byeVisitor(callName(ctx, 'visitor')), ctx.roles.filter((r) => r !== 'visitor'));
  const id = x.has.visitor;
  if (id) ctx.stage.remove(id);
  delete x.has.visitor;
  ctx.leave('visitor');
  await ctx.stage.walk(x.visitor, OFF[SIDE[x.dest] ?? 'left']);
}

// ---------- The frame of a visit

// Arriving: the guest waits on the bench, Piko and the player's character come along the path, the guest gets up,
// comes over and says one line.
export async function arrive(ctx) {
  const { stage } = ctx;
  ctx.cross = { visitor: null, dest: null, left: false, aside: false, made: 0, bag: 0, has: {}, spare: [], ready: [], bench: false, dry: new Set(), seated: [] };
  stage.backdrop();
  for (const [id, m] of Object.entries(MARKS)) await stage.add(id, '', m.at, { size: m.size, layer: 'front' });
  const hasGuest = ctx.roles.includes(PARTNER);
  if (hasGuest) await stage.addCharacter(ctx.character(PARTNER), BENCH, PARTNER, { standing: true });
  for (const r of [TEACHER, 'player']) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
  await Promise.all([TEACHER, 'player'].map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
  if (hasGuest) await stage.walk(ctx.character(PARTNER), STAND.guest);
  await tell(ctx, 'goodMorning', hasGuest ? PARTNER : piko(ctx));
}

// Setting off: one closing line; the pretzels are put away for the way, and everybody stays at the signpost.
export async function setOff(ctx) {
  await tell(ctx, 'closing', piko(ctx));
  for (const id of [...Object.values(ctx.cross.has), ...ctx.cross.spare, ...ctx.cross.ready]) ctx.stage.remove(id);
  ctx.cross.has = {};
  ctx.cross.spare = [];
  ctx.cross.ready = [];
  ctx.stage.remove('pretzel-bag');
  if (ctx.stage.where?.('bench-cloth')) ctx.stage.remove('bench-cloth');
}

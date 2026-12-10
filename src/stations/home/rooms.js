// The way through the house (the user's rule, 10 December 2026): every visit at home starts in the kids' room, and
// every visit plays in at least two rooms. A visit whose activity plays in another room (the kitchen, the dining
// room, the jumping room) arrives in the kids' room first and then goes on there: arriveHome() before the script's
// own backdrop. A visit whose activity plays in the kids' room (tidying up, hide and seek, the shape box) goes on to
// the kitchen at the end for a drink: kitchenAfter() before going out.
//
// No maths here: it is story talk only, so that the house feels like a house (docs/concept.md, storytelling).
// The player's character only asks ("Shall we go to the kitchen?"); a friend answers.
import { text, talk as storyTalk } from '../story.js';
import { LINES } from './rooms-lines.js';
import { OFF, STAND, ROOM_STAND, BY } from './scene.js';

// Which room each activity plays in (src/stage/backdrops/home.js).
export const ROOM = {
  'bake-order': 'kitchen', 'bake-cake': 'kitchen', 'lay-table': 'dining',
  'tidy-room': 'bedroom', 'hide-seek': 'bedroom', 'shape-box': 'bedroom',
  'build-stairs': 'jumping', 'soft-shapes': 'jumping',
};
const TO = { kitchen: 'toKitchen', dining: 'toDining', jumping: 'toJumping' };

const talk = (ctx, key) => storyTalk(ctx, LINES, key);
// Everybody comes in through the door on the left and goes to their place.
async function comeIn(ctx, spots) {
  const { stage } = ctx;
  for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
  await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), spots[r], 1400 + i * 250)));
}
// Everybody leaves through the door on the right (in the kids' room, the door to the kitchen).
const goThrough = (ctx) => Promise.all(ctx.roles.map((r, i) => ctx.stage.walk(ctx.character(r), { x: OFF.right.x + i * 120, y: OFF.right.y }, 1800 + i * 200)));

// The arrival in the kids' room, then on to `room`. Nothing happens for an activity in the kids' room itself: its
// own beginning is the arrival there. The script shows its own room next (stage.backdrop()).
export async function arriveHome(ctx, room = ROOM[ctx.plan?.activity]) {
  if (!TO[room]) return;
  ctx.stage.backdrop('bedroom');
  await comeIn(ctx, ROOM_STAND);
  await talk(ctx, 'arrive');
  await talk(ctx, TO[room]);
  await goThrough(ctx);
}

// After playing in the kids' room: everybody goes to the kitchen, and whoever's turn it is gets juice from the
// fridge (it rotates, the player's character too: then it asks, and a friend answers).
export async function kitchenAfter(ctx) {
  const { stage } = ctx;
  await talk(ctx, 'hungry');
  await goThrough(ctx);
  stage.backdrop('kitchen');
  await comeIn(ctx, STAND);
  const who = ctx.brings('juice');
  if (who === 'player') await talk(ctx, 'juiceMine');
  else await ctx.say(who, text(ctx, LINES, 'juice'));
  await stage.walk(ctx.character(who), BY.fridge, 900);
  await stage.walk(ctx.character(who), STAND[who], 900);
  if (who !== 'player') await ctx.say(who, text(ctx, LINES, 'here'));
  await ctx.anyone(text(ctx, LINES, 'yum'));
}

// The kitchen's own talk about going on, when Piko does not ask whether we go out again.
export const moveOn = (ctx) => talk(ctx, 'moveOn');

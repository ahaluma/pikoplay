// The playground as the script sees it: places in script units, which here are the stage's own units (the
// backdrop src/stage/backdrops/playground.js).
import { layout, place, LINE, KIDS, QUEUE, RINGS, STEP_COUNTS, TRAIN } from '../../stage/backdrops/playground.js';
import { thingPicture, cardPicture, THING_SIZE, slideBlockSize } from '../../stage/things.js';

export const SCALE = 1;
export const toStage = (p) => ({ x: p.x, y: p.y });

const L = layout();
const at = (name) => { const p = place(name, L); return { x: p.x, y: p.y }; };

export { LINE, KIDS, RINGS };
export const STAND = Object.fromEntries(Object.entries(L.seats).map(([role, p]) => [role, { ...p }]));
export const OFF = { left: at('left'), right: at('right') };
// The places in the line, from the ladder to the left; spread out, further apart.
export const SPOT = Array.from({ length: LINE.places + 2 }, (_, i) => at(`line:${i}`));
export const WIDE = Array.from({ length: LINE.places }, (_, i) => at(`wide:${i}`));
export const LADDER = at('ladder');
export const TOP = at('top');
export const BOTTOM = at('bottom');
export const AWAY = at('away');
// Somebody who stands beside a place, not in it (the child's character after tapping a taken place).
export const beside = (i) => ({ x: SPOT[i].x + 22, y: SPOT[i].y + 26 });
// The size of a place mark the child taps: about one standing figure.
export const MARK_SIZE = [38, 70];
// A mark's middle: a little above the ground, where the figure's body is.
export const markAt = (i) => ({ x: SPOT[i].x, y: SPOT[i].y - 60 });

// ---------- The steps up to the slide

// How many steps there are for a range: 3, 5 or 10.
export const stepsFor = (range) => STEP_COUNTS.find((n) => n >= range) ?? STEP_COUNTS.at(-1);
// Standing on top of step i (1 to n); the middle of block j (0 at the bottom) of step i; the middle of the whole
// step; where a block lies that fell off.
export const STEP_AT = (n, i) => at(`step:${n}:${i}`);
export const BLOCK_AT = (n, i, j) => at(`block:${n}:${i}:${j}`);
export const TOWER_AT = (n, i) => at(`tower:${n}:${i}`);
export const FALLEN_AT = (n) => at(`fallen:${n}`);
// The places of the line with n steps, the first at the top: place p stands on step n - p; who does not fit
// stands on the path below the steps.
export const lineSpots = (n) => Array.from({ length: n + LINE.places }, (_, p) => (p < n ? STEP_AT(n, n - p) : at(`below:${n}:${p - n}`)));
// At the mats: the places at the foot of the steps, where who has no mat yet waits.
export const footSpots = (n) => Array.from({ length: LINE.places }, (_, k) => at(`foot:${n}:${k}`));
// The step a place of the line stands on, or null below the steps.
export const stepOfPlace = (n, p) => (p < n ? n - p : null);
// Beside a place, not in it: on the path in front of it (the child's character after tapping a taken place).
const PATH_Y = at('line:0').y;
export const besideSpot = (p) => ({ x: p.x + 22, y: PATH_Y + 26 });
export const markOver = (p) => ({ x: p.x, y: p.y - 60 });
// The guest's own tower of spare blocks: block j from the bottom, and standing on top of k blocks. The box at
// the foot of the ladder with the mats and the spare blocks.
export const PILE_AT = (n, j) => at(`pile:${n}:${j}`);
export const ONPILE_AT = (n, k) => at(`onpile:${n}:${k}`);
export const BOX = at('box');
// A mat somebody holds: in front of them, a little above the ground.
export const HELD = (p) => ({ x: p.x + 18, y: p.y - 34 });
// A sun hat held up in front of somebody (or lying `low` units lower, at their feet); where the wind brings it from.
export const HAT_AT = (p, low = 0) => ({ x: p.x - 16, y: p.y - 48 + low });
export const WIND_FROM = at('wind:0');
export const STEP_PICTURES = { block: (n, colour) => thingPicture('slide-block', n * 10 + colour), mat: (i) => thingPicture('slide-mat', i), box: () => thingPicture('mat-box'), shoe: () => thingPicture('shoe'), hat: (i) => thingPicture('sun-hat', i) };
export const STEP_SIZE = { mat: THING_SIZE['slide-mat'], box: THING_SIZE['mat-box'], shoe: THING_SIZE.shoe, hat: THING_SIZE['sun-hat'], block: (n) => slideBlockSize(n).map((v) => v / 2), tower: (n, i) => { const [w, h] = slideBlockSize(n); return [w / 2, (h * i) / 2]; } };

// ---------- The ice-cream van

export const QUEUE_SPOT = Array.from({ length: QUEUE.places }, (_, i) => at(`queue:${i}`));
export const SELLER = STAND.seller;
export const HOLDER = Array.from({ length: 5 }, (_, i) => at(`holder:${i}`));
export const COUNTER = Array.from({ length: 9 }, (_, i) => at(`counter:${i}`));
export const CHAIN = Array.from({ length: RINGS }, (_, i) => at(`chain:${i}`));
export const HOOK = [at('hook:0'), at('hook:1')];
export const LOOSE = Array.from({ length: 3 }, (_, i) => at(`loose:${i}`));
export const BENCH_SPOT = Array.from({ length: 3 }, (_, i) => at(`bench:${i}`));
export const TREAT = Array.from({ length: 3 }, (_, i) => at(`treat:${i}`));
export const BIN = at('bin');
// Whoever was served walks off with their ice cream, past the front of the van.
export const SERVED = Array.from({ length: 3 }, (_, i) => at(`served:${i}`));
// A queue mark's middle, about where a standing figure's body is.
export const queueMarkAt = (i) => ({ x: QUEUE_SPOT[i].x, y: QUEUE_SPOT[i].y - 60 });

export const VAN_PICTURES = {
  ring: (c) => thingPicture('ring', c), gap: () => thingPicture('ring-gap'), hook: () => thingPicture('hook'),
  cone: (flavour, scoops) => thingPicture('cone', flavour * 10 + scoops), scoop: (flavour) => thingPicture('scoop', flavour),
  napkin: () => thingPicture('crumpled'),
  // A card: a cone with one scoop of the flavour, so the child chooses by colour, not by reading.
  flavourCard: (flavour) => cardPicture('cone', flavour * 10 + 1),
  // A hand held up with k fingers, and the same as an answer card (ordering with the fingers).
  hand: (k) => thingPicture('hand', k), handCard: (k) => cardPicture('hand', k),
};
// Paying (G10, a level up from 6): three little heaps of money on the counter, coins one above the other.
export const MONEY = (h, k) => ({ x: HOLDER[2 * h].x + ((k % 3) - 1) * 13, y: HOLDER[2 * h].y - 10 - Math.floor(k / 3) * 16 });
export const MONEY_PICTURES = { coin: (v) => thingPicture('coin', v), note: () => thingPicture('note') };
export const MONEY_SIZE = { coin: THING_SIZE.coin, note: THING_SIZE.note };
export const VAN_SIZE = { ring: THING_SIZE.ring, gap: THING_SIZE['ring-gap'], hook: THING_SIZE.hook, cone: THING_SIZE.cone, scoop: THING_SIZE.scoop, napkin: THING_SIZE.crumpled, hand: THING_SIZE.hand };

// ---------- The frog pond

// The lily pads from 0 to home (5 or 10): where each lies. Pip sits a little above the middle of a pad, his
// mum on the pad with the highest number; at home Pip sits beside her.
export const PAD = (i, home) => at(home > 5 ? `pad:${i}` : `pad5:${i}`);
export const PIP_AT = (i, home) => { const p = PAD(i, home); return i === home ? { x: p.x - 14, y: p.y - 12 } : { x: p.x, y: p.y - 12 }; };
export const MUM_AT = (home) => { const p = PAD(home, home); return { x: p.x + 12, y: p.y - 18 }; };
// A fly sits on the pad's rim; above it when it only buzzes there. A leaf covers the number.
export const FLY_AT = (i, home, high = false) => { const p = PAD(i, home); return { x: p.x + 14, y: p.y - (high ? 70 : 20) }; };
export const NUMBER_AT = (i, home) => { const p = PAD(i, home); return { x: p.x, y: p.y + 2 }; };
export const BUZZ = at('buzz');
export const WIND = [at('wind:0'), at('wind:1')];
// Where the frogs dive: just under the water at their pad.
export const UNDER = (home) => { const p = PAD(home, home); return { x: p.x, y: p.y + 40 }; };

export const POND_PICTURES = {
  pad: (i) => thingPicture('lily-pad', i), frog: (open = false) => thingPicture('frog', open ? 1 : 0), mum: () => thingPicture('frog-mum'),
  fly: () => thingPicture('fly'), leaf: () => thingPicture('leaf'), flower: () => thingPicture('flower', 1),
};
export const POND_SIZE = { pad: THING_SIZE['lily-pad'], frog: THING_SIZE.frog, mum: THING_SIZE['frog-mum'], fly: THING_SIZE.fly, leaf: THING_SIZE.leaf, flower: [18, 21] };

// ---------- The seesaw and the sandpit

// Who sits on the seesaw: side 0 (left) or 1 (right), 'down', 'up' or 'level'; inner: a second rider.
export const RIDE = (side, how, inner = false) => at(inner ? `ride:${side}:in:${how}` : `ride:${side}:${how}`);
export const SEESAW_AT = at('seesaw');
export const BY = [at('by:0'), at('by:1')];
export const STICK_AT = at('stick');
// The foot of the measuring stick, where its line thing stands (it is drawn from the ground up).
export const STICK_FOOT = (() => { const p = at('stick'); return { x: p.x + 0.55 * 60, y: p.y }; })();
export const SAND = [at('sand:0'), at('sand:1'), at('sand:2')];
export const HEAP = at('heap');
export const MOULD = at('mould');
export const MOULD2 = at('mould2');
export const TYRE = [at('tyre:0'), at('tyre:1')];
export const BUCKET = [at('bucket:0'), at('bucket:1')];
export const OVER = { mould: at('over:mould'), bucket: at('over:bucket') };
export const CAKE = Array.from({ length: 6 }, (_, i) => at(`cake:${i}`));
export const SHARE = (r, j) => at(`share:${r}:${j}`);

export const SEESAW_PICTURES = {
  seesaw: (down = null) => thingPicture('seesaw', down === null ? 0 : down + 1), line: (h) => thingPicture('stick-line', h),
  bucket: (cap, n) => thingPicture('bucket', cap * 10 + n), mould: (parts, n) => thingPicture('mould', parts * 10 + n), cake: () => thingPicture('sand-cake'),
  tyre: () => thingPicture('tyre'), wing: (h) => thingPicture('wing-level', h),
};
export const SEESAW_SIZE = { seesaw: THING_SIZE.seesaw, line: THING_SIZE['stick-line'], bucket: THING_SIZE.bucket, mould: THING_SIZE.mould, cake: THING_SIZE['sand-cake'], tyre: THING_SIZE.tyre, wing: THING_SIZE['wing-level'], spot: [60, 30] };

// ---------- The little train

export { TRAIN };
// The middle of car i (0 the first, right behind the locomotive), where whoever sits in it stands, the locomotive
// and the driver in its cab.
export const WAGON = Array.from({ length: TRAIN.cars }, (_, i) => at(`wagon:${i}`));
export const ABOARD = Array.from({ length: TRAIN.cars }, (_, i) => at(`aboard:${i}`));
export const LOCO = at('loco');
export const CAB = at('cab');
export const TRAIN_PICTURES = { loco: () => thingPicture('locomotive'), car: (i) => thingPicture('train-car', i) };
export const TRAIN_SIZE = { loco: THING_SIZE.locomotive, car: THING_SIZE['train-car'] };

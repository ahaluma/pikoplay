// The meadow as the script sees it: places in script units, which here are the stage's own units (the backdrop
// src/stage/backdrops/meadow.js).
import { layout, place, SPOT_COUNT, BRANCH_COUNT } from '../../stage/backdrops/meadow.js';
import { animalPicture, ANIMAL_SIZE } from '../../stage/animals.js';
import { thingPicture, THING_SIZE } from '../../stage/things.js';

export const SCALE = 1;
export const toStage = (p) => ({ x: p.x, y: p.y });

const L = layout();
const at = (name) => { const p = place(name, L); return { x: p.x, y: p.y }; };
const area = (name) => { const p = place(name, L); return { at: { x: p.x, y: p.y }, size: [p.rx, p.ry] }; };

export const OFF = { left: at('left'), right: at('right') };
export const STAND = { piko: at('stand:piko'), player: at('stand:player'), guest: at('stand:guest') };
export const SPOTS = Array.from({ length: SPOT_COUNT }, (_, i) => at(`spot:${i}`));
export const BRANCHES = Array.from({ length: BRANCH_COUNT }, (_, i) => at(`branch:${i}`));
export const DOOR = at('door');
export const BEHIND = { shed: at('behind:shed'), tree: at('behind:tree') };
export const SKY = { left: at('sky:left'), right: at('sky:right') };
// Where somebody coming waits in sight before stepping onto the meadow: in the shed's door, or up in the sky.
export const WAITING = (kind, i = 0) => (kind === 'blackbirds' ? { x: 1020 + i * 48, y: 52 + (i % 2) * 22 } : { x: DOOR.x + i * 22, y: DOOR.y + i * 6 });
// The places a script points at or the child moves things to (invisible things on the stage).
export const MARKS = { door: area('door'), tree: area('tree'), meadow: area('meadow'), waiting: area('waiting') };
// Where the apple or the blueberries somebody brought lies: on the top rail of the fence, nearest the friends.
export const ON_FENCE = at('rail:0');
// Where the friends stand when they go over to the signpost at the left end of the path, in front of it.
export const BY_SIGNPOST = { piko: at('post:piko'), player: at('post:player'), guest: at('post:guest') };

export const PICTURES = {
  animal: (kind, opts) => animalPicture(kind, opts),
  gift: (kind) => thingPicture(kind === 'blackbirds' ? 'berries' : 'whole-apple'),
};
export const SIZE = { animal: (kind) => ANIMAL_SIZE[kind], gift: (kind) => THING_SIZE[kind === 'blackbirds' ? 'berries' : 'whole-apple'] };

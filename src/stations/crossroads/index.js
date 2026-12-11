// The crossroads as the frame plays it: one visit of the planned activity, on the stage, through the visit
// runner. The same contract as the pond (src/stations/pond/index.js); the day begins here.
//
//   play({ root, child, model, plan, speed, mute }) resolves to { state, brought, claims }
import stateModels from '../../../content/model/states/index.js';
import { ageGroup } from '../../core/age-group.js';
import { playVisit } from '../../play/visit.js';
import { stageFor, dayOf } from '../stage-for.js';
import { ScriptStage } from '../../stage/script-stage.js';
import { crossroadsBackdrop } from '../../stage/backdrops/crossroads.js';
import { chooseGuest } from '../pond/index.js';
import { PLACE_IDS } from '../index.js';
import { toStage, SCALE } from './scene.js';
import pretzels from './pretzels.js';
import wayToMill from './way-to-mill.js';
import { atSignpost, tiredAtSignpost } from './signpost.js';
import { signOf } from '../../frame/day.js';

export const SCRIPTS = { pretzels, 'way-to-mill': wayToMill };
// Every activity plays at the signpost (the meadow is the pasture now, a place of its own: src/stations/pasture).
// The signs of places that cannot be played yet are grey.
const atTheSignpost = { backdrop: () => crossroadsBackdrop(signsOf(PLACE_IDS)), toStage, scale: SCALE };
const SCENES = {
  pretzels: atTheSignpost,
  'way-to-mill': atTheSignpost,
};

// The sign each built station is reached by: the brook lies on the way to the playground.
export const signsOf = (ids) => [...new Set(ids.map(signOf))];

export async function play({ root, child, model, plan, speed = 1, mute = false, random = Math.random, sim = null, day = null }) {
  const script = SCRIPTS[plan.activity];
  if (!script) throw new Error(`The crossroads has no script for ${plan.activity}`);
  const sm = stateModels.find((s) => s.activity === plan.activity);
  const profile = child.state?.profile ?? { age: child.age, character: child.character };
  const player = profile.character ?? child.character ?? 'smiley';
  // The brook is reached by the playground sign: the bridge is on the way to the playground (docs/station-plans.md,
  // the brook).
  const scene = SCENES[plan.activity];
  const { scripted, hush } = stageFor({ root, speed, mute, group: ageGroup(profile.age ?? child.age), player, sex: profile.sex ?? null, sim },
    (stage) => new ScriptStage(stage, { backdrop: scene.backdrop(), toStage: scene.toStage, scale: scene.scale }));
  const result = await playVisit({
    model, sm, plan, script, stage: scripted, cast: { player, guest: chooseGuest(plan, player, random, profile.sex ?? null) },
    state: child.state ?? { profile }, day: dayOf(day), random, brought: child.memory?.brought ?? [], claims: child.memory?.claims ?? [],
  });
  hush();
  return { state: result.state, brought: result.brought, claims: result.claims };
}

// The signpost between two places (src/stations/crossroads/signpost.js), as the frame plays it.
//   signpost({ root, child, outing, from, signs, wish, speed, mute }) resolves to { sign, who }
//   outing: today's outing (src/frame/day.js); from: the side the group comes back from, or null.
export async function signpost({ root, child, outing, from = null, signs, wish = [], speed = 1, mute = false, random = Math.random, sim = null }) {
  const { hush, scripted, cast, group } = signpostStage({ root, child, outing, signs, speed, mute, sim });
  const result = await atSignpost({
    stage: scripted, cast, group, random, from, back: outing.back, signs,
    turn: outing.turn, chooser: outing.chooser, wish,
  });
  hush();
  return result;
}

// The play time is over: the friends get tired at the signpost and say goodbye (tiredAtSignpost).
//   tired({ root, child, outing, from, signs, speed, mute })
export async function tired({ root, child, outing, from = null, signs, speed = 1, mute = false, random = Math.random, sim = null }) {
  const { hush, scripted, cast, group } = signpostStage({ root, child, outing, signs, speed, mute, sim });
  await tiredAtSignpost({ stage: scripted, cast, group, random, from });
  hush();
}

function signpostStage({ root, child, outing, signs, speed, mute, sim }) {
  const profile = child.state?.profile ?? { age: child.age, character: child.character };
  const player = profile.character ?? child.character ?? 'smiley';
  const group = ageGroup(profile.age ?? child.age);
  const { scripted, hush } = stageFor({ root, speed, mute, group, player, sex: profile.sex ?? null, sim },
    (stage) => new ScriptStage(stage, { backdrop: crossroadsBackdrop(signs), toStage, scale: SCALE }));
  const guest = outing.guest && outing.guest !== player ? outing.guest : null;
  return { hush, scripted, cast: { player, guest }, group };
}

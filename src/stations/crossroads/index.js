// The crossroads as the frame plays it: one visit of the planned activity, on the stage, through the visit
// runner. The same contract as the pond (src/stations/pond/index.js); the day begins here.
//
//   play({ root, child, model, plan, speed, mute }) resolves to { state, brought, claims }
import stateModels from '../../../content/model/states/index.js';
import { ageGroup } from '../../core/age-group.js';
import { playVisit } from '../../play/visit.js';
import { Stage } from '../../stage/stage.js';
import { ScriptStage } from '../../stage/script-stage.js';
import { Speaker } from '../../stage/speech.js';
import { beat } from '../../stage/tools.js';
import { crossroadsBackdrop } from '../../stage/backdrops/crossroads.js';
import { chooseGuest } from '../pond/index.js';
import { PLACE_IDS } from '../index.js';
import { toStage, SCALE } from './scene.js';
import pretzels from './pretzels.js';
import whoComesAlong from './who-comes-along.js';
import wayToMill from './way-to-mill.js';
import meadow from './meadow.js';
import * as meadowScene from './meadow-scene.js';
import { meadowBackdrop } from '../../stage/backdrops/meadow.js';
import { atSignpost, tiredAtSignpost } from './signpost.js';
import { signOf } from '../../frame/day.js';

export const SCRIPTS = { pretzels, 'who-comes-along': whoComesAlong, 'way-to-mill': wayToMill, meadow };
// Where each activity plays: at the signpost, or at the fence of the meadow by the crossroads (each with its own
// script units). The signs of places that cannot be played yet are grey.
const atTheSignpost = { backdrop: () => crossroadsBackdrop(signsOf(PLACE_IDS)), toStage, scale: SCALE };
const SCENES = {
  pretzels: atTheSignpost,
  'who-comes-along': atTheSignpost,
  'way-to-mill': atTheSignpost,
  meadow: { backdrop: meadowBackdrop, toStage: meadowScene.toStage, scale: meadowScene.SCALE },
};

// The sign each built station is reached by: the brook lies on the way to the playground.
export const signsOf = (ids) => [...new Set(ids.map(signOf))];

const today = () => new Date().toISOString().slice(0, 10);

export async function play({ root, child, model, plan, speed = 1, mute = false, random = Math.random }) {
  const script = SCRIPTS[plan.activity];
  if (!script) throw new Error(`The crossroads has no script for ${plan.activity}`);
  const sm = stateModels.find((s) => s.activity === plan.activity);
  const profile = child.state?.profile ?? { age: child.age, character: child.character };
  const player = profile.character ?? child.character ?? 'smiley';
  beat.tempo = speed;
  const speaker = new Speaker({ tempo: speed, mute, group: ageGroup(profile.age ?? child.age), player, sex: profile.sex ?? null });
  const stage = new Stage(root, { speaker });
  speaker.wake();
  // The brook is reached by the playground sign: the bridge is on the way to the playground (docs/station-plans.md,
  // the brook).
  const scene = SCENES[plan.activity];
  const scripted = new ScriptStage(stage, { backdrop: scene.backdrop(), toStage: scene.toStage, scale: scene.scale });
  const result = await playVisit({
    model, sm, plan, script, stage: scripted, cast: { player, guest: chooseGuest(plan, player, random, profile.sex ?? null) },
    state: child.state ?? { profile }, day: today(), random, brought: child.memory?.brought ?? [], claims: child.memory?.claims ?? [],
  });
  stage.hush();
  return { state: result.state, brought: result.brought, claims: result.claims };
}

// The signpost between two places (src/stations/crossroads/signpost.js), as the frame plays it.
//   signpost({ root, child, outing, from, signs, wish, speed, mute }) resolves to { sign, who }
//   outing: today's outing (src/frame/day.js); from: the side the group comes back from, or null.
export async function signpost({ root, child, outing, from = null, signs, wish = [], speed = 1, mute = false, random = Math.random }) {
  const { stage, scripted, cast, group } = signpostStage({ root, child, outing, signs, speed, mute });
  const result = await atSignpost({
    stage: scripted, cast, group, random, from, back: outing.back, signs,
    turn: outing.turn, chooser: outing.chooser, wish,
  });
  stage.hush();
  return result;
}

// The play time is over: the friends get tired at the signpost and say goodbye (tiredAtSignpost).
//   tired({ root, child, outing, from, signs, speed, mute })
export async function tired({ root, child, outing, from = null, signs, speed = 1, mute = false, random = Math.random }) {
  const { stage, scripted, cast, group } = signpostStage({ root, child, outing, signs, speed, mute });
  await tiredAtSignpost({ stage: scripted, cast, group, random, from });
  stage.hush();
}

function signpostStage({ root, child, outing, signs, speed, mute }) {
  const profile = child.state?.profile ?? { age: child.age, character: child.character };
  const player = profile.character ?? child.character ?? 'smiley';
  const group = ageGroup(profile.age ?? child.age);
  beat.tempo = speed;
  const speaker = new Speaker({ tempo: speed, mute, group, player, sex: profile.sex ?? null });
  const stage = new Stage(root, { speaker });
  speaker.wake();
  const scripted = new ScriptStage(stage, { backdrop: crossroadsBackdrop(signs), toStage, scale: SCALE });
  const guest = outing.guest && outing.guest !== player ? outing.guest : null;
  return { stage, scripted, cast: { player, guest }, group };
}

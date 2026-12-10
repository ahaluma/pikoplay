// The pond as the frame plays it: one visit of the planned activity, on the stage, through the visit runner.
//
//   play({ root, child, model, plan, speed, mute, timeLeft }) resolves to { state, brought, claims }
//     brought: who brought what lately, for the world's memory (bringing rotates)
//     root   an empty element that fills the screen; the stage goes into it
//     child  { id, name, age, character, countsTo, state, memory }; child.state.profile is { age, character, countsTo }
//     plan   the controller's plan for this visit (the frame makes it and calls rememberVisit afterwards)
//     speed  1, or 0.03 in a fast run (?fast)      mute  captions instead of voices
//   timeLeft is not used yet: a visit is short, and getting tired comes with the day (step 5).
import stateModels from '../../../content/model/states/index.js';
import { ageGroup } from '../../core/age-group.js';
import { playVisit } from '../../play/visit.js';
import { Stage } from '../../stage/stage.js';
import { ScriptStage } from '../../stage/script-stage.js';
import { Speaker } from '../../stage/speech.js';
import { pickGuest, mayBeGuest } from '../../frame/day.js';
import { beat } from '../../stage/tools.js';
import { pondBackdrop } from '../../stage/backdrops/pond.js';
import { ditchBackdrop } from '../../stage/backdrops/ditch.js';
import { toStage, SCALE } from './scene.js';
import * as ditch from './ditch-scene.js';
import feedDucks from './feed-ducks.js';
import diveDucks from './dive-ducks.js';
import shareCrumbs from './share-crumbs.js';
import crossDitch from './cross-ditch.js';
import pickFlowers from './pick-flowers.js';
import crossMeadow from './cross-meadow.js';

export const SCRIPTS = { 'feed-ducks': feedDucks, 'dive-ducks': diveDucks, 'share-crumbs': shareCrumbs, 'pick-flowers': pickFlowers, 'cross-meadow': crossMeadow, 'cross-ditch': crossDitch };
// Where each activity plays: the pond itself, or the ditch past it (each with its own script units).
const SCENES = {
  'feed-ducks': { backdrop: pondBackdrop, toStage, scale: SCALE },
  'dive-ducks': { backdrop: pondBackdrop, toStage, scale: SCALE },
  'share-crumbs': { backdrop: pondBackdrop, toStage, scale: SCALE },
  'pick-flowers': { backdrop: ditchBackdrop, toStage: ditch.toStage, scale: ditch.SCALE },
  'cross-meadow': { backdrop: ditchBackdrop, toStage: ditch.toStage, scale: ditch.SCALE },
  'cross-ditch': { backdrop: ditchBackdrop, toStage: ditch.toStage, scale: ditch.SCALE },
};

const today = () => new Date().toISOString().slice(0, 10);

// The guest, when the setup has one: the guest of the day (plan.guest, src/frame/day.js), who comes along to
// every place, or anybody but the player's character (pickGuest).
export function chooseGuest(plan, player, random = Math.random, sex = null) {
  if (!plan.setup?.guests) return null;
  if (plan.guest && mayBeGuest(plan.guest, player)) return plan.guest;
  return pickGuest(player, random, sex);
}

export async function play({ root, child, model, plan, speed = 1, mute = false, random = Math.random }) {
  const script = SCRIPTS[plan.activity];
  if (!script) throw new Error(`The pond has no script for ${plan.activity}`);
  const sm = stateModels.find((s) => s.activity === plan.activity);
  const profile = child.state?.profile ?? { age: child.age, character: child.character };
  const player = profile.character ?? child.character ?? 'smiley';
  beat.tempo = speed;
  const speaker = new Speaker({ tempo: speed, mute, group: ageGroup(profile.age ?? child.age), player, sex: profile.sex ?? null });
  const stage = new Stage(root, { speaker });
  speaker.wake();
  const scene = SCENES[plan.activity];
  const scripted = new ScriptStage(stage, { backdrop: scene.backdrop(), toStage: scene.toStage, scale: scene.scale });
  const result = await playVisit({
    model, sm, plan, script, stage: scripted, cast: { player, guest: chooseGuest(plan, player, random, profile.sex ?? null) },
    state: child.state ?? { profile }, day: today(), random, brought: child.memory?.brought ?? [], claims: child.memory?.claims ?? [],
  });
  stage.hush();
  return { state: result.state, brought: result.brought, claims: result.claims };
}

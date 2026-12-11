// The playground as the frame plays it: one visit of the planned activity, on the stage, through the visit
// runner. The same contract as the pond (src/stations/pond/index.js).
//
//   play({ root, child, model, plan, speed, mute }) resolves to { state, brought, claims, frogName }
//   frogName: at the frog pond, the baby frog's names (src/core/frog-name.js); the frame keeps it in
//   child.memory.frogName.
import stateModels from '../../../content/model/states/index.js';
import { ageGroup } from '../../core/age-group.js';
import { playVisit } from '../../play/visit.js';
import { stageFor, dayOf } from '../stage-for.js';
import { ScriptStage } from '../../stage/script-stage.js';
import { playgroundBackdrop } from '../../stage/backdrops/playground.js';
import { chooseGuest } from '../pond/index.js';
import { toStage, SCALE } from './scene.js';
import { SLIDE_SCRIPTS } from './queue-slide.js';
import { VAN_SCRIPTS } from './ice-cream-van.js';
import frogPond from './frog-pond.js';
import littleTrain from './little-train.js';
import { SEESAW_SCRIPTS } from './seesaw-sandpit.js';

export const SCRIPTS = { ...SLIDE_SCRIPTS, ...VAN_SCRIPTS, 'frog-pond': frogPond, 'little-train': littleTrain, ...SEESAW_SCRIPTS };
// Which part of the playground each activity plays in (src/stage/backdrops/playground.js).
const PART = { 'slide-turn': 'slide', 'slide-mats': 'slide', 'ice-cream-van': 'van', 'little-train': 'train', 'frog-pond': 'pond', seesaw: 'seesaw', sandpit: 'seesaw' };

export async function play({ root, child, model, plan, speed = 1, mute = false, random = Math.random, sim = null, day = null }) {
  const script = SCRIPTS[plan.activity];
  if (!script) throw new Error(`The playground has no script for ${plan.activity}`);
  const sm = stateModels.find((s) => s.activity === plan.activity);
  const profile = child.state?.profile ?? { age: child.age, character: child.character };
  const player = profile.character ?? child.character ?? 'smiley';
  const { scripted, hush } = stageFor({ root, speed, mute, group: ageGroup(profile.age ?? child.age), player, sex: profile.sex ?? null, sim },
    (stage) => new ScriptStage(stage, { backdrop: playgroundBackdrop(PART[plan.activity]), toStage, scale: SCALE }));
  const visit = { ...plan, frogName: child.memory?.frogName ?? null };
  const result = await playVisit({
    model, sm, plan: visit, script, stage: scripted, cast: { player, guest: chooseGuest(plan, player, random, profile.sex ?? null) },
    state: child.state ?? { profile }, day: dayOf(day), random, brought: child.memory?.brought ?? [], claims: child.memory?.claims ?? [],
  });
  hush();
  return { state: result.state, brought: result.brought, claims: result.claims, ...(plan.activity === 'frog-pond' ? { frogName: visit.frogName } : {}) };
}

// The brook as the frame plays it: one visit of the planned activity, on the stage, through the visit runner.
// The same contract as the pond (src/stations/pond/index.js).
//
//   play({ root, child, model, plan, speed, mute }) resolves to { state, brought, claims }
import stateModels from '../../../content/model/states/index.js';
import { ageGroup } from '../../core/age-group.js';
import { playVisit } from '../../play/visit.js';
import { stageFor, dayOf } from '../stage-for.js';
import { ScriptStage } from '../../stage/script-stage.js';
import { brookBackdrop } from '../../stage/backdrops/brook.js';
import { chooseGuest } from '../pond/index.js';
import { toStage, SCALE } from './scene.js';
import mendRailing from './mend-railing.js';
import mendFloor from './mend-floor.js';
import railingBundles from './railing-bundles.js';

export const SCRIPTS = { 'mend-railing': mendRailing, 'mend-floor': mendFloor, 'railing-bundles': railingBundles };

export async function play({ root, child, model, plan, speed = 1, mute = false, random = Math.random, sim = null, day = null }) {
  const script = SCRIPTS[plan.activity];
  if (!script) throw new Error(`The brook has no script for ${plan.activity}`);
  const sm = stateModels.find((s) => s.activity === plan.activity);
  const profile = child.state?.profile ?? { age: child.age, character: child.character };
  const player = profile.character ?? child.character ?? 'smiley';
  const { scripted, hush } = stageFor({ root, speed, mute, group: ageGroup(profile.age ?? child.age), player, sex: profile.sex ?? null, sim },
    (stage) => new ScriptStage(stage, { backdrop: brookBackdrop(), toStage, scale: SCALE }));
  const result = await playVisit({
    model, sm, plan, script, stage: scripted, cast: { player, guest: chooseGuest(plan, player, random, profile.sex ?? null) },
    state: child.state ?? { profile }, day: dayOf(day), random, brought: child.memory?.brought ?? [], claims: child.memory?.claims ?? [],
  });
  hush();
  return { state: result.state, brought: result.brought, claims: result.claims };
}

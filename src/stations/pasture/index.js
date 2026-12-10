// The pasture as the frame plays it: a place of its own since the flow of 10 December 2026 (it was the meadow at
// the crossroads). One visit of the planned activity, on the meadow backdrop, through the visit runner. The same
// contract as the pond (src/stations/pond/index.js).
//
//   play({ root, child, model, plan, speed, mute }) resolves to { state, brought, claims }
import stateModels from '../../../content/model/states/index.js';
import { ageGroup } from '../../core/age-group.js';
import { playVisit } from '../../play/visit.js';
import { Stage } from '../../stage/stage.js';
import { ScriptStage } from '../../stage/script-stage.js';
import { Speaker } from '../../stage/speech.js';
import { beat } from '../../stage/tools.js';
import { meadowBackdrop } from '../../stage/backdrops/meadow.js';
import { chooseGuest } from '../pond/index.js';
import { toStage, SCALE } from './meadow-scene.js';
import meadow, { allThere } from './meadow.js';
import race from './race.js';
import eggs from './eggs.js';

export const SCRIPTS = { meadow, 'all-there': allThere, race, eggs };

const today = () => new Date().toISOString().slice(0, 10);

export async function play({ root, child, model, plan, speed = 1, mute = false, random = Math.random }) {
  const script = SCRIPTS[plan.activity];
  if (!script) throw new Error(`The pasture has no script for ${plan.activity}`);
  const sm = stateModels.find((s) => s.activity === plan.activity);
  const profile = child.state?.profile ?? { age: child.age, character: child.character };
  const player = profile.character ?? child.character ?? 'smiley';
  beat.tempo = speed;
  const speaker = new Speaker({ tempo: speed, mute, group: ageGroup(profile.age ?? child.age), player, sex: profile.sex ?? null });
  const stage = new Stage(root, { speaker });
  speaker.wake();
  const scripted = new ScriptStage(stage, { backdrop: meadowBackdrop(), toStage, scale: SCALE });
  const result = await playVisit({
    model, sm, plan, script, stage: scripted, cast: { player, guest: chooseGuest(plan, player, random, profile.sex ?? null) },
    state: child.state ?? { profile }, day: today(), random, brought: child.memory?.brought ?? [], claims: child.memory?.claims ?? [],
  });
  stage.hush();
  return { state: result.state, brought: result.brought, claims: result.claims };
}

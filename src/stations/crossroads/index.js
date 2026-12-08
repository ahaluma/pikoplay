// The crossroads as the frame plays it: one visit of the planned activity, on the stage, through the visit
// runner. The same contract as the pond (src/stations/pond/index.js); the day begins here.
//
//   play({ root, child, model, plan, speed, mute }) resolves to { state, brought }
import stateModels from '../../../content/model/states/index.js';
import { ageGroup } from '../../core/age-group.js';
import { playVisit } from '../../play/visit.js';
import { Stage } from '../../stage/stage.js';
import { ScriptStage } from '../../stage/script-stage.js';
import { Speaker } from '../../stage/speech.js';
import { beat } from '../../stage/tools.js';
import { crossroadsBackdrop } from '../../stage/backdrops/crossroads.js';
import { chooseGuest } from '../pond/index.js';
import { STATION_IDS } from '../index.js';
import { toStage, SCALE } from './scene.js';
import whoComesAlong from './who-comes-along.js';

export const SCRIPTS = { 'who-comes-along': whoComesAlong };

// The sign each built station is reached by: the brook lies on the way to the playground.
const SIGN_OF = { brook: 'playground' };
export const signsOf = (ids) => ids.map((id) => SIGN_OF[id] ?? id);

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
  // The signs of places that cannot be played yet are grey. The brook is reached by the playground sign: the
  // bridge is on the way to the playground (docs/station-plans.md, the brook).
  const scripted = new ScriptStage(stage, { backdrop: crossroadsBackdrop(signsOf(STATION_IDS)), toStage, scale: SCALE });
  const result = await playVisit({
    model, sm, plan, script, stage: scripted, cast: { player, guest: chooseGuest(plan, player, random, profile.sex ?? null) },
    state: child.state ?? { profile }, day: today(), random, brought: child.memory?.brought ?? [],
  });
  stage.hush();
  return { state: result.state, brought: result.brought };
}

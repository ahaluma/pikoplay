// Home as the frame plays it: one visit of the planned activity, on the stage, through the visit runner. The same
// contract as the pond (src/stations/pond/index.js).
//
//   play({ root, child, model, plan, speed, mute, askOut, invite }) resolves to { state, brought, claims, stay, toTreehouse }
//   askOut: () => true when Piko may ask at the end whether we go out again (src/stations/home/go-out.js);
//   invite: when the child says no, Piko invites it to the treehouse first;
//   stay: the child said no, so the day ends at home; toTreehouse: and then said yes to the treehouse.
import stateModels from '../../../content/model/states/index.js';
import { ageGroup } from '../../core/age-group.js';
import { playVisit } from '../../play/visit.js';
import { Stage } from '../../stage/stage.js';
import { ScriptStage } from '../../stage/script-stage.js';
import { Speaker } from '../../stage/speech.js';
import { beat } from '../../stage/tools.js';
import { homeBackdrop } from '../../stage/backdrops/home.js';
import { chooseGuest } from '../pond/index.js';
import { toStage, SCALE } from './scene.js';
import bakeCake from './bake-cake.js';
import bakeOrder from './bake-order.js';
import layTable from './lay-table.js';
import laySpoons from './lay-spoons.js';
import tidyRoom from './tidy-room.js';
import hideSeek from './hide-seek.js';
import shapeBox from './shape-box.js';
import buildStairs from './build-stairs.js';
import softShapes from './soft-shapes.js';
import softPatterns from './soft-patterns.js';

export const SCRIPTS = { 'bake-order': bakeOrder, 'bake-cake': bakeCake, 'lay-table': layTable, 'lay-spoons': laySpoons, 'tidy-room': tidyRoom, 'hide-seek': hideSeek, 'shape-box': shapeBox, 'build-stairs': buildStairs, 'soft-shapes': softShapes, 'soft-patterns': softPatterns };
// Which room each activity plays in (src/stage/backdrops/home.js).
const ROOM = { 'bake-order': 'kitchen', 'bake-cake': 'kitchen', 'lay-table': 'dining', 'lay-spoons': 'dining', 'tidy-room': 'bedroom', 'hide-seek': 'bedroom', 'shape-box': 'bedroom', 'build-stairs': 'jumping', 'soft-shapes': 'jumping', 'soft-patterns': 'jumping' };

const today = () => new Date().toISOString().slice(0, 10);

export async function play({ root, child, model, plan, speed = 1, mute = false, random = Math.random, askOut = null, invite = false }) {
  const script = SCRIPTS[plan.activity];
  if (!script) throw new Error(`Home has no script for ${plan.activity}`);
  const sm = stateModels.find((s) => s.activity === plan.activity);
  const profile = child.state?.profile ?? { age: child.age, character: child.character };
  const player = profile.character ?? child.character ?? 'smiley';
  beat.tempo = speed;
  const speaker = new Speaker({ tempo: speed, mute, group: ageGroup(profile.age ?? child.age), player, sex: profile.sex ?? null });
  const stage = new Stage(root, { speaker });
  speaker.wake();
  // The kids' room is the boy's or the girl's room, as in Eulentour (the girl's when the parents gave no sex).
  const backdrop = homeBackdrop(ROOM[plan.activity], { boy: profile.sex === 'boy' });
  const scripted = new ScriptStage(stage, { backdrop, toStage, scale: SCALE });
  const out = { ask: askOut ?? (() => false), invite, stay: false, treehouse: false };
  const result = await playVisit({
    model, sm, plan: { ...plan, out }, script, stage: scripted, cast: { player, guest: chooseGuest(plan, player, random, profile.sex ?? null) },
    state: child.state ?? { profile }, day: today(), random, brought: child.memory?.brought ?? [], claims: child.memory?.claims ?? [],
  });
  stage.hush();
  return { state: result.state, brought: result.brought, claims: result.claims, stay: out.stay, toTreehouse: out.treehouse };
}

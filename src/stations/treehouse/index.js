// Piko's treehouse as the frame plays it: one visit of the planned activity, on the stage, through the visit
// runner. The same contract as home (src/stations/home/index.js). It is a secret place (src/stations/index.js):
// never on the signpost; Piko invites the child at the end of a day it ended itself (src/stations/home/go-out.js).
// The guest of the day comes up too, when the game is put away (17a) and when we play (memory and the dice game
// are for three).
//
//   play({ root, child, model, plan, speed, mute }) resolves to { state, brought, claims, treehouse }
//   treehouse: what the treehouse remembers over the days, { stars, last } (the stars on the chalkboards, the game
//   played last, so that nobody chooses the same one twice in a row, and how many colour games were played, so
//   that who starts changes, and who won the dice game, who chooses the next game); the frame
//   keeps it in child.memory.treehouse.
import stateModels from '../../../content/model/states/index.js';
import { ageGroup } from '../../core/age-group.js';
import { playVisit } from '../../play/visit.js';
import { Stage } from '../../stage/stage.js';
import { ScriptStage } from '../../stage/script-stage.js';
import { Speaker } from '../../stage/speech.js';
import { beat } from '../../stage/tools.js';
import { treehouseBackdrop } from '../../stage/backdrops/treehouse.js';
import { toStage, SCALE } from './scene.js';
import { chooseGuest } from '../pond/index.js';
import tidyTreehouse from './tidy-treehouse.js';
import playTreehouse from './play-treehouse.js';

export const SCRIPTS = { 'tidy-treehouse': tidyTreehouse, 'play-treehouse': playTreehouse };

const today = () => new Date().toISOString().slice(0, 10);

export async function play({ root, child, model, plan, speed = 1, mute = false, random = Math.random }) {
  const script = SCRIPTS[plan.activity];
  if (!script) throw new Error(`The treehouse has no script for ${plan.activity}`);
  const sm = stateModels.find((s) => s.activity === plan.activity);
  const profile = child.state?.profile ?? { age: child.age, character: child.character };
  const player = profile.character ?? child.character ?? 'smiley';
  beat.tempo = speed;
  const speaker = new Speaker({ tempo: speed, mute, group: ageGroup(profile.age ?? child.age), player, sex: profile.sex ?? null });
  const stage = new Stage(root, { speaker });
  speaker.wake();
  const scripted = new ScriptStage(stage, { backdrop: treehouseBackdrop(), toStage, scale: SCALE });
  const stars = JSON.parse(JSON.stringify(child.memory?.treehouse?.stars ?? {}));
  const last = child.memory?.treehouse?.last ?? null;
  const visit = { ...plan, boards: stars, lastGame: last, colourGames: child.memory?.treehouse?.colourGames ?? 0, chooser: child.memory?.treehouse?.chooser ?? null };
  const result = await playVisit({
    model, sm, plan: visit, script, stage: scripted, cast: { player, guest: chooseGuest(plan, player, random, profile.sex ?? null) },
    state: child.state ?? { profile }, day: today(), random, brought: child.memory?.brought ?? [], claims: child.memory?.claims ?? [],
  });
  stage.hush();
  return { state: result.state, brought: result.brought, claims: result.claims, treehouse: { ...(child.memory?.treehouse ?? {}), stars, last: visit.played ?? last, colourGames: visit.colourGames, chooser: visit.chooser ?? null } };
}

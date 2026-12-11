// The stage a station plays a visit on. In the game it is the real stage with voices (src/stage/stage.js) and
// the script stage over it. In a parent's simulation without pictures (sim.quiet) it is the quiet stage
// (src/stage/quiet-stage.js), and the simulated child answers (src/play/sim-child.js).
//
//   stageFor({ root, speed, mute, group, player, sex, sim }, make) -> { scripted, hush }
//     make(stage)  builds the station's script stage over the real stage (its backdrop, units and rooms); not
//                  called without pictures, so no picture is drawn there
//     sim          null in the game; in a simulation without pictures { quiet: true, answer(spec, first, stage),
//                  speaking, acting, onStage(stage) }: how long a line and a movement take on the quiet stage's clock,
//                  and onStage gets the quiet stage, so the simulation can read its clock afterwards;
//                  { answer } in a simulation with pictures: the real stage, and the simulated child answers there
import { Stage } from '../stage/stage.js';
import { Speaker } from '../stage/speech.js';
import { beat } from '../stage/tools.js';
import { quietStage } from '../stage/quiet-stage.js';

export function stageFor({ root, speed = 1, mute = false, group, player, sex = null, sim = null }, make) {
  if (sim?.quiet) {
    const scripted = quietStage({ answer: sim.answer, speaking: sim.speaking ?? 0, acting: sim.acting ?? 0 });
    sim.onStage?.(scripted);
    return { scripted, hush() {} };
  }
  beat.tempo = speed;
  const speaker = new Speaker({ tempo: speed, mute, group, player, sex });
  const stage = new Stage(root, { speaker });
  speaker.wake();
  const scripted = make(stage);
  // A simulation with pictures: the simulated child answers on the real stage (ScriptStage.autoAnswer).
  if (sim?.answer) scripted.auto = sim.answer;
  return { scripted, hush: () => stage.hush() };
}

// The day a visit is recorded on: the simulated day, or today.
export const dayOf = (day = null) => day ?? new Date().toISOString().slice(0, 10);

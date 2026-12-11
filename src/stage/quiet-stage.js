// A stage without DOM: does everything at once, logs what is said and answers by a rule. The tests play on it
// (test/helpers/fake-stage.mjs), and so does a parent's simulation in "report only" (src/play/sim-child.js).
// It offers the same methods as the script stage (src/stage/script-stage.js, STAGE_API).
import { plain, marks } from './pointer.js';
//   answer(spec, first, stage) => value   how the "child" answers; first: the default answer (the first
//          option, every thing fed, every thing counted); stage: this stage, so an answer can take its time
//   seats: the seats of the station's backdrop (layout().seats); when given, a character whose role has no
//          seat is an error, as on the real stage (seatOf in src/stage/stage.js)
//   speaking: how long a said line takes (ms) on the stage's clock; 0 in the tests, a few seconds in a
//          simulation, so its play time runs out as a child's would; acting: the same for a movement (a thing
//          or a character moving, taken out or put in, a gesture)
export function quietStage({ answer = null, seats = null, speaking = 0, acting = 0 } = {}) {
  const things = new Map();
  const log = [];
  let clock = 0;
  const firstAnswer = async (spec) => {
    switch (spec.kind) {
      case 'number': case 'picture': return spec.options[0]?.value ?? spec.options[0];
      case 'yesno': return true;
      case 'side': return 'left';
      case 'pick': return spec.ids[0];
      case 'anywhere': return true;
      case 'countAlong': {
        for (const [i, id] of spec.ids.entries()) {
          if (spec.until?.()) break;
          await spec.onCount?.(i + 1);
          await spec.onTap?.(id);
        }
        return { counted: spec.ids.length };
      }
      case 'tapEach': {
        for (const [i, id] of spec.ids.entries()) {
          if (spec.until?.()) break;
          await spec.onTap?.(id);
          await spec.onCount?.(i + 1);
        }
        return spec.free ? null : { doubles: 0, missed: 0 };
      }
      case 'feed': {
        while (!spec.until?.() && spec.things().length && spec.targets().length) await spec.onFeed(spec.things().at(-1), spec.targets()[0]);
        return true;
      }
      case 'putOut': { for (let i = 0; i < 3; i++) await spec.onPut?.(); return 3; }
      case 'split': return { left: 1, right: spec.ids.length - 1 };
      default: throw new Error(`Unknown answer kind ${spec.kind}`);
    }
  };
  const stage = {
    log, things,
    // A room change (src/stations/home/rooms.js) is logged; the station's own backdrop is not.
    backdrop(room = null) { if (room) log.push({ room }); },
    async add(id, svg, at) { if (things.has(id)) throw new Error(`Thing ${id} exists`); things.set(id, { at, visible: true }); },
    async move(id, at) { clock += acting; const t = things.get(id); if (!t) throw new Error(`No thing ${id}`); t.at = at; },
    change(id) { if (!things.has(id)) throw new Error(`No thing ${id}`); },
    remove(id) { things.delete(id); },
    show(id, visible) { const t = things.get(id); if (t) t.visible = visible; },
    scale() {},
    where(id) { return things.get(id)?.at; },
    point() {},
    pointWith(c, at) { if (!things.has(`fig:${c}`)) throw new Error(`"${c}" is not in the scene`); log.push({ points: c, at }); },
    unpointWith() {},
    nod() {},
    async gesture() { clock += acting; },
    look() {},
    think() {},
    async addCharacter(c, at, role) { if (!role) throw new Error(`No role for ${c}`); if (seats && !seats[role]) throw new Error(`No seat for "${role}"`); things.set(`fig:${c}`, { at }); },
    async walk(c, at) { clock += acting; things.get(`fig:${c}`).at = at; },
    put(c, at) { things.get(`fig:${c}`).at = at; },
    async turn(c, back = true) { if (!things.has(`fig:${c}`)) throw new Error(`"${c}" is not in the scene`); log.push({ turn: c, back }); },
    async view(name) { log.push({ view: name }); },
    wear(c) { if (!things.has(`fig:${c}`)) throw new Error(`"${c}" is not in the scene`); log.push({ wears: c }); },
    async takeOut(id, c, at) { clock += acting; const t = things.get(id); if (!t) throw new Error(`No thing ${id}`); if (!things.has(`fig:${c}`)) throw new Error(`"${c}" is not in the scene`); log.push({ takeOut: id, from: c }); t.at = at; t.visible = true; },
    async putIn(id, c) { clock += acting; const t = things.get(id); if (!t) throw new Error(`No thing ${id}`); if (!things.has(`fig:${c}`)) throw new Error(`"${c}" is not in the scene`); log.push({ putIn: id, into: c }); t.at = things.get(`fig:${c}`).at; t.visible = false; },
    // A line with pointing marks is logged without them, with what it points at.
    async say(character, text, { at = null } = {}) { clock += speaking; log.push({ character, text: plain(text), ...(at ? { at, marks: marks(text) } : {}) }); },
    async wait(ms) { clock += ms; },
    now: () => clock,
    async answer(spec) { log.push({ answer: spec.kind }); return (answer ?? firstAnswer)(spec, firstAnswer, stage); },
  };
  return stage;
}

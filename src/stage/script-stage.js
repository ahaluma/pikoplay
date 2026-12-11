// The stage as a station script sees it (src/play/visit.js, src/stations/): things with ids, places in the
// script's own units, characters by name, and one answer() for every kind of answer. It runs on the stage
// (src/stage/stage.js), so the characters, speech, gaze and tap help are the same everywhere.
// test/helpers/fake-stage.mjs offers exactly the same methods without a DOM.
import { svg, place, positionOf, hop, thinkTime } from './tools.js';

export const STAGE_API = ['backdrop', 'add', 'move', 'change', 'remove', 'show', 'scale', 'where', 'point', 'pointWith', 'unpointWith', 'nod', 'gesture', 'look', 'think',
  'addCharacter', 'walk', 'put', 'turn', 'wear', 'takeOut', 'putIn', 'say', 'wait', 'now', 'answer', 'view'];

// The script's layers on the stage's layers: on the ground, on the water (behind the reeds and under the
// characters), and in front of everything.
const LAYER = { back: 'ground', things: 'water', front: 'things' };
const inside = (p, a) => p.x >= a.x && p.x <= a.x + a.w && p.y >= a.y && p.y <= a.y + a.h;
// A point moved inside an area, a little away from its edge.
const within = (p, a, m = 30) => ({ x: Math.min(a.x + a.w - m, Math.max(a.x + m, p.x)), y: Math.min(a.y + a.h - m, Math.max(a.y + m, p.y)) });
// A tap beside the targets or on a character is not an answer: the question waits on. A thing brought to a
// destination ({ thing, target }) is.
// How big a thing is when it comes out of a backpack or goes back in: it grows to its full size on the way.
const SMALL = 0.15;

// The kinds of answer that choose among what the stage shows (cards, thumbs, rings).
const CHOOSING = ['number', 'picture', 'yesno', 'side', 'pick'];

export const isAnswer = (v) => v === null || typeof v !== 'object' || v.next || 'target' in v;

export class ScriptStage {
  // stage: a Stage. backdrop: what stage.showStation() shows. toStage: script units to stage units, with one
  // uniform scale (pictures are scaled the same, so places on them fit). rooms: (name) => another backdrop of the
  // same place, for a station that goes from room to room (home: src/stations/home/rooms.js).
  constructor(stage, { backdrop, toStage, scale = 1, rooms = null }) {
    Object.assign(this, { stage, scenery: backdrop, rooms, toStage, unit: scale, things: new Map(), role: {} });
  }

  // ---------- Things

  // Shows the station's backdrop, or another room of it (room: a name rooms() knows), and empties the scene.
  backdrop(room = null) {
    this.stage.showStation(room && this.rooms ? this.rooms(room) : this.scenery);
    this.things.clear();
    this.role = {};
  }

  // The camera rides to a view of the backdrop: 'wide' (the place of action of the whole scene) or a closer one
  // the backdrop names, such as the sandpit (focus in src/stage/backdrops/grid.js).
  view(name) {
    return this.stage.view(name);
  }

  // Adds a thing. picture: SVG text, origin in its middle. size: [half width, half height] for tapping.
  async add(id, picture, at, { size = [40, 40], layer = 'things', scale = 1 } = {}) {
    if (this.things.has(id)) throw new Error(`Thing ${id} exists`);
    const g = svg('g', { class: 'thing', 'data-id': id }, `<g>${picture}</g>`);
    const p = this.toStage(at);
    place(g, p.x, p.y, this.unit * scale);
    this.stage.layer[LAYER[layer] ?? 'things'].append(g);
    this.things.set(id, { g, at: { ...at }, size, scale });
  }

  get(id) {
    const t = this.things.get(id);
    if (!t) throw new Error(`No thing ${id}`);
    return t;
  }

  // Stage units back to script units (toStage is one uniform scale and a shift).
  fromStage(p) {
    const o = this.toStage({ x: 0, y: 0 });
    return { x: (p.x - o.x) / this.unit, y: (p.y - o.y) / this.unit };
  }

  // An area { x, y, w, h } in script units as a place on the stage.
  region(a) {
    const c = this.toStage({ x: a.x + a.w / 2, y: a.y + a.h / 2 });
    return { ...c, rx: (a.w / 2) * this.unit, ry: (a.h / 2) * this.unit };
  }

  // A thing as something the child can move: its place, its picture to take along, its id. A character can be
  // moved too (into a car of the little train): its drawing goes along.
  grip(id) {
    if (!this.things.has(id) && this.role[id]) return { ...this.spot(id), el: this.stage.character(this.role[id]), value: id };
    return { ...this.spot(id), el: this.get(id).g, value: id };
  }

  // Where a thing is on the stage, as a place to tap or ring. A character (by its drawing) is a place too, so
  // the child can count the friends by hand.
  spot(id) {
    if (!this.things.has(id) && this.role[id]) return this.stage.place(this.role[id]);
    const t = this.get(id), p = positionOf(t.g);
    return { x: p.x, y: p.y, rx: t.size[0] * p.s, ry: t.size[1] * p.s };
  }

  async move(id, at, ms = 800) {
    const t = this.get(id);
    t.at = { ...at };
    await this.stage.slide(t.g, this.toStage(at), { ms });
  }

  change(id, picture) {
    this.get(id).g.innerHTML = `<g>${picture}</g>`;
  }

  remove(id) {
    this.things.get(id)?.g.remove();
    this.things.delete(id);
  }

  show(id, visible) {
    const t = this.things.get(id);
    if (t) t.g.style.opacity = visible ? '' : '0';
  }

  scale(id, f) {
    const t = this.get(id), p = positionOf(t.g);
    t.scale = f;
    place(t.g, p.x, p.y, this.unit * f);
  }

  // Where a thing is, or undefined when it is not on the stage (yet): scripts ask `where?.(id) ?? fallback`
  // to add a place only once, the same as the fake stage in the tests.
  where(id) {
    const t = this.things.get(id);
    return t ? { ...t.at } : undefined;
  }

  // A ring flashes around a thing or a character (by its drawing), so everybody looks there.
  point(id) {
    if (this.things.has(id)) this.stage.showTap(this.spot(id), 600);
    else if (this.role[id]) this.stage.showTap(this.stage.place(this.role[id]), 600);
  }

  // The character c points at a thing, a character or a place, in its own colour, while it talks about it
  // (docs/stage.md#the-pointer). Never golden: that stays the tap help. unpointWith(c) takes it away again;
  // without c, everybody's pointer goes.
  pointWith(c, at) {
    // Several things: one ring around all of them (the ducks that wait).
    if (Array.isArray(at)) {
      const spots = at.filter((id) => this.things.has(id) || this.role[id]).map((id) => this.spot(id));
      if (!spots.length) return this.stage.unpoint(this.key(c));
      if (spots.length === 1) return this.pointWith(c, at.find((id) => this.things.has(id) || this.role[id]));
      const x0 = Math.min(...spots.map((s) => s.x - s.rx)), x1 = Math.max(...spots.map((s) => s.x + s.rx));
      const y0 = Math.min(...spots.map((s) => s.y - s.ry)), y1 = Math.max(...spots.map((s) => s.y + s.ry));
      return this.stage.pointAt(this.key(c), { x: (x0 + x1) / 2, y: (y0 + y1) / 2, rx: (x1 - x0) / 2, ry: (y1 - y0) / 2 });
    }
    const known = this.things.has(at) || this.role[at];
    // A name that is no longer in the scene (a slat taken out): nobody points.
    if (!known && (at == null || typeof at !== 'object')) return this.stage.unpoint(this.key(c));
    const goal = known ? this.spot(at) : { rx: 30 * this.unit, ry: 30 * this.unit, ...this.toStage(at) };
    return this.stage.pointAt(this.key(c), goal, { el: this.things.has(at) ? this.get(at).g : null });
  }

  unpointWith(c = null) {
    this.stage.unpoint(c == null ? null : this.key(c));
  }

  // ---------- Characters

  // c: the drawing ('fox'); role: 'player', 'piko', 'guest' (or another seat of the backdrop, such as
  // 'visitor'), the key the stage and the cast use. The character waits outside the picture on the right and
  // walks in with walk(); with { standing: true } it already stands at `at` (the guest on the bench).
  async addCharacter(c, at, role, { standing = false } = {}) {
    if (!role) throw new Error(`No role for the character ${c}`);
    this.role[c] = role;
    const g = this.stage.addCharacter(role, c, { outside: 'right' });
    if (standing && at) {
      const p = this.toStage(at);
      place(g, p.x, p.y, positionOf(g).s);
    }
  }

  key(c) {
    const role = this.role[c];
    if (!role) throw new Error(`"${c}" is not in the scene`);
    return role;
  }

  walk(c, at) {
    return this.stage.walkTo(this.key(c), this.toStage(at));
  }

  // The character is at `at` at once, without walking there (hide and seek: it hid while we looked away).
  // hidden: it cannot be seen there (inside the chest, behind the tent), until it is put again.
  put(c, at, { hidden = false } = {}) {
    const g = this.stage.character(this.key(c)), p = this.toStage(at);
    place(g, p.x, p.y, positionOf(g).s);
    g.style.opacity = hidden ? '0' : '';
  }

  // The character turns round and looks the way the child looks (back = false: it faces us again). Then its
  // left is the child's left.
  turn(c, back = true) {
    return this.stage.turnAround(this.key(c), back);
  }

  // ---------- Backpacks

  // The character wears a backpack in this colour; the kangaroo carries its things in its pouch.
  wear(c, colour) {
    this.stage.wearPack(this.key(c), colour);
  }

  // A thing comes out of the character's backpack (from behind it) or pouch (in front of it): small at first, it
  // grows on the way to `at`. The thing may be hidden before; afterwards it shows.
  async takeOut(id, c, at, ms = 700) {
    const t = this.get(id), o = this.stage.packOpening(this.key(c)), home = t.g.parentNode, full = this.unit * t.scale;
    place(t.g, o.x, o.y, full * SMALL);
    if (o.front) this.stage.layer.things.append(t.g);
    t.g.style.opacity = '';
    t.at = { ...at };
    await this.stage.slide(t.g, this.toStage(at), { ms, arc: 40, s: full });
    if (o.front) home.append(t.g);
  }

  // A thing goes back into the character's backpack or pouch: it shrinks on the way and is hidden afterwards.
  async putIn(id, c, ms = 600) {
    const t = this.get(id), o = this.stage.packOpening(this.key(c)), home = t.g.parentNode, full = this.unit * t.scale;
    if (o.front) this.stage.layer.things.append(t.g);
    await this.stage.slide(t.g, o, { ms, arc: 40, s: full * SMALL });
    t.g.style.opacity = '0';
    place(t.g, o.x, o.y, full);
    if (o.front) home.append(t.g);
    t.at = this.fromStage(o);
  }

  nod(c) {
    if (this.role[c]) this.stage.gesture(this.role[c], 'nod');
    else if (this.things.has(c)) hop(this.get(c).g);
  }

  // A gesture of the stage (GESTURES in src/stage/stage.js): 'yawn', 'wave', ...
  gesture(c, kind) {
    return this.stage.gesture(this.key(c), kind);
  }

  think(c) {
    return this.stage.thinks(this.key(c), 900);
  }

  // The gaze shows where to look: at the player's character, another character or a thing.
  look(c, at) {
    const goal = at === 'player' || Object.values(this.role).includes(at) ? at : this.role[at] ?? (this.things.has(at) ? this.spot(at) : null);
    return this.stage.look(this.key(c), goal);
  }

  // at: { name: thing id, character or place } for the pointing marks of the line ({@name},
  // src/stage/pointer.js): the character points at each while it speaks of it.
  say(c, text, { at = null } = {}) {
    const point = at && ((name) => (at[name] == null ? this.stage.unpoint(this.key(c)) : this.pointWith(c, at[name])));
    return this.stage.say(this.key(c), text, { point });
  }

  wait(ms) {
    return this.stage.pause(ms);
  }

  now() {
    return globalThis.performance?.now() ?? Date.now();
  }

  // ---------- Answers

  // Asks the stage again until it brings an answer: a tap beside the targets or on a character does not end
  // the question. Returns the value, or null when the child did nothing in time.
  async until(ask) {
    for (;;) {
      const v = await ask();
      if (isAnswer(v)) return v;
    }
  }

  // Waits for the child's answer (see src/play/visit.js for the kinds). Resolves with the value, or null when
  // nothing came within spec.wait milliseconds. Handling is shown by the stage: glow, rings, pointing hand.
  // In a parent's simulation (this.auto, src/stations/stage-for.js) the simulated child answers.
  answer(spec) {
    return this.auto ? this.autoAnswer(spec) : this.answerByHand(spec);
  }

  // The simulated child answers on the stage (src/play/sim-child.js). A choice shows the cards, thumbs or rings
  // as for a child, and the simulated child taps the one it chose, so the parents see it; the pointing hand
  // shows a tap in the scene. Doing something (feeding, putting out, counting along) moves the things through
  // the station's own callbacks, and a ring flashes at each thing it touches. No answer: the waiting runs out
  // and the help shows, as for a child.
  async autoAnswer(spec) {
    const clock = { wait: (ms) => new Promise((done) => setTimeout(done, thinkTime(ms))), now: () => Date.now(), touch: (id) => this.point(id) };
    if (!CHOOSING.includes(spec.kind)) {
      try {
        return await this.auto(spec, () => null, clock);
      } finally {
        this.stage.clearAnswers();
      }
    }
    const shown = this.answerByHand(spec);
    const v = await this.auto(spec, () => null, clock);
    if (v != null) await this.tapFor(spec, v);
    return shown;
  }

  // The simulated child taps its choice: a button in the answer bar, or a place in the scene.
  async tapFor(spec, v) {
    const input = this.stage.input;
    if (spec.kind === 'side' || spec.kind === 'pick') {
      const at = spec.kind === 'side' ? this.region(spec.areas[v]) : this.spot(v);
      input.showHand([at]);
      await new Promise((done) => setTimeout(done, thinkTime(900)));
      input.waiter?.(v);
      return;
    }
    const values = spec.kind === 'yesno' ? [true, false] : spec.options.map((o) => o?.value ?? o);
    const i = values.findIndex((x) => x === v);
    input.bar.querySelectorAll('button')[i]?.click();
  }

  async answerByHand(spec) {
    const s = this.stage, ms = spec.wait ?? 30000;
    const things = (ids) => ids.map((id) => ({ at: this.spot(id), value: id }));
    try {
      switch (spec.kind) {
        case 'number': return await this.until(() => s.cards(spec.options, { ms }));
        case 'picture': return await this.until(() => s.input.pictures(spec.options, { ms }));
        case 'yesno': return await this.until(() => s.thumbs({ ms }));
        case 'side': {
          const areas = Object.entries(spec.areas).map(([side, a]) => ({ at: this.region(a), value: side }));
          return await this.until(() => s.tap(areas, { ms }));
        }
        case 'pick': return await this.until(() => s.tap(things(spec.ids), { ms }));
        // A tap anywhere on the scene (waking a friend who rests).
        case 'anywhere': return await s.input.tapAnywhere({ ms });
        case 'tapEach': return await this.tapEach(spec, ms);
        case 'countAlong': return await this.countAlong(spec, ms);
        // Things are moved by tap or by drag, both always (docs/concept.md, "Moving things"); the stage's
        // input (src/stage/input.js) makes the destinations magnetic.
        case 'putOut': {
          // spec.to: where the things go (a thing's id); without it, a tap on the supply puts one out.
          // spec.picture: what the finger takes out of the supply. onPut(at): at is where it was let go.
          const store = [{ ...this.spot(spec.from), value: spec.from, picture: spec.picture && `<g transform="scale(${this.unit})">${spec.picture}</g>` }];
          const goal = spec.to ? [{ ...this.spot(spec.to), value: spec.to }] : null;
          let count = 0;
          for (;;) {
            const v = await this.until(() => (goal ? s.input.drag(store, goal, { ms, next: true }) : s.tap(things([spec.from]), { ms, next: true })));
            if (v === null) return null;
            if (v.next) return count;
            if (count < (spec.max ?? 10)) {
              count += 1;
              await spec.onPut?.(v.at ? this.fromStage(v.at) : null);
            }
          }
        }
        // Feeding: pieces go to those who wait, by drag or by tap (tap a piece and then a duck, or just a
        // duck: the pieces are all alike). Only those still waiting are destinations, so only they glow.
        //   things(), targets()  what is left to give and who still waits, asked again after every piece
        //   onFeed(thing, target)   until()  true when it is over
        case 'feed': {
          for (;;) {
            if (spec.until?.()) return true;
            const pieces = spec.things().map((id) => this.grip(id));
            const waiting = spec.targets().map((id) => ({ ...this.spot(id), value: id }));
            if (!pieces.length || !waiting.length) return true;
            const v = await this.until(() => s.input.drag(pieces, waiting, { ms, any: true }));
            if (v === null) return null;
            await spec.onFeed(v.thing, v.target);
          }
        }
        case 'split': {
          // Tap a thing and then an area, or drag it there. It lies where it was let go.
          const areas = Object.entries(spec.areas).map(([side, a]) => ({ ...this.region(a), value: side, free: true }));
          for (;;) {
            const v = await this.until(() => s.input.drag(spec.ids.map((id) => this.grip(id)), areas, { ms, next: true }));
            if (v === null) return null;
            if (v.next) {
              const left = spec.ids.filter((id) => inside(this.get(id).at, spec.areas.left)).length;
              return { left, right: spec.ids.length - left };
            }
            const a = spec.areas[v.target];
            const at = v.at ? within(this.fromStage(v.at), a) : { x: a.x + 40 + Math.random() * (a.w - 80), y: a.y + 30 + Math.random() * (a.h - 60) };
            await this.move(v.thing, at, v.at ? 200 : 500);
          }
        }
        default: throw new Error(`Unknown answer kind ${spec.kind}`);
      }
    } finally {
      s.clearAnswers();
      this.stage.layer.hints.querySelectorAll('.mark').forEach((m) => m.remove());
    }
  }

  // Counting along: every tap anywhere on the scene makes the next thing light up and gets the next number
  // (spec.onCount). The child sets the pace and hits nothing (docs/concept.md, "Counting by hand"). Resolves
  // to { counted } when all are counted, or null when the child did nothing in time.
  async countAlong(spec, ms) {
    for (const [i, id] of spec.ids.entries()) {
      if (spec.until?.()) break;
      const v = await this.stage.input.tapAnywhere({ ms });
      if (v === null) return null;
      this.point(id);
      const p = this.spot(id);
      this.stage.layer.hints.append(svg('ellipse', { class: 'mark', cx: p.x, cy: p.y, rx: p.rx + 4, ry: p.ry + 4 }));
      await spec.onCount?.(i + 1);
      await spec.onTap?.(id);
    }
    return { counted: spec.ids.length };
  }

  // Tap each thing once. A thing tapped again flashes and counts as a double. Ends when all are tapped or
  // spec.until() says so.
  async tapEach(spec, ms) {
    const seen = new Set();
    let doubles = 0;
    while (seen.size < spec.ids.length && !spec.until?.()) {
      const id = await this.until(() => this.stage.tap(spec.ids.map((x) => ({ at: this.spot(x), value: x })), { ms }));
      if (id === null) return null;
      if (seen.has(id)) {
        doubles += 1;
        this.point(id);
        continue;
      }
      seen.add(id);
      const p = this.spot(id);
      this.stage.layer.hints.append(svg('ellipse', { class: 'mark', cx: p.x, cy: p.y, rx: p.rx + 4, ry: p.ry + 4 }));
      spec.onCount?.(seen.size);
      await spec.onTap?.(id);
    }
    return spec.free ? null : { doubles, missed: spec.ids.length - seen.size };
  }
}

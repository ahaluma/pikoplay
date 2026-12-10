// The stage, taken over from Eulentour: one scene that fills the screen, with layers, characters, things,
// speech and input. Stations use only the methods listed in INTERFACE. The stage knows nothing about skills,
// questions or the child's knowledge.
//
// Characters are addressed by their key in the scene, the same keys the cast uses (src/core/cast.js):
// 'piko', 'player', 'guest'. Which drawing and voice stand behind a key is set once, in addCharacter.
import { svg, place, positionOf, fly, walk, hop, wait, beat, duration } from './tools.js';
import { DRAWING, BACK, HEAD_H, HALF_WIDTH, SCALE, stamp } from './figures.js';
import { thingPicture, THING_SIZE, SIDEWAYS, threeDots } from './things.js';
import { Input } from './input.js';
import { Speaker } from './speech.js';
import { language, SOURCE } from '../core/languages.js';
import { PACKS } from '../../content/lang/index.js';
import { packFront, packBack, opening, hasPouch } from './packs.js';
import { POINTER_COLOUR, pointerShape, plain, pieces } from './pointer.js';

// From back to front.
export const LAYERS = ['world', 'ground', 'water', 'figures', 'front', 'things', 'bubbles', 'hints', 'rings'];
// Every gesture: the classes on the character and the duration in milliseconds.
const GESTURE = { nod: ['nods', 800], hop: ['', 450], wonder: ['thinks wonders', 900], wave: ['waves', 1100], chew: ['chews', 1600], think: ['thinks', 900], yawn: ['yawns', 1600] };
export const GESTURES = Object.keys(GESTURE);
// The methods a station may use.
export const INTERFACE = [
  'showStation', 'addCharacter', 'clearAnswers',
  'walkTo', 'flyTo', 'look', 'gesture', 'turnAround', 'wearPack', 'packOpening', 'pause',
  'bring', 'take', 'carry', 'put', 'pack', 'change', 'slide', 'slideBack', 'glow',
  'view', 'say', 'thinks', 'hush', 'pointAt', 'unpoint',
  'showTap', 'cards', 'thumbs', 'next', 'tap', 'drag',
];

const DEFS = `<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#e9f7ff"/></linearGradient>
  <linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78c460"/><stop offset="1" stop-color="#58a646"/></linearGradient>
  <radialGradient id="sun"><stop offset=".55" stop-color="#ffe066"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient>
  <clipPath id="circle"><circle r="27"/></clipPath>
</defs>`;

// The scene's label for screen readers, in the language that holds.
// The stage as HTML: the scene, the caption (only without sound) and the answer bar.
export const scaffold = () => `<svg id="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${(PACKS[language()] ?? PACKS[SOURCE]).talk.labels.scene}">${DEFS}${LAYERS.map((l) => `<g id="${l}"></g>`).join('')}</svg>
<div id="caption" role="status" aria-live="polite"><div class="who"><svg viewBox="-30 -30 60 60"></svg></div><div class="text"></div></div>
<div id="bar"><div id="answers"></div></div>`;

// Where a character stands when it comes into the scene. A key without a seat is an error that names the key
// and the seats there are (Eulentour showed "Kein Sitz: undefined" here). Pure.
export function seatOf(layout, key) {
  const seat = layout.seats?.[key];
  if (!seat) throw new Error(`No seat for "${key}" at the ${layout.id}; seats: ${Object.keys(layout.seats ?? {}).join(', ')}`);
  return seat;
}

// A named place as { x, y, rx, ry }. present: { key: figure } of the characters in the scene. Pure.
//   'seat:player'  the seat of a character in the scene    anything else: the backdrop's own places
// A seat is only a place while its character is in the scene: asking for the seat of somebody who is not
// there is an error, never a place at "undefined".
export function namedPlace(name, layout, backdrop, present = {}) {
  const [a, key] = String(name).split(':');
  if (a === 'seat') {
    if (!present[key]) throw new Error(`"${key}" is not in the scene, so there is no seat:${key}; in the scene: ${Object.keys(present).join(', ') || 'nobody'}`);
    return { ...seatOf(layout, key), rx: 60, ry: 30 };
  }
  const p = backdrop.place(name, layout);
  if (!p) throw new Error(`Unknown place at the ${layout.id}: ${name}`);
  return p;
}

// The size of the scene as laid out, before any turn. When a phone is held upright, css/stage.css turns #app
// by 90 degrees; getBoundingClientRect then gives the turned box (tall and narrow), and the views would be
// made for a portrait screen and drawn small inside the landscape scene (iPhone, iPad: no orientation lock).
// clientWidth and clientHeight ignore transforms, so they always give the landscape size.
export function sceneSize(scene, root) {
  for (const el of [scene, root]) {
    if (el?.clientWidth && el?.clientHeight) return [el.clientWidth, el.clientHeight];
  }
  const r = scene?.getBoundingClientRect?.() ?? {};
  return [r.width || 1600, r.height || 900];
}

export class Stage {
  // root: the element the stage stands in. speaker: replaceable for tests.
  constructor(root, { speaker = new Speaker({ tempo: beat.tempo }), patient = false } = {}) {
    root.innerHTML = scaffold();
    this.root = root;
    this.scene = root.querySelector('#scene');
    this.layer = Object.fromEntries(LAYERS.map((id) => [id, root.querySelector(`#${id}`)]));
    this.caption = root.querySelector('#caption');
    this.speaker = speaker;
    this.input = new Input({ scene: this.scene, rings: this.layer.rings, bar: root.querySelector('#answers'), patient });
    this.reset();
    globalThis.addEventListener?.('resize', () => this.backdrop && this.fit());
  }

  reset() {
    Object.assign(this, { backdrop: null, L: null, figure: {}, el: {}, carries: {}, answerBubble: null, viewName: null, vb: null, pointers: {} });
  }

  // ---------- Places

  // A place as { x, y, rx, ry }. Allowed: an object with x and y, a thing (element), the key of a character
  // (where it is now), 'seat:key', and the backdrop's own places.
  place(o) {
    if (o && typeof o === 'object') {
      if (o.dataset) {
        const p = positionOf(o), [rx, ry] = THING_SIZE[o.dataset.kind] ?? [30, 30];
        return { x: p.x, y: p.y, rx, ry };
      }
      return { rx: 30, ry: 30, ...o };
    }
    if (this.el[o]) {
      const p = positionOf(this.el[o]), f = this.figure[o];
      return { x: p.x, y: p.y - (HEAD_H[f] * p.s) / 2, rx: HALF_WIDTH[f] * p.s, ry: (HEAD_H[f] * p.s) / 2 };
    }
    return namedPlace(o, this.L, this.backdrop, this.figure);
  }

  character(key) {
    const el = this.el[key];
    if (!el) throw new Error(`"${key}" is not in the scene; in the scene: ${Object.keys(this.el).join(', ') || 'nobody'}`);
    return el;
  }

  // ---------- Setting up

  // Paints the background of a station and empties all layers. backdrop: { layout, paint, place, LAYER, views }.
  showStation(backdrop) {
    this.hush();
    this.input.clear();
    this.reset();
    this.backdrop = backdrop;
    this.L = backdrop.layout;
    const { world, ground = '', front = '' } = backdrop.paint(this.L);
    for (const l of Object.values(this.layer)) l.innerHTML = '';
    this.layer.world.innerHTML = world;
    this.layer.ground.innerHTML = ground;
    this.layer.front.innerHTML = front;
    this.scene.dataset.station = this.L.id;
    this.viewName = 'wide';
    this.fit();
    const across = this.L.width + 600;
    this.layer.world.querySelectorAll('.cloud').forEach((c, i) => c.animate?.(
      [{ transform: 'translateX(-300px)' }, { transform: `translateX(${across}px)` }],
      { duration: (90 + i * 40) * 1000, iterations: Infinity, delay: -i * 40000 }));
  }

  // Puts a character on its seat. key: 'piko', 'player' or 'guest'; figure: the drawing ('fox').
  // outside: it still waits outside the picture ('left' or 'right') and comes in with walkTo(key, 'seat:key').
  addCharacter(key, figure, { outside = null } = {}) {
    if (!DRAWING[figure]) throw new Error(`Unknown character: ${figure}`);
    const p = seatOf(this.L, key);
    this.el[key]?.remove();
    const g = svg('g', { class: `figure g${Object.keys(this.el).length + 1}`, 'data-key': key, 'data-figure': figure }, DRAWING[figure]());
    const x = outside === 'left' ? this.L.offLeft : outside === 'right' ? this.L.offRight : p.x;
    place(g, x, p.y, this.L.scale * SCALE[figure]);
    this.layer.figures.append(g);
    this.el[key] = g;
    this.figure[key] = figure;
    this.carries[key] = [];
    return g;
  }

  newThing(kind, i, x, y, s = 1) {
    const g = svg('g', { class: 'thing', 'data-kind': kind }, `<g>${thingPicture(kind, i)}</g>`);
    place(g, x, y, s);
    this.layerOf(kind).append(g);
    return g;
  }

  layerOf(kind) {
    return this.layer[this.backdrop?.LAYER?.[kind] ?? 'things'];
  }

  clearAnswers() {
    this.input.clear();
  }

  // ---------- Views

  // The part of the scene for the screen as it is now. Turning the device recomputes it.
  viewBox(name = this.viewName) {
    const [w, h] = sceneSize(this.scene, this.root);
    const v = this.backdrop.views(w, h);
    this.root.style?.setProperty('--bar', `${v.bar}px`);
    return v[name];
  }

  fit() {
    this.vb = this.viewBox();
    this.scene.setAttribute('viewBox', this.vb.join(' '));
    this.scene.dataset.view = this.viewName;
  }

  // Moves between the wide view and a closer one: a ride of 1.2 seconds, no cut.
  async view(name) {
    const to = this.viewBox(name);
    if (!to) throw new Error(`The ${this.L.id} has no view: ${name}`);
    const from = this.vb, ms = duration(1200), start = Date.now();
    this.viewName = name;
    while (Date.now() - start < ms) {
      const t = (Date.now() - start) / ms, w = t * t * (3 - 2 * t);
      this.scene.setAttribute('viewBox', from.map((v, i) => v + (to[i] - v) * w).join(' '));
      await new Promise((r) => (globalThis.requestAnimationFrame ?? setTimeout)(r, 16));
    }
    this.fit();
  }

  // ---------- Characters

  // What a character carries goes with it. i: the how-manyth thing.
  carryPlace(key, p, i, n) {
    const s = positionOf(this.character(key)).s;
    return { x: p.x + (i - (n - 1) / 2) * 12, y: p.y - HEAD_H[this.figure[key]] * s * 0.42 - i * 5 };
  }

  async move(key, to, how) {
    const f = this.character(key), p = this.place(to), load = this.carries[key];
    const start = positionOf(f), far = Math.hypot(start.x - p.x, start.y - p.y);
    if (far < 5) return;
    const along = load.map((d, i) => {
      const t = this.carryPlace(key, p, i, load.length);
      return how === 'fly' ? fly(d, t.x, t.y, 900, 160) : walk(d, t.x, t.y, Math.max(700, far * 1.6));
    });
    if (how === 'fly') {
      f.classList.add('flaps');
      await Promise.all([fly(f, p.x, p.y, 900, 160), ...along]);
      f.classList.remove('flaps');
    } else await Promise.all([walk(f, p.x, p.y, Math.max(700, far * 1.6)), ...along]);
  }

  // The character walks with small hops. Ends only when it has arrived.
  walkTo(key, to) {
    return this.move(key, to, 'walk');
  }

  // Only an owl flies.
  flyTo(key, to) {
    if (this.figure[key] !== 'piko') throw new Error(`Only Piko flies, not: ${key}`);
    return this.move(key, to, 'fly');
  }

  // The character turns its head towards the goal: the gaze shows everybody where to look.
  // goal empty: it looks straight ahead again.
  async look(key, goal = null) {
    const head = this.character(key).querySelector('.head');
    if (goal == null) head.style.transform = '';
    else {
      const here = positionOf(this.character(key)), there = this.place(goal);
      const dx = there.x - here.x, side = Math.abs(dx) < 20 ? 0 : Math.sign(dx);
      const down = there.y > here.y - 60 ? 4 : 0;
      head.style.transform = `translate(${side * 5}px,${down}px) rotate(${side * 5}deg)`;
    }
    await wait(300);
  }

  // yawn: afterwards the lids stay half closed.
  async gesture(key, kind) {
    const f = this.character(key), g = GESTURE[kind];
    if (!g) throw new Error(`Unknown gesture: ${kind}`);
    if (kind === 'hop') hop(f);
    const classes = (kind === 'wave' && this.figure[key] === 'piko' ? 'flaps' : g[0]).split(' ').filter(Boolean);
    f.classList.add(...classes);
    await wait(g[1]);
    f.classList.remove(...classes);
    if (kind === 'yawn') f.classList.add('tired');
  }

  // The character turns round: we see it from behind, looking the same way as the player. back = false: it
  // turns to us again.
  async turnAround(key, back = true) {
    const f = this.character(key), old = f.querySelector('.back');
    if (!!old === back) return;
    if (old) old.remove();
    else {
      const colour = f.dataset.pack;
      (f.querySelector('.breathe') ?? f).append(svg('g', { class: 'back' }, BACK[this.figure[key]]() + (colour ? packBack(this.figure[key], colour) : '')));
    }
    await wait(250);
  }

  // The character wears a backpack in this colour (src/stage/packs.js); the kangaroo has its pouch instead.
  wearPack(key, colour) {
    const f = this.character(key), figure = this.figure[key];
    f.dataset.pack = colour;
    if (hasPouch(figure) || f.querySelector('.pack')) return;
    const { behind, straps } = packFront(figure, colour), inner = f.querySelector('.breathe') ?? f;
    inner.insertAdjacentHTML('afterbegin', behind);
    const head = inner.querySelector(':scope > .head');
    if (head) head.insertAdjacentHTML('beforebegin', straps);
    else inner.insertAdjacentHTML('beforeend', straps);
  }

  // Where things come out of the character's backpack or pouch, on the stage: { x, y, front }. front: the thing
  // comes out in front of the character (the pouch), not from behind it.
  packOpening(key) {
    const p = positionOf(this.character(key)), o = opening(this.figure[key]);
    return { x: p.x + o.x * p.s, y: p.y + o.y * p.s, front: o.front };
  }

  // The scene stands still for a moment, so everybody can look.
  pause(ms = 800) {
    return wait(ms);
  }

  // ---------- Things

  // A thing comes out of a container: it appears at the place (bag, basket) and lies there until somebody
  // takes or puts it. i chooses a variant, s the size. Returns the thing.
  async bring(kind, at, { i = 0, s = 1 } = {}) {
    const p = this.place(at), d = this.newThing(kind, i, p.x, p.y, s);
    await wait(150);
    return d;
  }

  // The character takes a thing. Returns the thing.
  async take(key, thing, { instantly = false } = {}) {
    this.release(thing);
    this.layer.things.append(thing);
    const load = this.carries[key], p = positionOf(this.character(key));
    load.push(thing);
    thing.dataset.s = 1;
    const t = this.carryPlace(key, p, load.length - 1, load.length);
    if (instantly) place(thing, t.x, t.y, 1);
    else await fly(thing, t.x, t.y, 350, 30);
    return thing;
  }

  // The character carries the thing to the place: it takes it if it does not hold it yet, and goes there.
  async carry(key, thing, to) {
    if (!this.carries[key].includes(thing)) await this.take(key, thing);
    await this.move(key, to, this.figure[key] === 'piko' ? 'fly' : 'walk');
    return thing;
  }

  release(thing) {
    for (const load of Object.values(this.carries)) {
      const i = load.indexOf(thing);
      if (i >= 0) load.splice(i, 1);
    }
  }

  // Puts the thing at the place. from: where it was let go (it slides from there).
  // instantly: without a path, for setting up a scene that already looks like this.
  async put(thing, to, { from = null, instantly = false } = {}) {
    thing.dataset.home = JSON.stringify(positionOf(thing));
    this.release(thing);
    const p = this.place(to);
    if (from) place(thing, from.x, from.y);
    thing.dataset.s = 1;
    if (instantly) place(thing, p.x, p.y, 1);
    else await fly(thing, p.x, p.y, from ? 220 : 600, from ? 6 : 80);
    this.layerOf(thing.dataset.kind).append(thing);
  }

  // Beside is not a mistake: the thing slides back to where it was before it was put.
  async slideBack(thing) {
    const home = thing.dataset.home ? JSON.parse(thing.dataset.home) : positionOf(thing);
    thing.dataset.s = home.s;
    await fly(thing, home.x, home.y, 300, 10);
  }

  // A thing disappears into a container, a bin or a beak: it moves to the place and is gone.
  async pack(thing, to, { ms = 450 } = {}) {
    this.release(thing);
    this.layer.things.append(thing);
    const p = this.place(to);
    this.face(thing, p.x);
    await fly(thing, p.x, p.y, ms, 40);
    thing.remove();
  }

  // A thing looks different from now on: the swimming duck takes off, the full bag is empty.
  async change(thing, kind, { i = 0 } = {}) {
    const turn = thing.firstElementChild?.getAttribute('transform'); // an animal keeps looking where it looked
    thing.dataset.kind = kind;
    thing.innerHTML = `<g${turn ? ` transform="${turn}"` : ''}>${thingPicture(kind, i)}</g>`;
    if (!Object.values(this.carries).some((l) => l.includes(thing))) this.layerOf(kind).append(thing);
    await wait(250);
  }

  // An animal turns to where it will swim or fly: the beak points ahead.
  face(thing, toX) {
    const pic = thing.firstElementChild, dx = toX - positionOf(thing).x;
    if (!pic || !SIDEWAYS.has(thing.dataset.kind) || Math.abs(dx) < 30) return;
    if (dx > 0) pic.setAttribute('transform', 'scale(-1 1)');
    else pic.removeAttribute('transform');
  }

  // The thing glides to the place and lies there: a duck swims, or flies with an arc. s: its size there.
  async slide(thing, to, { ms = 900, arc = 0, s = null } = {}) {
    const from = positionOf(thing), p = this.place(to), size = s ?? from.s;
    this.face(thing, p.x);
    this.release(thing);
    place(thing, p.x, p.y, size);
    if (!thing.animate) return;
    const t = (x, y, k) => ({ transform: `translate(${x}px,${y}px) scale(${k})` });
    try {
      await thing.animate([t(from.x, from.y, from.s), { ...t((from.x + p.x) / 2, Math.min(from.y, p.y) - arc, (from.s + size) / 2), offset: 0.5 }, t(p.x, p.y, size)],
        { duration: duration(ms), easing: 'ease-in-out' }).finished;
    } catch {
      // cancelled: the thing is already at its goal
    }
  }

  // The place lights up briefly, so everybody looks there.
  async glow(at) {
    const p = this.place(at);
    const r = svg('ellipse', { class: 'glow', cx: p.x, cy: p.y, rx: p.rx + 10, ry: p.ry + 8 });
    this.layer.hints.append(r);
    await wait(900);
    r.remove();
  }

  // ---------- Talking

  // The caption shows the sentence only without sound (the speaker's captions: ?mute, or no speech output on
  // this device), so the game can be followed without voices.
  showCaption(key, text) {
    this.caption.querySelector('.who svg').innerHTML = `<g transform="scale(1.1)">${stamp(this.figure[key])}</g>`;
    this.caption.querySelector('.text').textContent = text;
    this.caption.classList.add('on');
  }

  // Who speaks can be seen: beak or mouth move, and the character hops lightly at the first word.
  async speaks(key, text) {
    const f = this.character(key);
    f.classList.add('speaks');
    f.firstElementChild?.animate?.([{ transform: 'translateY(0)' }, { transform: 'translateY(-10px)' }, { transform: 'translateY(0)' }], { duration: duration(320) });
    try {
      await this.speaker.speak(this.figure[key], text);
    } finally {
      f.classList.remove('speaks');
    }
  }

  // A character says a sentence, in its own voice. Piko, the guest and the player's character all speak the
  // same way: nobody leads. answer: the sentence answers a maths question; then a bubble next to the head shows
  // the answer as a picture (a number, a thumb) and stays until somebody else speaks or hush() is called.
  // Without answer there is no bubble.
  //
  // A line with pointing marks ({@name}, src/stage/pointer.js) is spoken piece by piece: before each piece the
  // character points with point(name) at what the piece means; afterwards its pointer goes. Without point the
  // marks are only left out.
  async say(key, text, { answer = '', point = null } = {}) {
    this.answerBubble?.remove();
    this.answerBubble = answer ? this.bubble(key, answer, false) : null;
    if (this.speaker.captions) this.showCaption(key, plain(text));
    else this.caption.classList.remove('on');
    const parts = point ? pieces(text) : [];
    if (parts.some((p) => p.at)) {
      try {
        for (const p of parts) {
          if (p.at) await point(p.at);
          else this.unpoint(key);
          await this.speaks(key, p.text);
        }
      } finally {
        this.unpoint(key);
      }
    } else await this.speaks(key, plain(text));
    if (answer) await wait(500);
  }

  // Where the bubble stands: next to the head, high enough not to cover a neighbour's face. At the right edge
  // it stands left of the character. tip: where it points, in its own units.
  bubblePlace(key) {
    const { x, y, s } = positionOf(this.character(key)), bs = this.L.bubbleScale, w = BUBBLE_W;
    const left = x + 60 * s + w * bs > this.L.width - 10;
    const o = { x: left ? x - 60 * s - w * bs : x + 60 * s, y: y - 200 * s - 48 * bs, left, bs };
    o.tip = { x: (x + (left ? -24 : 24) * s - o.x) / bs, y: (y - HEAD_H[this.figure[key]] * s + 6 - o.y) / bs };
    return o;
  }

  bubble(key, inner, thinking) {
    const o = this.bubblePlace(key), { x: tx, y: ty } = o.tip;
    const [a, b] = o.left ? [BUBBLE_W - 14, BUBBLE_W - 50] : [14, 50];
    const tip = `<path d="M${a} 30 L${tx} ${ty} L${b} 46Z" fill="#fff"/>`;
    const foot = o.left ? BUBBLE_W - 10 : 10, along = (t) => `cx="${foot + (tx - foot) * t}" cy="${50 + (ty - 50) * t}"`;
    const cloud = `<circle ${along(0.2)} r="10" fill="#fff"/><circle ${along(0.62)} r="7" fill="#fff"/>`;
    const g = svg('g', { class: 'bubble', transform: `translate(${o.x} ${o.y}) scale(${o.bs})` },
      `${thinking ? cloud : tip}<rect x="0" y="-48" width="${BUBBLE_W}" height="96" rx="${thinking ? 46 : 30}" fill="#fff"/><g transform="translate(${BUBBLE_W / 2} 0)">${inner}</g>`);
    this.layer.bubbles.append(g);
    return g;
  }

  // The character thinks: head tilted, a thought bubble with three hopping dots.
  async thinks(key, ms = 2500) {
    const f = this.character(key);
    f.classList.add('thinks');
    const g = this.bubble(key, threeDots, true);
    await wait(ms);
    g.remove();
    f.classList.remove('thinks');
  }

  // The character points at what it talks about: a dotted arc in its own colour from its head to the goal, a
  // ring around the goal, and the goal hops once (src/stage/pointer.js). It looks there too. Each character has
  // one pointer: pointing again moves it. It stays until unpoint() or hush().
  // el: the thing's element, when goal is only its place (the script stage passes both).
  async pointAt(key, goal, { el = goal?.dataset ? goal : null } = {}) {
    this.unpoint(key);
    const p = this.place(goal), head = this.place(key);
    const g = svg('g', { class: 'pointer', 'data-who': key }, pointerShape(head, p, POINTER_COLOUR[this.figure[key]] ?? '#555'));
    this.layer.hints.append(g);
    this.pointers[key] = g;
    const thing = el?.firstElementChild ?? null;
    if (thing) {
      thing.classList.remove('pointed');
      thing.getBoundingClientRect?.();
      thing.classList.add('pointed');
    }
    await this.look(key, p);
  }

  // The pointer goes: of one character, or (without key) of everybody.
  unpoint(key = null) {
    for (const k of key == null ? Object.keys(this.pointers) : [key]) {
      this.pointers[k]?.remove();
      delete this.pointers[k];
    }
  }

  // Nobody speaks any more: the bubbles and the pointers go.
  hush() {
    this.unpoint();
    this.caption?.classList.remove('on');
    this.answerBubble?.remove();
    this.answerBubble = null;
    this.speaker.hush();
  }

  // ---------- Showing and input

  // Shows the golden ring the player will tap later, briefly. So the child learns the handling by watching.
  async showTap(at, ms = 450) {
    const p = this.place(at);
    const r = svg('ellipse', { class: 'ring', cx: p.x, cy: p.y, rx: p.rx, ry: p.ry });
    this.layer.hints.append(r);
    await wait(ms);
    r.remove();
  }

  cards(numbers, o = {}) {
    return this.input.cards(numbers, { ...o, counting: (o.counting ?? []).map((c) => this.place(c)) });
  }

  thumbs(options) {
    return this.input.thumbs(options);
  }

  next(options) {
    return this.input.next(options);
  }

  // targets: places or { at, value }. Returns the value (without value: the place as it was given).
  tap(targets, options) {
    return this.input.tap(targets.map((t) => this.target(t)), options);
  }

  // things: things in the scene. targets: as with tap. Returns { thing, target, at }, null, { miss } or { figure }.
  drag(things, targets, options) {
    const grips = things.map((d) => ({ ...this.place(d), el: d, value: d }));
    return this.input.drag(grips, targets.map((t) => this.target(t)), options);
  }

  target(t) {
    const has = t && typeof t === 'object' && !t.dataset && 'at' in t;
    return { ...this.place(has ? t.at : t), value: has && 'value' in t ? t.value : has ? t.at : t, ...(t?.free ? { free: true } : {}) };
  }
}

// The width of a bubble in its own units.
export const BUBBLE_W = 112;

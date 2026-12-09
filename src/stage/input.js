// The player's input: cards, picture cards, thumbs, next, tap and drag, taken over from Eulentour.
// Every input returns the choice, null after the waiting time, { figure: key } when the player taps a
// character, or { miss: true } when the player taps beside the goal or lets a thing go beside it.
//
// Handling is shown, never said (docs/concept.md): whatever the child may tap pulses gently with a golden
// glow or ring. If the child does nothing, it grows stronger, and then a pointing hand shows the movement.
import { language, SOURCE } from '../core/languages.js';
import { PACKS } from '../../content/lang/index.js';
import { svg, place, positionOf, fly, beat, duration, thinkTime } from './tools.js';
import { dotPicture, thumbButton, nextButton } from './things.js';

export const WAITING = 15000; // cards, thumbs, next, tap
export const WAITING_DRAG = 12000;
export const MIN_TARGET = 60; // pixels, even if the picture is smaller
const DRAG_THRESHOLD = 15; // this far in scene units, and it is a drag, not a tap
// Destinations are magnetic: a thing that comes this many screen pixels near a target's edge is pulled in,
// and a tap this near a target counts as a tap on it. Small fingers rarely hit a spot exactly.
export const MAGNET_PX = 110;
const SETTLE = 0.85; // a thing pulled into a free area lands at most this far out (share of its radius)
// Help in stages when the child does nothing (shares of the waiting time): first rings and things glow
// stronger, then a hand shows the movement. After that the characters help.
export const STAGE_BRIGHTER = 0.35;
export const STAGE_HAND = 0.6;
const HAND_PX = 64; // this tall the hand stands on screen, however close the view is
// A hand with a pointing finger; the fingertip is at 0,0, the hand is 80 units tall.
export const HAND = `<path d="M-7 2 Q-7 -6 0 -6 Q7 -6 7 2 V28 Q8 23 14 23 Q20 23 20 30 Q21 26 26 26 Q32 26 32 33 Q33 30 37 30 Q43 30 43 37 V54 Q43 70 30 74 H6 Q-6 72 -11 60 L-21 40 Q-24 33 -18 31 Q-13 30 -9 36 L-7 40 Z"
  fill="#fff" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"/>`;
// Labels for screen readers only; the child never reads them. In the language that holds (Eulentour's words).
const label = (k) => (PACKS[language()] ?? PACKS[SOURCE]).talk.labels[k];
const calm = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Which destination pulls a point: the nearest one whose pull reaches it. pull: in scene units, added to the
// target's own radius. Pure.
export function magnet(targets, p, pull) {
  return targets
    .map((t) => ({ t, d: ((p.x - t.x) / (t.rx + pull)) ** 2 + ((p.y - t.y) / (t.ry + pull)) ** 2 }))
    .filter((h) => h.d <= 1)
    .sort((a, b) => a.d - b.d)[0]?.t ?? null;
}

// Where a moved thing shows while a destination pulls it. A spot (the board, a plate) draws it toward its
// middle, with a small jump when the pull catches it and fully in the middle near the centre. A free area
// (t.free: a bay where things may lie anywhere) only draws it inside its edge. Pure.
export function pulled(t, p, pull) {
  if (!t) return p;
  const dx = p.x - t.x, dy = p.y - t.y;
  if (t.free) {
    const e = Math.hypot(dx / t.rx, dy / t.ry);
    return e <= SETTLE ? p : { x: t.x + (dx * SETTLE) / e, y: t.y + (dy * SETTLE) / e };
  }
  const d = Math.min(1, Math.hypot(dx / (t.rx + pull), dy / (t.ry + pull)));
  const k = Math.min(1, 0.4 + 0.9 * (1 - d));
  return { x: p.x - dx * k, y: p.y - dy * k };
}

// Half the size of a tap area in scene units: never smaller than 60 pixels on screen, but at most rmax, so
// that neighbours do not cover each other. Pure.
export function tapRadius(r, pxPerUnit, rmax = Infinity) {
  return Math.min(rmax, Math.max(r + 12, MIN_TARGET / 2 / pxPerUnit));
}

// What the hand does, without giving away an answer. Pure.
//   one target: taps on it              several targets: moves over all of them
//   one thing, one target: drags it there    one thing, several targets: only lifts it
//   several things: moves over all things (with one target, on to it)
export function handMove(from, to = []) {
  if (!to.length && from.length === 1) return { kind: 'tap', path: [from[0]], ms: 1100 };
  if (to.length === 1 && from.length === 1) return { kind: 'drag', path: [from[0], to[0]], ms: 2000 };
  if (from.length === 1) return { kind: 'lift', path: [from[0]], ms: 1400 };
  const path = to.length === 1 ? [...from, to[0]] : [...from];
  return { kind: 'sweep', path, ms: 700 * path.length };
}

export class Input {
  // scene: the SVG; rings: the top layer; bar: the answer bar (HTML); patient: never shorten waiting.
  constructor({ scene, rings, bar, patient = false }) {
    Object.assign(this, { scene, rings, bar, patient, waiter: null, hand: null, newGesture: null, dropTap: null });
    scene.addEventListener('click', (e) => this.tapInScene(e));
    // The finger drags things, it does not scroll the page: older browsers only listen to preventDefault.
    scene.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  }

  // A tap in the scene that hits no target area: on a character, near a magnetic destination, or beside.
  tapInScene(e) {
    if (!this.waiter || e.target.closest?.('.tap')) return;
    const figure = e.target.closest?.('.figure');
    if (figure) return this.waiter({ figure: figure.dataset.key });
    if (this.dropTap?.(this.point(e))) return;
    this.waiter({ miss: true });
  }

  // The pull of the destinations in scene units.
  pull() {
    return MAGNET_PX / this.pxPerUnit();
  }

  clear() {
    this.bar.innerHTML = '';
    this.bar.classList.remove('shows');
    this.rings.innerHTML = '';
    for (const d of this.scene.querySelectorAll?.('.lures') ?? []) d.classList.remove('lures', 'chosen');
  }

  pxPerUnit() {
    const m = this.scene.getScreenCTM?.();
    return m ? Math.hypot(m.a, m.b) || 1 : 1;
  }

  point(e) {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(this.scene.getScreenCTM().inverse());
    return { x: p.x, y: p.y };
  }

  // Waits for one of the buttons [element, value] or for this.waiter(value). After ms comes null.
  // help: called after STAGE_HAND of the waiting time, to show the movement with the hand.
  waitFor(buttons, ms, help = null) {
    return new Promise((resolve) => {
      let over = false;
      const end = (value) => {
        if (over) return;
        over = true;
        clearTimeout(clock);
        clearTimeout(brighter);
        clearTimeout(hand);
        this.scene.classList.remove('more');
        this.hand?.remove();
        this.hand = null;
        this.waiter = null;
        this.dropTap = null;
        resolve(value);
      };
      const limit = ms * (this.patient ? 1 : beat.tempo === 1 ? beat.waiting : 0.02);
      const clock = setTimeout(() => end(null), limit);
      const brighter = setTimeout(() => this.scene.classList.add('more'), limit * STAGE_BRIGHTER);
      const hand = help ? setTimeout(help, limit * STAGE_HAND) : null;
      this.waiter = end;
      for (const [el, value] of buttons) {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          if (over) return;
          el.classList.add('chosen');
          setTimeout(() => end(value), duration(160));
        }, { once: true });
      }
    });
  }

  // After the choice the chosen button stays, the others fade. clear() takes them away.
  async choice(buttons, ms) {
    const value = await this.waitFor(buttons, ms);
    if (buttons.some(([el]) => el.classList.contains('chosen'))) this.bar.classList.add('shows');
    else this.clear();
    return value;
  }

  button(cls, inner, label) {
    const b = document.createElement('button');
    b.className = cls;
    b.innerHTML = inner;
    b.setAttribute('aria-label', label);
    this.bar.append(b);
    return b;
  }

  // Number cards: the dot picture on top, the numeral below.
  // counting: places in the scene the player can tap while counting. They glow briefly.
  cards(numbers, { ms = WAITING, counting = [] } = {}) {
    this.clear();
    for (const c of counting) {
      this.area(c, 'tap count').addEventListener('click', (e) => {
        e.stopPropagation();
        const glow = svg('ellipse', { class: 'glow', cx: c.x, cy: c.y, rx: c.rx + 6, ry: c.ry + 6 });
        this.rings.append(glow);
        setTimeout(() => glow.remove(), 900);
      });
    }
    return this.choice(numbers.map((n) => [this.button('card', `${dotPicture(n)}<span>${n}</span>`, String(n)), n]), ms);
  }

  // Picture cards, for answers that are neither a number nor yes or no: the juice lower, as high or higher;
  // a flavour. options: [{ value, picture, label }], picture an <svg>. The children cannot read yet, so a card
  // never shows a word; the label is only for screen readers. The answer itself is spoken in the question.
  pictures(options, { ms = WAITING } = {}) {
    this.clear();
    return this.choice(options.map((o) => [this.button('card picture', o.picture, o.label), o.value]), ms);
  }

  // Fits (left, true) or does not fit (right, false).
  thumbs({ ms = WAITING } = {}) {
    this.clear();
    return this.choice([[this.button('round', thumbButton(true), label('yes')), true], [this.button('round', thumbButton(false), label('no')), false]], ms);
  }

  // Next stands where the thumbs stand. calls: after this many milliseconds the circle behind it lights up.
  async next({ ms = WAITING, calls = null } = {}) {
    this.clear();
    const b = this.button('round', nextButton(), label('next'));
    const clock = calls == null ? null : setTimeout(() => b.classList.add('calls'), thinkTime(calls));
    const value = await this.choice([[b, true]], ms);
    clearTimeout(clock);
    return value;
  }

  // One rule for everything the player should move or tap (css/stage.css), as clear as the buttons. Where no
  // thing is (a place, a store), a golden ring with a dark seam shows the spot. No blinking.
  ring(t, quiet = false) {
    const r = svg('ellipse', { class: quiet ? 'ring quiet' : 'ring', cx: t.x, cy: t.y, rx: t.rx, ry: t.ry });
    this.rings.append(r);
    return r;
  }

  area(t, cls = 'tap') {
    const px = this.pxPerUnit();
    const a = svg('ellipse', {
      cx: t.x, cy: t.y, rx: tapRadius(t.rx, px, t.rmax), ry: tapRadius(t.ry, px, t.rmax), fill: '#fff', 'fill-opacity': '0.01', class: cls,
    });
    this.rings.append(a);
    return a;
  }

  // Tap targets in the scene. targets: [{ x, y, rx, ry, value, rmax? }]. Returns the target's value.
  // next: the next button stands there too; tapping it gives { next: true }.
  // A tap anywhere on the scene: counting along, where every tap is the next number and nothing has to be hit
  // (decided 8 December 2026: hitting small things is fine motor skill, not maths, and frustrates).
  async tapAnywhere({ ms = WAITING } = {}) {
    this.clear();
    const a = svg('rect', { x: -6000, y: -6000, width: 12000, height: 12000, fill: '#fff', 'fill-opacity': '0.01', class: 'tap' });
    this.rings.append(a);
    const value = await this.waitFor([[a, 'tap']], ms);
    this.rings.innerHTML = '';
    return value;
  }

  async tap(targets, { ms = WAITING, next = false, quiet = false } = {}) {
    this.clear();
    if (next) this.button('round', nextButton(), label('next')).addEventListener('click', (e) => { e.stopPropagation(); this.waiter?.({ next: true }); }, { once: true });
    const buttons = targets.map((t) => {
      this.ring(t, quiet);
      return [this.area(t), t.value];
    });
    const help = this.helpFor('tap', targets, [], { ms, next, limit: WAITING });
    const value = await this.waitFor(buttons, ms, help);
    this.rings.innerHTML = '';
    if (next) this.bar.innerHTML = '';
    return value;
  }

  // The hand helps only with the first move of an answer (full waiting time, no next): if the child pauses
  // after a move, that means "done", and a hand would push it to more moves.
  // If the child does not know the movement yet (newGesture, set by the frame), the hand shows it at once.
  helpFor(kind, from, to, { ms, next, limit }) {
    if (next || ms < limit || !from.length) return null;
    const help = () => this.showHand(from, to);
    if (this.newGesture?.(kind)) help();
    return help;
  }

  showHand(from, to = []) {
    if (this.hand) return;
    const px = this.pxPerUnit(), d = 12 / px; // 12 pixels for pressing and lifting
    const h = svg('g', { class: 'hand', 'pointer-events': 'none' }, `<g transform="scale(${HAND_PX / px / 80})">${HAND}</g>`);
    this.rings.append(h);
    this.hand = h;
    const at = (t, dy = 0, opacity = 1) => ({ transform: `translate(${t.x}px,${t.y + dy}px)`, opacity });
    const move = handMove(from, to), [a, b] = move.path;
    const frames = {
      tap: () => [at(a), at(a, d), at(a), at(a)],
      drag: () => [at(a), { ...at(a, -d), offset: 0.15 }, { ...at(b, -d), offset: 0.65 }, { ...at(b), offset: 0.8 }, at(b, 0, 0)],
      lift: () => [at(a), at(a, d), at(a, -3 * d), at(a)],
      sweep: () => [...move.path.map((t) => at(t)), at(move.path[0], 0, 0)],
    }[move.kind]();
    h.setAttribute('transform', `translate(${a.x} ${a.y})`);
    if (!calm()) h.animate?.(frames, { duration: duration(move.ms), iterations: Infinity, easing: 'ease-in-out' });
  }

  follow(e, move, release) {
    e.preventDefault();
    move(this.point(e));
    const drag = (ev) => move(this.point(ev));
    const end = (ev) => {
      window.removeEventListener('pointermove', drag);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      release(this.point(ev));
    };
    window.addEventListener('pointermove', drag);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  }

  // Bring things to targets. Both ways always work and count the same (docs/concept.md, "Moving things"):
  //   tap:  tap the thing, then tap the destination. With one thing, a tap on the destination is enough;
  //         with one destination, a tap on the thing is enough.
  //   drag: put a finger on the thing and move it to the destination.
  // Destinations are magnetic (MAGNET_PX): near is enough, for the finger and for the tap.
  //   things:  [{ x, y, rx, ry, value, el?, picture? }]  el: a thing already in the scene that moves along.
  //                                                      picture: SVG text for a new thing from a store.
  //   targets: [{ x, y, rx, ry, value, free? }]          free: an area where the thing may lie anywhere.
  // Returns { thing, target, at } with the values. at: where the thing was let go, after the pull (the thing
  // starts from there); null after a tap.
  // any: the things are all alike (pieces of bread), so a tap on a destination takes one of them without
  // choosing it first; the child may still choose or drag a particular one.
  async drag(things, targets, { ms = WAITING_DRAG, next = false, any = false } = {}) {
    this.clear();
    if (next) {
      this.button('round', nextButton(), label('next')).addEventListener('click', (e) => {
        e.stopPropagation();
        this.waiter?.({ next: true });
      }, { once: true });
    }
    let chosen = things.length === 1 || any ? things.at(-1) ?? null : null;
    const done = (thing, target, at = null) => this.waiter?.({ thing: thing.value, target: target.value, at });
    const choose = (d) => {
      chosen = d;
      for (const [x, m] of marks) m.classList.toggle('chosen', x === d);
    };
    const rings = new Map();
    const targetAreas = targets.map((t) => {
      rings.set(t, this.ring(t));
      const a = this.area(t);
      a.addEventListener('click', (e) => {
        e.stopPropagation();
        if (chosen) done(chosen, t);
      });
      return a;
    });
    // A thing that is already there pulses itself with a golden glow. A new thing from a store has no picture
    // yet: there the calm ring shows the spot.
    const marks = new Map(things.map((d) => [d, d.el ?? this.ring(d)]));
    for (const d of things) {
      if (d.el) d.el.classList.add('lures');
      const grip = this.area(d, 'tap drag');
      grip.addEventListener('click', (e) => {
        e.stopPropagation();
        if (targets.length === 1) done(d, targets[0]);
        else choose(d);
      });
      grip.addEventListener('pointerdown', (e) => this.startDrag(e, d, { targets, rings, done, choose: () => choose(d) }));
    }
    const help = this.helpFor('drag', things, targets, { ms, next, limit: WAITING_DRAG });
    const waiting = this.waitFor([], ms, help);
    // A tap near a destination counts as a tap on it, once a thing is chosen.
    this.dropTap = (p) => {
      const t = chosen && magnet(targets, p, this.pull());
      if (t) done(chosen, t);
      return !!t;
    };
    const value = await waiting;
    for (const a of targetAreas) a.remove();
    for (const d of things) d.el?.classList.remove('lures', 'chosen');
    this.rings.innerHTML = '';
    if (next) this.bar.innerHTML = '';
    return value;
  }

  // The finger takes the thing along. Near a destination the thing is pulled in and the destination's ring
  // lights up; letting go there brings it home. Beside, it slides back.
  startDrag(e, d, { targets, rings, done, choose }) {
    const p0 = this.point(e), pull = this.pull();
    let far = 0, ghost = null, near = null;
    const home = d.el ? positionOf(d.el) : null;
    // The thing rides a little above the finger, so the child sees it. Then the nearest destination pulls.
    const carried = (finger) => {
      const lifted = { x: finger.x, y: finger.y - (d.el ? 20 : 30) };
      const t = magnet(targets, lifted, pull);
      return { t, at: pulled(t, lifted, pull) };
    };
    const move = (finger) => {
      far = Math.max(far, Math.hypot(finger.x - p0.x, finger.y - p0.y));
      if (far < DRAG_THRESHOLD) return;
      choose();
      const { t, at } = carried(finger);
      if (t !== near) {
        rings.get(near)?.classList.remove('chosen');
        rings.get(t)?.classList.add('chosen');
        near = t;
      }
      if (d.el) {
        d.el.dataset.home = JSON.stringify(home); // it slides back there if it does not fit
        place(d.el, at.x, at.y, home.s * 1.1);
      } else {
        if (!ghost) {
          ghost = svg('g', { 'pointer-events': 'none' }, d.picture ?? '');
          this.rings.append(ghost);
        }
        ghost.setAttribute('transform', `translate(${at.x} ${at.y})`);
      }
    };
    const release = async (finger) => {
      if (far < DRAG_THRESHOLD) return; // only tapped: the tap handles it
      rings.get(near)?.classList.remove('chosen');
      const { t, at } = carried(finger);
      if (t && this.waiter) {
        ghost?.remove();
        if (d.el) d.el.dataset.s = home.s;
        done(d, t, at);
        return;
      }
      // Beside is not a mistake: the thing slides back to its place.
      const report = this.waiter;
      if (d.el) {
        d.el.dataset.s = home.s;
        await fly(d.el, home.x, home.y, 300, 10);
      } else if (ghost) {
        try {
          await ghost.animate([{ transform: `translate(${at.x}px,${at.y}px)` }, { transform: `translate(${d.x}px,${d.y - 16}px)` }], { duration: duration(300), easing: 'ease-in' }).finished;
        } catch {
          // cancelled
        }
        ghost.remove();
      }
      if (report && this.waiter === report) report({ miss: true });
    };
    this.follow(e, move, release);
  }
}

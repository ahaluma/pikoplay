// The stage in the browser: one SVG scene (1600 × 900) with layers, the characters, things, a speech bubble
// and the answer bar. Station scripts only use the methods listed in STAGE_API; the fake stage for tests
// (test/helpers/fake-stage.mjs) has the same ones. The stage knows nothing about learning or the model.
import { FIG, SCALE, HEAD_Y, NAMES } from './figures.js';
import { Speaker } from './voices.js';

export const STAGE_API = ['backdrop', 'add', 'move', 'change', 'remove', 'show', 'scale', 'where', 'point', 'nod', 'look', 'think',
  'addCharacter', 'walk', 'say', 'wait', 'now', 'answer'];

// Back to front.
const LAYERS = ['scenery', 'back', 'things', 'reeds', 'figures', 'front', 'rings'];
const NS = 'http://www.w3.org/2000/svg';
const DEFS = `<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#e9f7ff"/></linearGradient>
  <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78c460"/><stop offset="1" stop-color="#58a646"/></linearGradient>
  <radialGradient id="sun"><stop offset=".55" stop-color="#ffe066"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient>
</defs>`;

const el = (tag, attrs = {}) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const inside = (p, a) => p.x >= a.x && p.x <= a.x + a.w && p.y >= a.y && p.y <= a.y + a.h;

// A character's face in a circle, for the speech bubble.
export const badge = (c) => `<defs><clipPath id="badge-${c}"><circle r="27"/></clipPath></defs><g clip-path="url(#badge-${c})"><circle r="27" fill="#f3ece0"/><g transform="scale(${c === 'piko' ? 0.3 : 0.36}) translate(0 ${HEAD_Y[c]})">${FIG[c]()}</g></g><circle r="27" fill="none" stroke="#e7d6b8" stroke-width="3"/>`;

// Dots for number cards: up to five in a row, then a second row.
const dots = (n) => {
  let out = '';
  for (let i = 0; i < n; i++) out += `<circle cx="${14 + (i % 5) * 18}" cy="${12 + Math.floor(i / 5) * 18}" r="7" fill="#2f7f78"/>`;
  return `<svg viewBox="0 0 100 ${n > 5 ? 42 : 24}" class="dots">${out}</svg>`;
};

export class Stage {
  // root: the element the stage fills. speed: 1 normally, smaller to play faster (tools, demos).
  constructor(root, { speaker = new Speaker(), speed = 1 } = {}) {
    root.innerHTML = `<div class="stage"><svg class="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The pond">${DEFS}${LAYERS.map((l) => `<g class="layer-${l}"></g>`).join('')}</svg>
      <div class="bubble" role="status" aria-live="polite" hidden><svg class="who" viewBox="-30 -30 60 60"></svg><div class="text"></div></div>
      <div class="answers"></div></div>`;
    this.svg = root.querySelector('.scene');
    this.layer = Object.fromEntries(LAYERS.map((l) => [l, root.querySelector(`.layer-${l}`)]));
    this.bubble = root.querySelector('.bubble');
    this.bar = root.querySelector('.answers');
    this.speaker = speaker;
    this.speed = speed;
    this.things = new Map();
    this.svg.addEventListener('pointerdown', (e) => this.tapped(e));
  }

  // ---------- Things

  backdrop({ back, front }) {
    this.layer.scenery.innerHTML = back;
    this.layer.reeds.innerHTML = front;
  }

  // Adds a thing. svg: its picture (origin in its middle). size: [half width, half height] for tapping.
  async add(id, svg, at, { size = [40, 40], layer = 'things', scale = 1 } = {}) {
    if (this.things.has(id)) throw new Error(`Thing ${id} exists`);
    const g = el('g', { class: 'thing', 'data-id': id });
    const inner = el('g', { class: 'pic' });
    inner.innerHTML = `<rect class="hit" x="${-size[0]}" y="${-size[1]}" width="${2 * size[0]}" height="${2 * size[1]}" fill="transparent"/>${svg}`;
    g.append(inner);
    this.layer[layer].append(g);
    const t = { g, inner, at: { ...at }, size, scale };
    this.things.set(id, t);
    this.place(t, 0);
  }

  place(t, ms) {
    t.g.style.transition = ms ? `transform ${ms}ms ease-in-out` : 'none';
    t.g.style.transform = `translate(${t.at.x}px, ${t.at.y}px) scale(${t.scale})`;
  }

  async move(id, at, ms = 800) {
    const t = this.get(id);
    t.at = { ...at };
    const d = ms * this.speed;
    this.place(t, d);
    await sleep(d);
  }

  change(id, svg) {
    const t = this.get(id);
    t.inner.innerHTML = `<rect class="hit" x="${-t.size[0]}" y="${-t.size[1]}" width="${2 * t.size[0]}" height="${2 * t.size[1]}" fill="transparent"/>${svg}`;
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
    const t = this.get(id);
    t.scale = f;
    this.place(t, 0);
  }

  where(id) {
    return { ...this.get(id).at };
  }

  get(id) {
    const t = this.things.get(id);
    if (!t) throw new Error(`No thing ${id}`);
    return t;
  }

  // A ring flashes around a thing.
  point(id) {
    const t = this.things.get(id);
    if (!t) return;
    const r = el('circle', { class: 'flash', cx: t.at.x, cy: t.at.y, r: Math.max(...t.size) * t.scale + 6 });
    this.layer.rings.append(r);
    setTimeout(() => r.remove(), 700 * this.speed + 100);
  }

  // ---------- Characters

  async addCharacter(c, at) {
    const id = `fig:${c}`;
    await this.add(id, `<g class="figure" transform="scale(${SCALE[c]})">${FIG[c]()}</g>`, at, { size: [60, 120], layer: 'figures' });
  }

  walk(c, at, ms = 1400) {
    return this.move(`fig:${c}`, at, ms);
  }

  gesture(c, cls, ms) {
    const g = this.things.get(`fig:${c}`)?.g ?? this.things.get(c)?.g;
    if (!g) return;
    g.classList.add(cls);
    setTimeout(() => g.classList.remove(cls), ms);
  }

  nod(c) { this.gesture(c, 'nods', 900); }
  think(c) { this.gesture(c, 'thinks', 900); return sleep(700 * this.speed); }
  look() {}

  // Says a sentence: the bubble shows the speaker's face and the text, the mouth moves while speaking.
  async say(c, text) {
    this.bubble.hidden = false;
    this.bubble.querySelector('.who').innerHTML = badge(c);
    this.bubble.querySelector('.who').setAttribute('aria-label', NAMES[c]);
    this.bubble.querySelector('.text').textContent = text;
    const g = this.things.get(`fig:${c}`)?.g;
    g?.classList.add('speaking');
    this.speaker.speed = this.speed;
    await this.speaker.speak(c, text);
    g?.classList.remove('speaking');
  }

  wait(ms) { return sleep(ms * this.speed); }
  now() { return performance.now(); }

  // ---------- Answers

  // Waits for the child's answer (see src/play/visit.js for the kinds). Resolves with the value, or null when
  // nothing came within spec.wait milliseconds.
  answer(spec) {
    return new Promise((resolve) => {
      let timer = null;
      const finish = (value) => {
        clearTimeout(timer);
        this.onTap = null;
        this.bar.innerHTML = '';
        this.bar.className = 'answers';
        this.layer.rings.querySelectorAll('.area,.mark').forEach((x) => x.remove());
        for (const t of this.things.values()) t.g.classList.remove('can-tap');
        resolve(value);
      };
      const restart = () => { clearTimeout(timer); timer = setTimeout(() => finish(null), spec.wait ?? 30000); };
      restart();
      const button = (html, value, cls = '') => {
        const b = document.createElement('button');
        b.className = `card ${cls}`;
        b.innerHTML = html;
        b.addEventListener('click', () => finish(typeof value === 'function' ? value() : value));
        this.bar.append(b);
        return b;
      };
      const tappable = (ids) => { for (const id of ids) this.things.get(id)?.g.classList.add('can-tap'); };

      switch (spec.kind) {
        case 'number':
          for (const n of spec.options) button(`${spec.digits === false ? '' : `<span class="digit">${n}</span>`}${spec.dots ? dots(n) : ''}`, n);
          break;
        case 'words':
          for (const o of spec.options) button(`<span class="word">${o.label}</span>`, o.value);
          break;
        case 'yesno':
          button('<span class="thumb" aria-label="yes">👍</span>', true, 'yes');
          button('<span class="thumb" aria-label="no">👎</span>', false, 'no');
          break;
        case 'side':
          for (const [side, a] of Object.entries(spec.areas)) {
            const r = el('rect', { class: 'area', x: a.x, y: a.y, width: a.w, height: a.h, rx: 40, 'data-side': side });
            r.addEventListener('pointerdown', (e) => { e.stopPropagation(); finish(side); });
            this.layer.rings.append(r);
          }
          break;
        case 'pick':
          tappable(spec.ids);
          this.onTap = (id) => spec.ids.includes(id) && finish(id);
          break;
        case 'tapEach': {
          const seen = new Set();
          let doubles = 0;
          tappable(spec.ids);
          this.onTap = async (id) => {
            if (!spec.ids.includes(id)) return;
            restart();
            if (seen.has(id)) { doubles += 1; this.point(id); return; }
            seen.add(id);
            const t = this.get(id);
            this.layer.rings.append(el('circle', { class: 'mark', cx: t.at.x, cy: t.at.y, r: Math.max(...t.size) * t.scale + 4 }));
            spec.onCount?.(seen.size);
            await spec.onTap?.(id);
            if (spec.until?.() || seen.size === spec.ids.length) finish(spec.free ? null : { doubles, missed: spec.ids.length - seen.size });
          };
          break;
        }
        case 'putOut': {
          let count = 0;
          tappable([spec.from]);
          this.onTap = async (id) => {
            if (id !== spec.from || count >= (spec.max ?? 10)) return;
            restart();
            count += 1;
            await spec.onPut?.();
          };
          button('<span class="thumb" aria-label="done">✓</span>', () => count, 'done');
          break;
        }
        case 'split': {
          const ids = spec.ids;
          tappable(ids);
          this.onTap = (id) => {
            if (!ids.includes(id)) return;
            restart();
            const t = this.get(id);
            const a = spec.areas[inside(t.at, spec.areas.left) ? 'right' : 'left'];
            this.move(id, { x: a.x + 40 + Math.random() * (a.w - 80), y: a.y + 30 + Math.random() * (a.h - 60) }, 500);
          };
          button('<span class="thumb" aria-label="done">✓</span>', () => {
            const left = ids.filter((id) => inside(this.get(id).at, spec.areas.left)).length;
            return { left, right: ids.length - left };
          }, 'done');
          break;
        }
        default: throw new Error(`Unknown answer kind ${spec.kind}`);
      }
      this.bar.classList.add(`kind-${spec.kind}`);
    });
  }

  tapped(e) {
    const g = e.target.closest?.('[data-id]');
    if (g && this.onTap) this.onTap(g.dataset.id);
  }
}

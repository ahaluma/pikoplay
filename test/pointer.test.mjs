// The pointer: every character points in its own colour, never in the colours of the tap help, and the arc
// runs from the speaker's head to just above the ring around the thing (src/stage/pointer.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { FIGURES } from '../src/stage/figures.js';
import { POINTER_COLOUR, TAP_COLOURS, colourDistance, pointerPath, pointerShape, plain, pieces, marks, needsMark } from '../src/stage/pointer.js';
import { PACKS } from '../content/lang/index.js';
import { Stage, INTERFACE } from '../src/stage/stage.js';
import { ScriptStage } from '../src/stage/script-stage.js';

test('every character has its own pointer colour', () => {
  assert.deepEqual(Object.keys(POINTER_COLOUR).sort(), [...FIGURES].sort());
  const colours = Object.entries(POINTER_COLOUR);
  for (const [i, [a, ca]] of colours.entries()) {
    assert.match(ca, /^#[0-9a-f]{6}$/);
    for (const [b, cb] of colours.slice(i + 1)) assert.ok(colourDistance(ca, cb) > 50, `${a} and ${b} point in colours too alike`);
  }
});

test('no pointer looks like the golden tap help', () => {
  for (const [who, c] of Object.entries(POINTER_COLOUR)) {
    for (const gold of TAP_COLOURS) assert.ok(colourDistance(c, gold) > 90, `${who} points almost in gold`);
  }
});

test('the arc leaves the head on the side of the thing and ends above its ring', () => {
  const head = { x: 300, y: 200, rx: 60, ry: 80 };
  for (const thing of [{ x: 700, y: 500, rx: 40, ry: 30 }, { x: 50, y: 520, rx: 28, ry: 16 }]) {
    const { start, end, bend, ring } = pointerPath(head, thing);
    assert.equal(Math.sign(start.x - head.x), Math.sign(thing.x - head.x));
    assert.equal(end.x, thing.x);
    assert.ok(end.y < thing.y - ring.ry, 'the tip stays above the ring, the thing stays visible');
    assert.ok(ring.rx > thing.rx && ring.ry > thing.ry);
    assert.ok(bend.y < Math.min(start.y, end.y), 'the arc rises');
  }
});

test('the shape is drawn in the character colour, with a white seam, and never golden', () => {
  const svg = pointerShape({ x: 300, y: 200, rx: 60, ry: 80 }, { x: 700, y: 500, rx: 40, ry: 30 }, POINTER_COLOUR.fox);
  assert.ok(svg.includes(POINTER_COLOUR.fox) && svg.includes('#fff'));
  for (const gold of TAP_COLOURS) assert.ok(!svg.toLowerCase().includes(gold));
  assert.ok(!svg.includes('NaN'));
});

test('the stage and the script stage offer the pointer', () => {
  for (const m of ['pointAt', 'unpoint']) assert.ok(INTERFACE.includes(m) && typeof Stage.prototype[m] === 'function', m);
  for (const m of ['pointWith', 'unpointWith']) assert.equal(typeof ScriptStage.prototype[m], 'function', m);
});

test('a line with pointing marks is heard without them, piece by piece, each piece with its thing', () => {
  const line = '{@long}This one is long, and {@short}this one is short.';
  assert.equal(plain(line), 'This one is long, and this one is short.');
  assert.deepEqual(pieces(line), [{ text: 'This one is long, and', at: 'long' }, { text: 'this one is short.', at: 'short' }]);
  assert.deepEqual(marks(line), ['long', 'short']);
  // Words before the first mark are spoken without pointing; a line without marks is one piece.
  assert.deepEqual(pieces('Look, {@a}this one.'), [{ text: 'Look,', at: null }, { text: 'this one.', at: 'a' }]);
  assert.deepEqual(pieces('Here are two boards.'), [{ text: 'Here are two boards.', at: null }]);
});

test('a line that says "this one" or "das hier" without a mark is found, in each language', () => {
  const { en, de } = PACKS;
  assert.ok(needsMark('This one is long.', en.grammar.pointing));
  assert.ok(!needsMark('{@a}This one is long.', en.grammar.pointing));
  assert.ok(!needsMark('Here are two boards.', en.grammar.pointing));
  assert.ok(needsMark('Das hier ist lang.', de.grammar.pointing));
  assert.ok(!needsMark('{@a}Das hier ist lang.', de.grammar.pointing));
  for (const code of Object.keys(PACKS)) assert.ok(PACKS[code].grammar.pointing instanceof RegExp, code);
});

test('the script stage points at the thing each piece means, and the pointer goes after the line', async () => {
  const calls = [];
  const inner = {
    async say(key, text, { point }) { for (const p of pieces(text)) { if (p.at) await point(p.at); calls.push(['speak', p.text]); } inner.unpoint(key); },
    async pointAt(key, goal) { calls.push(['point', key, goal.x]); },
    unpoint(key) { calls.push(['unpoint', key]); },
  };
  const s = new ScriptStage(inner, { backdrop: null, toStage: (p) => ({ x: p.x, y: p.y }) });
  s.role.piko = 'piko';
  await s.say('piko', '{@a}This one is long, and {@b}this one is short.', { at: { a: { x: 10, y: 0 }, b: { x: 20, y: 0 } } });
  assert.deepEqual(calls, [['point', 'piko', 10], ['speak', 'This one is long, and'], ['point', 'piko', 20], ['speak', 'this one is short.'], ['unpoint', 'piko']]);
});

test('pointing at several things puts one ring around all of them', async () => {
  const calls = [];
  const inner = { async pointAt(key, goal) { calls.push(goal); }, unpoint() {}, async slide() {} };
  const s = new ScriptStage(inner, { backdrop: null, toStage: (p) => ({ x: p.x, y: p.y }) });
  s.role.piko = 'piko';
  for (const [id, x] of [['d1', 100], ['d2', 300]]) s.things.set(id, { g: { getAttribute: () => `translate(${x} 200) scale(1)`, dataset: {} }, at: { x, y: 200 }, size: [20, 10], scale: 1 });
  s.spot = (id) => ({ x: id === 'd1' ? 100 : 300, y: 200, rx: 20, ry: 10 });
  await s.pointWith('piko', ['d1', 'd2']);
  assert.deepEqual(calls[0], { x: 200, y: 200, rx: 120, ry: 10 });
});

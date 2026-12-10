// The pointer: every character points in its own colour, never in the colours of the tap help, and the arc
// runs from the speaker's head to just above the ring around the thing (src/stage/pointer.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { FIGURES } from '../src/stage/figures.js';
import { POINTER_COLOUR, TAP_COLOURS, colourDistance, pointerPath, pointerShape } from '../src/stage/pointer.js';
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

// The camera: every scene shows its place of action as big as the screen allows (focus in
// src/stage/backdrops/grid.js), the closer views the scripts ride to exist, and the bar keeps its size.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Q, WIDTH, HEIGHT, BAR, frame, views, fieldSide } from '../src/stage/backdrops/grid.js';
import { homeBackdrop } from '../src/stage/backdrops/home.js';
import { playgroundBackdrop } from '../src/stage/backdrops/playground.js';

const SCREENS = [[844, 390], [1280, 720], [1024, 768], [2400, 1080]];
const close = (a, b) => assert.ok(a.every((v, i) => Math.abs(v - b[i]) < 1e-9), `${a} != ${b}`);

test('a focus on everything gives the whole content, as before', () => {
  for (const [w, h] of SCREENS) {
    const k = fieldSide(w, h), vw = (w / k) * Q, vh = (h / k) * Q;
    close(frame(w, h), [(WIDTH * Q - vw) / 2, HEIGHT * Q - vh, vw, vh]);
    const v = views(w, h);
    assert.deepEqual(v.wide, v.near);
    assert.equal(v.bar, BAR * k);
  }
});

test('a closer focus shows all of itself, bigger, inside the content, with the bar the same size', () => {
  const focus = [10.4, 3.0, WIDTH, 9];
  for (const [w, h] of SCREENS) {
    const [x, y, vw, vh] = frame(w, h, focus), whole = views(w, h);
    assert.ok(Math.abs(vw / vh - w / h) < 1e-9, 'the view has the shape of the screen');
    assert.ok(vw < whole.wide[2], 'closer than the whole');
    assert.ok(x <= focus[0] * Q + 1e-9 && x + vw >= focus[2] * Q - 1e-9, 'the focus shows across');
    assert.ok(y <= focus[1] * Q + 1e-9 && y + vh >= focus[3] * Q - 1e-9, 'the focus shows from top to bottom');
    assert.ok(x >= -1e-9 && x + vw <= WIDTH * Q + 1e-9, 'inside the content');
    assert.equal(views(w, h, { sandpit: focus }).bar, whole.bar);
  }
});

test('the closer views the scripts ride to exist: the floor of the kids\' room and the sandpit', () => {
  for (const [backdrop, name] of [[homeBackdrop('bedroom'), 'floor'], [playgroundBackdrop('seesaw'), 'sandpit']]) {
    const v = backdrop.views(844, 390);
    assert.equal(v[name]?.length, 4, name);
    assert.ok(v[name][2] < v.wide[2], `${name} is closer than the whole scene`);
  }
  // Rooms and parts without a closer view keep only the whole scene.
  assert.equal(homeBackdrop('kitchen').views(844, 390).floor, undefined);
  assert.equal(playgroundBackdrop('slide').views(844, 390).sandpit, undefined);
});

test('a phone held upright still gets the landscape views: the turned box does not count', async () => {
  const { sceneSize } = await import('../src/stage/stage.js');
  // #app turned by 90 degrees: the layout box is 844 x 390, the box on screen 390 x 844.
  const turned = { clientWidth: 844, clientHeight: 390, getBoundingClientRect: () => ({ width: 390, height: 844 }) };
  assert.deepEqual(sceneSize(turned), [844, 390]);
  // Without a layout size (an outer svg in an old browser) the root's box counts, then the box on screen.
  assert.deepEqual(sceneSize({ clientWidth: 0, clientHeight: 0 }, { clientWidth: 1280, clientHeight: 720 }), [1280, 720]);
  assert.deepEqual(sceneSize({ getBoundingClientRect: () => ({ width: 1024, height: 768 }) }), [1024, 768]);
  assert.deepEqual(sceneSize({}), [1600, 900]);
  // What went wrong before: views for a portrait screen draw the scene much smaller in the landscape scene.
  const meet = (w, h, [, , vw, vh]) => Math.min(w / vw, h / vh);
  assert.ok(meet(844, 390, views(390, 844).wide) < 0.6 * meet(844, 390, views(844, 390).wide));
});

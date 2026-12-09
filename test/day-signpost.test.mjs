// The day between the places (docs/station-plans.md, "The day"): the signpost choice with a fake stage, and the
// pure rules of the day: the guest of the day, taking turns, the friend's wish.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import { plan } from '../src/core/controller.js';
import { setLanguage } from '../src/core/languages.js';
import { atSignpost } from '../src/stations/crossroads/signpost.js';
import { LINES } from '../src/stations/crossroads/signpost-lines.js';
import { outingFor, guestKnobs, afterChoice, friendWish, placesOf, signOf, NO_GUEST } from '../src/frame/day.js';
import { STATION_IDS, DAY_START } from '../src/stations/index.js';
import { SIGNS } from '../src/stage/backdrops/crossroads.js';
import { chooseGuest } from '../src/stations/pond/index.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const PLACES = STATION_IDS.filter((s) => s !== DAY_START);
const SIGN_LIST = [...new Set(PLACES.map(signOf))];
const ALL = ['little', 'middle', 'big', 'school'];

async function run({ seed = 1, answer = null, lang = 'en', guest = 'bear', ...o } = {}) {
  setLanguage(lang);
  try {
    const stage = fakeStage({ answer });
    const r = await atSignpost({ stage, cast: { player: 'fox', guest }, random: seeded(seed), signs: SIGN_LIST, ...o });
    return { ...r, stage, said: stage.log.filter((e) => e.text) };
  } finally {
    setLanguage('en');
  }
}

test('every signpost line is there in every language', () => {
  const keys = (o) => Object.keys(o).sort();
  for (const [code, lines] of Object.entries(LINES)) {
    assert.deepEqual(keys(lines), keys(LINES.en), code);
    for (const k of ['go', 'wish', 'to']) assert.deepEqual(keys(lines[k]), keys(LINES.en[k]), `${code} ${k}`);
  }
});

test('every sign has its lines, and every ask has at least two wordings in every age group', () => {
  for (const lines of Object.values(LINES)) {
    for (const s of Object.keys(SIGNS)) assert.ok(lines.go[s] && lines.wish[s] && lines.to[s], s);
    for (const k of ['whereTo', 'tapSign', 'whichRather', 'agree', 'atYours', 'awake']) assert.ok(lines[k].length >= 2, k);
    for (const k of ['thereAgain', 'nextTime', 'rest', ...Object.keys(SIGNS).map((s) => `wish.${s}`)]) {
      const t = k.startsWith('wish.') ? lines.wish[k.slice(5)] : lines[k];
      for (const g of ['little', 'middle', 'big']) assert.ok(t[g]?.length >= 2, `${k} ${g}`);
    }
  }
});

test('the child chooses: a friend asks, the player\'s character says the choice, a friend agrees, all walk off', async () => {
  const r = await run({ answer: (spec) => (spec.kind === 'pick' ? 'sign:pond' : true) });
  assert.deepEqual([r.sign, r.who], ['pond', 'child']);
  assert.ok(LINES.en.whereTo.includes(r.said[0].text));
  assert.notEqual(r.said[0].character, 'fox');
  const mine = r.said.filter((e) => e.character === 'fox').map((e) => e.text);
  assert.deepEqual(mine, [LINES.en.go.pond]);
  assert.ok(LINES.en.agree.includes(r.said.at(-1).text));
  for (const c of ['piko', 'fox', 'bear']) assert.ok(r.stage.things.get(`fig:${c}`).at.x < 0, `${c} walked off left`);
});

test('the home sign: the player\'s character invites, and Piko answers', async () => {
  for (const group of ALL) {
    const r = await run({ group, answer: (spec) => (spec.kind === 'pick' ? 'sign:home' : true) });
    const fox = r.said.find((e) => e.character === 'fox').text;
    assert.match(fox, /Come on, let us play at my place\./, group);
    assert.equal(r.said.at(-1).character, 'piko');
    assert.ok(LINES.en.atYours.includes(r.said.at(-1).text));
  }
  const alone = await run({ guest: null, answer: (spec) => (spec.kind === 'pick' ? 'sign:home' : true), lang: 'de' });
  assert.match(alone.said.find((e) => e.character === 'fox').text, /^Komm, /);
});

test('the player\'s character only ever says the child\'s choice', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    for (const turn of ['child', 'friend']) {
      const r = await run({ seed, turn, wish: seed % 3 ? ['picnic'] : ['picnic', 'pond'], from: seed % 2 ? 'left' : null });
      const mine = r.said.filter((e) => e.character === 'fox').map((e) => e.text);
      assert.ok(mine.length <= 1, `seed ${seed}`);
      const allowed = Object.values(LINES.en.go).flatMap((g) => [g.replace('{Come|Come on}', 'Come'), g.replace('{Come|Come on}', 'Come on')]);
      for (const t of mine) assert.ok(allowed.includes(t), t);
    }
  }
});

test('coming back: everybody walks in from that side, and the first time somebody says so', async () => {
  const r = await run({ from: 'right', back: false, answer: (spec) => (spec.kind === 'pick' ? 'sign:picnic' : true) });
  assert.ok(LINES.en.thereAgain.middle.includes(r.said[0].text));
  const later = await run({ from: 'right', back: true });
  assert.ok(!Object.values(LINES.en.thereAgain).flat().includes(later.said[0].text));
  const morning = await run({ from: null, back: false });
  assert.ok(LINES.en.whereTo.includes(morning.said[0].text));
});

test('a friend chooses: they say their wish and that next time it is the child\'s turn', async () => {
  const r = await run({ turn: 'friend', chooser: 'guest', wish: ['playground'] });
  assert.deepEqual([r.sign, r.who], ['playground', 'friend']);
  assert.equal(r.stage.log.filter((e) => e.answer).length, 0);
  assert.deepEqual(r.said.map((e) => e.character), ['bear', 'bear']);
  assert.ok(LINES.en.wish.playground.middle.includes(r.said[0].text));
  assert.ok(LINES.en.nextTime.middle.includes(r.said[1].text));
  for (const c of ['piko', 'fox', 'bear']) assert.ok(r.stage.things.get(`fig:${c}`).at.x > 1600, `${c} walked off right`);
  // Without a guest, Piko chooses.
  const alone = await run({ guest: null, turn: 'friend', chooser: 'guest', wish: ['pond'] });
  assert.equal(alone.said[0].character, 'piko');
});

test('two equally good places: the friend lets the child decide, and it stays the friend\'s turn', async () => {
  setLanguage('de');
  const r = await run({ lang: 'de', seed: 3, turn: 'friend', wish: ['pond', 'picnic'], answer: (spec) => (spec.kind === 'pick' ? spec.ids[1] : true) });
  assert.deepEqual([r.sign, r.who], ['picnic', 'friend']);
  const ask = r.said[0].text;
  assert.ok(ask === 'Was möchtest du lieber?' || ask === 'Zum Teich oder zur Wiese? Was magst du lieber?', ask);
  assert.equal(r.said.find((e) => e.character === 'fox').text, 'Wir gehen zur Wiese.');
});

test('no tap: the ask comes again, then Piko rests until a tap wakes her', async () => {
  let picks = 0;
  const r = await run({ answer: (spec) => (spec.kind === 'pick' ? (++picks > 3 ? 'sign:pond' : null) : true) });
  assert.equal(r.sign, 'pond');
  const texts = r.said.map((e) => e.text);
  const rests = texts.filter((t) => LINES.en.rest.middle.includes(t)).length;
  assert.equal(rests, 1);
  assert.ok(texts.some((t) => LINES.en.tapSign.includes(t)));
  assert.ok(texts.some((t) => LINES.en.awake.includes(t)));
});

test('the outing: a guest for the whole day on most days, the child chooses first, turns alternate', () => {
  const random = seeded(7);
  let without = 0;
  for (let i = 0; i < 400; i++) {
    const o = outingFor({}, `2027-01-${i}`, { player: 'fox', random });
    assert.equal(o.turn, 'child');
    assert.notEqual(o.guest, 'fox');
    if (!o.guest) without += 1;
  }
  assert.ok(Math.abs(without / 400 - NO_GUEST) < 0.08, `${without} days without a guest`);
  const kept = { day: 'd', guest: 'bear', turn: 'friend', chooser: 'guest', back: true };
  assert.equal(outingFor({ outing: kept }, 'd'), kept);
  assert.notEqual(outingFor({ outing: kept }, 'e'), kept);

  let o = { day: 'd', guest: 'bear', turn: 'child', chooser: 'piko', back: false };
  o = afterChoice(o, 'child', { returned: false });
  assert.deepEqual([o.turn, o.chooser, o.back], ['friend', 'piko', false]);
  o = afterChoice(o, 'friend');
  assert.deepEqual([o.turn, o.chooser, o.back], ['child', 'guest', true]);
  o = afterChoice(afterChoice(o, 'child'), 'friend');
  assert.deepEqual([o.turn, o.chooser], ['child', 'piko']);
  const alone = afterChoice({ guest: null, turn: 'friend', chooser: 'piko' }, 'friend');
  assert.equal(alone.chooser, 'piko');
});

test('the guest of the day comes along to every place, or nobody does', () => {
  const now = 1000;
  for (const guest of ['bear', null]) {
    const knobs = guestKnobs(model, {}, guest, now);
    const p = plan(model, { age: 4 }, { stations: ['pond'], memory: { knobs }, now, random: seeded(2) });
    assert.equal(p.setup.guests, guest ? 1 : 0);
    assert.equal(chooseGuest({ ...p, guest }, 'fox', seeded(1)), guest);
  }
});

test('the friend wishes for a place where the child\'s goals can come up, not one visited today', () => {
  const random = seeded(4);
  for (let i = 0; i < 50; i++) {
    const w = friendWish(model, { age: 3 + (i % 4) }, { stations: PLACES, memory: { today: ['crossroads', 'pond'] }, random });
    assert.ok(w.length === 1 || w.length === 2);
    for (const s of w) assert.ok(SIGNS[s], s);
    assert.ok(!w.includes('pond'), 'pond was visited today');
  }
  assert.deepEqual(placesOf('playground', PLACES).sort(), ['brook', 'playground']);
  assert.deepEqual(placesOf('pond', PLACES), ['pond']);
});

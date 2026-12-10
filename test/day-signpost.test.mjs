// The day between the places (docs/station-plans.md, "The day"): the signpost choice with a fake stage, and the
// pure rules of the day: the guest of the day, taking turns, the friend's wish.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import { plan } from '../src/core/controller.js';
import { setLanguage } from '../src/core/languages.js';
import { atSignpost, tiredAtSignpost } from '../src/stations/crossroads/signpost.js';
import { LINES } from '../src/stations/crossroads/signpost-lines.js';
import { mayBeGuest, outingFor, guestKnobs, afterChoice, friendWish, placesOf, signOf, isTired, MIN_PLACES, invites, INVITE_AGAIN } from '../src/frame/day.js';
import { PLACE_IDS, DAY_START } from '../src/stations/index.js';
import { SIGNS } from '../src/stage/backdrops/crossroads.js';
import { chooseGuest } from '../src/stations/pond/index.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

// The places the day goes to, as the frame passes them (src/frame/game.js): never the secret treehouse.
const PLACES = PLACE_IDS.filter((s) => s !== DAY_START);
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
    for (const k of ['guestHome', 'bye', 'byeGuest', 'seeYou', 'letUsGoHome']) assert.ok(lines[k].length >= 2, k);
    for (const k of ['thereAgain', 'nextTime', 'rest', 'tired', 'tomorrow', ...Object.keys(SIGNS).map((s) => `wish.${s}`)]) {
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
    assert.match(fox, /Come on, let's play at my place\./, group);
    assert.equal(r.said.at(-1).character, 'piko');
    assert.ok(LINES.en.atYours.includes(r.said.at(-1).text));
  }
  const alone = await run({ guest: null, answer: (spec) => (spec.kind === 'pick' ? 'sign:home' : true), lang: 'de' });
  assert.match(alone.said.find((e) => e.character === 'fox').text, /^Komm, /);
});

test('the player\'s character only ever says the child\'s choice', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    for (const turn of ['child', 'friend']) {
      const r = await run({ seed, turn, wish: seed % 3 ? ['meadow'] : ['meadow', 'pond'], from: seed % 2 ? 'left' : null });
      const mine = r.said.filter((e) => e.character === 'fox').map((e) => e.text);
      assert.ok(mine.length <= 1, `seed ${seed}`);
      const allowed = Object.values(LINES.en.go).flatMap((g) => [g.replace('{Come|Come on}', 'Come'), g.replace('{Come|Come on}', 'Come on')]);
      for (const t of mine) assert.ok(allowed.includes(t), t);
    }
  }
});

test('coming back: everybody walks in from that side, and the first time somebody says so', async () => {
  const r = await run({ from: 'right', back: false, answer: (spec) => (spec.kind === 'pick' ? 'sign:meadow' : true) });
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
  const r = await run({ lang: 'de', seed: 3, turn: 'friend', wish: ['pond', 'meadow'], answer: (spec) => (spec.kind === 'pick' ? spec.ids[1] : true) });
  assert.deepEqual([r.sign, r.who], ['meadow', 'friend']);
  const ask = r.said[0].text;
  assert.ok(ask === 'Was möchtest du lieber?' || ask === 'Zum Teich oder zum Picknick? Was magst du lieber?', ask);
  assert.equal(r.said.find((e) => e.character === 'fox').text, 'Wir gehen auf die Wiese.');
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

test('the outing: a guest for the whole day, every day, the child chooses first, turns alternate', () => {
  const random = seeded(7);
  for (let i = 0; i < 400; i++) {
    const o = outingFor({}, `2027-01-${i}`, { player: 'fox', random });
    assert.equal(o.turn, 'child');
    assert.notEqual(o.guest, 'fox');
    assert.ok(o.guest, 'somebody always comes along');
  }
  // A day begun without a guest (before the rule) gets one.
  assert.ok(outingFor({ outing: { day: 'd', guest: null, turn: 'child', chooser: 'piko', back: false } }, 'd', { player: 'fox', random }).guest);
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

test('the polar bear sells ice cream and is never a guest; for a polar bear child, the bear is not one either', () => {
  const random = seeded(11);
  for (let i = 0; i < 300; i++) {
    const player = ['fox', 'polarbear', 'bear', 'smiley'][i % 4];
    const { guest } = outingFor({}, `d${i}`, { player, random });
    assert.notEqual(guest, 'polarbear');
    assert.notEqual(guest, player);
    if (player === 'polarbear') assert.notEqual(guest, 'bear');
  }
  // A day begun with the polar bear as the guest gets another guest.
  const old = { day: 'd', guest: 'polarbear', turn: 'child', chooser: 'piko', back: false };
  assert.ok(mayBeGuest(outingFor({ outing: old }, 'd', { player: 'fox', random }).guest, 'fox'));
  assert.equal(chooseGuest({ setup: { guests: 1 }, guest: 'polarbear' }, 'fox', seeded(1)) === 'polarbear', false);
});

test('the guest of the day comes along to every place, and somebody always comes', () => {
  const now = 1000;
  const knobs = guestKnobs(model, {}, 'bear', now);
  const p = plan(model, { age: 4 }, { stations: ['pond'], memory: { knobs }, now, random: seeded(2) });
  assert.equal(p.setup.guests, 1);
  assert.equal(chooseGuest({ ...p, guest: 'bear' }, 'fox', seeded(1)), 'bear');
  // A knob remembered from a day without a guest no longer holds: a guest comes all the same.
  const old = plan(model, { age: 4 }, { stations: ['pond'], memory: { knobs: guestKnobs(model, {}, null, now) }, now, random: seeded(2) });
  assert.equal(old.setup.guests, 1);
  assert.ok(chooseGuest(old, 'fox', seeded(1)));
  // Every place has exactly one guest, playing in the treehouse too (memory is played by three).
  for (const a of model.activities) assert.deepEqual(a.guests, [1, 1], a.id);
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

test('at the signpost everybody stands in front of it and turns round to look at it, as the child sees it', async () => {
  for (const from of [null, 'left', 'right']) {
    for (const guest of ['bear', null]) {
      const r = await run({ from, guest });
      const roles = ['piko', 'fox', ...(guest ? [guest] : [])];
      const turns = r.stage.log.filter((e) => 'turn' in e);
      assert.deepEqual(turns.map((e) => e.turn).sort(), [...roles].sort(), `${from} ${guest}`);
      assert.ok(turns.every((e) => e.back));
      // They turn before anybody speaks, and stay turned while the place is chosen.
      assert.ok(r.stage.log.findIndex((e) => e.text) > r.stage.log.findIndex((e) => 'turn' in e));
    }
  }
});

async function tiredRun({ guest = 'bear', lang = 'en', from = 'left', group = 'middle', seed = 1 } = {}) {
  setLanguage(lang);
  try {
    const stage = fakeStage();
    await tiredAtSignpost({ stage, cast: { player: 'fox', guest }, random: seeded(seed), from, group });
    return { stage, said: stage.log.filter((e) => e.text) };
  } finally {
    setLanguage('en');
  }
}

test('getting tired, they first look at the signpost, then turn round to face each other for the goodbye', async () => {
  const r = await tiredRun();
  const turns = r.stage.log.filter((e) => 'turn' in e);
  assert.deepEqual(turns.map((e) => e.back), [true, true, true, false, false, false]);
  assert.ok(r.stage.log.findIndex((e) => e.text) > r.stage.log.findLastIndex((e) => 'turn' in e));
});

test('getting tired: Piko yawns and says so, everybody says goodbye, the guest goes right, the others home', async () => {
  const r = await tiredRun({ lang: 'de' });
  const de = LINES.de;
  assert.equal(r.said[0].character, 'piko');
  assert.ok(de.tired.middle.includes(r.said[0].text));
  assert.equal(r.said[1].character, 'bear');
  assert.ok(de.letUsGoHome.includes(r.said[1].text));
  assert.ok(de.tomorrow.middle.includes(r.said[2].text));
  assert.ok(r.said.some((e) => e.character === 'bear' && de.guestHome.includes(e.text)));
  assert.ok(r.said.some((e) => e.character === 'piko' && /Bär/.test(e.text)), 'Piko says goodbye to the guest by name');
  assert.ok(de.seeYou.includes(r.said.at(-1).text));
  assert.equal(r.said.filter((e) => e.character === 'fox').length, 0, 'the player\'s character only waves');
  assert.ok(r.stage.things.get('fig:bear').at.x > 1600, 'the guest goes their way');
  for (const c of ['piko', 'fox']) assert.ok(r.stage.things.get(`fig:${c}`).at.x < 0, `${c} walks home`);
});

test('getting tired without a guest: Piko says it all, in every age group', async () => {
  for (const group of ALL) {
    const r = await tiredRun({ guest: null, group, from: null });
    assert.ok(r.said.every((e) => e.character === 'piko'), group);
    assert.ok(LINES.en.letUsGoHome.includes(r.said[1].text));
  }
});

test('the friends get tired only when the time is up and the child has been to two places today', () => {
  assert.equal(MIN_PLACES, 2);
  assert.equal(isTired(0, ['crossroads', 'pond']), false);
  assert.equal(isTired(0, ['crossroads', 'pond', 'pond']), false);
  assert.equal(isTired(0, ['crossroads', 'pond', 'picnic']), true);
  assert.equal(isTired(1000, ['crossroads', 'pond', 'picnic']), false);
});

test('Piko invites to the treehouse the first time the child ends a day, later in one case of three', () => {
  assert.equal(invites({}, () => 0.99), true);
  assert.equal(invites({ endings: 0 }, () => 0.99), true);
  assert.equal(invites({ endings: 1 }, () => 0.99), false);
  assert.equal(invites({ endings: 2 }, () => INVITE_AGAIN - 0.01), true);
});

test('the signpost shows the places of the day: pond, meadow, playground and home, and every place has a sign', () => {
  assert.deepEqual(Object.keys(SIGNS).sort(), ['home', 'meadow', 'playground', 'pond']);
  for (const id of PLACE_IDS.filter((s) => s !== DAY_START)) assert.ok(SIGNS[signOf(id)], id);
  assert.deepEqual(placesOf('meadow', PLACE_IDS).sort(), ['pasture', 'picnic']);
  assert.deepEqual(placesOf('playground', PLACE_IDS).sort(), ['brook', 'playground']);
  for (const lang of ['en', 'de']) {
    setLanguage(lang);
    for (const s of Object.keys(SIGNS)) for (const key of ['go', 'wish', 'to']) assert.ok(LINES[lang][key][s], `${lang} ${key}.${s}`);
  }
  setLanguage('en');
});

// The picnic with the snack (stations 4a and 4b) played through the visit runner with a fake stage: every
// event is staged, visits end, the plates and the sharing always come out right in the world, what is left goes
// to the mole and the mole takes it, the player's character only asks or answers, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/picnic/share-snack.js';
import plates from '../src/stations/picnic/plates.js';
import { SCRIPTS } from '../src/stations/picnic/index.js';
import PHRASINGS, { TERMS } from '../src/stations/picnic/phrasings.js';
import PLATE_PHRASINGS, { TERMS as PLATE_TERMS } from '../src/stations/picnic/plates-phrasings.js';
import { LINES } from '../src/stations/picnic/lines.js';
import { picnicBackdrop, PLACES } from '../src/stage/backdrops/picnic.js';
import { SNACKS } from '../src/stage/things.js';
import { seatOf } from '../src/stage/stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import { takenUp } from './helpers/reaction.mjs';

const sm = stateModels.find((s) => s.activity === 'share-snack');
const activity = model.activity['share-snack'];
const plateActivity = model.activity['picnic-plates'];

// A child who shares fairly: one for each plate, round and round.
const fairly = (spec, first) => {
  if (spec.kind !== 'feed' || !spec.targets().some((t) => t.startsWith('plate:'))) return first(spec);
  for (let i = 0; !spec.until() && spec.things().length; i++) {
    const plates = spec.targets();
    spec.onFeed(spec.things().at(-1), plates[i % plates.length]);
  }
  return true;
};

// every: the child may get any question of the activity (not only the controller's goals for a new child).
async function run(seed, { age = 4 + (seed % 3), answer, lang = 'en', brought = [], knowledge = {}, every = false, setup = null, which = script } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge }, { stations: ['picnic'], random });
    if (setup) Object.assign(p.setup, setup);
    const act = model.activity[which.activity];
    p.activity = which.activity;
    if (every) Object.assign(p, { most: 5, anchorQuestions: [], questions: act.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q) });
    const stage = fakeStage({ answer });
    const r = await playVisit({ model, sm: stateModels.find((s) => s.activity === which.activity), plan: p, script: which, stage, cast: { player: 'fox', guest: p.setup.guests ? 'bear' : null }, state: { profile: { age } }, day: '2027-01-01', random, brought });
    return { ...r, plan: p, stage };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
// Piko's result after the sharing: "Seven strawberries. Two, two, two. One is left for the mole."
const RESULT = /^\w+ [\w ]+\. (One|Two|Three|Four)(, (one|two|three|four))+\. (One is|Two are) left for the mole\.$/;

test('the picnic plays plates, sharing and juice, and every event has a scene that stages its questions', () => {
  assert.equal(SCRIPTS['share-snack'], script);
  assert.equal(SCRIPTS['picnic-plates'], plates);
  assert.deepEqual(model.station.picnic.setup.activities, ['picnic-plates', 'share-snack', 'pour-juice']);
  for (const [act, s] of [[activity, script], [plateActivity, plates]]) {
    for (const e of act.events) {
      const scene = s.events[e.id];
      assert.ok(scene, `no scene for ${e.id}`);
      for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
    }
  }
});

test('the picnic\'s own wording follows the rules in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'picnic', TERMS), []);
  assert.deepEqual(checkOwnPhrasings(model, PLATE_PHRASINGS, 'picnic plates', PLATE_TERMS), []);
});

test('every picnic line is there in every language, with every snack', () => {
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) {
    assert.deepEqual(Object.keys(lines).sort(), keys, code);
    assert.deepEqual(Object.keys(lines.snack).sort(), [...SNACKS].sort(), code);
  }
});

test('the tray never shares out exactly among three, so one is always left for the mole', () => {
  for (let snacks = 3; snacks <= 20; snacks++) {
    const w = sm.start({ guests: 1, snacks }).world;
    assert.notEqual(w.share % 3, 0, `${snacks}: ${JSON.stringify(w)}`);
    assert.ok(w.rest >= 1 && w.rest <= 2 && w.share <= 8 && w.each >= 1, `${snacks}: ${JSON.stringify(w)}`);
  }
});

for (const which of [script, plates]) {
  test(`${which.activity}: 200 visits end, record every answer, and nothing is left on the blanket or by the molehill`, async () => {
    const events = new Set();
    for (let seed = 1; seed <= 200; seed++) {
      const r = await run(seed, { which, answer: seed % 2 ? fairly : undefined, every: seed % 3 > 0 });
      assert.ok(r.asked.length <= r.plan.most, `seed ${seed}: ${r.asked.length} questions`);
      const recorded = Object.values(r.state.knowledge ?? {}).reduce((n, list) => n + list.length, 0);
      assert.equal(recorded, r.asked.length, `seed ${seed}: answers not recorded`);
      for (const e of r.events) events.add(e);
      const left = [...r.stage.things.keys()].filter((id) => id.startsWith('snack-') || id.startsWith('napkin:') || (which === plates && id.startsWith('plate')));
      assert.deepEqual(left, [], `seed ${seed}: left on the blanket`);
      const text = said(r.stage);
      // The short frame: the mole is introduced on arriving, and Piko brings the sharing together.
      assert.ok(text.some((t) => /mole/.test(t)) && text.some((t) => RESULT.test(t)), `seed ${seed}: ${text.join(' | ')}`);
    }
    const act = model.activity[which.activity];
    assert.equal(events.size, act.events.length, `events played: ${[...events].join(', ')}`);
  });
}

test('counting to twenty and estimating come with a full bowl, and what is shared stays small', async () => {
  const knowledge = Object.fromEntries(['N6-3', 'N6-5', 'N6-10', 'N4-10', 'N3-10', 'N5-10', 'N1-more'].map((s) => [s, [
    { ok: true, p: 'recognize', day: '2026-12-01' }, { ok: true, p: 'apply', day: '2026-12-02' }, { ok: true, p: 'do', day: '2026-12-03' }, { ok: true, p: 'check', day: '2026-12-04' },
  ]]));
  let full = 0;
  const large = new Set();
  for (let seed = 1; seed <= 60; seed++) {
    const { stage, plan: p, asked } = await run(seed, { age: 6, knowledge, every: seed % 2 === 0, setup: seed % 4 === 0 ? { range: 20, snacks: 11 + (seed % 10) } : null });
    if (p.setup.snacks >= 10) full += 1;
    for (const q of asked) if (/^N2[12]/.test(q)) large.add(q);
    if (asked.some((q) => /^N2[12]/.test(q))) assert.ok(p.setup.snacks >= 9, `seed ${seed}: ${asked} with ${p.setup.snacks}`);
    for (const t of said(stage)) {
      const m = RESULT.exec(t);
      if (m) assert.ok(['One', 'Two'].includes(m[1]), `seed ${seed}: ${t}`);
    }
  }
  assert.ok(full > 0, 'never a full tray');
  assert.deepEqual([...large].sort(), ['N21:do', 'N22:recognize']);
});

test('the child\'s sharing is never wrong: the guest notices, the plates are counted, the child evens out, and Piko says the result', async () => {
  let unfair = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { stage, events } = await run(seed, { every: true });
    const text = said(stage);
    assert.ok(text.some((t) => RESULT.test(t)), `seed ${seed}: ${text.join(' | ')}`);
    assert.ok(!text.some((t) => /\b(wrong|not fair)\b/i.test(t)), `seed ${seed}`);
    const i = text.findIndex((t) => /more than me!|has fewer!|got fewer!/.test(t));
    if (i >= 0) {
      unfair += 1;
      assert.ok(text.slice(i).some((t) => /^You have \w+\.$/.test(t)), `seed ${seed}: the child's plate was not counted`);
      assert.ok(text.slice(i).some((t) => /^Can you (make it fair|move them)/.test(t)), `seed ${seed}: the child was not asked to even out`);
    }
    assert.ok(events.includes('share-snack.share'));
  }
  assert.ok(unfair > 0);
});

test('what is left for the mole: the guest puts the child\'s number by the molehill, it is counted when it does not fit, and the result follows', async () => {
  let counted = 0, asked = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const answer = (spec, first) => (spec.kind === 'number' ? spec.options[seed % spec.options.length] : first(spec));
    const { stage } = await run(seed, { age: 5 + (seed % 2), answer, every: true });
    const text = said(stage);
    const q = text.findIndex((t) => /left for the mole then\?$/.test(t));
    if (q < 0) continue;
    asked += 1;
    const put = text.findIndex((t, i) => i > q && /^(I'll put \w+ by the molehill|Then none go to the mole)\.$/.test(t));
    assert.ok(put > q, `seed ${seed}: ${text.slice(q).join(' | ')}`);
    const end = text.findIndex((t, i) => i > put && RESULT.test(t));
    assert.ok(end > put, `seed ${seed}: no result`);
    if (text.slice(put, end).some((t) => /still \w+ on the tray|aren't any more/.test(t))) {
      counted += 1;
      assert.ok(text.slice(put, end).includes('One.'), `seed ${seed}: not counted`);
    }
  }
  assert.ok(asked > 5 && counted > 0, `asked ${asked}, counted ${counted}`);
});

test('plates: as many come out as the child says; the guest notices, we count us, and the result comes after every answer', async () => {
  let fewer = 0, more = 0, fits = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const answer = (spec, first) => (spec.kind === 'number' ? spec.options[seed % spec.options.length] : first(spec));
    const { stage } = await run(seed, { which: plates, answer, every: true });
    const text = said(stage);
    const i = text.findIndex((t) => /^I'll take out \w+ plates?\.$/.test(t));
    assert.ok(i >= 0, `seed ${seed}: ${text.join(' | ')}`);
    const end = text.findIndex((t, j) => j > i && /^Three of us, three plates\.$/.test(t));
    assert.ok(end > i, `seed ${seed}: no result`);
    const part = text.slice(i, end);
    if (part.some((t) => /haven't got a plate/.test(t))) { fewer += 1; assert.ok(part.includes('One.') && part.some((t) => /^I'll get (one|two) more\.$/.test(t)), `seed ${seed}`); }
    else if (part.some((t) => /left over\.$/.test(t))) { more += 1; assert.ok(part.includes('One.') && part.some((t) => /back in the basket\.$/.test(t)), `seed ${seed}`); }
    else fits += 1;
  }
  assert.ok(fewer > 0 && more > 0 && fits > 0, `fewer ${fewer}, more ${more}, fits ${fits}`);
});

test('the snack is never the same as on the two visits before', async () => {
  let brought = [];
  const kinds = [];
  for (let seed = 1; seed <= 30; seed++) {
    const r = await run(seed, { brought, which: seed % 2 ? script : plates });
    brought = r.brought;
    kinds.push(brought.filter((b) => b.item.startsWith('snack:')).at(-1).item);
  }
  kinds.forEach((k, i) => { if (i >= 2) assert.ok(k !== kinds[i - 1] && k !== kinds[i - 2], `${i}: ${kinds.slice(i - 2, i + 1)}`); });
  assert.ok(new Set(kinds).size >= 5);
});

test('the player\'s character only asks, or says the child\'s answer, never "Let\'s check."', async () => {
  let answered = 0;
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage } = await run(seed, { lang, answer: seed % 2 ? fairly : undefined, every: true, which: seed % 3 ? script : plates });
      stage.log.forEach((l, i) => {
        if (!l.text || l.character !== 'fox') return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer) answered += 1;
        else if (!/\?$/.test(l.text)) assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
  assert.ok(answered > 0, `answered ${answered}`);
});

test('a wrong answer plays out: Piko takes it up without a verdict, and the world shows it', async () => {
  let checks = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const answer = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'number' ? spec.options.at(-1) : first(spec));
    const { stage } = await run(seed, { answer, every: true, which: seed % 2 ? script : plates });
    checks += takenUp(stage.log, { seed });
  }
  assert.ok(checks > 0);
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed, { lang: 'de', answer: seed % 2 ? fairly : undefined, every: true, which: seed % 3 ? script : plates });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|\b(the|is|Let us|Everybody|pieces?|mole)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});

test('the picnic backdrop has a seat for everybody and every place resolves', () => {
  const b = picnicBackdrop();
  for (const k of ['piko', 'player', 'guest']) assert.ok(seatOf(b.layout, k));
  for (const p of ['plate:piko', 'plate:guest', 'plate:player', 'tray', 'bin', 'left', 'right']) assert.ok(b.place(p, b.layout), p);
  assert.equal(b.place('plate:visitor', b.layout), null);
  assert.ok(PLACES.includes('tray'));
  assert.match(b.paint(b.layout).world, /<g transform/);
});

test('after a number that does not fit, the child counts by hand and a friend says the numbers along', async () => {
  let byHand = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const answer = (spec, first) => (spec.kind === 'number' ? spec.options.find((o) => o !== spec.options[1]) ?? spec.options[0] : first(spec));
    const { stage } = await run(seed, { answer, every: true, which: seed % 2 ? script : plates });
    stage.log.forEach((l, i) => {
      if (l.answer !== 'countAlong' || !/count along|count together|count with you/.test(stage.log[i - 1]?.text ?? '')) return;
      byHand += 1;
      assert.equal(stage.log[i + 1].text, 'One.', `seed ${seed}`);
      assert.notEqual(stage.log[i + 1].character, 'fox', `seed ${seed}`);
    });
  }
  assert.ok(byHand > 0);
});

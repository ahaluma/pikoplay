// The picnic played through the visit runner with a fake stage: every event is staged, visits end, the
// sharing always comes out fair, the numbers stay small, the player's character only asks, and the German is
// German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/picnic/share-snack.js';
import PHRASINGS, { TERMS } from '../src/stations/picnic/phrasings.js';
import { LINES } from '../src/stations/picnic/lines.js';
import { picnicBackdrop, PLACES } from '../src/stage/backdrops/picnic.js';
import { SNACKS } from '../src/stage/things.js';
import { seatOf } from '../src/stage/stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import { takenUp } from './helpers/reaction.mjs';

const sm = stateModels.find((s) => s.activity === 'share-snack');
const activity = model.activity['share-snack'];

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
async function run(seed, { age = 4 + (seed % 3), answer, lang = 'en', brought = [], knowledge = {}, every = false, setup = null } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge }, { stations: ['picnic'], random });
    if (setup) Object.assign(p.setup, setup);
    if (every) Object.assign(p, { most: 5, anchorQuestions: [], questions: activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q) });
    const stage = fakeStage({ answer });
    const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: p.setup.guests ? 'bear' : null }, state: { profile: { age } }, day: '2027-01-01', random, brought });
    return { ...r, plan: p, stage };
  } finally {
    setLanguage('en');
  }
}

test('every event has a scene, and every question type is staged', () => {
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the picnic\'s own wording follows the rules in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'picnic', TERMS), []);
});

test('every picnic line is there in every language, with every snack', () => {
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) {
    assert.deepEqual(Object.keys(lines).sort(), keys, code);
    assert.deepEqual(Object.keys(lines.snack).sort(), [...SNACKS].sort(), code);
  }
});

test('200 visits end, stay within the limit, record every answer, and nothing is left on the blanket', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed, { answer: seed % 2 ? fairly : undefined, every: seed % 3 > 0 });
    assert.ok(r.asked.length <= r.plan.most, `seed ${seed}: ${r.asked.length} questions`);
    const recorded = Object.values(r.state.knowledge ?? {}).reduce((n, list) => n + list.length, 0);
    assert.equal(recorded, r.asked.length, `seed ${seed}: answers not recorded`);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    const left = [...r.stage.things.keys()].filter((id) => id.startsWith('snack-') || id.startsWith('napkin:'));
    assert.deepEqual(left, [], `seed ${seed}: left on the blanket`);
  }
  assert.equal(events.size, activity.events.length, `events played: ${[...events].join(', ')}`);
  assert.ok(asked.size >= 8, `only ${[...asked].join(', ')} were asked`);
});

test('counting to twenty and estimating come with a full tray, and the questions after it stay small', async () => {
  const knowledge = Object.fromEntries(['N6-3', 'N6-5', 'N6-10', 'N4-10', 'N3-10', 'N5-10', 'N1-more'].map((s) => [s, [
    { ok: true, p: 'recognize', day: '2026-12-01' }, { ok: true, p: 'apply', day: '2026-12-02' }, { ok: true, p: 'do', day: '2026-12-03' }, { ok: true, p: 'check', day: '2026-12-04' },
  ]]));
  let full = 0;
  const large = new Set();
  for (let seed = 1; seed <= 60; seed++) {
    // A full tray as the probe for counting to twenty sets it (the count ladder ends with N21).
    const { stage, plan: p, asked } = await run(seed, { age: 6, knowledge, every: seed % 2 === 0, setup: seed % 4 === 0 ? { range: 20, snacks: 11 + (seed % 10) } : null });
    if (p.setup.snacks >= 10) full += 1;
    for (const q of asked) if (/^N2[12]/.test(q)) large.add(q);
    if (asked.some((q) => /^N2[12]/.test(q))) assert.ok(p.setup.snacks >= 10, `seed ${seed}: ${asked} with ${p.setup.snacks}`);
    for (const l of stage.log) {
      // How many each gets stays small (what the child itself piles onto one plate is counted as it is).
      const m = /(?:Everybody has|Then I will have) (\w+)\./.exec(l.text ?? '');
      if (m) assert.ok(['one', 'two', 'three', 'four', '1', '2', '3', '4'].includes(m[1]), `seed ${seed}: ${l.text}`);
    }
  }
  assert.ok(full > 0, 'never a full tray');
  assert.deepEqual([...large].sort(), ['N21:do', 'N22:recognize']);
});

test('the child\'s sharing is never wrong: the guest notices, the plates are counted, the child evens out, and in the end everybody has the same', async () => {
  let unfair = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { stage, events } = await run(seed, { every: true });
    const said = stage.log.filter((l) => l.text).map((l) => l.text);
    // The fake child puts everything on its own plate; the guest notices, everybody's plate is counted, the child
    // evens it out, and Piko says how it came out.
    assert.ok(said.some((t) => /^(Now )?[Ee]verybody has \d\.( .* left over\.)?$/.test(t)), `seed ${seed}: ${said.join(' | ')}`);
    assert.ok(!said.some((t) => /\b(wrong|not fair)\b/i.test(t)), `seed ${seed}`);
    const i = said.findIndex((t) => /more than me!|has fewer!|got fewer!/.test(t));
    if (i >= 0) {
      unfair += 1;
      assert.ok(said.slice(i).some((t) => /^You have \w+\.$/.test(t)), `seed ${seed}: the child's plate was not counted`);
      assert.ok(said.slice(i).some((t) => /^Can you (make it fair|move them)/.test(t)), `seed ${seed}: the child was not asked to even out`);
    }
    assert.ok(events.includes('share-snack.share'));
  }
  assert.ok(unfair > 0);
});

// The tray, one paper case for every piece (plans/picnic-teacher-report.md, A1): the child's number is how many
// cases the guest takes; whatever was answered, every piece ends in a case and Piko says the result.
test('on the tray the child\'s number becomes paper cases, and every answer ends with every piece in a case', async () => {
  const counts = { fits: 0, few: 0, many: 0 };
  for (let seed = 1; seed <= 90; seed++) {
    const pick = seed % 3;
    const answer = (spec, first) => (spec.kind === 'number' ? spec.options[pick] : first(spec));
    const { stage, asked } = await run(seed, { answer, every: true, setup: { snacks: 3 + (seed % 6) } });
    if (!asked.some((q) => q.startsWith('N6-') && q.endsWith(':recognize'))) continue;
    const said = stage.log.filter((l) => l.text).map((l) => l.text);
    const at = said.findIndex((t) => /^I'll take \w+ cases?\.$/.test(t));
    assert.ok(at > 0, `seed ${seed}: ${said.join(' | ')}`);
    const end = said.findIndex((t, i) => i > at && /^[A-Z][\w ]+, (one case|\w+ cases)\.$/.test(t));
    assert.ok(end > at, `seed ${seed}: no result after the cases`);
    const between = said.slice(at, end);
    if (between.some((t) => /haven't got a case|hasn't got a case/.test(t))) counts.few += 1;
    else if (between.some((t) => /empty case/.test(t))) counts.many += 1;
    else counts.fits += 1;
    // When it did not fit, we counted together before the result.
    if (between.length > 1) assert.ok(between.includes('One.'), `seed ${seed}: not counted`);
    for (const id of stage.things.keys()) assert.ok(!/^case-\d/.test(id), `seed ${seed}: ${id} left`);
  }
  assert.ok(counts.fits > 0 && counts.few > 0 && counts.many > 0, JSON.stringify(counts));
});

test('estimating opens a pack of about five, ten or twenty cases, and always ends with the count', async () => {
  const knowledge = Object.fromEntries(['N6-3', 'N6-5', 'N6-10', 'N4-10', 'N3-10', 'N5-10', 'N1-more'].map((s) => [s, [
    { ok: true, p: 'recognize', day: '2026-12-01' }, { ok: true, p: 'apply', day: '2026-12-02' }, { ok: true, p: 'do', day: '2026-12-03' }, { ok: true, p: 'check', day: '2026-12-04' },
  ]]));
  let estimated = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const answer = (spec, first) => (spec.kind === 'number' ? spec.options[seed % 3] : first(spec));
    const { stage, asked } = await run(seed, { age: 6, knowledge, answer, every: true, setup: { range: 20, snacks: 11 + (seed % 10) } });
    if (!asked.includes('N22:recognize')) continue;
    estimated += 1;
    const said = stage.log.filter((l) => l.text).map((l) => l.text);
    const open = said.findIndex((t) => /^I'll open the pack with about (five|ten|twenty)\.$/.test(t));
    assert.ok(open > 0, `seed ${seed}: ${said.join(' | ')}`);
    const about = said.findIndex((t, i) => i > open && /^\w+\. That's about (five|ten|twenty)\.$/.test(t));
    assert.ok(about > open && said.slice(open, about).includes('One.'), `seed ${seed}: not counted`);
    assert.ok(said.slice(about).some((t) => /, \w+ cases\.$/.test(t)), `seed ${seed}: no result`);
    for (const id of stage.things.keys()) assert.ok(!/^case-\d/.test(id), `seed ${seed}: ${id} left`);
  }
  assert.ok(estimated > 0);
});

test('what is left over goes next to the box as the child says, is counted when it does not fit, and goes into the box', async () => {
  let asked12 = 0, counted = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const answer = (spec, first) => (spec.kind === 'number' ? spec.options[seed % 3] : first(spec));
    const r = await run(seed, { answer, every: true, setup: { snacks: 4 + (seed % 6) } });
    if (!r.asked.some((q) => q.startsWith('N12') && q.endsWith(':apply'))) continue;
    asked12 += 1;
    const said = r.stage.log.filter((l) => l.text).map((l) => l.text);
    const q = said.findIndex((t) => /How many .*left over\?$/.test(t));
    const put = said.findIndex((t, i) => i > q && /^(I'll put \w+ by the box|Then none go back in the box)\.$/.test(t));
    assert.ok(put > q, `seed ${seed}: ${said.join(' | ')}`);
    const end = said.findIndex((t, i) => i > put && /^(Now )?[Ee]verybody has \d\./.test(t));
    assert.ok(end > put, `seed ${seed}: no result`);
    if (said.slice(put, end).some((t) => /still \w+ on the tray|aren't any more/.test(t))) counted += 1;
    const left = [...r.stage.things.keys()].filter((id) => id.startsWith('snack-'));
    assert.deepEqual(left, [], `seed ${seed}`);
  }
  assert.ok(asked12 > 0 && counted > 0, `${asked12} ${counted}`);
});

test('the snack is never the same as on the two visits before', async () => {
  let brought = [];
  const kinds = [];
  for (let seed = 1; seed <= 30; seed++) {
    const r = await run(seed, { brought });
    brought = r.brought;
    kinds.push(brought.filter((b) => b.item.startsWith('snack:')).at(-1).item);
  }
  kinds.forEach((k, i) => { if (i >= 2) assert.ok(k !== kinds[i - 1] && k !== kinds[i - 2], `${i}: ${kinds.slice(i - 2, i + 1)}`); });
  assert.ok(new Set(kinds).size >= 5);
});

test('the player\'s character only asks, or says the child\'s answer, never "Let\'s check."', async () => {
  let asked = 0, answered = 0;
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage } = await run(seed, { lang, answer: seed % 2 ? fairly : undefined, every: true });
      stage.log.forEach((l, i) => {
        if (!l.text || l.character !== 'fox') return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer) answered += 1;
        else if (/\?$/.test(l.text)) asked += 1;
        else assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
  assert.ok(asked > 0 && answered > 0, `asked ${asked}, answered ${answered}`);
});

test('a wrong answer plays out: Piko takes it up without a verdict, and the world shows it', async () => {
  let checks = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const answer = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'number' ? spec.options.at(-1) : first(spec));
    const { stage } = await run(seed, { answer, every: true });
    // Piko takes every answer up without a verdict; nobody agrees and nobody says "Let's check.".
    checks += takenUp(stage.log, { seed });
  }
  assert.ok(checks > 0);
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed, { lang: 'de', answer: seed % 2 ? fairly : undefined, every: true });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|\b(the|is|Let us|Everybody|pieces?)\b/, `seed ${seed}: "${l.text}"`);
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
    const { stage } = await run(seed, { answer, every: true });
    stage.log.forEach((l, i) => {
      if (l.answer !== 'countAlong' || !/count along|count together|count with you/.test(stage.log[i - 1]?.text ?? '')) return;
      byHand += 1;
      assert.equal(stage.log[i + 1].text, 'One.', `seed ${seed}`);
      assert.notEqual(stage.log[i + 1].character, 'fox', `seed ${seed}`);
    });
  }
  assert.ok(byHand > 0);
});

// One more, comparing and spreading out (plans/picnic-teacher-report.md, A3 to A5).
const ASKED = activity.events.flatMap((e) => e.questions);
async function teacherVisit(seed, { claims = [], lang = 'en', answer = null } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed), r0 = seeded(seed * 17 + 3);
    const age = 3 + (seed % 4);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['picnic'], random });
    Object.assign(p, { most: 6, anchorQuestions: [], questions: [...ASKED].sort(() => r0() - 0.5), setup: { ...p.setup, guests: 1, snacks: 3 + (seed % 7) } });
    const stage = fakeStage({ answer: answer ?? ((spec, first) => (spec.kind === 'yesno' ? r0() < 0.5 : spec.kind === 'number' ? spec.options[Math.floor(r0() * spec.options.length)] : spec.kind === 'pick' ? spec.ids[Math.floor(r0() * spec.ids.length)] : first(spec))) });
    const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: 'bear' }, state: { profile: { age } }, day: '2027-01-01', random, claims });
    return { ...r, stage, said: stage.log.filter((l) => l.text).map((l) => l.text), log: stage.log };
  } finally {
    setLanguage('en');
  }
}

// The claims heard in a visit: what the memory entry gained (it keeps the last ten).
function newOnes(before, after) {
  for (let k = Math.min(before.length, after.length); k >= 0; k--) {
    const tail = before.slice(before.length - k);
    if (after.slice(0, k).every((x, i) => x === tail[i])) return after.slice(k);
  }
  return after;
}

test('the guest\'s claims at the picnic are right about half the time, and only the guest claims', async () => {
  let claims = [];
  const heard = [];
  for (let seed = 1; seed <= 300; seed++) {
    const r = await teacherVisit(seed, { claims });
    heard.push(...newOnes(claims, r.claims));
    claims = r.claims;
    // A claim ("Now we all have the same.", "Still two.", "Now I've got three") is never Piko's.
    for (const l of r.log) if (l.text && /^(Now we all have the same|Now everybody has the same|Look! )/.test(l.text)) assert.equal(l.character, 'bear', `seed ${seed}: ${l.text}`);
  }
  assert.ok(heard.length > 60, `only ${heard.length} claims`);
  const share = heard.filter(Boolean).length / heard.length;
  assert.ok(share > 0.4 && share < 0.6, `right ${share}`);
});

test('one more: the guest takes as many as the child says, the plates show it, and the result comes after every answer', async () => {
  let asked = 0, off = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const r = await teacherVisit(seed);
    if (!r.events.includes('share-snack.one-more')) continue;
    const i = r.said.findIndex((t) => /^Then the bear and I will have|^Then Piko and I will have/.test(t));
    assert.ok(i >= 0, `seed ${seed}: ${r.said.join(' | ')}`);
    const end = r.said.findIndex((t, j) => j > i && /^\w+ and one more\. \w+ each\.$/.test(t));
    assert.ok(end > i, `seed ${seed}: no result`);
    if (r.asked.some((q) => q.startsWith('N9-more'))) asked += 1;
    if (r.said.slice(i, end).some((t) => /fewer than/.test(t))) { off += 1; assert.ok(r.said.slice(i, end).includes('One.'), `seed ${seed}: not counted`); }
  }
  assert.ok(asked > 0 && off > 0, `${asked} ${off}`);
});

test('comparing comes last: the sparrow gets a piece from whoever was picked, and in the end the plates are the same', async () => {
  let sparrow = 0, grew = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const r = await teacherVisit(seed);
    if (r.events.includes('share-snack.compare')) assert.equal(r.events.at(-1), 'share-snack.compare', `seed ${seed}: ${r.events}`);
    if (!r.said.some((t) => /sparrow!$/.test(t))) continue;
    sparrow += 1;
    const i = r.said.findIndex((t) => /sparrow!$/.test(t));
    const end = r.said.findIndex((t, j) => j > i && /^\w+ and \w+\. The same\.$/.test(t));
    assert.ok(end > i, `seed ${seed}: ${r.said.slice(i).join(' | ')}`);
    if (r.said.slice(i, end).some((t) => /even fewer/.test(t))) { grew += 1; assert.ok(r.said.slice(i, end).includes('One.'), `seed ${seed}: not counted`); }
    assert.ok(!r.stage.things.has('sparrow'), `seed ${seed}: the sparrow stayed`);
  }
  assert.ok(sparrow > 0 && grew > 0, `${sparrow} ${grew}`);
});

test('"we all have the same": we eat together, a forgotten plate is empty first, the guest names its mistake, and the result is said', async () => {
  let forgot = 0, same = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const r = await teacherVisit(seed);
    const i = r.said.findIndex((t) => /^There are (a few more|some left) in the box\. .*one more!?$/.test(t) || /One more for everybody!$/.test(t));
    if (i < 0) continue;
    same += 1;
    const end = r.said.findIndex((t, j) => j > i && /^Everybody had \w+\.$/.test(t));
    assert.ok(end > i, `seed ${seed}: ${r.said.slice(i).join(' | ')}`);
    if (r.said.slice(i, end).some((t) => /^Oh, I forgot /.test(t))) {
      forgot += 1;
      assert.ok(r.said.slice(i, end).includes('One.'), `seed ${seed}: not counted`);
    }
    // Nothing is left on a plate: we ate it all.
    assert.deepEqual([...r.stage.things.keys()].filter((id) => id.startsWith('snack-')), [], `seed ${seed}`);
  }
  assert.ok(same > 0 && forgot > 0, `${same} ${forgot}`);
});

test('spreading out: after every answer "Still two." and the guest\'s pieces are counted when the child doubts or goes along with a wrong claim', async () => {
  let spread = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const r = await teacherVisit(seed);
    const i = r.said.findIndex((t) => t === "I'll spread mine out.");
    if (i < 0) continue;
    spread += 1;
    const end = r.said.findIndex((t, j) => j > i && /^Still \w+\. They're just spread out more\.$/.test(t));
    assert.ok(end > i, `seed ${seed}: ${r.said.slice(i).join(' | ')}`);
    const part = r.said.slice(i, end);
    if (part.includes("I don't think so.") || part.includes('Hm, now mine looks so empty.')) assert.ok(part.includes('One.'), `seed ${seed}: not counted`);
  }
  assert.ok(spread > 0);
});

test('German: the new picnic lines are German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 80; seed++) {
    const r = await teacherVisit(seed, { lang: 'de' });
    for (const t of r.said) assert.doesNotMatch(t, /\{|\}|undefined|\[object|\b(the|is|sparrow|more|Everybody)\b/, `seed ${seed}: "${t}"`);
  }
});

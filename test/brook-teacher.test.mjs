// Mending the railing with Piko as teacher (plans/brook-teacher-report.md, section A, decided 10 December 2026):
// every answer is tried out and ends with its result said aloud; when a slat breaks the row the guest notices it,
// the colours are said together from the left (the child taps, Piko says them), and the child puts slats in
// again; a slat on the wrong cloth is noticed by the guest and moved by the child. Only the guest sorts and claims.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/brook/mend-railing.js';
import { LINES } from '../src/stations/brook/lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { takenUp } from './helpers/reaction.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'mend-railing');
const activity = model.activity['mend-railing'];
const ALL = activity.events.flatMap((e) => e.questions);
const EN = LINES.en;
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const GUEST = 'bear';
const lines = (v) => (Array.isArray(v) ? v : [v]);
const typeOf = (q) => model.question[q].type;
const withType = (t) => ALL.find((q) => typeOf(q) === t);

// A visit with a guest; the child answers by chance and puts slats anywhere.
async function visit(seed, { first = null, age = 3 + (seed % 4), lang = 'en', claims = [] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['brook'], random });
    const r0 = seeded(seed * 7 + 3);
    const all = [...ALL].sort(() => r0() - 0.5);
    Object.assign(p, {
      activity: 'mend-railing', group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests: 1, range: 3 },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const answer = (spec, f) => {
      if (spec.kind === 'yesno') return r0() < 0.5;
      if (spec.kind === 'pick') return spec.ids[Math.floor(r0() * spec.ids.length)];
      if (spec.kind === 'feed') {
        let n = 0;
        while (!spec.until?.() && spec.things().length && spec.targets().length && n++ < 20) {
          const things = spec.things(), targets = spec.targets();
          spec.onFeed(things[Math.floor(r0() * things.length)], targets[Math.floor(r0() * targets.length)]);
        }
        return true;
      }
      return f(spec);
    };
    const stage = fakeStage({ answer });
    let railing = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); railing = { want: ctx.bridge.want, have: ctx.bridge.have.map((id) => (id ? ctx.bridge.colour[id] : null)) }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: GUEST }, state: { profile: { age } }, day: '2027-01-01', random, claims });
    return { ...r, stage, railing, said: stage.log.filter((l) => l.text || l.answer) };
  } finally {
    setLanguage('en');
  }
}

const SORTED = /^Now (red|blue|yellow|purple) is with/;
const ROW = /\. (Then comes|At the end comes) \w+\.$|\. Now it fits\.$|The same pattern\.$|^Now it looks like the plan\.$/;

test('nobody gives a verdict, and every spoken answer is taken up by Piko', async () => {
  let n = 0;
  for (let seed = 1; seed <= 120; seed++) {
    for (const lang of ['en', 'de']) n += takenUp((await visit(seed, { lang })).stage.log, { seed });
  }
  assert.ok(n > 100, `taken up ${n}`);
});

test('sorting ends with its result; a slat on the wrong cloth is noticed by the guest and moved before it', async () => {
  let noticed = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const first = withType(seed % 2 ? 'P1:do' : 'P1:check');
    const { said, asked } = await visit(seed, { first });
    if (!asked.includes(first)) continue;
    const text = said.map((l) => l.text);
    const result = text.findIndex((t) => SORTED.test(t ?? ''));
    assert.ok(result > 0, `seed ${seed}: no result after sorting`);
    assert.equal(said[result].character, 'piko');
    const i = text.findIndex((t) => /with the \w+ ones!$/.test(t ?? ''));
    if (i < 0) continue;
    noticed += 1;
    assert.equal(said[i].character, GUEST, `seed ${seed}`);
    assert.ok(lines(EN.lookCloths).includes(text[i + 1]), `seed ${seed}: ${text[i + 1]}`);
    assert.ok(i < result);
  }
  assert.ok(noticed > 10, `noticed ${noticed}`);
});

test('only the guest sorts for the claim, and the claim is right about half the time', async () => {
  let claims = [];
  const right = [];
  for (let seed = 1; seed <= 200; seed++) {
    const r = await visit(seed, { first: withType('P1:check'), claims });
    claims = r.claims;
    const text = r.said.map((l) => l.text);
    const c = text.findIndex((t) => EN.claimSorted.includes(t));
    if (c < 0) continue;
    assert.equal(r.said[c].character, GUEST, `seed ${seed}`);
    assert.equal(r.said[text.findIndex((t) => EN.iSort.includes(t))].character, GUEST, `seed ${seed}: who sorted`);
    right.push(!text.some((t) => /with the \w+ ones!$/.test(t ?? '')));
  }
  assert.ok(right.length > 50, `claims ${right.length}`);
  const share = right.filter(Boolean).length / right.length;
  assert.ok(share > 0.35 && share < 0.65, `right ${share}`);
});

test('every repair answer ends with the row or the plan said; a slat that breaks the row is noticed and the colours are said together', async () => {
  const types = ['P2:do', 'P3:do', 'P4:do', 'P5:do', 'P6:do', 'P3:recognize', 'P3:predict', 'P5:recognize', 'P5:predict', 'P4:recognize'];
  let together = 0;
  for (const t of types) {
    for (let seed = 1; seed <= 30; seed++) {
      const first = withType(t);
      const { said, asked, railing } = await visit(seed, { first, age: 6 });
      if (!asked.includes(first)) continue;
      assert.deepEqual(railing.have, railing.want, `${t} seed ${seed}`);
      const text = said.map((l) => l.text);
      const answered = said.findIndex((l) => ['feed', 'pick'].includes(l.answer));
      const result = text.findIndex((x, k) => k > answered && ROW.test(x ?? ''));
      assert.ok(result > answered, `${t} seed ${seed}: no result`);
      const notice = text.findIndex((x, k) => k > answered && k < result && [...EN.noticePlan, ...EN.noticeRow, ...EN.noticeTwo].includes(x));
      if (notice < 0) continue;
      together += 1;
      assert.equal(said[notice].character, GUEST);
      assert.ok(EN.sayTogether.includes(text[notice + 1]), `${t} seed ${seed}: "${text[notice + 1]}"`);
      assert.equal(said[notice + 2].answer, 'countAlong');
      assert.match(text[notice + 3], /^(Red|Blue|Yellow|Purple)\.$/);
    }
  }
  assert.ok(together > 40, `said together ${together}`);
});

test('the guest fetches the next slat, and Piko says why the last one goes in first', async () => {
  for (const [t, key] of [['P3:recognize', 'fetchNext'], ['P3:predict', 'endFirst']]) {
    let seen = 0;
    for (let seed = 1; seed <= 20; seed++) {
      const { said, asked } = await visit(seed, { first: withType(t), age: 5 });
      if (!asked.includes(withType(t))) continue;
      const l = said.find((x) => EN[key].includes(x.text));
      assert.ok(l, `${t} seed ${seed}`);
      assert.equal(l.character, key === 'fetchNext' ? GUEST : 'piko');
      seen += 1;
    }
    assert.ok(seen > 5, t);
  }
});

test('in German every new line is German', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await visit(seed, { lang: 'de' });
    for (const l of stage.log.filter((x) => x.text)) assert.doesNotMatch(l.text, /\{|\}|undefined|\b(the|is|with|comes|red|blue|yellow|purple)\b/, `seed ${seed}: "${l.text}"`);
  }
});

// The claims the visits added to the memory (it keeps the last ten).
function newOnes(before, after) {
  for (let k = Math.min(before.length, after.length); k >= 0; k--) {
    const tail = before.slice(before.length - k);
    if (after.slice(0, k).every((x, i) => x === tail[i])) return after.slice(k);
  }
  return after;
}

test('every claim at the railing is the guest\'s, right about half the time and never three alike in a row', async () => {
  let claims = [];
  const heard = [];
  let n = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const checks = ALL.filter((q) => typeOf(q).endsWith(':check'));
    const r = await visit(seed, { first: checks[seed % checks.length], claims, age: 3 + (seed % 4) });
    r.said.forEach((l, i) => {
      if (l.answer !== 'yesno') return;
      n += 1;
      assert.equal(r.said[i - 2].character, GUEST, `seed ${seed}: "${r.said[i - 2].text}"`);
    });
    heard.push(...newOnes(claims, r.claims));
    claims = r.claims;
  }
  assert.ok(n > 150 && heard.length > 150, `claims ${n}, heard ${heard.length}`);
  const share = heard.filter(Boolean).length / heard.length;
  assert.ok(share > 0.4 && share < 0.6, `right ${share}`);
  for (let i = 2; i < heard.length; i++) assert.ok(!(heard[i] === heard[i - 1] && heard[i] === heard[i - 2]), `three alike at ${i}`);
});

test('every check at the repair ends with its result, and the railing is whole', async () => {
  for (const t of ['P2:check', 'P3:check', 'P4:check', 'P5:check', 'P6:check']) {
    let seen = 0;
    for (let seed = 1; seed <= 30; seed++) {
      const first = withType(t);
      const { said, asked, railing } = await visit(seed, { first, age: 6 });
      if (!asked.includes(first)) continue;
      seen += 1;
      assert.deepEqual(railing.have, railing.want, `${t} seed ${seed}`);
      const text = said.map((l) => l.text);
      const answered = said.findIndex((l) => l.answer === 'yesno');
      assert.ok(text.some((x, k) => k > answered && ROW.test(x ?? '')), `${t} seed ${seed}: no result`);
    }
    assert.ok(seen > 5, t);
  }
});

test('the bundle is laid along the railing; a wrong one is noticed by the guest, and the result is said after every answer', async () => {
  let wrong = 0;
  for (const t of ['P7:recognize', 'P7:check']) {
    for (let seed = 1; seed <= 60; seed++) {
      const first = withType(t);
      const { said, asked } = await visit(seed, { first, age: 3 + (seed % 4) });
      if (!asked.includes(first)) continue;
      const text = said.map((l) => l.text);
      const answered = said.findIndex((l) => ['pick', 'yesno'].includes(l.answer));
      const lay = text.findIndex((x, k) => k > answered && EN.layAlong.includes(x));
      assert.ok(lay > answered, `${t} seed ${seed}: not laid along`);
      const result = text.findIndex((x, k) => k > lay && /(Then again|Then it starts all over again)/.test(x ?? ''));
      assert.ok(result > lay, `${t} seed ${seed}: no result`);
      assert.ok(EN.bundles.includes(text.find((x) => EN.bundles.includes(x))), `${t} seed ${seed}: no reason`);
      const notice = text.findIndex((x) => EN.noticeBundle.includes(x));
      if (notice < 0) continue;
      wrong += 1;
      assert.equal(said[notice].character, GUEST);
      assert.ok(notice < result && text[notice + 1] === EN.layRight);
    }
  }
  assert.ok(wrong > 10, `wrong ${wrong}`);
});

test('the loose slat: the guest feels it, Piko knocks it tight, and the result is said after every answer', async () => {
  const first = withType('N11:recognize');
  let seen = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const { said, asked } = await visit(seed, { first });
    if (!asked.includes(first)) continue;
    seen += 1;
    const feel = said.find((l) => /slat from the left\.$/.test(l.text ?? ''));
    assert.equal(feel.character, GUEST);
    const result = said.find((l) => /was loose\. Now it holds\.$/.test(l.text ?? ''));
    assert.equal(result?.character, 'piko', `seed ${seed}`);
  }
  assert.ok(seen > 10);
});

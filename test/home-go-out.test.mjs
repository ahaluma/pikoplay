// The end of a visit at home (docs/station-plans.md, "The day", the way home): Piko asks whether we go out again.
// Yes: everybody goes back to the crossroads. No: the guest goes home, Piko goes to bed, and the day ends here.
// Without the frame's ask (askOut), every home visit ends as before.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import { SCRIPTS } from '../src/stations/home/index.js';
import { LINES } from '../src/stations/home/out-lines.js';
import { restartToday } from '../src/frame/children.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const GROUP = ['little', 'middle', 'big', 'school'];

async function run(activity, seed, { ask = true, yes = true, lang = 'en', guest = 'bear', invite = false, come = true } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age: 3 + (seed % 4), anchors: {}, knowledge: {} }, { stations: ['home'], random });
    const out = { ask: () => ask, invite, stay: false, treehouse: false };
    Object.assign(p, { activity, group: GROUP[seed % 4], setup: { ...p.setup, guests: guest ? 1 : 0, ...(activity === 'build-stairs' ? { steps: 3 } : {}) }, out });
    let asked = 0;
    // The child answers every other question at once; the go-out question by `yes`.
    const before = () => stageRef.log.at(-2)?.text;
    const answer = (spec, first) => {
      if (spec.kind === 'yesno' && ++asked && LINES.en.ask.concat(LINES.de.ask).includes(before())) return yes;
      if (spec.kind === 'yesno' && LINES.en.invite.concat(LINES.de.invite).includes(before())) return come;
      return first(spec);
    };
    const stageRef = fakeStage({ answer });
    const sm = stateModels.find((s) => s.activity === activity);
    await playVisit({ model, sm, plan: p, script: SCRIPTS[activity], stage: stageRef, cast: { player: 'fox', guest }, state: { profile: { age: 4 } }, day: '2027-01-01', random });
    return { stage: stageRef, stay: out.stay, treehouse: out.treehouse, said: stageRef.log.filter((l) => l.text) };
  } finally {
    setLanguage('en');
  }
}

const isAsk = (t) => LINES.en.ask.includes(t) || LINES.de.ask.includes(t);

test('every out line is there in every language, with two wordings each', () => {
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) {
    assert.deepEqual(Object.keys(lines).sort(), keys, code);
    for (const k of ['ask', 'goOut', 'stay', 'guestGoes', 'getHome']) assert.ok(lines[k].length >= 2, `${code} ${k}`);
    for (const g of ['little', 'middle', 'big']) assert.ok(lines.sleep[g].length >= 2, `${code} sleep ${g}`);
  }
});

test('yes: Piko asks at the end of every home activity, the player\'s character says yes, everybody walks out', async () => {
  for (const activity of Object.keys(SCRIPTS)) {
    for (let seed = 1; seed <= 6; seed++) {
      const r = await run(activity, seed);
      const i = r.said.findIndex((l) => isAsk(l.text));
      assert.ok(i >= 0, `${activity} seed ${seed}: no ask`);
      assert.equal(r.said[i].character, 'piko');
      assert.deepEqual([r.said[i + 1].character, r.said[i + 1].text], ['fox', 'Yes.']);
      assert.ok(LINES.en.goOut.includes(r.said[i + 2].text));
      assert.equal(r.stay, false);
      for (const c of ['piko', 'fox', 'bear']) assert.ok(r.stage.things.get(`fig:${c}`).at.x < 0, `${activity}: ${c} walked out`);
    }
  }
});

test('no: the guest goes home, Piko goes to bed, the player\'s character stays and only says no', async () => {
  for (const activity of Object.keys(SCRIPTS)) {
    const r = await run(activity, 3, { yes: false, lang: 'de' });
    const i = r.said.findIndex((l) => isAsk(l.text));
    const end = r.said.slice(i);
    assert.deepEqual([end[1].character, end[1].text], ['fox', 'Nein.']);
    assert.ok(LINES.de.stay.includes(end[2].text));
    assert.ok(end.some((l) => l.character === 'bear' && LINES.de.guestGoes.includes(l.text)));
    assert.ok(LINES.de.sleep.big.concat(LINES.de.sleep.middle, LINES.de.sleep.little).includes(end.at(-1).text));
    assert.equal(end.filter((l) => l.character === 'fox').length, 1);
    assert.equal(r.stay, true);
    assert.ok(r.stage.things.get('fig:fox').at.x > 0, `${activity}: the player's character stays at home`);
    assert.ok(r.stage.things.get('fig:piko').at.x < 0, `${activity}: Piko went`);
  }
  const alone = await run('tidy-room', 2, { yes: false, guest: null });
  assert.equal(alone.stay, true);
});

test('without the ask, a home visit ends as before', async () => {
  for (const activity of Object.keys(SCRIPTS)) {
    const r = await run(activity, 4, { ask: false });
    // The script's own moveOn conversation may still have the player's character ask it; nobody answers it.
    assert.ok(!r.said.some((l) => l.character === 'fox' && ['Yes.', 'No.'].includes(l.text)), activity);
    assert.equal(r.stay, false);
    for (const c of ['piko', 'fox', 'bear']) assert.ok(r.stage.things.get(`fig:${c}`).at.x < 0, `${activity}: ${c} walked out`);
  }
});

test('"Play again today" opens a day that ended with the goodbye', () => {
  const d = { children: [{ id: 'a', today: { day: 'x', ms: 1 }, memory: { outing: { day: 'x', ended: true } } }] };
  assert.equal(restartToday(d, 'a').children[0].memory.outing.ended, false);
});

test('no, and the treehouse: Piko tells a secret and invites the child; yes, and both go there', async () => {
  for (const activity of Object.keys(SCRIPTS)) {
    const r = await run(activity, 4, { yes: false, invite: true, come: true });
    const i = r.said.findIndex((l) => LINES.en.invite.includes(l.text));
    assert.ok(i > 0, `${activity}: no invitation`);
    assert.equal(r.said[i].character, 'piko');
    assert.ok(Object.values(LINES.en.secret).flat().includes(r.said[i - 1].text));
    assert.deepEqual([r.said[i + 1].character, r.said[i + 1].text], ['fox', 'Yes.']);
    assert.ok(Object.values(LINES.en.inviteYes).flat().includes(r.said[i + 2].text));
    assert.equal(r.stay, true);
    assert.equal(r.treehouse, true);
    for (const c of ['piko', 'fox']) assert.ok(r.stage.things.get(`fig:${c}`).at.x < 0, `${activity}: ${c} went to the treehouse`);
    // The guest went home before the secret.
    assert.ok(r.said.slice(0, i).some((l) => l.character === 'bear' && LINES.en.guestGoes.includes(l.text)));
  }
});

test('no to the treehouse: another time, Piko goes, the player\'s character stays', async () => {
  const r = await run('lay-table', 5, { yes: false, invite: true, come: false, lang: 'de' });
  const i = r.said.findIndex((l) => LINES.de.invite.includes(l.text));
  assert.deepEqual([r.said[i + 1].character, r.said[i + 1].text], ['fox', 'Nein.']);
  assert.ok(Object.values(LINES.de.inviteNo).flat().includes(r.said.at(-1).text));
  assert.equal(r.treehouse, false);
  assert.ok(r.stage.things.get('fig:fox').at.x > 0);
  assert.ok(r.stage.things.get('fig:piko').at.x < 0);
});

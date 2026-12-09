// The friends call the child by name when they ask it something (docs/concept.md, "Everyone asks"): with a guest
// there, every question to the child begins with the name; with Piko alone, or when the parents switched the
// name off, it is just "you".
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import { PACKS } from '../content/lang/index.js';
import { newChild, editChild } from '../src/frame/children.js';
import script from '../src/stations/pond/feed-ducks.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'feed-ducks');
const all = model.activity['feed-ducks'].events.flatMap((e) => e.questions);

async function run(seed, { name = 'Mia', guest = 'penguin', lang = 'en' } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed), age = 3 + (seed % 4);
    const p = { ...plan(model, { age, anchors: {}, knowledge: {} }, { random, stations: ['pond'] }), questions: all, anchorQuestions: [], callName: name };
    const stage = fakeStage();
    const r = await playVisit({ model, sm: stateModels.find((s) => s.activity === p.activity) ?? sm, plan: p, script, stage, cast: { player: 'fox', guest }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, said: stage.log.filter((l) => l.text) };
  } finally {
    setLanguage('en');
  }
}

test('with a guest, every question to the child begins with the child\'s name, in both languages', async () => {
  let named = 0;
  for (const lang of ['en', 'de']) {
    for (let seed = 1; seed <= 60; seed++) {
      const { asked, said } = await run(seed, { lang });
      const lines = said.filter((l) => l.text.startsWith('Mia, '));
      assert.equal(lines.length, asked.length, `${lang} seed ${seed}: ${asked.length} questions, ${lines.length} with the name`);
      for (const l of lines) {
        assert.notEqual(l.character, 'fox', `seed ${seed}: the player's character calls the child`);
        assert.doesNotMatch(l.text, /^Mia, (How|What|Which|Wie|Was|Welche|Schau|Zähl|Look|Count)\b/, `${lang}: "${l.text}"`);
      }
      named += lines.length;
    }
  }
  assert.ok(named > 100, `${named} questions with the name`);
});

test('with Piko alone, or with the name switched off, nobody says the name', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    const alone = await run(seed, { guest: null });
    assert.ok(!alone.said.some((l) => l.text.includes('Mia')), `seed ${seed}: the name with Piko alone`);
    const off = await run(seed, { name: null });
    assert.ok(off.asked.length > 0 && !off.said.some((l) => l.text.includes('Mia')), `seed ${seed}: the name although it is switched off`);
  }
});

test('after the name the sentence goes on in lower case, unless it begins with a name or a noun', () => {
  assert.equal(PACKS.en.grammar.address('Mia', 'How many ducks are there?'), 'Mia, how many ducks are there?');
  assert.equal(PACKS.en.grammar.address('Mia', 'Piko put the bread out. Is that right?'), 'Mia, Piko put the bread out. Is that right?');
  assert.equal(PACKS.de.grammar.address('Mia', 'Wie viele Enten sind auf dem Teich?'), 'Mia, wie viele Enten sind auf dem Teich?');
  assert.equal(PACKS.de.grammar.address('Mia', 'Enten tauchen. Wie viele?'), 'Mia, Enten tauchen. Wie viele?');
  assert.equal(PACKS.de.grammar.address('Mia', 'Piko hat das Brot hingelegt. Stimmt das?'), 'Mia, Piko hat das Brot hingelegt. Stimmt das?');
});

test('the profile: the name is said unless the parents switch it off', () => {
  const c = newChild({ name: 'Mia' }, { id: 'c1', now: 1 });
  assert.equal(c.state.profile.sayName, true);
  const off = editChild({ children: [c] }, 'c1', { sayName: false }).children[0];
  assert.equal(off.state.profile.sayName, false);
  // A profile saved before the switch existed says the name.
  assert.equal(editChild({ children: [{ ...c, state: { ...c.state, profile: { ...c.state.profile, sayName: undefined } } }] }, 'c1', { age: 5 }).children[0].state.profile.sayName, true);
});

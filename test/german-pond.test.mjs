// The pond in German: every visit plays through, everything said is German, and the German texts follow
// their rules. German is not translated from English (docs/languages.md), so the checks are on the German
// itself: no English words, cases right, one duck not "1 Enten".
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, TRANSLATIONS } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { inLanguage } from '../src/core/languages.js';
import { playVisit, fill, characterName } from '../src/play/visit.js';
import { LINES } from '../src/stations/pond/lines.js';
import script from '../src/stations/pond/feed-ducks.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'feed-ducks');

async function run(seed, code) {
  const random = seeded(seed), age = 3 + (seed % 4);
  const p = plan(model, { age, anchors: {}, knowledge: {} }, { random, stations: ['pond'] });
  const stage = fakeStage();
  await inLanguage(code, () => playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: seed % 2 ? 'penguin' : null }, state: { profile: { age } }, day: '2027-01-01', random }));
  return stage.log.filter((l) => l.text).map((l) => l.text);
}

// Words that only an English sentence has.
const ENGLISH = /\b(the|and|is|are|duck|ducks|piece|pieces|bread|how many|that|there|here|one|two|three|right)\b/i;

test('200 German visits play through, and everything said is German', async () => {
  const heard = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    for (const text of await run(seed, 'de')) {
      assert.doesNotMatch(text, ENGLISH, `seed ${seed}: "${text}"`);
      assert.doesNotMatch(text, /\{|\bundefined\b|\bnull\b|\[object/, `seed ${seed}: "${text}"`);
      assert.doesNotMatch(text, /(?<![\p{L}\d])1 (Enten|Brotstücke|Stücke|sind)\b/u, `seed ${seed}: "${text}"`);
      heard.add(text);
    }
  }
  assert.ok(heard.size > 50, `only ${heard.size} different sentences`);
});

test('the same seed plays the same visit in English and German: only the words differ', async () => {
  for (let seed = 1; seed <= 20; seed++) {
    const en = await run(seed, 'en'), de = await run(seed, 'de');
    assert.equal(de.length, en.length, `seed ${seed}`);
  }
});

test('every pond line is there in every language', () => {
  const keys = Object.keys(LINES.en).filter((k) => k !== 'words');
  for (const [code, l] of Object.entries(LINES)) {
    for (const k of keys) assert.ok(l[k] !== undefined, `${code}: ${k} missing`);
    for (const k of ['things', 'singular', 'figure', 'place', 'bread']) assert.ok(l.words[k], `${code}: words.${k}`);
  }
});

test('the short frame of a visit: one line on arrival and one to close, said by a friend, in every language', () => {
  for (const k of ['arrive', 'arriveDiving', 'arriveTwo', 'closing']) {
    for (const [code, l] of Object.entries(LINES)) {
      assert.ok(Array.isArray(l[k]) && l[k].length >= 2, `${code} ${k}`);
      for (const t of l[k]) assert.equal(typeof t, 'string', `${code} ${k}`);
    }
  }
});

test('German lines say one duck and count in German', () => {
  const de = LINES.de;
  assert.equal(de.ducks(1), 'Eine Ente.');
  assert.equal(de.ducks(3), 'Drei Enten.');
  assert.equal(de.pieces(1), 'Ein Brotstück.');
  assert.equal(de.putOutN(3), 'Ich lege drei Brotstücke hin.');
  assert.equal(de.crumbsN(1), 'Ein Krümel.');
  assert.equal(de.shareResult(2, 1), 'Zwei Enten, jede hat zwei Krümel. Einer ist übrig.');
  assert.equal(de.shareResult(1, 0), 'Zwei Enten, jede hat einen Krümel.');
  assert.equal(de.topUnderAll(1, 2, 3), 'Eine oben, zwei unter Wasser. Drei Enten.');
  assert.equal(de.result(1, 'pieces'), 'Eine Ente, ein Stück. Für jede eins.');
  assert.equal(de.result(4, 'crumbs'), 'Vier Enten, vier Krümel. Für jede eins.');
  assert.equal(de.breadAndDucks(1, 4), 'Ein Brotstück und vier Enten.');
});

test('fill takes the case a German sentence asks for and makes one of the plural', () => {
  const who = inLanguage('de', () => characterName('bear'));
  assert.equal(String(who), 'der Bär');
  const figure = LINES.de.words.figure;
  assert.equal(fill('{who} gibt {figure.dat} {n} {things}. Stimmt das?', { who, figure, n: 1, things: 'Brotstücke' }, LINES.de.words.singular, 'de'),
    'Der Bär gibt den Enten ein Brotstück. Stimmt das?');
  assert.equal(fill('{who} sagt: {k} sind versteckt.', { who: characterName('hare', 'de'), k: 1 }, {}, 'de'), 'Der Hase sagt: 1 ist versteckt.');
  assert.equal(fill('{n} {things}.', { n: 1, things: 'Enten' }, LINES.de.words.singular, 'de'), 'Eine Ente.');
  assert.equal(String(characterName('bear', 'en')), 'the bear');
});

test('every phrasing the pond can ask is there in German', () => {
  for (const t of Object.keys(model.phrasingsByType)) assert.ok(TRANSLATIONS.de.phrasings[t], `no German phrasings for ${t}`);
});

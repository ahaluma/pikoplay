// Every character greets and says goodbye in its own words, in every language; a line with {hello} or {bye}
// gets the words of whoever says it. At the crossroads the guest and the one passing by greet with their words.
import test from 'node:test';
import assert from 'node:assert/strict';
import { table } from '../content/lang/index.js';
import { CHARACTERS } from '../content/characters.js';
import { greeting, withGreeting } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';

const TALK = table('talk');

test('every character has its own greeting and goodbye in every language, and Piko says hello', () => {
  for (const [code, talk] of Object.entries(TALK)) {
    for (const c of Object.keys(CHARACTERS)) {
      for (const kind of ['hello', 'bye']) assert.match(talk.greetings[c]?.[kind] ?? '', /\S/, `${code} ${c} ${kind}`);
    }
    const hellos = Object.keys(CHARACTERS).filter((c) => c !== 'piko').map((c) => talk.greetings[c].hello);
    assert.ok(new Set(hellos).size >= hellos.length - 1, `${code}: the greetings differ`);
  }
  assert.equal(greeting('piko', 'hello', 'de'), 'Hallo.');
  assert.equal(greeting('bear', 'hello', 'de'), 'Servus.');
  assert.equal(greeting('fox', 'bye', 'en'), 'See you soon.');
  assert.equal(greeting('nobody', 'hello', 'de'), 'Hallo.');
  setLanguage('de');
  try {
    assert.equal(withGreeting('{hello} Komm mit uns.', 'hedgehog'), 'Grüß Gott. Komm mit uns.');
    assert.equal(withGreeting('{bye}', 'cat'), 'Ade.');
  } finally {
    setLanguage('en');
  }
});

// The pond's own question wording (src/stations/pond/phrasings.js): the same rules as the shared phrasings,
// and a visit really speaks it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings, phrasingsFor } from '../content/model/index.js';
import PHRASINGS, { TERMS } from '../src/stations/pond/phrasings.js';
import script from '../src/stations/pond/feed-ducks.js';
import { table } from '../content/lang/index.js';

const TALK = table('talk');

test('the pond wording follows the rules of the shared phrasings in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'pond', TERMS), []);
  assert.equal(script.phrasings, PHRASINGS);
});

test('the check catches wording that breaks the rules', () => {
  const bad = { en: { 'N11:recognize': { little: ['Which duckling is in front?', 'Which one?'] } } };
  const errors = checkOwnPhrasings(model, bad, 'test');
  assert.ok(errors.some((e) => /terms \[\] instead of \[first\]/.test(e)), errors.join('\n'));
  assert.ok(errors.some((e) => /\(middle\): at least two/.test(e)), errors.join('\n'));
  assert.ok(errors.some((e) => /no wording in de/.test(e)), errors.join('\n'));
});

test('the diving question asks straight out how many dived, never "as many"', () => {
  for (const per of [PHRASINGS.en['N2:recognize'], PHRASINGS.de['N2:recognize']]) {
    for (const list of Object.values(per)) {
      assert.ok(list.length >= 3, 'several wordings, so visits differ');
      for (const s of list) assert.doesNotMatch(s, /as many|genauso viele|so viele/i, s);
    }
  }
});

test('the station wording replaces the shared one; the shared one stays for everything else', () => {
  const q = Object.values(model.question).find((x) => x.type === 'N8-same:apply');
  assert.deepEqual(phrasingsFor(q, 'little', 'en', PHRASINGS.en['N8-same:apply']), PHRASINGS.en['N8-same:apply'].little);
  assert.notDeepEqual(phrasingsFor(q, 'little', 'en'), PHRASINGS.en['N8-same:apply'].little);
});

test('taking up an answer and looking together are there in every language, and "Let\'s check." is gone', () => {
  for (const l of Object.values(TALK)) {
    for (const kind of ['number', 'other', 'doubt']) assert.ok(l.takeUp[kind].length >= 2, kind);
    assert.ok(l.takeUp.number.every((t) => t.includes('{n}')));
    assert.ok(l.lookTogether.length >= 2 && l.askHelp.length >= 2 && l.countTogether && l.countAlong);
    assert.equal(l.letsCheck, undefined);
    assert.equal(l.agree, undefined);
  }
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { model, validateModel, checkSentence, phrasingsFor, typeOf, allRequired } from '../content/model/index.js';

test('the model has no errors', () => {
  const { errors } = validateModel(model);
  assert.deepEqual(errors, []);
});

test('one question per skill and perspective, built from its type', () => {
  const expected = model.skills.reduce((n, s) => n + s.perspectives.length, 0);
  assert.equal(model.questions.length, expected);
  const q = model.question['N8-fewer-5:recognize'];
  assert.equal(q.skill, 'N8-fewer-5');
  assert.equal(q.type, 'N8-fewer:recognize');
  assert.equal(q.answer, 'pick2');
  assert.equal(typeOf('N8-fewer-10', 'check'), 'N8-fewer:check');
});

test('more and fewer are separate skills with separate questions', () => {
  assert.notEqual(model.question['N8-more-5:recognize'].skill, model.question['N8-fewer-5:recognize'].skill);
  assert.ok(allRequired(model, 'N8-fewer-5').has('N1-fewer'));
  assert.ok(!allRequired(model, 'N8-fewer-5').has('N1-more'));
});

test('every skill can become secure: two perspectives, one of them deep', () => {
  for (const s of model.skills) {
    assert.ok(s.perspectives.length >= 2, s.id);
    assert.ok(s.perspectives.some((p) => model.perspective[p].deep), s.id);
  }
});

test('nobody but the player is missing as asker, and the player never asks the child', () => {
  for (const q of model.questions) assert.ok(!q.asks.includes('player'), q.id);
  assert.deepEqual(model.question['N5-5:check'].claims, ['piko', 'guest']);
});

test('sentence rules', () => {
  assert.deepEqual(checkSentence('How many ducks are there?', 'little'), []);
  // No limit on words per sentence (decided 9 December 2026), only on sentences in a row.
  assert.deepEqual(checkSentence('Look, every single one of the many hungry ducks is swimming over to us now.', 'little'), []);
  assert.match(checkSentence('Look. The ducks. They come. How many?', 'little')[0], /sentences/);
  assert.match(checkSentence('Aren\'t there five?', 'middle')[0], /negative/);
  assert.match(checkSentence('Great, how many now?', 'middle')[0], /verdict/);
  assert.match(checkSentence('Tap each duck once.', 'middle')[0], /operate/);
  assert.match(checkSentence('How many {dogs}?', 'middle')[0], /placeholder/);
});

test('phrasings fall back to the nearest age group', () => {
  const q = { phrasings: { middle: ['a', 'b'], big: ['c', 'd'] } };
  assert.deepEqual(phrasingsFor(q, 'little'), ['a', 'b']);
  assert.deepEqual(phrasingsFor(q, 'school'), ['c', 'd']);
});

test('every question a built event or an anchor can ask has phrasings for every age group', () => {
  const needed = new Set([...Object.keys(model.eventsOf), ...model.anchors.flatMap((a) => Object.values(a.question))]);
  for (const id of needed) for (const g of ['little', 'middle', 'big', 'school']) assert.ok(model.question[id].phrasings[g]?.length >= 2, `${id} ${g}`);
});

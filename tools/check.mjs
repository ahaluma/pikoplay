// Checks the data model and the state models. Errors fail (exit code 1); notes are gaps in content.
//   npm run check            errors and a summary of notes
//   npm run check -- --all   every note
import { model, validateModel } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { checkStateModels } from '../src/core/state-tree.js';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PACKS } from '../content/lang/index.js';
import { needsMark } from '../src/stage/pointer.js';

// Lines that point at a thing ("this one", "das hier") without a pointing mark ({@name}, docs/stage.md#the-pointer):
// every text in a file of one language (src/stations/**/<code>.js, content/lang/<code>/*.js).
function unmarked() {
  const files = (dir) => readdirSync(dir, { recursive: true }).map((f) => join(dir, String(f)));
  const out = [];
  for (const file of [...files('src/stations'), ...files('content/lang')]) {
    const code = Object.keys(PACKS).find((c) => file.endsWith(`/${c}.js`) || file.includes(`/lang/${c}/`));
    if (!code || !file.endsWith('.js')) continue;
    for (const [, , text] of readFileSync(file, 'utf8').matchAll(/(['"`])((?:\\.|(?!\1).)*)\1/g)) {
      if (needsMark(text, PACKS[code].grammar.pointing)) out.push(`no pointing mark: ${file}: ${text}`);
    }
  }
  return out;
}

const a = validateModel(model);
const b = checkStateModels(model, stateModels);
const errors = [...a.errors, ...b.errors], notes = [...a.notes, ...b.notes, ...unmarked()];
for (const e of errors) console.log(`error: ${e}`);
if (process.argv.includes('--all')) for (const n of notes) console.log(`note: ${n}`);
console.log(`${model.skills.length} skills, ${model.questions.length} questions, ${model.activities.length} activities: ${errors.length} errors, ${notes.length} notes.`);
process.exitCode = errors.length ? 1 : 0;

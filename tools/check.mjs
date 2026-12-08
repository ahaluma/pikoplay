// Checks the data model and the state models. Errors fail (exit code 1); notes are gaps in content.
//   npm run check            errors and a summary of notes
//   npm run check -- --all   every note
import { model, validateModel } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { checkStateModels } from '../src/core/state-tree.js';

const a = validateModel(model);
const b = checkStateModels(model, stateModels);
const errors = [...a.errors, ...b.errors], notes = [...a.notes, ...b.notes];
for (const e of errors) console.log(`error: ${e}`);
if (process.argv.includes('--all')) for (const n of notes) console.log(`note: ${n}`);
console.log(`${model.skills.length} skills, ${model.questions.length} questions, ${model.activities.length} activities: ${errors.length} errors, ${notes.length} notes.`);
process.exitCode = errors.length ? 1 : 0;

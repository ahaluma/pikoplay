// The PikoPlay data model (docs/model.md). Collects the data, builds lookup tables and validates that
// everything fits together.
//
// Runtime terms of the model:
//   state      how the world is right now: station, knob values, who is there, what lies where
//   situation  what is visible and possible in a state, including which questions can be asked now
//   event      what changes the state. A question and an answer are events like any other, whoever asks or
//              answers (EVENT_KINDS).
import skills from './skills.js';
import families from './families.js';
import questionTypes from './questions.js';
import perspectives, { AGE_GROUPS, DOMAINS, ANSWERS } from './perspectives.js';
import stations from './stations.js';
import activities from './activities.js';
import memory from './memory.js';
import anchors from './anchors.js';
import mainTasks from './main-tasks.js';
import phrasingsByType from './phrasings.js';
import terms, { termsIn } from './terms.js';
import { BY_PERSPECTIVE, CHARACTERS } from './figures.js';
import { PACKS } from '../lang/index.js';

// Phrasings and terms in the other languages (docs/languages.md). Same keys as the English ones; the
// sentences are written in the language, not translated word for word.
// The question wordings and terms of every language but English, from the language packs.
export const TRANSLATIONS = Object.fromEntries(Object.entries(PACKS).filter(([, p]) => p.phrasings).map(([code, p]) => [code, { phrasings: p.phrasings, terms: p.terms }]));

export const EVENT_KINDS = ['action', 'question', 'answer'];
const TYPES = ['concept', 'routine', 'glance'];
const PURPOSES = ['direction', 'believable', 'pattern', 'variety'];

const byId = (list) => Object.fromEntries(list.map((x) => [x.id, x]));

// The question type of a skill and perspective: the family with its part, without the number range.
export const typeOf = (skillId, perspective) => `${skillId.replace(/-(3|5|10)$/, '')}:${perspective}`;

// One question per skill and perspective, built from its question type, with phrasings, who asks and terms.
export function buildQuestions(skillList, types, { phrasings = {}, termList = [] } = {}) {
  const type = byId(types.map((t) => ({ ...t, id: t.type })));
  const out = [];
  for (const s of skillList) {
    for (const p of s.perspectives) {
      const t = typeOf(s.id, p);
      const phr = phrasings[t] ?? {};
      const first = phr.middle?.[0] ?? '';
      out.push({
        id: `${s.id}:${p}`, skill: s.id, perspective: p, type: t,
        answer: type[t]?.answer, scene: type[t]?.scene,
        phrasings: phr, ...BY_PERSPECTIVE[p], terms: termsIn(termList, first),
      });
    }
  }
  return out;
}

export function buildModel(data) {
  const m = { ...data };
  m.skill = byId(data.skills);
  m.family = byId(data.families);
  m.question = byId(data.questions);
  m.perspective = byId(data.perspectives);
  m.station = byId(data.stations);
  m.activity = byId(data.activities);
  m.anchor = byId(data.anchors);
  m.mainTask = Object.fromEntries((data.mainTasks ?? []).map((t) => [t.activity, t]));
  m.memoryEntry = byId(data.memory);
  m.answerForm = byId(data.answers);
  // skill → its questions; family → its skills; question → events that allow it
  m.questionsOf = {};
  for (const q of data.questions) (m.questionsOf[q.skill] ??= []).push(q.id);
  m.members = {};
  for (const s of data.skills) (m.members[s.family] ??= []).push(s.id);
  m.eventsOf = {};
  for (const a of data.activities) for (const e of a.events) for (const q of e.questions) (m.eventsOf[q] ??= []).push(e.id);
  return m;
}

// How a question sounds for an age group, in a language: the list of equally hard phrasings. A missing group uses its
// fallback (little → middle, big → middle, school → big → middle).
// own: a station's own wording for this question type in this language (checkOwnPhrasings); it replaces the
// shared one, so the question speaks of what the child sees.
export function phrasingsFor(question, group = 'middle', code = 'en', own = null) {
  const table = own ?? (code === 'en' ? question.phrasings : TRANSLATIONS[code]?.phrasings[question.type]);
  if (!table) throw new Error(`No phrasings in ${code} for ${question.type}`);
  const fallback = Object.fromEntries(AGE_GROUPS.map((g) => [g.id, g.fallback]));
  for (let g = group; g; g = fallback[g]) if (table[g]?.length) return table[g];
  return table.middle ?? [];
}

// All skills a skill requires, over any number of steps.
export function allRequired(m, id, seen = new Set()) {
  for (const r of m.skill[id]?.requires ?? []) if (!seen.has(r)) { seen.add(r); allRequired(m, r, seen); }
  return seen;
}

// Sentence rules per age group: sentences in a row. There is no limit on words per sentence (decided 9 December
// 2026): a short sentence is still better than a long one when it says the same, but clarity comes first.
// A question may consist of a lead-in, the request and "Is that right?", hence one sentence more than talk.
export const LIMITS = { little: { sentences: 3 }, middle: { sentences: 3 }, big: { sentences: 4 }, school: { sentences: 4 } };
// food and foods: what each one gets, in one and in many (a piece of apple, pieces of apple; at the pasture).
export const PLACEHOLDERS = ['things', 'figure', 'who', 'n', 'm', 'k', 'place', 'hideout', 'food', 'foods'];
// A placeholder may name a case where the language has cases: {figure.dat}, {who.acc} (src/play/visit.js, fill).
export const CASES = ['nom', 'acc', 'dat'];
const placeholderBase = (p) => {
  const [base, c] = p.slice(1, -1).split('.');
  return PLACEHOLDERS.includes(base) && (c === undefined || CASES.includes(c)) ? base : null;
};
// {@name} is a pointing mark (src/stage/pointer.js), not a placeholder.
export const placeholdersIn = (sentence) => [...new Set((sentence.match(/\{(?!@)[^}]*\}/g) ?? []).map((p) => p.slice(1, -1).split('.')[0]))];

// What a sentence must not do, per language. German: no "oder?" at the end, no "Ist das nicht …?", no
// sounds the speech engine spells or that judge, no words on how to operate the game.
export function checkSentence(sentence, group, code = 'en') {
  const errors = [];
  const g = LIMITS[group];
  const sentences = sentence.split(/(?<=[.!?])\s+/).filter(Boolean);
  if (g && sentences.length > g.sentences) errors.push(`more than ${g.sentences} sentences.`);
  const r = PACKS[code]?.grammar?.sentence;
  if (!r) return [`no sentence rules for ${code}.`];
  for (const p of sentence.match(/\{(?!@)[^}]*\}/g) ?? []) if (!placeholderBase(p)) errors.push(`unknown placeholder ${p}.`);
  if (r.tag.test(sentence)) errors.push('question tag at the end.');
  if (r.negative(sentence)) errors.push('negative question.');
  if (r.verdict.test(sentence)) errors.push('interjection or verdict.');
  if (/["“”„]/.test(sentence)) errors.push('quotation marks.');
  // Handling is shown by gaze, a pointing hand and a glow, never said (docs/concept.md).
  if (r.operate.test(sentence)) errors.push('says how to operate the game.');
  return errors;
}

// Checks a station's own question wording: { en: { type: { group: [sentences] } }, de: { ... } }. The same rules
// as the shared phrasings: every language and every age group, at least two each, the sentence rules of the
// language, the same terms as the question (equally hard), and {who} in a check question. Returns errors.
export function checkOwnPhrasings(m, own, name = 'station', ownTerms = {}) {
  const errors = [];
  const groups = AGE_GROUPS.map((g) => g.id);
  const termsOf = { en: m.terms, ...Object.fromEntries(Object.entries(TRANSLATIONS).map(([c, t]) => [c, t.terms])) };
  const types = Object.keys(own.en ?? {});
  for (const code of Object.keys(termsOf)) {
    if (!own[code]) { errors.push(`${name}: no wording in ${code}.`); continue; }
    for (const t of Object.keys(own[code])) if (!types.includes(t)) errors.push(`${name} ${code} ${t}: no English wording for this type.`);
  }
  for (const [code, table] of Object.entries(own)) {
    if (!termsOf[code]) { errors.push(`${name}: unknown language ${code}.`); continue; }
    for (const t of types) {
      const q = m.questions.find((x) => x.type === t);
      if (!q) { errors.push(`${name} ${t}: no such question type.`); continue; }
      const per = table[t];
      if (!per) { errors.push(`${name} ${code} ${t}: missing.`); continue; }
      for (const g of groups) if ((per[g]?.length ?? 0) < 2) errors.push(`${name} ${code} ${t} (${g}): at least two.`);
      for (const [g, list] of Object.entries(per)) {
        if (!groups.includes(g)) { errors.push(`${name} ${code} ${t}: unknown age group ${g}.`); continue; }
        for (const sentence of list) {
          for (const e of checkSentence(sentence, g, code)) errors.push(`${name} ${code} ${t} (${g}): ${e} "${sentence}"`);
          const found = termsIn(termsOf[code], sentence).join(', '), wanted = (ownTerms[t] ?? q.terms).join(', ');
          if (found !== wanted) errors.push(`${name} ${code} ${t} (${g}): terms [${found}] instead of [${wanted}] "${sentence}"`);
          if (q.perspective === 'check' && !sentence.includes('{who}')) errors.push(`${name} ${code} ${t} (${g}): a check question names {who}, who claims. "${sentence}"`);
        }
      }
    }
  }
  return errors;
}

// Validates the model. Returns { errors, notes }: errors break it, notes are gaps in content.
export function validateModel(m) {
  const errors = [];
  const notes = [];
  const twice = (list, what) => {
    const ids = new Set();
    for (const x of list) { if (ids.has(x.id)) errors.push(`${what} ${x.id} exists twice.`); ids.add(x.id); }
  };
  twice(m.skills, 'Skill'); twice(m.families, 'Family'); twice(m.questions, 'Question'); twice(m.stations, 'Station');
  twice(m.activities, 'Activity'); twice(m.anchors, 'Anchor ladder'); twice(m.memory, 'Memory entry');

  const domains = new Set(DOMAINS.map((d) => d.id));
  for (const f of m.families) if (!domains.has(f.domain)) errors.push(`Family ${f.id}: unknown domain ${f.domain}.`);

  // Skills
  const deep = new Set(m.perspectives.filter((p) => p.deep).map((p) => p.id));
  for (const s of m.skills) {
    if (!m.family[s.family]) errors.push(`${s.id}: unknown family ${s.family}.`);
    if (!TYPES.includes(s.type)) errors.push(`${s.id}: unknown type ${s.type}.`);
    if (typeof s.age !== 'number') errors.push(`${s.id}: starting age missing.`);
    for (const p of s.perspectives) if (!m.perspective[p]) errors.push(`${s.id}: unknown perspective ${p}.`);
    for (const r of s.requires) if (!m.skill[r]) errors.push(`${s.id}: unknown requirement ${r}.`);
    if (allRequired(m, s.id).has(s.id)) errors.push(`${s.id}: requires itself in a circle.`);
    // Can it become secure? Two perspectives, one of them deep (controller.js, status).
    if (s.perspectives.length < 2) errors.push(`${s.id}: needs at least two perspectives.`);
    if (!s.perspectives.some((p) => deep.has(p))) errors.push(`${s.id}: needs predict, check or apply.`);
    if (s.type === 'concept' && s.perspectives.length < 3) errors.push(`${s.id}: a concept needs at least three perspectives.`);
    if (!(m.questionsOf[s.id] ?? []).some((q) => m.eventsOf[q])) notes.push(`${s.id} (${s.name}): no built event asks it yet.`);
  }
  for (const f of m.families) if (!m.members[f.id]) errors.push(`Family ${f.id} has no skill.`);

  // Question types and questions
  const used = new Set(m.questions.map((q) => q.type));
  for (const t of m.questionTypes) {
    if (!used.has(t.type)) errors.push(`Question type ${t.type}: no skill uses it.`);
    if (!m.answerForm[t.answer]) errors.push(`Question type ${t.type}: unknown answer form ${t.answer}.`);
    if (!t.scene) errors.push(`Question type ${t.type}: scene missing.`);
  }
  const groups = AGE_GROUPS.map((g) => g.id);
  const needed = new Set([...Object.keys(m.eventsOf), ...m.anchors.flatMap((a) => Object.values(a.question))]);
  for (const q of m.questions) {
    if (!q.answer) errors.push(`Question ${q.id}: question type ${q.type} missing.`);
    for (const w of q.asks ?? []) if (!CHARACTERS.includes(w) || w === 'player') errors.push(`Question ${q.id}: ${w} cannot ask the child.`);
    if (!q.asks?.length) errors.push(`Question ${q.id}: nobody asks it.`);
    if (q.perspective === 'check' && !q.claims?.length) errors.push(`Question ${q.id}: nobody makes the claim.`);
    const missing = groups.filter((g) => (q.phrasings[g]?.length ?? 0) < 2);
    if (missing.length && needed.has(q.id)) errors.push(`Question ${q.id}: phrasings missing for ${missing.join(', ')} (at least two each).`);
  }
  const phrasedTypes = [...new Set(m.questions.filter((q) => !Object.keys(q.phrasings).length).map((q) => q.type))];
  if (phrasedTypes.length) notes.push(`${phrasedTypes.length} question types have no phrasings yet; they get them with the station that asks them.`);

  // Phrasings: equally hard (same terms), fitting the age group, following the sentence rules
  for (const t of Object.keys(m.phrasingsByType)) if (!used.has(t)) errors.push(`Phrasings ${t}: no such question type.`);
  for (const [t, per] of Object.entries(m.phrasingsByType)) {
    const q = m.questions.find((x) => x.type === t);
    if (!q) continue;
    for (const [g, list] of Object.entries(per)) {
      if (!groups.includes(g)) { errors.push(`Phrasings ${t}: unknown age group ${g}.`); continue; }
      for (const sentence of list) {
        for (const e of checkSentence(sentence, g)) errors.push(`Phrasing ${t} (${g}): ${e} "${sentence}"`);
        const found = termsIn(m.terms, sentence).join(', ');
        if (found !== q.terms.join(', ')) errors.push(`Phrasing ${t} (${g}): terms [${found}] instead of [${q.terms.join(', ')}] "${sentence}"`);
        if (q.perspective === 'check' && !sentence.includes('{who}')) errors.push(`Phrasing ${t} (${g}): a check question names {who}, who claims. "${sentence}"`);
      }
    }
  }

  // Phrasings in the other languages: every type that has English phrasings has them in every group the
  // English has, at least two; same terms as the question; the language's sentence rules; and only
  // placeholders the English phrasings of the type use, since those are the values a station provides.
  for (const [code, tr] of Object.entries(TRANSLATIONS)) {
    for (const t of Object.keys(tr.phrasings)) if (!m.phrasingsByType[t]) errors.push(`Phrasings ${code} ${t}: no English phrasings for this type.`);
    for (const [t, per] of Object.entries(m.phrasingsByType)) {
      const q = m.questions.find((x) => x.type === t);
      if (!q) continue;
      const own = tr.phrasings[t];
      if (!own) { errors.push(`Phrasings ${code} ${t}: missing.`); continue; }
      const allowed = new Set(Object.values(per).flat().flatMap(placeholdersIn));
      for (const g of Object.keys(per)) if ((own[g]?.length ?? 0) < 2) errors.push(`Phrasings ${code} ${t} (${g}): at least two.`);
      for (const [g, list] of Object.entries(own)) {
        if (!groups.includes(g)) { errors.push(`Phrasings ${code} ${t}: unknown age group ${g}.`); continue; }
        for (const sentence of list) {
          for (const e of checkSentence(sentence, g, code)) errors.push(`Phrasing ${code} ${t} (${g}): ${e} "${sentence}"`);
          const found = termsIn(tr.terms, sentence).join(', ');
          if (found !== q.terms.join(', ')) errors.push(`Phrasing ${code} ${t} (${g}): terms [${found}] instead of [${q.terms.join(', ')}] "${sentence}"`);
          for (const p of placeholdersIn(sentence)) if (!allowed.has(p)) errors.push(`Phrasing ${code} ${t} (${g}): {${p}} is not given by the stations. "${sentence}"`);
          if (q.perspective === 'check' && !sentence.includes('{who}')) errors.push(`Phrasing ${code} ${t} (${g}): a check question names {who}, who claims. "${sentence}"`);
        }
      }
    }
  }

  // Stations, setups, knobs
  const inSetup = new Set();
  for (const s of m.stations) {
    const knobs = new Set();
    for (const k of s.setup?.knobs ?? []) {
      if (knobs.has(k.id)) errors.push(`Station ${s.id}: knob ${k.id} twice.`);
      knobs.add(k.id);
      const hasRange = Array.isArray(k.values) ? k.values.length > 0 : (typeof k.from === 'number' && typeof k.to === 'number' && k.from <= k.to);
      if (!hasRange) errors.push(`Station ${s.id}: knob ${k.id} needs values or from ≤ to.`);
    }
    const knob = Object.fromEntries((s.setup?.knobs ?? []).map((k) => [k.id, k]));
    for (const aid of s.setup?.activities ?? []) {
      const a = m.activity[aid];
      if (!a) { errors.push(`Station ${s.id}: unknown activity ${aid}.`); continue; }
      inSetup.add(aid);
      if (a.station !== s.id) errors.push(`Activity ${aid}: belongs to ${a.station} but is in the setup of ${s.id}.`);
      for (const r of a.ranges ?? []) if (!knob.range?.values.includes(r)) errors.push(`Activity ${aid}: range ${r} is outside the setup of ${s.id}.`);
      if (a.guests && knob.guests && (a.guests[0] < knob.guests.from || a.guests[1] > knob.guests.to)) errors.push(`Activity ${aid}: guests ${a.guests} are outside the setup of ${s.id}.`);
    }
  }

  // Activities and events; merge: a follow-up leads back to the fixed point
  for (const a of m.activities) {
    if (!inSetup.has(a.id)) errors.push(`Activity ${a.id}: in no setup.`);
    if ((a.occasions ?? []).length < 2) errors.push(`Activity ${a.id}: needs at least two occasions.`);
    if (!a.parents?.why || !a.parents?.tip) errors.push(`Activity ${a.id}: parents.why and parents.tip are needed.`);
    const ids = new Set(a.events.map((e) => e.id));
    for (const e of a.events) {
      if (!e.id.startsWith(`${a.id}.`)) errors.push(`Event ${e.id}: must start with "${a.id}.".`);
      for (const q of e.questions) if (!m.question[q]) errors.push(`Event ${e.id}: unknown question ${q}.`);
      if (e.followUp) {
        const f = a.events.find((x) => x.id === e.followUp);
        if (!f) errors.push(`Event ${e.id}: follow-up ${e.followUp} missing.`);
        else if (!f.followUpOnly) errors.push(`Event ${e.id}: follow-up ${e.followUp} must carry followUpOnly.`);
        else if (f.followUp) errors.push(`Event ${f.id}: a follow-up has no follow-up of its own (merge).`);
      }
    }
    for (const o of a.orders ?? []) for (const id of o) if (!ids.has(id)) errors.push(`Activity ${a.id}: order names unknown event ${id}.`);
    for (const t of a.twins ?? []) if (!m.activity[t]) errors.push(`Activity ${a.id}: unknown twin ${t}.`);
  }

  // Memory: few, deliberate things, each with a rule for forgetting
  for (const g of m.memory) {
    if (!PURPOSES.includes(g.purpose)) errors.push(`Memory ${g.id}: unknown purpose ${g.purpose}.`);
    const f = g.forget;
    if (!(f === 'never' || f?.keep >= 1 || f?.days >= 1)) errors.push(`Memory ${g.id}: rule for forgetting missing.`);
  }

  // Anchor ladders: each step a skill with its own question, from easy to hard
  for (const l of m.anchors) {
    if (l.steps.length < 2) errors.push(`Anchor ${l.id}: needs at least two steps.`);
    l.steps.forEach((id, i) => {
      const s = m.skill[id];
      if (!s) { errors.push(`Anchor ${l.id}: unknown skill ${id}.`); return; }
      const q = m.question[l.question?.[id]];
      if (!q || q.skill !== id) errors.push(`Anchor ${l.id}: step ${id} needs its own question.`);
      if (i > 0 && s.age < m.skill[l.steps[i - 1]]?.age) errors.push(`Anchor ${l.id}: ${id} is easier than the step before.`);
    });
  }
  for (const e of checkMainTasks(m)) errors.push(e);
  return { errors, notes };
}

// Main tasks (main-tasks.js): every level down lies below the main task in the net of requirements, only the lowest
// cannot go wrong, nobody starts on it, and the age tables run from young to old.
export function checkMainTasks(m) {
  const errors = [];
  const ascending = (t) => Array.isArray(t) && t.length > 0 && t.every(([a], i) => typeof a === 'number' && (i === 0 || a > t[i - 1][0]));
  const resolve = (type, r) => {
    if (!type) return null;
    const [family, perspective] = type.split(':');
    return m.question[`${family}-${r}:${perspective}`] ? `${family}-${r}:${perspective}` : (m.question[type] ? type : undefined);
  };
  const seen = new Set();
  for (const t of m.mainTasks ?? []) {
    const name = `Main task ${t.activity}`;
    const a = m.activity[t.activity];
    if (!a) { errors.push(`${name}: unknown activity.`); continue; }
    if (seen.has(t.activity)) errors.push(`${name}: twice.`);
    seen.add(t.activity);
    if (!t.type) errors.push(`${name}: type missing.`);
    if (!t.main?.apply) errors.push(`${name}: main.apply missing.`);
    if (!t.ranges?.length) errors.push(`${name}: ranges missing.`);
    for (const r of t.ranges ?? []) if (!(a.ranges ?? []).includes(r)) errors.push(`${name}: range ${r} is not a range of the activity.`);
    const inside = new Set(a.events.flatMap((e) => e.questions));
    for (const r of t.ranges ?? []) {
      for (const view of ['apply', 'check']) {
        if (!t.main?.[view]) continue;
        const q = resolve(t.main[view], r);
        if (!q) errors.push(`${name}: no question ${t.main[view]} in range ${r}.`);
        else if (!inside.has(q)) errors.push(`${name}: the activity never asks ${q}.`);
      }
      const main = m.question[resolve(t.main?.apply, r)]?.skill;
      if (!main) continue;
      const req = allRequired(m, main);
      (t.down ?? []).forEach((d, i) => {
        if (d.question === null) return;
        const q = resolve(d.question, r);
        if (!q) errors.push(`${name}: level ${i + 1} has no question ${d.question} in range ${r}.`);
        else if (!req.has(m.question[q].skill)) errors.push(`${name}: level ${i + 1} (${q}) is not below ${main} in the net of requirements.`);
      });
    }
    const down = t.down ?? [];
    if (!down.length) errors.push(`${name}: needs levels down.`);
    else if (!down.at(-1).always) errors.push(`${name}: the lowest level must always end solved (always).`);
    down.slice(0, -1).forEach((d, i) => { if (d.always) errors.push(`${name}: only the lowest level ends solved whatever happens (level ${i + 1}).`); });
    down.forEach((d, i) => { if (d.question === null && !d.always) errors.push(`${name}: level ${i + 1} without a question must always end solved.`); });
    for (const k of ['entry', 'start', 'top']) if (!ascending(t[k])) errors.push(`${name}: ${k} must be [[from age, value], …], young first.`);
    for (const [, l] of t.entry ?? []) {
      if (!(Number.isInteger(l) && l >= 0 && l <= down.length)) errors.push(`${name}: entry level ${l} does not exist.`);
      else if (l > 0 && down[l - 1]?.always) errors.push(`${name}: nobody starts on the lowest level ${l}; it is only help.`);
    }
    for (const k of ['start', 'top']) for (const [, r] of t[k] ?? []) if (!(t.ranges ?? []).includes(r)) errors.push(`${name}: ${k} range ${r} is not in ranges.`);
    for (const u of t.up ?? []) {
      const id = u.activity ?? u.event;
      if (u.event) {
        // A later event of the same activity, which the station leaves out until the child may have it.
        const e = a.events.find((x) => x.id === u.event);
        if (!e) errors.push(`${name}: unknown event up ${u.event}.`);
        else if (e.required) errors.push(`${name}: event up ${u.event} must not be required.`);
      } else if (!m.activity[u.activity]) errors.push(`${name}: unknown activity up ${u.activity}.`);
      if (typeof u.age !== 'number') errors.push(`${name}: up ${id} needs an age.`);
      if (!(t.ranges ?? []).includes(u.after)) errors.push(`${name}: up ${id} after range ${u.after} is not in ranges.`);
    }
  }
  return errors;
}

export const model = buildModel({
  skills, families, questionTypes,
  questions: buildQuestions(skills, questionTypes, { phrasings: phrasingsByType, termList: terms }),
  phrasingsByType, terms, perspectives, answers: ANSWERS, stations, activities, memory, anchors, mainTasks,
});

export default model;

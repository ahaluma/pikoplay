// What the parents' area says about a child (docs/frame.md#parents-area): plain sentences, no scores. It
// comes from the controller, the same calculation the game chooses by. Pure apart from the language that
// holds (src/core/languages.js): names and tips come in that language.
import { childOf, status, goals } from '../core/controller.js';
import { skillName, activityTip } from './model-text.js';
import { t } from './i18n.js';
import { language, SOURCE } from '../core/languages.js';

// { secure, practising, next, tip, played }
//   secure      skills the child has shown securely while playing (two perspectives, one of them deep)
//   practising  skills with answers that are not secure yet (shaky ones too)
//   next        up to three skills the game will bring next
//   tip         an idea for everyday life from the activity that practises what comes now
//   played      whether the child has answered anything yet
export function report(m, child) {
  const c = childOf(child.state);
  const answered = Object.keys(c.knowledge).filter((s) => m.skill[s]);
  const by = (wanted) => answered.filter((s) => wanted.includes(status(m, c.knowledge, s)));
  const g = goals(m, c);
  const next = g.skills.filter((s) => status(m, c.knowledge, s) === 'new').slice(0, 3);
  const name = (s) => skillName(m, s);
  return {
    played: answered.length > 0,
    secure: by(['secure']).map(name),
    practising: by(['practising', 'shaky']).map(name),
    next: next.map(name),
    tip: tipFor(m, g.skills[0]),
  };
}

// The everyday tip of the first activity in which the skill is asked; else the first activity's tip.
export function tipFor(m, skill) {
  for (const q of m.questionsOf[skill] ?? []) {
    for (const e of m.eventsOf[q] ?? []) {
      const a = m.activity[e.split('.')[0]];
      if (a?.parents?.tip) return activityTip(m, a.id);
    }
  }
  const first = m.activities.find((a) => a.parents?.tip);
  return first ? activityTip(m, first.id) : '';
}

// One line for the child's card.
export function summaryLine(m, child) {
  const r = report(m, child);
  if (!r.played) return t('summary.none');
  if (r.practising.length) return t('summary.practising', { skill: lower(r.practising[0]) });
  return t('summary.next', { skill: lower(r.next[0] ?? t('summary.more')) });
}

// English skill names start small inside a sentence ("Practising: spot more."). Other languages keep the
// name as it is: German nouns keep their capital letter ("Übt: Anzahl geben bis 3.").
const lower = (text) => (language() === SOURCE ? text.charAt(0).toLowerCase() + text.slice(1) : text);

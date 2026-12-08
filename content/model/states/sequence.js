// Building block for state models of activities that follow fixed orders (almost all activities).
// See docs/model.md#state-models.
//
// A run follows one of the activity's orders (activities.js). At each position the event is played if it is
// possible in this state, or skipped. Limit: at most `most` events per run; required events are never
// skipped. Merge: after a question with a follow-up the run splits in two (the follow-up comes or not), and
// both meet again at the next position.
//
// Options:
//   activity    the activity id
//   start(k)    the world at the beginning, from the knob values, e.g. { ducks: 5 }
//   samples     knob values with which the tools walk the tree
//   when        { eventId: (world) => bool }   condition; otherwise always
//   then        { eventId: (world) => world | [world, …] }   effect; otherwise the world stays
//   number      { eventId: (world) => n }   the number the question is about; otherwise numberOf(world)
//   numberOf    (world) => n   the number it is usually about (null: no number range)
//   situation   (world) => text   when two worlds are the same (merge); default: the range of numberOf
//   fits        (world, skill) => bool   excludes skills the world cannot show
import { rangeOf } from '../../../src/core/ranges.js';
import allActivities from '../activities.js';

export function sequence({ activity, start, samples, when = {}, then = {}, number = {}, numberOf = () => null, situation, fits, most = 5 }) {
  const a = allActivities.find((x) => x.id === activity);
  if (!a) throw new Error(`Unknown activity ${activity}`);
  const main = a.events.filter((e) => !e.followUpOnly);
  const ids = main.map((e) => e.id);
  // Orders; events an order does not name come after it, in data order.
  const orders = (a.orders ?? [ids]).map((o) => [...o, ...ids.filter((id) => !o.includes(id))]);
  const numberFor = (id, w) => (id in number ? number[id](w) : numberOf(w));
  const situationOf = situation ?? ((w) => { const n = numberOf(w); return n === null ? '' : `up to ${rangeOf(n)}`; });
  const advance = (s, w) => ({ ...s, world: w, pos: s.pos + 1 });
  const possible = (e, s) => s.played < most && (when[e.id]?.(s.world) ?? true);

  const events = [
    { id: `${a.id}.begin`, part: 'start', kind: 'action', when: () => true,
      then: (s) => orders.map((_, i) => ({ ...s, part: 'run', order: i, pos: 0 })) },
    { id: `${a.id}.end`, part: 'run', kind: 'action', when: (s) => s.pos >= orders[s.order].length,
      then: (s) => ({ ...s, part: 'end' }) },
    // Skip when the event is not required or not possible in this world
    { id: `${a.id}.skip`, part: 'run', kind: 'action',
      when: (s) => { const id = orders[s.order][s.pos]; if (!id) return false; const e = a.events.find((x) => x.id === id); return !e.required || !possible(e, s); },
      then: (s) => ({ ...s, pos: s.pos + 1 }) },
  ];
  for (const e of a.events) {
    const kind = e.questions.length ? 'question' : 'action';
    if (e.followUpOnly) {
      events.push({ id: e.id, part: 'follow-up', kind, number: (s) => numberFor(e.id, s.world), when: (s) => s.followUp === e.id,
        then: (s) => ({ ...s, part: 'run', followUp: null, played: s.played + 1 }) });
      continue;
    }
    events.push({
      id: e.id, part: 'run', kind, number: (s) => numberFor(e.id, s.world),
      when: (s) => orders[s.order][s.pos] === e.id && possible(e, s),
      then: (s) => {
        const next = [].concat(then[e.id]?.(s.world) ?? s.world).map((w) => ({ ...advance(s, w), played: s.played + 1 }));
        return e.followUp ? next.flatMap((n) => [n, { ...n, part: 'follow-up', followUp: e.followUp }]) : next;
      },
    });
  }

  return {
    activity: a.id,
    start: (k) => ({ part: 'start', world: start(k), order: null, pos: 0, played: 0, followUp: null }),
    samples,
    events,
    fits: fits && ((s, skill) => fits(s.world, skill)),
    key: (s) => [s.part, s.order, s.pos, s.played, s.followUp ?? '', situationOf(s.world)].join('|'),
    mostQuestions: most,
  };
}

export const withChange = (w, change) => ({ ...w, ...change });

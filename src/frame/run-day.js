// A parent's run over all places, played as the child's day (docs/frame.md#playing-it-yourself): the morning
// at the crossroads, the signpost, the places, the goodbye at home or at the signpost, the treehouse and the
// evening pictures. Day after day, until every game of every station has asked what it can. Pure: no DOM, no
// storage.
//
// run.memory.day = { n, today, ended, outing }
//   n        which day of the run this is (1, 2, ...)
//   today    the stations visited on this day
//   ended    the day ended with the evening pictures; the next start begins a new day
//   outing   the day's outing (src/frame/day.js): the guest of the day, whose turn it is at the signpost
import { outingFor, placesOf } from './day.js';
import { openStations } from '../core/thorough.js';
import { DAY_START, TREEHOUSE } from '../stations/index.js';

export const PLAYER = 'smiley';

// A run is played as a day when it has every place of the day (all places, not one chosen in the parents' area).
export const isDayRun = (run, places) => places.every((s) => run.stations.includes(s));

// The day the run is on: the one in its memory, or a new one with a new guest after a day that ended.
export function dayOf(run, random = Math.random) {
  const day = run.memory?.day;
  if (day && !day.ended) return day;
  const n = (day?.n ?? 0) + 1;
  return { n, today: [], ended: false, outing: outingFor({}, `run-${n}`, { player: PLAYER, random }) };
}

// The signs at the signpost that lead to a place with a game still open.
export function openSigns(run, signs, places) {
  const open = openStations(run);
  return signs.filter((sign) => placesOf(sign, places).some((s) => open.includes(s)));
}

// What comes next on the run's day:
//   morning    the crossroads still has a game open and the day has not been there yet
//   signpost   a place behind some sign has a game open: choose where to go (signs: those signs)
//   treehouse  only Piko's treehouse is left: we go up there, then the day ends
//   tired      nothing is left for today: the friends say goodbye at the signpost, then the evening pictures
export function nextStep(run, day, { signs, places }) {
  const open = openStations(run);
  if (open.includes(DAY_START) && !day.today.includes(DAY_START)) return { kind: 'morning' };
  const choosable = openSigns(run, signs, places);
  if (choosable.length) return { kind: 'signpost', signs: choosable };
  if (open.includes(TREEHOUSE)) return { kind: 'treehouse' };
  return { kind: 'tired' };
}

// The day after a visit to a station: it was there today.
export const visited = (day, station) => ({ ...day, today: [...day.today, station] });

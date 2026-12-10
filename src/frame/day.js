// The day between the places (docs/station-plans.md, "The day"): who chooses the next place at the signpost,
// the guest of the day, and which place a friend wishes for. Pure: no DOM, no storage.
//
// memory.outing = { day, guest, turn, chooser, back }
//   guest     the guest of the day (a character): somebody always comes along (docs/concept.md, "Always a guest")
//   turn      'child' or 'friend': who chooses the next place at the signpost
//   chooser   'piko' or 'guest': which friend chooses when it is a friend's turn
//   back      the group has come back to the signpost once today (said only the first time)
//   ended     the friends said goodbye (tired at the signpost, or we stayed at home); the day shows only the
//             evening pictures now, until the parents give more time (restartToday)
//   endings   how often today the child ended the day itself at home (Piko's invitation to the treehouse)
import { PICKABLE } from '../../content/characters.js';
import { soundsUnlikeChild } from '../stage/voices.js';
import { goals, rankActivities, activityValue } from '../core/controller.js';

// The group gets tired only after this many places today, so even a short play time has two (Eulentour istMuede).
export const MIN_PLACES = 2;
export const placesToday = (today = []) => new Set(today.filter((s) => s !== 'crossroads')).size;
// The play time is over and the child has been to enough places today: the friends get tired at the signpost.
export const isTired = (msLeft, today = []) => msLeft <= 0 && placesToday(today) >= MIN_PLACES;

// The sign each station is reached by (the signpost shows the places: pond, meadow, playground, home): the brook
// lies on the way to the playground, and the picnic and the pasture are both on the meadow.
export const SIGN_OF = { brook: 'playground', picnic: 'meadow', pasture: 'meadow' };
export const signOf = (station) => SIGN_OF[station] ?? station;
// The stations behind a sign, among those that are built.
export const placesOf = (sign, built) => built.filter((id) => signOf(id) === sign);

// The polar bear sells the ice cream and is never a guest. When the child plays the polar bear, the bear sells
// instead and is never a guest either (decided 9 December 2026).
export const mayBeGuest = (c, player) => c !== player && c !== 'polarbear' && !(player === 'polarbear' && c === 'bear');
// A guest: anybody who may be one, by chance. When the child's sex is known, the guest also sounds unlike the
// child's voice (soundsUnlikeChild), as long as somebody does.
export function pickGuest(player, random = Math.random, sex = null) {
  const all = PICKABLE.filter((c) => mayBeGuest(c, player));
  const unlike = all.filter((c) => soundsUnlikeChild(c, sex));
  const others = unlike.length ? unlike : all;
  return others[Math.floor(random() * others.length)];
}

// Today's outing: the one in memory when it is from today, otherwise a new one. The child chooses first.
export function outingFor(memory = {}, day, { player = null, sex = null, random = Math.random } = {}) {
  // A day begun without a guest, or with one who may no longer be a guest, gets a guest now.
  if (memory.outing?.day === day) return memory.outing.guest && mayBeGuest(memory.outing.guest, player) ? memory.outing : { ...memory.outing, guest: pickGuest(player, random, sex) };
  const guest = pickGuest(player, random, sex);
  return { day, guest, turn: 'child', chooser: 'piko', back: false };
}

// Piko invites the child to the treehouse when the child ends the day itself at home (never when the friends
// get tired): always the first time a day, later in one case of three (decided 9 December 2026, as in Eulentour).
export const INVITE_AGAIN = 1 / 3;
export const invites = (outing = {}, random = Math.random) => !(outing.endings > 0) || random() < INVITE_AGAIN;

// The guest of the day comes along to every place: the guests knob of every place station is
// set for today (a knob with memory keeps its value, src/core/controller.js chooseSetup).
export function guestKnobs(m, knobs = {}, guest, now) {
  const out = { ...knobs };
  for (const s of m.stations) {
    if (s.setup.knobs.some((k) => k.id === 'guests')) out[`${s.id}.guests`] = { value: guest ? 1 : 0, time: now };
  }
  return out;
}

// After a choice at the signpost: the turn goes to the other side; after a friend's choice, the other friend
// chooses next time (the guest only when there is one). returned: the group came back from a place this time
// (not right after the morning), so "There is the signpost again." has been said.
export function afterChoice(outing, who, { returned = true } = {}) {
  const next = { ...outing, back: outing.back || returned, turn: who === 'child' ? 'friend' : 'child' };
  if (who === 'friend') next.chooser = outing.chooser === 'piko' && outing.guest ? 'guest' : 'piko';
  return next;
}

// The friend's wish: the signs of the places where most of the child's goals can come up, best first, never a
// place visited today while another one is open (rankActivities). One sign, or two when the best two are
// equally good and chance says so: then the friend lets the child decide between them.
export function friendWish(m, child, { stations, memory = {}, random = Math.random } = {}) {
  const g = goals(m, child);
  const seen = new Map();
  for (const a of rankActivities(m, g, { stations, memory, random })) {
    const sign = signOf(a.station);
    if (!seen.has(sign)) seen.set(sign, activityValue(m, a, g));
  }
  const [first, second] = [...seen.entries()];
  if (!first) return [];
  return second && second[1] === first[1] && random() < 0.5 ? [first[0], second[0]] : [first[0]];
}

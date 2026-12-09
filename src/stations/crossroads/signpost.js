// The signpost between two places (docs/station-plans.md, "The day"), from Eulentour's Wegweiser
// (js/stationen/kreuzung/wegweiser.js). Everybody comes back to the crossroads and stands in front of the
// signpost; then the next place is chosen, by the child and by a friend in turn, and everybody walks off that
// way. When the play time is over, the friends get tired there instead (tiredAtSignpost). No maths here: the
// signpost only asks where to go.
//
//   atSignpost({ stage, cast, group, random, from, back, signs, turn, chooser, wish }) -> { sign, who }
//     stage    a ScriptStage on the crossroads backdrop (or the fake stage in tests)
//     cast     { player, guest }   the drawings; guest: the guest of the day or null
//     from     'left' or 'right': the side the group comes back from; null: everybody already stands there
//              (right after the morning at the crossroads)
//     back     the group has come back once today already, so nobody says "There is the signpost again."
//     signs    the signs the child may tap (the places that can be played)
//     turn     'child' or 'friend'     chooser: 'piko' or 'guest', the friend whose turn it is
//     wish     the friend's wish: one sign, or two equally good ones the child chooses between
//   who: 'child' or 'friend', whose turn it was.
import { linesFor, fillLine } from '../story.js';
import { LINES } from './signpost-lines.js';
import { LINES as CROSSROADS } from './lines.js';
import { characterName } from '../../play/visit.js';
import { STAND, AT_POST, OFF, MARKS, SIDE } from './scene.js';
import { withGreeting } from '../../play/visit.js';

// How long the signpost waits for a tap, and after how many asks Piko rests (Eulentour WAHL_MS).
export const ASK_MS = 20000, ASKS = 2, REST_MS = 600000;
const SIMPLER = { school: 'big', big: 'middle', middle: 'little' };
const lower = (t) => t.charAt(0).toLowerCase() + t.slice(1);

// The scene at the signpost: everybody, their lines, who has talked how much, and coming back.
async function scene({ stage, cast, group = 'middle', random = Math.random, from = null }) {
  const L = linesFor(LINES);
  const roles = ['piko', 'player', ...(cast.guest ? ['guest'] : [])];
  const drawing = { piko: 'piko', player: cast.player, guest: cast.guest };
  const talked = Object.fromEntries(roles.map((r) => [r, 0]));
  const pick = (list) => list[Math.floor(random() * list.length)];
  // A line: a string, a list, or a table by age group.
  const line = (v, vars = {}) => {
    if (v && !Array.isArray(v) && typeof v === 'object') {
      let g = group;
      while (g && !v[g]) g = SIMPLER[g];
      v = v[g] ?? v.middle ?? v.little;
    }
    if (Array.isArray(v)) v = pick(v);
    return fillLine({ roles }, v, vars);
  };
  const say = (role, text) => { talked[role] += 1; return stage.say(drawing[role], withGreeting(text, drawing[role])); };
  // The friend who has said least so far (never the player's character, who only asks).
  const friend = (except = []) => roles.filter((r) => r !== 'player' && !except.includes(r)).sort((a, b) => talked[a] - talked[b])[0];
  const lookAll = async (at) => { for (const r of roles) await stage.look(drawing[r], at); };
  // Off they go along the path, out of the picture on one side, one after the other.
  const walkOff = (side, who = roles) => Promise.all(who.map((r, i) => stage.walk(drawing[r], { x: OFF[side].x + (side === 'left' ? -i : i) * 120, y: AT_POST[r].y })));
  const turnAll = (back) => Promise.all(roles.map((r) => stage.turn(drawing[r], back)));

  stage.backdrop();
  for (const [id, m] of Object.entries(MARKS)) await stage.add(id, '', m.at, { size: m.size, layer: 'front' });
  // Everybody comes to the signpost, from one side or from where they stood in the morning, and turns round to
  // look up at the signs: we see them from behind, as the child sees the signpost.
  for (const [i, r] of roles.entries()) {
    const off = from && { x: OFF[from].x + (from === 'left' ? -i : i) * 120, y: AT_POST[r].y };
    await stage.addCharacter(drawing[r], off || STAND[r], r, { standing: true });
  }
  await Promise.all(roles.map((r) => stage.walk(drawing[r], AT_POST[r])));
  await turnAll(true);
  return { L, roles, drawing, line, say, friend, lookAll, walkOff, turnAll };
}

export async function atSignpost({ stage, cast, group = 'middle', random = Math.random, from = null, back = false, signs, turn = 'child', chooser = 'piko', wish = [] }) {
  const { L, line, say, friend, lookAll, walkOff, drawing } = await scene({ stage, cast, group, random, from });
  if (from && !back) await say(friend(), line(L.thereAgain));

  // The player's character says what the child chose, and a friend goes along with it.
  const announce = async (sign) => {
    await lookAll('player');
    await say('player', line(L.go[sign]));
    if (sign === 'home') await say('piko', line(L.atYours));
    else {
      const f = friend();
      stage.nod(drawing[f]);
      await say(f, line(L.agree));
    }
  };

  // The child taps a sign. After every second ask without a tap Piko rests; any tap wakes her.
  const childTaps = async (asker, ids, first) => {
    for (let i = 0; ; i += 1) {
      await say(asker, i ? line(L.tapSign) : first);
      const v = await stage.answer({ kind: 'pick', ids: ids.map((s) => `sign:${s}`), wait: ASK_MS });
      if (v) return v.split(':')[1];
      if ((i + 1) % ASKS) continue;
      await say('piko', line(L.rest));
      await stage.gesture('piko', 'yawn');
      while ((await stage.answer({ kind: 'anywhere', wait: REST_MS })) == null);
      await say('piko', line(L.awake));
    }
  };

  // A friend's turn stays the friend's turn, even when the child decides between their two wishes.
  const friendsTurn = Boolean(turn === 'friend' && wish.length);
  const who = friendsTurn ? 'friend' : 'child';
  let sign;
  if (!friendsTurn) {
    sign = await childTaps(friend(), signs, line(L.whereTo));
    await announce(sign);
  } else {
    const f = chooser === 'guest' && cast.guest ? 'guest' : 'piko';
    for (const s of wish) stage.point(`sign:${s}`);
    await stage.look(drawing[f], `sign:${wish[0]}`);
    if (wish.length > 1) {
      // Two places are equally good: the friend lets the child decide.
      const [a, b] = wish.map((s) => L.to[s]);
      await stage.look(drawing[f], 'player');
      sign = await childTaps(f, wish, line(L.whichRather, { a, b: lower(b) }));
      await announce(sign);
    } else {
      sign = wish[0];
      await lookAll(`sign:${sign}`);
      await say(f, line(L.wish[sign]));
      await stage.look(drawing[f], 'player');
      await say(f, line(L.nextTime));
    }
  }

  // ---------- Off they go, the way the sign points.
  stage.point(`sign:${sign}`);
  await walkOff(SIDE[sign]);
  return { sign, who };
}

// The play time is over (docs/station-plans.md, "The day"): back at the signpost Piko yawns, and everybody says
// goodbye until tomorrow. The guest goes their way; Piko and the player's character walk off home.
//   tiredAtSignpost({ stage, cast, group, random, from })
export async function tiredAtSignpost({ stage, cast, group = 'middle', random = Math.random, from = null }) {
  const sc = await scene({ stage, cast, group, random, from });
  const { L, line, say, lookAll } = sc;
  // Saying goodbye, they face each other and the child again.
  await sc.turnAll(false);
  await stage.gesture('piko', 'yawn');
  await lookAll('piko');
  await say('piko', line(L.tired));
  await say(cast.guest ? 'guest' : 'piko', line(L.letUsGoHome));
  await say('piko', line(L.tomorrow));
  await goodbye(stage, cast, sc);
}

// The guest says goodbye and goes their way; then Piko says goodbye to the player's character, and the two walk
// off along the path. The player's character only waves.
async function goodbye(stage, cast, { L, line, say, walkOff, drawing }) {
  if (cast.guest) {
    await stage.look(drawing.guest, 'piko');
    await say('guest', line(L.guestHome));
    await stage.gesture(cast.guest, 'wave');
    await say('guest', line(L.bye));
    await stage.gesture(cast.player, 'wave');
    await say('piko', line(L.byeGuest, { guest: guestName(cast.guest) }));
    await walkOff('right', ['guest']);
  }
  await stage.look('piko', 'player');
  await stage.gesture('piko', 'wave');
  await say('piko', line(L.seeYou));
  await stage.gesture(cast.player, 'wave');
  await walkOff('left', ['player', 'piko']);
}

// How the friends call the guest ("See you tomorrow, Bear."), as at the crossroads.
const guestName = (c) => linesFor(CROSSROADS).call(String(characterName(c)), c);

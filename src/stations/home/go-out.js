// The end of a visit at home (docs/station-plans.md, "The day", the way home), from Eulentour's home (H1 and H2
// end with it). When the frame asks for it (plan.out), Piko asks whether we go out again, and the child answers
// with thumbs up or down; its character says it. Yes: everybody goes back to the crossroads. No: the day ends
// here. The guest goes home, Piko flies to bed, and the player's character stays in its own house. When the frame
// allows it (plan.out.invite), Piko first invites the child to the treehouse (Eulentour bh.*): yes, and both go
// there (plan.out.treehouse); no, and Piko says goodbye until another time.
// Without plan.out (a thorough run, tests, or the play time is over), the visit ends as before: the script's own
// moveOn conversation, and everybody walks out.
//
//   goOut(ctx, talk, asking)   talk: () => the script's moveOn conversation (null: already said)
//   asking: whether Piko asks (plan.out.ask(), checked once)      plan.out: { ask() -> boolean, invite, stay, treehouse }
export const asks = (ctx) => Boolean(ctx.plan.out?.ask?.());
import { linesFor, fillLine } from '../story.js';
import { LINES } from './out-lines.js';
import { OFF } from './scene.js';

const SIMPLER = { school: 'big', big: 'middle', middle: 'little' };

export async function goOut(ctx, talk, asking = asks(ctx)) {
  const { stage } = ctx;
  const walkOut = (roles) => Promise.all(roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
  const out = ctx.plan.out;
  if (!asking) {
    await talk?.();
    await walkOut(ctx.roles);
    return;
  }
  const L = linesFor(LINES);
  const line = (v) => {
    if (v && !Array.isArray(v) && typeof v === 'object') {
      let g = ctx.plan.group ?? 'middle';
      while (g && !v[g]) g = SIMPLER[g];
      v = v[g] ?? v.middle;
    }
    return fillLine(ctx, Array.isArray(v) ? ctx.pick(v) : v);
  };
  await stage.look('piko', 'player');
  await ctx.say('piko', line(L.ask), { keep: true });
  const yes = await stage.answer({ kind: 'yesno' });
  if (yes !== null) await ctx.say('player', yes ? L.yes : L.no);
  if (yes !== false) {
    await ctx.say('piko', line(L.goOut), { keep: true });
    await walkOut(ctx.roles);
    return;
  }
  // We stay at home: the day ends here.
  out.stay = true;
  await ctx.say('piko', line(L.stay), { keep: true });
  if (ctx.roles.includes('guest')) {
    const g = ctx.character('guest');
    await ctx.say('guest', line(L.guestGoes));
    await stage.gesture(g, 'wave');
    await ctx.say('guest', '{bye}');
    await ctx.say('piko', line(L.getHome));
    ctx.leave('guest');
    await stage.walk(g, { x: OFF.left.x, y: OFF.left.y }, 2600);
  }
  if (out.invite) {
    // The secret: will you play with me in the treehouse? The child's character says what the child taps.
    await stage.look('piko', 'player');
    await ctx.say('piko', line(L.secret));
    await ctx.say('piko', line(L.invite));
    const come = await stage.answer({ kind: 'yesno' });
    if (come !== null) await ctx.say('player', come ? L.yes : L.no);
    if (come === true) {
      out.treehouse = true;
      await ctx.say('piko', line(L.inviteYes));
      await walkOut(['piko', 'player']);
      return;
    }
    await stage.gesture('piko', 'wave');
    await ctx.say('piko', line(L.inviteNo));
  } else {
    await stage.gesture('piko', 'wave');
    await ctx.say('piko', line(L.sleep));
  }
  await stage.gesture(ctx.character('player'), 'wave');
  await stage.walk('piko', { x: OFF.left.x, y: OFF.left.y }, 2600);
}

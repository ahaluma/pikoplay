// Feeding the ducks (station 2a), as a ladder of "one for each" (src/stations/one-each.js,
// plans/hauptaufgabe-stufen-konzept.md): every duck should get one piece of bread. The main task: the child puts the
// bread on the board, then the ducks are fed (or the guest puts some out first and asks whether it is enough). When
// it does not fit: how many ducks, then counting them together, then each duck its piece. The board stands at the
// bank, apart from the ducks on the water, so the child has to know how many pieces it needs.
//
// A short visit: arrive with one line, the board and the bag are just there, the maths, one closing line, leave.
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { PICTURES, BAG } from './scene.js';
import { L, text, tell, host, piko, guest, one, ducksOnPond, breadOnBoard, pluralDucks, arrive, leave, comeToBank, feeding, feed, hungry } from './ducks.js';
import { oneEachScene } from '../one-each.js';

// The guest's name as Piko calls it: "Pinguin", "Penguin".
const callGuest = (ctx) => { const n = ctx.name(guest(ctx)); return n.name ?? String(n).replace(/^the /, '').replace(/^./, (c) => c.toUpperCase()); };

// The lines of the ladder, by the names src/stations/one-each.js uses.
const KEYS = { problem: 'onePieceEach', fits: 'eaten', total: 'ducks' };
function line(ctx, key, ...args) {
  const k = KEYS[key] ?? key, v = L()[k];
  if (typeof v === 'function') return v(...args);
  if (key === 'mistake') return v;
  return v && !Array.isArray(v) && typeof v === 'object' ? text(ctx, k) : v;
}

const scene = oneEachScene({
  async setUp(ctx) {
    await ducksOnPond(ctx, ctx.world.ducks);
    ctx.pond.fed.clear();
    ctx.pond.away.clear();
    return ctx.world.ducks;
  },
  ready: (ctx) => ctx.pond.board.length,
  received: (ctx) => ctx.pond.fed.size,
  waiting: (ctx) => hungry(ctx),
  recipients: (ctx) => ctx.pond.ducks,
  setReady: (ctx, k) => breadOnBoard(ctx, k),
  // Bread from the bag onto the board, one piece per tap (or drag).
  putOut: (ctx) => ({ kind: 'putOut', from: 'bag', to: 'board', picture: PICTURES.bread(ctx.pond.shape), max: 10, onPut: (at) => breadOnBoard(ctx, ctx.pond.board.length + 1, at ?? BAG) }),
  // The ducks that have not eaten come to the bank and get what lies on the board.
  async handOut(ctx) {
    const p = ctx.pond;
    if (!p.called) {
      p.called = true;
      await Promise.all([comeToBank(ctx), ctx.say(piko(ctx), text(ctx, 'feedNow'))]);
    } else await comeToBank(ctx);
    await feeding(ctx);
  },
  // Each waiting duck gets its piece from the board, one by one; the child feeds, and the friends help.
  async oneEach(ctx, count) {
    const p = ctx.pond;
    await comeToBank(ctx);
    await breadOnBoard(ctx, hungry(ctx).length);
    await ctx.stage.answer({ kind: 'feed', wait: 15000, things: () => [...p.board], targets: () => hungry(ctx), onFeed: async (id, duck) => { if (await feed(ctx, duck, id)) await count(); }, until: () => !p.board.length || !hungry(ctx).length });
    for (const d of hungry(ctx)) { if (!p.board.length) await breadOnBoard(ctx, 1); if (await feed(ctx, d)) await count(); }
    await Promise.all(p.swimming.splice(0));
  },
  piko,
  guest,
  say: (ctx, who, v, o = {}) => ctx.say(who, one(ctx, v), { keep: true, ...o }),
  line,
  callGuest,
  numberSay: pluralDucks,
  vars: () => ({ place: L().words.place }),
  // The question itself says the problem (one piece for every duck); the friend with the bag opens it.
  opening: (ctx) => tell(ctx, 'breadTime', host(ctx)),
});

export default {
  activity: 'feed-ducks',
  // The words the questions fill in, per language: things, singular, figure (src/play/visit.js).
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  // The pond's own wording of the questions whose shared wording fits another scene (phrasings.js).
  phrasings: PHRASINGS,
  unstaged: {},
  begin: (ctx) => arrive(ctx, ctx.world.ducks),
  end: leave,
  events: { 'feed-ducks.feed': scene },
};

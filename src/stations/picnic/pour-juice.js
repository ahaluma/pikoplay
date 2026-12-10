// Pouring the juice (content/model/activities.js; docs/station-plans.md, "Picnic: juice in see-through cups").
// The friends find a spot and spread the blanket; somebody is thirsty, and whoever's turn it is brought the
// juice. One cup for each of us: how many cups? Then a friend pours, and the see-through cups show who has
// more. Higher is not always more: in a wide cup the same juice stands lower. Then everybody drinks, and the
// rest goes along for later in the bottle.
//
// Piko as teacher (decided 9 December 2026, plans/picnic-teacher-report.md, B): every answer is tried out. The
// guest fetches as many cups as the child says, pours from the cup the child picked, pours into the wide cup
// past the rubber band Piko put where the child said, and tries the cup for later whatever the child chose. Piko
// asks, takes up the answer without a verdict, invites the child to count or look together and says the result
// after every answer ("Three of us, three cups."). The guest makes the one claim (tall and wide), right about
// half the time, notices what does not fit and names its own mistake.
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { JUICE_LINES as LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { STAND, OFF, BLANKET, CUP, BESIDE, BASKET, BOTTLE, JUICE, PICTURES, SIZE } from './scene.js';
import { packUp, takeOut, putIn } from './packs.js';
import { TEACHER, PARTNER } from '../../core/cast.js';

const L = () => linesFor(LINES);
const MOVE = 420;
// One sip at a time while pouring, so the juice is seen to rise and sink.
const SIP_MS = 140;

const tell = (ctx, key, who = null, vars = {}) => (who ? ctx.say(who, storyText(ctx, LINES, key, vars)) : ctx.anyone(storyText(ctx, LINES, key, vars)));
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
// The age groups that see cups of different widths when comparing (docs/station-plans.md: first cups of the
// same shape, then a tall and a wide one).
const older = (ctx) => ['big', 'school'].includes(ctx.plan.group);

// ---------- Cups and pouring

// A new cup from the basket, empty, to `at`.
async function newCup(ctx, wide, at) {
  const j = ctx.juice, id = `cup-${(j.next += 1)}`;
  j.cups[id] = { wide, sips: 0 };
  await ctx.stage.add(id, PICTURES.cup(wide, 0), BASKET, { size: SIZE.cup(wide), layer: 'front' });
  await ctx.stage.move(id, at, MOVE);
  return id;
}

// A cup goes back into the basket.
async function putAway(ctx, id) {
  await ctx.stage.move(id, BASKET, MOVE);
  ctx.stage.remove(id);
  delete ctx.juice.cups[id];
  for (const [r, c] of Object.entries(ctx.juice.mine)) if (c === id) delete ctx.juice.mine[r];
}

const sipsOf = (ctx, id) => (id === 'bottle' ? ctx.juice.bottle : ctx.juice.cups[id].sips);
function setSips(ctx, id, sips) {
  if (id === 'bottle') {
    ctx.juice.bottle = sips;
    ctx.stage.change('bottle', PICTURES.bottle(sips));
  } else {
    ctx.juice.cups[id].sips = sips;
    ctx.stage.change(id, PICTURES.cup(ctx.juice.cups[id].wide, sips));
  }
}

// Pours `sips` (default: all) from one cup or the bottle into a cup: the one poured from goes over to the
// other, the juice sinks there and rises here, sip by sip, and it goes back to where it stood.
async function pour(ctx, from, to, sips = sipsOf(ctx, from)) {
  const home = ctx.stage.where(from), at = ctx.stage.where(to);
  await ctx.stage.move(from, { x: at.x - 70, y: at.y - 110 }, MOVE);
  for (let i = 0; i < sips && sipsOf(ctx, from) > 0; i++) {
    setSips(ctx, from, sipsOf(ctx, from) - 1);
    setSips(ctx, to, sipsOf(ctx, to) + 1);
    await ctx.stage.wait(SIP_MS);
  }
  await ctx.stage.move(from, home, MOVE);
}

// Gives `role` a cup of the other width with the same juice: a new cup comes beside the old one, all the juice
// is poured over, the old cup goes back into the basket, the new one takes its place.
async function changeCup(ctx, role, wide) {
  const old = ctx.juice.mine[role];
  if (ctx.juice.cups[old].wide === wide) return old;
  const id = await newCup(ctx, wide, BESIDE[role]);
  await pour(ctx, old, id);
  await putAway(ctx, old);
  await ctx.stage.move(id, CUP[role], MOVE);
  ctx.juice.mine[role] = id;
  return id;
}

// Before anybody can compare, there has to be juice in the cups: a friend pours the same for everybody.
async function pourForAll(ctx, sips = 3) {
  const j = ctx.juice;
  if (ctx.roles.some((r) => j.cups[j.mine[r]]?.sips)) return;
  await tell(ctx, 'iPour', j.pourer);
  for (const r of ctx.roles) await pour(ctx, 'bottle', j.mine[r], sips);
}

const cupOf = (ctx, role) => ctx.juice.mine[role];

// ---------- Who does what (docs/concept.md, "Who says what")

// Piko asks, takes up, invites to count or look, counts along and says the result. The guest fetches, pours
// first, makes every claim (right about half the time, ctx.guestRight()), notices what does not fit and names
// its own mistake. Without a guest (never at the picnic), another friend.
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend());
const guestSays = (ctx, t) => ctx.say(guest(ctx), Array.isArray(t) ? ctx.pick(t) : t, { keep: true });
const pikoSays = (ctx, t) => ctx.say(piko(ctx), Array.isArray(t) ? ctx.pick(t) : t, { keep: true });

// The child counts, Piko counts along (every tap anywhere is the next one); the script says the total next.
async function countTogether(ctx, ids) {
  ctx.byHand = true;
  if (!ctx.checker || !ctx.roles.includes(ctx.checker)) ctx.checker = piko(ctx);
  await ctx.count(piko(ctx), ids);
}

// ---------- The events

const events = {};

// One cup for each of us (B1). The guest fetches them and needs to know how many: as many cups come out as the
// child says. Somebody without a cup, or a cup left over, shows it; the guest notices, we count us together, and
// the guest fetches one more or puts it back. "Three of us, three cups."
events['pour-juice.cups'] = {
  async show(ctx) {
    return { people: ctx.roles.length, shift: Math.floor(ctx.random() * 2) };
  },
  async prepare(ctx, type) {
    if (type) await guestSays(ctx, L().getCupsFor);
  },
  questions: {
    'N8-same:apply': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.people, ctx.facts.shift, { min: 1, max: 20 }) },
      correct: ctx.facts.people, say: (v) => L().cupsSay(v),
    }),
  },
  async reveal(ctx, result) {
    const n = ctx.facts.people, j = ctx.juice;
    const k = result?.mine && typeof result.value === 'number' ? result.value : n;
    // Piko and the child first, the guest's cup last: when one is missing, the guest is the one waiting.
    const order = [piko(ctx), 'player', ...ctx.roles.filter((r) => r !== 'player' && r !== piko(ctx))];
    await guestSays(ctx, L().getCups(k));
    const extra = [];
    for (let i = 0; i < k; i++) {
      if (i < n) j.mine[order[i]] = await newCup(ctx, false, CUP[order[i]]);
      else extra.push(await newCup(ctx, false, { x: BASKET.x - 120 - 70 * (i - n), y: BASKET.y + 80 }));
    }
    if (k !== n) {
      const without = order.slice(k);
      if (without.length) {
        for (const r of without) ctx.stage.point?.(ctx.character(r));
        await guestSays(ctx, without.includes(guest(ctx)) ? L().noCup : L().youNoCup);
      } else {
        for (const id of extra) ctx.stage.point?.(id);
        await guestSays(ctx, L().cupLeft(extra.length));
      }
      await countTogether(ctx, ctx.roles.map((r) => ctx.character(r)));
      await pikoSays(ctx, L().weAre(n));
      if (without.length) {
        await guestSays(ctx, L().oneMore(without.length));
        for (const r of without) j.mine[r] = await newCup(ctx, false, CUP[r]);
      } else {
        await guestSays(ctx, L().cupsBack(extra.length));
        for (const id of extra) await putAway(ctx, id);
      }
    }
    await pikoSays(ctx, L().cupsResult(n));
  },
};

// The guest pours (it wants to try) and pours unevenly (B2). It should be fair: we pour some from the cup with
// more into the other, and the child says which that is. Same-shaped cups for the younger ones; for the older
// ones the guest's cup is wide, with the juice as high as in the child's tall cup. From the cup the child picked
// the guest pours some over; if that was the one with less, the gap grows, the guest notices, and we look
// together (the wide cup poured into a tall one like the child's) before it is made fair.
events['pour-juice.which-more'] = {
  async show(ctx) {
    const j = ctx.juice, other = guest(ctx);
    const wide = older(ctx);
    if (wide) {
      await ctx.say(other, ctx.pick(L().wideCupMine));
      const old = cupOf(ctx, other);
      j.mine[other] = await newCup(ctx, true, BESIDE[other]);
      await putAway(ctx, old);
      await ctx.stage.move(j.mine[other], CUP[other], MOVE);
    }
    // Same shape: clearly more and less. Wide: twice the juice, as high as in the tall cup.
    const [less, more] = wide ? [2, 4] : ctx.plan.group === 'little' ? [2, 6] : [2, 4];
    const rich = wide || ctx.random() < 0.5 ? other : 'player';
    const amounts = { player: rich === 'player' ? more : less, [other]: rich === other ? more : less };
    await guestSays(ctx, L().letMePour);
    for (const r of ctx.roles) await pour(ctx, 'bottle', cupOf(ctx, r), amounts[r] ?? (less + more) / 2);
    await pikoSays(ctx, L().fairRule);
    return { other, wide, rich, poor: rich === 'player' ? other : 'player', give: (more - less) / 2 };
  },
  // With three cups on the blanket, the two the question is about are pointed at.
  async prepare(ctx, type) {
    if (type !== 'M4:recognize') return;
    ctx.stage.point?.(cupOf(ctx, 'player'));
    ctx.stage.point?.(cupOf(ctx, ctx.facts.other));
  },
  questions: {
    // Only the child is asked (childOnly): "I have more" is the child's answer; a friend would speak of their own cup.
    'M4:recognize': (ctx) => {
      const f = ctx.facts, mine = cupOf(ctx, 'player'), theirs = cupOf(ctx, f.other);
      return {
        childOnly: true, answer: { kind: 'pick', ids: [mine, theirs] },
        correct: f.rich === 'player' ? mine : theirs,
        say: (v) => (v === mine ? L().iHaveMore : L().hasMore(ctx.name(f.other))), pointAt: (v) => v,
      };
    },
  },
  async reveal(ctx, result) {
    const f = ctx.facts, g = f.other;
    const picked = result?.mine && result.value ? (result.value === cupOf(ctx, 'player') ? 'player' : g) : f.rich;
    const to = picked === 'player' ? g : 'player';
    await guestSays(ctx, L().pourFrom);
    await pour(ctx, cupOf(ctx, picked), cupOf(ctx, to), f.give);
    if (picked !== f.rich) {
      // The gap grew: the one with less now has even less.
      ctx.stage.point?.(cupOf(ctx, f.poor));
      await guestSays(ctx, L().evenEmptier(f.poor === g));
      await pikoSays(ctx, L().lookCloser);
    }
    // The wide cup goes into a tall one like the child's, so "the same" can be seen.
    if (ctx.juice.cups[cupOf(ctx, g)].wide) {
      await guestSays(ctx, L().pourIntoSame);
      await changeCup(ctx, g, false);
    }
    const a = sipsOf(ctx, cupOf(ctx, 'player')), b = sipsOf(ctx, cupOf(ctx, g));
    if (a !== b) {
      await pikoSays(ctx, L().pourEven);
      const [from, into] = a > b ? ['player', g] : [g, 'player'];
      await pour(ctx, cupOf(ctx, from), cupOf(ctx, into), Math.abs(a - b) / 2);
    }
    await pikoSays(ctx, L().sameNow);
  },
};

// The guest wants the wide cup (B3). Before it pours, Piko puts a rubber band round the wide cup where the child
// thinks the juice will stand; then the guest pours, and we see where it really stands.
events['pour-juice.pour-over'] = {
  async show(ctx) {
    await pourForAll(ctx);
    const who = guest(ctx);
    const hadWide = ctx.juice.cups[cupOf(ctx, who)].wide;
    if (hadWide) {
      await ctx.say(who, L().pourBack);
      await changeCup(ctx, who, false);
    }
    await ctx.say(who, ctx.pick(hadWide ? L().wideAgain : L().wantWide));
    const wide = await newCup(ctx, true, BESIDE[who]);
    return { who, wide, s: sipsOf(ctx, cupOf(ctx, who)) };
  },
  questions: {
    // Three picture cards: the wide cup with the juice lower than now, as high, or higher (a dashed line shows
    // how high it stands in the tall cup now). No words on the cards: the children cannot read yet.
    'M4:predict': (ctx) => {
      const s = ctx.facts.s;
      const wide = { lower: s, same: 2 * s, higher: 3 * s };
      return {
        who: ctx.facts.who,
        answer: { kind: 'picture', options: ['lower', 'same', 'higher'].map((value) => ({ value, label: L().level[value], picture: PICTURES.juiceCard(wide[value], s) })) },
        correct: 'lower', say: (v) => L().levelSay[v],
      };
    },
  },
  async reveal(ctx, result) {
    const f = ctx.facts, j = ctx.juice;
    const band = { lower: f.s, same: 2 * f.s, higher: 3 * f.s };
    const v = result?.mine && band[result.value] ? result.value : 'lower';
    // The band goes where the child said, then the guest pours.
    await pikoSays(ctx, L().bandThere);
    j.band = band[v];
    ctx.stage.change(f.wide, PICTURES.cup(true, 0, j.band));
    const old = cupOf(ctx, f.who);
    await pour(ctx, old, f.wide);
    await putAway(ctx, old);
    await ctx.stage.move(f.wide, CUP[f.who], MOVE);
    j.mine[f.who] = f.wide;
    ctx.stage.point?.(f.wide);
    if (v !== 'lower') {
      // The juice does not reach the band: the guest notices, and Piko moves the band down to it.
      await guestSays(ctx, L().notAtBand);
      await pikoSays(ctx, L().moveBand);
      j.band = f.s;
      ctx.stage.change(f.wide, PICTURES.cup(true, sipsOf(ctx, f.wide), j.band));
    }
    await pikoSays(ctx, L().lowerSame);
    j.band = null;
    ctx.stage.change(f.wide, PICTURES.cup(true, sipsOf(ctx, f.wide)));
  },
};

// The same juice in a tall and in a wide cup (B4): the child gets the wide cup, the guest has a tall one. The
// guest's claim is right about half the time: "mine is higher, so I've got more (you get some more from the
// bottle)", or "mine is higher, but yours is wider, we have the same". Going along with the wrong claim, the
// child gets more from the bottle; in every case the guest pours its juice into a wide cup like the child's,
// and both stand side by side.
events['pour-juice.tall-wide'] = {
  async show(ctx) {
    await pourForAll(ctx);
    const j = ctx.juice, claimant = guest(ctx);
    if (j.cups[cupOf(ctx, claimant)].wide) {
      await ctx.say(claimant, L().pourBack);
      await changeCup(ctx, claimant, false);
    }
    if (!j.cups[cupOf(ctx, 'player')].wide) {
      await pikoSays(ctx, L().giveYouWide);
      await changeCup(ctx, 'player', true);
    }
    const right = ctx.guestRight();
    return { claimant, right, claim: ctx.pick(right ? L().claimEqual : L().claimMore) };
  },
  questions: {
    // Only the guest claims, and only the child is asked: the guest's claim is about the child's cup.
    'M4:check': (ctx) => (ctx.roles.includes(PARTNER) ? {
      childOnly: true, who: ctx.facts.claimant, claim: ctx.facts.claim,
      answer: { kind: 'yesno' }, correct: ctx.facts.right, say: (v) => L().right(v),
    } : null),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, g = f.claimant;
    if (!result) return;
    const yes = result.value !== false;
    let extra = 0;
    if (yes && !f.right) {
      // The child went along: the guest gives the child some more from the bottle.
      await guestSays(ctx, L().moreForYou);
      extra = 2;
      await pour(ctx, 'bottle', cupOf(ctx, 'player'), extra);
    }
    // The guest pours its juice into a wide cup like the child's: now they stand side by side.
    await guestSays(ctx, L().pourWideToo);
    await changeCup(ctx, g, true);
    if (extra) {
      ctx.stage.point?.(cupOf(ctx, 'player'));
      await guestSays(ctx, L().nowYouMore);
      await guestSays(ctx, L().backInBottle);
      await pour(ctx, cupOf(ctx, 'player'), 'bottle', extra);
    } else if (!f.right) await guestSays(ctx, L().onlyThinner);
    await pikoSays(ctx, L().sameHigh);
  },
};

// There is juice left (B5). We take it along for later, for all of us: the bottle or a cup? Whatever the child
// says, the guest tries the cup: it is full, and there is still juice in the bottle.
events['pour-juice.bottle'] = {
  async show(ctx) {
    await pourForAll(ctx);
    // Enough left in the bottle that one cup cannot take it.
    if (ctx.juice.bottle <= JUICE.tall) setSips(ctx, 'bottle', JUICE.tall + 4);
    const cup = await newCup(ctx, false, { x: BOTTLE.x + 130, y: BOTTLE.y + 50 });
    await tell(ctx, 'forLater', piko(ctx));
    return { cup };
  },
  questions: {
    'M4:apply': (ctx) => ({
      answer: { kind: 'pick', ids: ['bottle', ctx.facts.cup] },
      correct: 'bottle', say: (v) => (v === 'bottle' ? L().theBottle : L().theCup), pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    await guestSays(ctx, result?.mine && result.value === f.cup ? L().intoCup : L().tryCupToo);
    await pour(ctx, 'bottle', f.cup, JUICE.tall);
    ctx.stage.point?.('bottle');
    await guestSays(ctx, L().notAll);
    await pour(ctx, f.cup, 'bottle');
    await pikoSays(ctx, L().bottleHolds);
    await putAway(ctx, f.cup);
  },
};

// ---------- Arriving, drinking, tidying up

export default {
  activity: 'pour-juice',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  // Pouring over and the tall and wide cup come only from the middle group on (docs/station-plans.md: first
  // cups of the same shape).
  leaveOut: (ctx, event) => ctx.plan.group === 'little' && ['pour-juice.pour-over', 'pour-juice.tall-wide'].includes(event),
  async begin(ctx) {
    const { stage } = ctx;
    ctx.juice = { cups: {}, mine: {}, next: 0, bottle: JUICE.bottle };
    stage.backdrop();
    await stage.add('blanket', PICTURES.blanket(), BLANKET, { size: SIZE.blanket, layer: 'back' });
    await stage.add('basket', PICTURES.basket(), BASKET, { size: SIZE.basket, layer: 'things' });
    await stage.add('bottle', PICTURES.bottle(JUICE.bottle), BOTTLE, { size: SIZE.bottle, layer: 'things' });
    for (const id of ['blanket', 'basket', 'bottle']) stage.show(id, false);
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    // Everybody brings a backpack (src/stations/picnic/packs.js); who carries the blanket and the basket with
    // the cups is chance.
    const packs = packUp(ctx, ['blanket', 'basket']);
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // Finding a spot, spreading the blanket (Eulentour ankommen.*, decke.*), being thirsty (saft.A*).
    await talk(ctx, 'arrive');
    await Promise.all([talk(ctx, 'blanket', packs.blanket), takeOut(ctx, 'blanket', packs.blanket, BLANKET)]);
    await takeOut(ctx, 'basket', packs.basket, BASKET);
    await talk(ctx, 'thirsty');
    // Who brought the juice: it rotates through everybody, the player's character too. It only asks, so when
    // it brought the juice, a friend says so (Eulentour saft.B*). Whoever brought it pours; if that is the
    // player's character, a friend pours (the child does not pour).
    const bringer = ctx.brings('juice');
    const speaker = bringer === 'player' ? ctx.friend() : bringer;
    ctx.juice.pourer = speaker;
    ctx.juice.bringer = bringer;
    await takeOut(ctx, 'bottle', bringer, BOTTLE);
    await talk(ctx, bringer === 'player' ? 'broughtJuiceMine' : 'broughtJuice', speaker);
  },
  async end(ctx) {
    const { stage } = ctx, j = ctx.juice;
    await pourForAll(ctx);
    // Everybody drinks (Eulentour saft.*), then the cups go back into the basket (aufraeumen.*, weiter.*).
    await tell(ctx, 'cheers');
    for (const id of Object.keys(j.cups)) setSips(ctx, id, 0);
    await tell(ctx, 'yummy');
    await talk(ctx, 'tidy');
    for (const id of Object.keys(j.cups)) await putAway(ctx, id);
    // The bottle, the basket and the blanket go back into the backpacks they came out of.
    await Promise.all([putIn(ctx, 'bottle', j.bringer), putIn(ctx, 'basket', ctx.packs.basket)]);
    await putIn(ctx, 'blanket', ctx.packs.blanket);
    await talk(ctx, 'moveOn');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.right.x + i * 120, y: STAND.player.y })));
  },
  events,
};

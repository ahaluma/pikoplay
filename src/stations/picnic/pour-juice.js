// Pouring the juice (content/model/activities.js; docs/station-plans.md, "Picnic: juice in see-through cups").
// The friends find a spot and spread the blanket; somebody is thirsty, and whoever's turn it is brought the
// juice. One cup for each of us: how many cups? Then a friend pours, and the see-through cups show who has
// more. Higher is not always more: in a wide cup the same juice stands lower. Then everybody drinks, and the
// rest goes along for later in the bottle.
//
// Nobody judges an answer. Every answer plays out: as many cups come out as the child says, the cup the child
// picks is the one we look at, the cup the child chooses for later is the one we pour into. Afterwards somebody
// shows how it is (docs/concept.md, "Every answer counts"). The friends pour; the child answers and taps a cup.
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { JUICE_LINES as LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { STAND, OFF, BLANKET, CUP, BESIDE, BASKET, BOTTLE, JUICE, PICTURES, SIZE } from './scene.js';
import { packUp, takeOut, putIn } from './packs.js';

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

// ---------- The events

const events = {};

// One cup for each of us. How many cups do we need? As many cups come out as the answer says; then somebody
// sees who has none, or which cups are left over.
events['pour-juice.cups'] = {
  async show(ctx) {
    return { people: ctx.roles.length, shift: Math.floor(ctx.random() * 2) };
  },
  questions: {
    'N8-same:apply': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.people, ctx.facts.shift, { min: 1, max: 20 }) },
      correct: ctx.facts.people, say: (v) => L().cupsSay(v),
    }),
  },
  async reveal(ctx, result) {
    const n = ctx.facts.people, j = ctx.juice;
    const k = result?.value ?? n;
    // The friends first, the child's cup last: who has none is somebody we can see waiting.
    const order = [...friends(ctx), 'player'];
    const fetcher = ctx.checking ? ctx.shower() : j.pourer;
    await ctx.say(fetcher, L().getCups(k));
    const extra = [];
    for (let i = 0; i < k; i++) {
      if (i < n) j.mine[order[i]] = await newCup(ctx, false, CUP[order[i]]);
      else extra.push(await newCup(ctx, false, { x: BASKET.x - 120 - 70 * (i - n), y: BASKET.y + 80 }));
    }
    if (k === n) {
      if (!result || ctx.agreed || !result.mine || result.correct) await tell(ctx, 'cupEach');
      return;
    }
    // Too few: somebody has none. Too many: some are left over. Somebody counts us, and it comes right.
    const without = order.slice(k);
    if (without.length) {
      const waiting = without.find((r) => r !== 'player');
      if (waiting) await ctx.say(waiting, L().noCup);
      else await ctx.say(ctx.friend(), L().youNoCup);
    }
    const who = ctx.shower();
    await ctx.count(who, ctx.roles.map((r) => ctx.character(r)));
    await ctx.say(who, L().weAre(n));
    if (without.length) {
      await ctx.say(ctx.other(who), L().oneMore(without.length));
      for (const r of without) j.mine[r] = await newCup(ctx, false, CUP[r]);
    } else {
      await ctx.say(who, L().extraCups(extra.length));
      for (const id of extra) await putAway(ctx, id);
    }
  },
};

// A friend pours, and one cup gets more than the other. In which cup is more juice? Same-shaped cups for the
// younger ones; for the older ones the other cup is wide, and the juice stands as high in both. Afterwards it
// is poured fair.
events['pour-juice.which-more'] = {
  async show(ctx) {
    const j = ctx.juice;
    const other = ctx.pick(ctx.rested(friends(ctx), 1));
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
    await tell(ctx, 'iPour', j.pourer);
    for (const r of ctx.roles) await pour(ctx, 'bottle', cupOf(ctx, r), amounts[r] ?? (less + more) / 2);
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
    const f = ctx.facts;
    if (!ctx.agreed) {
      // Whoever has more gives some over afterwards, so somebody else shows it if they can.
      const who = ctx.shower(f.rich === 'player' ? null : f.rich);
      if (result && !ctx.checking) await ctx.say(who, L().letUsLook);
      // In cups alike one sees it at once; the wide cup is poured into a tall one like the child's first.
      if (f.wide) {
        await ctx.say(who, L().pourIntoSame);
        await changeCup(ctx, f.other, false);
      }
      ctx.stage.point?.(cupOf(ctx, f.rich));
      await ctx.say(who, f.rich === 'player' ? L().moreInYours : f.rich === who ? L().moreInMine : L().moreIn(ctx.name(f.rich)));
    } else if (f.wide) {
      // Everybody agreed: the wide cup still goes into one like the others, so "the same" can be seen in the end.
      await ctx.say(f.other, L().pourIntoSame);
      await changeCup(ctx, f.other, false);
    }
    // It is poured fair: the one with more gives some over; the child's juice is poured by a friend.
    if (f.rich === 'player') await ctx.say(f.other, L().pourFromYours);
    else await ctx.say(f.rich, L().iGiveYou);
    await pour(ctx, cupOf(ctx, f.rich), cupOf(ctx, f.poor), f.give);
    await tell(ctx, 'sameNow');
  },
};

// A friend wants the wide cup and pours their juice over. How high will it be in the wide cup?
events['pour-juice.pour-over'] = {
  async show(ctx) {
    await pourForAll(ctx);
    const who = friends(ctx).find((r) => !ctx.juice.cups[cupOf(ctx, r)].wide) ?? ctx.friend();
    const hadWide = ctx.juice.cups[cupOf(ctx, who)].wide;
    if (hadWide) {
      await ctx.say(who, L().pourBack);
      await changeCup(ctx, who, false);
    }
    await ctx.say(who, ctx.pick(hadWide ? L().wideAgain : L().wantWide));
    const wide = await newCup(ctx, true, BESIDE[who]);
    return { who, wide };
  },
  questions: {
    // Three picture cards: the wide cup with the juice lower than now, as high, or higher (a dashed line shows
    // how high it stands in the tall cup now). No words on the cards: the children cannot read yet.
    'M4:predict': (ctx) => {
      const s = sipsOf(ctx, cupOf(ctx, ctx.facts.who));
      const wide = { lower: s, same: 2 * s, higher: 3 * s };
      return {
        who: ctx.facts.who,
        answer: { kind: 'picture', options: ['lower', 'same', 'higher'].map((value) => ({ value, label: L().level[value], picture: PICTURES.juiceCard(wide[value], s) })) },
        correct: 'lower', say: (v) => L().levelSay[v],
      };
    },
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    const old = cupOf(ctx, f.who);
    await pour(ctx, old, f.wide);
    await putAway(ctx, old);
    await ctx.stage.move(f.wide, CUP[f.who], MOVE);
    ctx.juice.mine[f.who] = f.wide;
    ctx.stage.point?.(f.wide);
    await ctx.say(ctx.agreed || !result ? f.who : ctx.shower(f.who), L().lowerSame);
  },
};

// The same juice in a tall and in a wide cup: the child gets the wide cup, and a friend with a tall cup says
// "Mine is higher, so I have more." Is that right? Somebody pours it into a wide cup too, and both stand alike.
events['pour-juice.tall-wide'] = {
  async show(ctx) {
    await pourForAll(ctx);
    const j = ctx.juice;
    // Everybody has the same juice (it was poured fair).
    const claimant = friends(ctx).find((r) => !j.cups[cupOf(ctx, r)].wide) ?? ctx.friend();
    if (j.cups[cupOf(ctx, claimant)].wide) {
      await ctx.say(claimant, L().pourBack);
      await changeCup(ctx, claimant, false);
    }
    if (!j.cups[cupOf(ctx, 'player')].wide) {
      const giver = friends(ctx).find((r) => r !== claimant) ?? claimant;
      await ctx.say(giver, L().giveYouWide);
      await changeCup(ctx, 'player', true);
    }
    return { claimant, claim: ctx.pick(L().claimTaller) };
  },
  questions: {
    'M4:check': (ctx) => ({
      who: ctx.facts.claimant, claim: ctx.facts.claim,
      answer: { kind: 'yesno' }, correct: false, say: (v) => L().right(v),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    if (!result) {
      await ctx.say(ctx.friend(), L().whyLower);
      return;
    }
    if (ctx.agreed) {
      await ctx.say(f.claimant, L().agreeNarrow);
      return;
    }
    // Somebody pours the tall cup into a wide one like the child's: now both stand alike.
    const who = ctx.shower(f.claimant);
    if (!ctx.checking) await ctx.say(who, L().letUsLook);
    await ctx.say(who, L().pourWideToo);
    await changeCup(ctx, f.claimant, true);
    await ctx.say(ctx.other(who), L().sameHigh);
  },
};

// There is juice left. We take it along for later, for all of us: the bottle or a cup? What the child chooses
// is tried; a cup is full long before the bottle is empty.
events['pour-juice.bottle'] = {
  async show(ctx) {
    await pourForAll(ctx);
    // Enough left in the bottle that one cup cannot take it.
    if (ctx.juice.bottle <= JUICE.tall) setSips(ctx, 'bottle', JUICE.tall + 4);
    const cup = await newCup(ctx, false, { x: BOTTLE.x + 130, y: BOTTLE.y + 50 });
    await tell(ctx, 'forLater');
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
    if (result && !ctx.agreed) {
      // The cup is tried: it is full, and there is still juice in the bottle. Then it goes back.
      const who = ctx.shower();
      if (!ctx.checking) await ctx.say(who, L().letUsLook);
      await ctx.say(who, L().tryCup);
      await pour(ctx, 'bottle', f.cup, JUICE.tall);
      ctx.stage.point?.('bottle');
      await ctx.say(who, L().cupFull);
      await pour(ctx, f.cup, 'bottle');
      await ctx.say(who, L().bottleHolds);
    } else await tell(ctx, 'bottleAlong');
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

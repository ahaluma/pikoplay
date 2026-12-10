// Plates for everybody (station 4a of the flow of 10 December 2026, plans/grober-verlauf-stationen.md). We
// unpack, and everybody needs a plate: how many plates do we take out of the basket? The child's sub-task is how
// many of us there are, or how many plates (N6, N8). The guest takes out as many plates as the child says;
// somebody without a plate, or a plate left over, shows how it fits. The guest notices, we count us together,
// and Piko says: "Three of us, three plates." Then the picnic runs on as in every picnic station (picnic.js):
// the guest shares out the snack, what is left goes to the mole, we eat, and the mole fetches its piece.
import { numberCards } from '../story.js';
import PHRASINGS from './plates-phrasings.js';
import { LINES } from './lines.js';
import { PICTURES, SIZE, PLATE, PLATE_BASKET, sparePlace } from './scene.js';
import { L, MOVE, piko, guest, guestSays, pikoSays, said, countTogether, plateId, arrive, fillTray, keepForLater, friendsShare, shareResult, finish } from './picnic.js';

// A plate comes out of the basket and goes to `at`.
async function plateOut(ctx, id, at) {
  await ctx.stage.add(id, PICTURES.plate(), PLATE_BASKET, { size: SIZE.plate, layer: 'things' });
  await ctx.stage.move(id, at, MOVE);
  ctx.pic.laid.push(id);
}

const events = {};

// Everybody needs a plate. How many of us are there, or how many plates do we take out? The child's number is
// how many plates the guest takes out of the basket.
events['picnic-plates.plates'] = {
  async show(ctx) {
    return { people: ctx.roles.length, shift: Math.floor(ctx.random() * 2) };
  },
  // Piko says the problem; the guest fetches them and needs to know how many: it asks the child (the user's duck
  // example of 10 December 2026).
  async prepare(ctx, type) {
    if (!type) return;
    await pikoSays(ctx, L().plateEach);
    await guestSays(ctx, L().getPlatesFor);
  },
  questions: {
    'N6:recognize': (ctx, f = ctx.facts) => ({
      who: piko(ctx), answer: { kind: 'number', options: numberCards(f.people, f.shift, { min: 1, max: 10 }) }, correct: f.people, say: (v) => L().weAreSay(v),
    }),
    'N8-same:apply': (ctx, f = ctx.facts) => ({
      who: piko(ctx), answer: { kind: 'number', options: numberCards(f.people, f.shift, { min: 1, max: 10 }) }, correct: f.people, say: (v) => L().platesSay(v),
    }),
  },
  async reveal(ctx, result) {
    const n = ctx.facts.people, k = said(result) ?? n;
    // Piko and the child first, the guest's plate last: when one is missing, the guest is the one waiting.
    const order = [piko(ctx), 'player', ...ctx.roles.filter((r) => r !== 'player' && r !== piko(ctx))];
    await guestSays(ctx, L().getPlates(k));
    const extra = [];
    for (let i = 0; i < k; i++) {
      if (i < n) await plateOut(ctx, plateId(order[i]), PLATE[order[i]]);
      else {
        const id = `plate-spare-${i - n}`;
        await plateOut(ctx, id, sparePlace(i - n));
        extra.push(id);
      }
    }
    if (k !== n) {
      const without = order.slice(k);
      if (without.length) {
        for (const r of without) ctx.stage.point?.(ctx.character(r));
        await guestSays(ctx, without.includes(guest(ctx)) ? L().noPlate : L().youNoPlate);
      } else {
        for (const id of extra) ctx.stage.point?.(id);
        await guestSays(ctx, L().plateLeft(extra.length));
      }
      await countTogether(ctx, ctx.roles.map((r) => ctx.character(r)));
      await pikoSays(ctx, L().weAre(n));
      if (without.length) {
        await guestSays(ctx, L().morePlates(without.length));
        for (const r of without) await plateOut(ctx, plateId(r), PLATE[r]);
      } else {
        await guestSays(ctx, L().platesBack(extra.length));
        for (const id of extra) {
          await ctx.stage.move(id, PLATE_BASKET, MOVE);
          ctx.stage.remove(id);
          ctx.pic.laid.splice(ctx.pic.laid.indexOf(id), 1);
        }
      }
    }
    await pikoSays(ctx, L().platesResult(n));
  },
};

export default {
  activity: 'picnic-plates',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  begin: (ctx) => arrive(ctx, { plates: false }),
  // The rest of the picnic: the guest shares out the snack, the rest goes to the mole, we eat and pack up.
  async end(ctx) {
    await fillTray(ctx);
    await keepForLater(ctx);
    await friendsShare(ctx);
    await shareResult(ctx);
    await finish(ctx);
  },
  events,
};

# Handoff: porting the Eulentour stations (8 December 2026)

Where the port of the Eulentour stations (`ahaluma/eulentour-vs`) into PikoPlay stands, for whoever goes on.

## Done

- Crossroads, picnic (sharing, juice), brook (railing, floor), pond.
- Playground, all four activities: slide (PR 30), ice-cream van (PR 31), frog pond (PR 32), seesaw and sandpit
  (PR 33). All merged.

## Still to do

1. **Home (Eulentour H1 to H3).** The plan is in [station plans](station-plans.md#home-baking-laying-the-table-tidying-up-and-the-staircase-to-the-loft-bed-approved-8-december-2026):
   baking, laying the table, tidying up, and the new staircase to the loft bed (concept). Approved on 8 December 2026;
   built in this order, one pull request each. All four are merged (PRs 36 to 39).
2. **Ditch (Eulentour T2).** Approved on 9 December 2026: the pond's second activity, "Over the ditch". Merged
   (PR 40).
3. **The day** (the signpost choice, getting tired, the way home). Approved on 9 December 2026, plan in
   [station plans](station-plans.md#the-day-the-signpost-choice-getting-tired-the-way-home-approved-9-december-2026).
   Three pull requests: the signpost choice (PR 41), getting tired (PR 42), the way home (PR 43). With these, every
   station of Eulentour's day is ported.
4. **Treehouse and patterns (step 7).** Approved on 9 December 2026, plan in
   [station plans](station-plans.md#treehouse-and-patterns-approved-9-december-2026). Seven pull requests: the
   treehouse with the invitation and tidying first (PR 44), the ball machine (PR 45), memory with the choice of the game (PR 46), hiding beads (PR 47), the baby frog's names (PR 48), guess the colour (PR 49), own
   greetings (PR 50), the steps of blocks at the slide (PR 53), the greeting pattern and riddle (PR 65).

## How the work is done

- **Plan first.** Before a station is built, its plan goes into `docs/station-plans.md`: skills, every question
  with an EN and a DE example, levels, and what is removed or new compared with Eulentour. Wait for the person's
  yes, then build in small pull requests (one activity each) and follow each until it is merged. Afterwards add
  "Built in the n-th step" notes to the plan and a row to `docs/stations.md`.
- **The rules** are in [concept](concept.md) and the project instructions: mistakes are allowed and every answer
  plays out; story first; "I think so too." or "Let's check." and somebody else checks; small numbers; several
  wordings per question; German taken from Eulentour's `saetze.js`, never translated one to one; tap or drag
  with magnetic targets; the player's character only asks, says "Let's check." or says the child's answer, and
  takes its turn when things are fetched; counting by hand (a tap makes the next thing blink while a friend
  counts, after 20 seconds the friend counts alone).
- **A station** lives in `src/stations/<id>/`: `index.js` maps activities to scripts, each script has its own
  lines (`*-lines/{en,de}.js`) and phrasings (`*-phrasings/{en,de}.js` with `TERMS` overrides). Activities and
  their event orders are in `content/model/activities.js`, ranges in `content/model/stations.js`, shared
  question wordings in `content/lang/*`. See [stations](stations.md) and [stage](stage.md).
- **Things to know**
  - `fill()` does not resolve `{a|b}`; lines said through the stage directly need `fillLine(ctx, text)`, and
    lists of lines need `ctx.pick`.
  - A visit plays at most five events and skips some at random, so a long order rarely reaches its end: give
    the activity a second, shorter order.
  - Question specs whose mode is set in `prepare` must return a stub before it and `null` after if they don't
    fit. Feed answers are scored by the spec's `check()` and checked by the script's own `letsCheck`.
  - Add every new script to `SCRIPTS` in `test/thorough.test.mjs`; run `node tools/offline-files.mjs` after
    adding files.
- **Checks:** `npm test` and `npm run check` (model validation: word limits per age group, terms, at least two
  wordings each) must pass. The visuals have not been looked at in a browser; say so in every PR.

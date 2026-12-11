# The state of the work (11 December 2026)

Where PikoPlay stands and how the work is done, for whoever goes on.

## Done

- **Every station of Eulentour's day is ported**, in English and German: the crossroads (who comes along, the
  meadow, the signpost), the pond (feeding the ducks, over the ditch), the picnic (sharing, juice), the brook
  (railing, floor), the playground (slide, ice-cream van, frog pond, seesaw and sandpit), home (baking, laying
  the table, tidying up, and the jumping room with its staircase, shapes and snakes) and the secret treehouse.
  [Stations](stations.md#built-so-far) lists every activity.
- **The day:** the signpost choice, getting tired, the way home and the evening pictures.
- **Patterns:** the changing greetings with the riddle, and the baby frog with its names.
- **The speaking rules** (concept, PRs 80 to 89): the child called by name and no fixed number of questions.
  The rest of those rules (agreeing, "Let's check.", equal share of talk, two sentences in a row, the treehouse
  without a guest) was replaced in the concept on 9 December 2026 by Piko as teacher and the guest as training
  partner.
- **The shared reaction logic** (Piko as teacher, step 3): Piko takes up every answer without a verdict, every
  reveal shows its ending after every answer, the child counts and Piko counts along, speakers by role, claims
  for the child only from the guest, `ctx.lookTogether()` instead of each script's "Let's check."
  ([stations](stations.md#after-the-childs-answer)).
- **Feeding the ducks with Piko as teacher** (step 4, first part): every question tried out in the world with
  the result said after every answer, only the guest claims (right half the time, `ctx.guestRight()`, kept over
  the days in the memory entry `claims`), the guest notices and names its own mistake, bread in geometric shapes.
- **Over the ditch with Piko as teacher** (step 4, second part): a big bunch where there are more flowers, the
  longer board tried first, the guest's row and board claims tried out, and the guest stepping in the footprints
  with the child's number of steps; the footprints counted together when it does not fit ("Four footprints, four
  steps.").
- **Who comes along? with Piko as teacher** (step 5, first part): pretzels for the way, sun stickers from the guest
  and the bench wet with dew, one for each of us, so every number the child says is handed out or wiped dry and
  the result is said after every answer; the one passing by walks the way the child showed and has no maths lines.
- **On the meadow with Piko as teacher** (step 5, second part): an apple on the fence, one piece for each animal;
  every number the child says goes on the fence, the animals eat, and the result is said after every answer
  (counting, flying past, one or several coming and going); the hidden ones get theirs by the shed, the ones that
  came while we looked away have straw on their backs, and when the guest put out too many pieces, the child lets
  animals out until every piece has one.
- **Sharing the snack with Piko as teacher, first part** (step 6, plans/picnic-teacher-report.md): every piece
  on the tray goes into a paper case the guest brought, so the child's number (or count, or estimate: a pack of
  about five, ten or twenty) is how many cases the guest takes, and the tray shows how it fits ("Five
  strawberries, five cases."); when the child's sharing does not come out the same, the guest notices, every
  plate is counted together and the child evens it out by hand; what is left over goes next to the box as the
  child says, is counted when it does not fit, and goes into the box.
- **Sharing the snack, second part:** one more (the guest takes as many as the child will have), the sparrow
  (whoever has more gives it a piece), "we all have the same" (the guest may forget Piko; we eat together one
  bite at a time, so the forgotten plate is empty first) and spreading out, all claims the guest's and right
  about half the time; comparing always comes last, and "How many on your plate?" is gone.
- **Pouring the juice with Piko as teacher** (step 6, plans/picnic-teacher-report.md, B): as many cups as the
  child says, pouring from the cup the child picks, a rubber band where the child says the juice will stand, the
  guest's tall-and-wide claim right about half the time, and the cup for later always tried.
- **Mending the railing with Piko as teacher, first part** (step 4, brook, plans/brook-teacher-report.md, A1 and
  A2): every colour goes onto its own cloth, and when the guest carries the cloths to the railing a slat on the
  wrong cloth shows, the guest notices it and the child moves it (the guest alone sorts and claims, right about half
  the time). Every slat the child puts in or picks goes in; when one breaks the row the guest notices, Piko and the
  child say the colours together from the left (every tap the next slat and its colour), Piko takes out what does
  not fit and the child puts slats in again by hand. The result is said after every answer ("Red, blue, red, blue.
  Then comes red."). The guest fetches the next slat, and the last slat goes in first because it holds the railing
  at the post.
- **Mending the railing, second part:** the repair's claims are the guest's only, right about half the time
  (it puts the slats in and holds the plan next to the railing, says which colour comes next and puts it in, or
  swaps the slat it says is wrong, so a wrong claim makes two break the row); spare slats are tied in bundles for
  the next flood, and the chosen bundle is laid along the railing; the guest feels the loose slat, Piko knocks it
  tight, and when the child picked another one they count from the left together.
- **Mending the floor with Piko as teacher** (step 4, brook, B): a board has to lie on both beams, and the guest
  tries the one the child chose first (a short one falls into the brook and is fished out); the guest fetches the
  child's number of boards, and a hole or a board left over is noticed and the places in the hole are counted
  together; the guest hops onto the bridge with the child's number of hops up to the last new board, counted on from
  the old boards when it does not fit ("Four and two more. Six boards, six hops."); every new board has to hold, and
  the child's character tries the one the child taps.
- **Queueing at the slide with Piko as teacher, first part** (step 4, playground, plans/playground-teacher-report.md,
  A1 to A6): everybody slides on a mat. The guest calls whoever the child names as first, takes the lost shoe to
  whoever the child names on the third step, builds a tower of the child's number of spare blocks to stand as high
  as a child on the steps (and one block more when everybody climbs a step), and brings the child's number of mats
  after some came or went; the fallen block stays where the child put it until the child moves it. The guest
  notices what does not fit, the child counts with Piko, and Piko says the result after every answer.
- **Queueing at the slide, second part** (A7 to A10): the child taps the room again after a taken place; the
  wind-blown sun hat goes to whoever the child names in front or behind (or the guest says whose it is), and up the
  child's number of steps to its owner; the last scene always comes: everybody slides in order, the red mat for
  whoever the child names as second, and the guest's place claim (moved here from joining) is found out by sliding.
- **At the ice-cream van** (B1 to B5): we stand behind whoever the child names as last; the guest waits for the
  child's number of children served; the picked ring is hung in, the named ring swapped, and the child hangs the
  right one after the colours are said together; the seller acts on yes or no for the cones and says no maths;
  scoops are shared by hand or dealt by the guest in the child's number; on the bench the extra scoops are eaten
  first, then together. Two scoops each as the present, so one can melt.
- **Helping the little frog home** (C1 to C10): the guest calls Pip by the claimed name (ctx.guestRight()); the guest
  alone counts the pads; Pip's mum looks where we call; Pip hops where the child taps or says, past his home into
  the water; the fly lands on the child's number. Saying the numbers together: every tap the next pad and its number.
- **At the seesaw and in the sandpit** (D1 to D5): the tyre under the side the child says; Piko sits on the other
  side from the one named heavier (the guest's claim through ctx.guestRight()); Piko's wing at the measuring stick;
  both buckets are tried (a second mould); the small bucket pours the child's number; cakes moved by the child.
- **The parents' simulation** (decided 11 December 2026, PRs 215 to 219, [frame](frame.md#simulation)): parents
  choose a child, and the game plays its days by itself, the child's part included, on a copy of the child. A
  simulated child (five kinds, typical children's mistakes, a learning curve) answers through the stage's
  `answer`; every station's `play` takes `sim` and `day`. Three speeds: as in the game, fast, or report only
  (the quiet stage, a day in a moment). After each day: how it went, and "Simulate the next day". The report
  in the parents' area shows the skills over the days and every answer. `node tools/simulate.mjs --play` plays
  real days for ages 3 to 6. The pages with pictures (the game page with `?sim=`, the tab and the report) have
  not been looked at in a browser yet.
- **No word cards** (PR 90): the child answers by taps and picture cards.
- **Texts for children** (PR 92): every station's texts reworded where it helps; no limit on words per sentence.
- **The camera** (PR 91): scenes can ride to a closer view; the signpost is seen from behind, the meadow in front.
- **Devices** (PRs 93, 94, 96): late voices and automatic captions on Android, a note for in-app browsers,
  Safari and home-screen hints on iPhone and iPad, "This device" in the parents' area, and the scene at full
  size when an iPhone is held upright ([frame](frame.md#what-a-device-needs)).

## Next

1. **Piko as teacher** ([concept](concept.md#who-says-what-piko-the-guest-and-the-player)), in small PRs:
   the list of every question and the shared reaction logic are done; the pond, the crossroads with the meadow, the picnic, the brook and the playground (slide, ice-cream van, frog pond, seesaw and sandpit) are done; next station by station,
   each with a report first (crossroads with meadow, picnic, brook, playground, home): every question as a practical
   problem with a visible ending, the guest noticing and naming its mistake, Piko's remaining claims moved to the
   guest, and the scripts' `ctx.agreed` checks removed; then the treehouse with the guest; then docs, tests and
   device checks.
2. **Nepali** (step 8 of the [road to Version 1](concept.md#the-road-to-version-1)).
3. **A test with 3 to 5 children** (step 9), then corrections.
4. **A look at the simulation in a browser:** the game page with `?sim=<id>` (the simulated child tapping its
   choice, the sign, the card after the day), and the child's tab Simulate with the report.
5. **Checks on real devices:** the device work has passed the tests but has not been tried on a real Android
   phone, iPhone or iPad.

## How the work is done

- **Plan first.** Before a station or a new activity is built, its plan goes into
  [station plans](station-plans.md): skills, every question with an EN and a DE example, levels, and what is
  removed or new compared with Eulentour. Wait for the person's yes, then build in small pull requests (one
  activity each) and follow each until it is merged. Afterwards add a "Built" note to the plan and a row to
  [stations](stations.md#built-so-far).
- **The rules** are in the [concept](concept.md) and the project instructions: mistakes are allowed and every
  answer plays out without a verdict and ends with the correct solution seen and said; story first; every question
  a practical problem; Piko asks and leads, the guest makes the wrong claims; small numbers;
  several wordings per question; German taken from Eulentour's `saetze.js`, never translated one to one; tap or
  drag with magnetic targets; the player's character only asks or says the child's answer (a doubt included),
  and takes its turn when things are fetched; counting by hand (a tap makes the next thing blink while a friend
  counts, after a while without a tap the friend counts alone; Piko is the one who counts along).
- **A station** lives in `src/stations/<id>/`: `index.js` maps activities to scripts, each script has its own
  lines (`*-lines/{en,de}.js`) and phrasings (`*-phrasings/{en,de}.js` with `TERMS` overrides). Activities and
  their event orders are in `content/model/activities.js`, ranges in `content/model/stations.js`, shared
  question wordings in `content/lang/*`. See [stations](stations.md) and [stage](stage.md).
- **Things to know**
  - `fill()` does not resolve `{a|b}`; lines said through the stage directly need `fillLine(ctx, text)`, and
    lists of lines need `ctx.pick`.
  - A visit plays only as many events as its state model allows (`most`, five or six) and skips some at random,
    so a long order rarely reaches its end: give the activity a second, shorter order.
  - Question specs whose mode is set in `prepare` must return a stub before it and `null` after if they don't
    fit. Feed answers are scored by the spec's `check()` and, where the result does not fit, checked after `ctx.lookTogether()`.
  - `ctx.stage.where(id)` is undefined when the thing is not on the stage, on the real stage as on the fake one;
    the fake stage takes the backdrop's `seats`, so a character without a seat fails in the tests too.
  - Add every new script to `test/thorough.test.mjs`; run `node tools/offline-files.mjs` after adding files.
  - A station's `stage.answer` call that is not a question to the child (a repair, a choice in the story) gives the
    simulated child no solution: it then chooses as it likes. Pass `check` or `correct` where a fitting choice
    matters for the story.
- **Checks:** `npm test` and `npm run check` (model validation: sentences in a row per age group, terms, at
  least two wordings each) must pass. Say in every PR whether the visuals were looked at in a browser.

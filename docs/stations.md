# Stations: how a visit is played

A visit puts three things together:

1. **The plan** from the controller (`src/core/controller.js`): activity, setup (how many ducks, how much bread, a guest or not), the questions the child should get, and the limit.
2. **The state model** of the activity (`content/model/states/`): which events can come in which order. The visit walks one path through it.
3. **The station script** (`src/stations/<station>/<activity>.js`): how each event looks and sounds.

`src/play/visit.js` runs it. At each event it asks the script to show the situation, asks the controller which question (if any) goes to the child, and otherwise hands a fitting question to the group. Who asks, who claims and who shows comes from the rotating cast (`src/core/cast.js`): nobody leads, Piko is one friend among others, and the player's character asks group questions too. It never answers one: that would be answering for the child.

## The script of an activity

```js
export default {
  activity: 'feed-ducks',
  words: {                               // per language, from lines.js
    en: { things: 'ducks', singular: { ducks: '1 duck' }, figure: 'the ducks' },
    de: { things: 'Enten', singular: { Enten: 'eine Ente' }, figure: { nom: 'die Enten', acc: 'die Enten', dat: 'den Enten' } },
  },
  phrasings: { en: { 'N11:recognize': { little: [...], middle: [...], big: [...], school: [...] } }, de: { ... } },
                                         // optional: the station's own wording of a question (see below)
  unstaged: { 'N15:apply': 'why not' },  // question types the activity lists but the script cannot stage
  begin(ctx), end(ctx),                  // arriving and leaving
  leaveOut(ctx, event),                  // optional: an event this child does not get (ducks land only from five)
  events: {
    'feed-ducks.how-many': {
      show(ctx),                         // the situation appears; returns the facts (all chance is drawn here)
      prepare(ctx, type),                // optional: after the question is chosen, before it is asked
      questions: { 'N6:recognize': (ctx) => spec | null },   // null: does not fit this situation
      reveal(ctx, result),               // afterwards somebody shows how it is; never judges
      next(ctx, options),                // optional: which way the state model goes on
    },
  },
};
```

A question spec says what the child does and what fits:

| Field | Meaning |
| --- | --- |
| `vars` | values for the phrasing's placeholders: `n`, `m`, `k`, `place`, `hideout`, `figure` |
| `answer` | `{ kind, ... }`: `number` (three cards, `dots` for dot pictures), `words`, `yesno` (thumbs), `side` (tap a bay), `pick` (tap a thing), `anywhere` (a tap anywhere on the scene), `tapEach` (tap each once, the asker counts along), `putOut` (tap the supply, or move a piece from the supply `from` to `to`, then done), `split` (move things between two areas by tap or drag, then done), `feed` (pieces that are all alike go to those who still wait: drag a piece, tap a piece and then a destination, or just tap a destination; only those still waiting are destinations and glow). Moving always works by tap and by drag, onto magnetic destinations ([the stage](stage.md)) |
| `correct` or `check(value)` | what fits |
| `say(value)` | how a friend says the answer when the question goes to the group |
| `claim` | what the claimant says in their own words before a check question is asked ("I think that is enough."). Every check question has one: the runner lets the claimant say it first (after `before()`), then somebody else asks. In a question among the friends a claim needs two friends besides the player's character: one claims, the other answers, the player's character or a third friend asks |
| `who` | the role who did what the question is about (who put out the bread); that role does not ask the question, so nobody names themselves |
| `pointAt(value)` | what the one who says the answer points at while saying it (the child's choice, or the right one in a group question) |
| `before()` | what happens between the question and the answer; with a `claim`, before the claim is said |

**Question wording that fits the scene.** The shared phrasings (`content/model/phrasings.js`) are written for any station. Where they describe another scene (friends arriving, things pushed under a cloth, a card that closes), the station gives the question its own wording in `phrasings.js`, for every language and age group. The same rules hold as for the shared ones, except that a station may declare other terms for a question it asks more simply (`TERMS`; `checkOwnPhrasings` in `content/model/index.js`, tested in `test/pond-wording.test.mjs`). The pond does this for fourteen question types, including ducks landing and flying away, told as it happens at the pond rather than as a sum. When one scene asks a question type in other words than another scene of the same script, the script adds `eventPhrasings: { eventId: { en, de } }` (the slide: "Who is first?" and, after the line moved up, "Which place are you in now?"); those are checked the same way, with their own terms.

**The story around the questions** ([concept](concept.md#the-story-comes-first)). A station's lines (`lines.js` at the pond) hold the conversation around the maths: arriving, the ducks swimming over, why we count, chat while watching, enjoying the feeding, saying goodbye. A line may be a list (one is picked) or a table by age group; a conversation is a list of turns (`a` the one who brought the bread, `b` another friend, `p` the player's character, which only asks). Every question gets a lead-in that gives its reason (tested in `test/visit.test.mjs`).

**After the child's answer** (`react` in `src/play/visit.js`, [concept](concept.md#every-answer-counts-mistakes-are-allowed)): the player's character says the answer with the spec's `say(value)`, pointing at `pointAt(value)`. If it fits, a friend says "I think so too." and `ctx.agreed` is set: the reveal adds nothing. If not, somebody says "Let's check." and `ctx.checker` is the one who checks: the reveal uses `ctx.shower()` for whoever shows how it is. A reveal acts on the answer where the scene allows it: at the pond, the number of pieces the child says we need goes on the board, and feeding then shows how it fits.

**Who says what.** The player's character only asks, or says "Let's check." to an answer somebody else gave (`content/lang/talk.js`); anything else it says comes from the child's own interaction ([concept](concept.md)). So `ctx.friend()` and `ctx.anyone()` never pick it: showing and counting are done by the other friends. Bringing is different: `ctx.brings(item)` rotates through everybody present, the player's character too (`whoBrings` in `src/core/cast.js`, remembered in the memory entry `brought`). When the player's character brought something, a friend says so and it only asks.

**Somebody passing by.** `ctx.join(role, character)` brings a character into the scene for a while (the crossroads' visitor, on the backdrop's `visitor` seat); they talk, show and count like the other friends and are counted. `ctx.leave(role)` lets them go. `src/stations/story.js` has the helpers for story lines (lines by age group, conversations with slots, number cards) that new stations share.

**Counting by hand** ([concept](concept.md#what-stays)). `ctx.count(role, ids)` is the one way to count. After the child's own answer did not fit, the child counts along: the answer kind `countAlong` (`src/stage/script-stage.js`) takes every tap anywhere as the next thing, which lights up while `role` says the number; without taps for 20 seconds `role` counts alone. "Count them" questions (N4:do, N21:do) use `countAlong` too.

**Only the child is asked.** A question spec with `childOnly: true` is never asked as a group question, because "you" in it is the child (the picnic's "How many are on your plate?", "Who has more, you or the bear?").

**Before a station is built** its plan is agreed: skills, every question with an English and a German example, its levels, and what is removed or new compared with Eulentour ([station plans](station-plans.md)).

**Languages.** Everything a script says comes from its `lines.js`, one table per language with the same keys ([languages](languages.md)). The German lines come from Eulentour wherever it has them. A new station brings its lines in English and German.

The tests (`test/visit.test.mjs`) play many visits with a fake stage and check that every event has a scene, every question type is staged or explained, the limit holds, answers are recorded, and the talk is shared fairly.

## The stage

Scripts draw in their own frame of 1600 × 900 script units and only use the methods in `STAGE_API` (`src/stage/script-stage.js`); `test/helpers/fake-stage.mjs` has exactly the same ones. `ScriptStage` maps that narrow API onto the real stage (`src/stage/stage.js`, see [the stage](stage.md)): it converts script units to the stage grid with the station's `toStage` and one uniform scale, and turns each `answer` spec into the stage's inputs (cards, words, thumbs, taps). Each station's `scene.js` holds its places in script units and its `toStage`.

## Playing a station

`src/stations/<station>/index.js` exports `play({ root, child, model, plan, speed, mute })`. It builds the stage in `root`, picks a guest, plays the visit from the controller's `plan`, and resolves to `{ state, brought }`: the child's new state, and who brought what lately. The caller remembers the visit and saves both. The frame does this (`src/frame/game.js`, [the frame](frame.md)); a new station is registered in `src/stations/index.js`.

## Built so far

| Station | Activity | Events staged |
| --- | --- | --- |
| Crossroads | Who comes along? | all 5, kept simple (agreed 8 December 2026, [station plans](station-plans.md)): how many we are; somebody passing by joins (one more, add to); somebody counts us and may forget themselves (count each once); which way is left or right (the friends turn round to look the child's way); the visitor goes on (how many will we be, how many are left, one fewer). Everybody present is counted, two to four. The day begins here: the frame plans the crossroads first each day (`stationsNow` in `src/stations/index.js`), and everybody stays at the signpost for the first choice of the day |
| Crossroads | The signpost (between visits, no questions) | the child and a friend (Piko or the guest of the day) choose the next place in turn; the child taps a sign and the player's character says it; a friend says their wish, or lets the child choose between two equally good places; a long silence and Piko rests until a tap. `src/stations/crossroads/signpost.js`, played by the frame after every visit |
| Picnic | Sharing the snack | all 5, kept small (agreed 8 December 2026, [station plans](station-plans.md)): the snack on the tray (how many; with a full tray only: count to twenty, about how many); sharing (the child shares out onto the plates by tap or drag, or a friend shares out one round at a time and asks how many are left over); somebody gives the child one more (how many then?); comparing plates (how many on your plate, who has more, do we all have the same number); a friend spreads out their pieces (is it more now?). Everybody gets at most three when sharing; what is more goes back into the box. The child's sharing is never wrong: the friends sort it out until everybody has the same |
| Picnic | Pouring the juice | all 5, kept small (agreed 8 December 2026, [station plans](station-plans.md)): one cup for each of us (how many cups; as many come out as the child says, then one more or back into the basket); a friend pours and one cup gets more (in which cup is more juice; cups alike up to age 4, a tall and a wide cup from 5), then it is poured fair; a friend pours their juice into the wide cup (how high will it be: lower, as high, higher); the same juice in a tall and a wide cup (a friend says higher is more: is that right?); the rest for later (the bottle or a cup; the chosen one is tried). The friends pour; the child answers and taps a cup. Pouring over and the tall and wide cup from age 4 |
| Brook | Mending the railing | all 4, kept small (agreed 8 December 2026, [station plans](station-plans.md)): the slats in the box are mixed up (same colours together, onto the cloths); the railing has gaps (after the plan, the plan stops and the row goes on, one gap without a plan, one swapped slat, no red ones left so other colours); which part comes again and again; which slat wobbles, counted from the first. The child puts every slat in by tap or drag; a slat that does not fit stays until somebody compares and swaps it. Reached by the playground sign until the playground is built |
| Brook | Mending the floor | all 4, kept small (agreed 8 December 2026, [station plans](station-plans.md)): which board reaches across both beams (the chosen one is tried); one board is this wide, how many fit into the hole (that many come, the child lays them in, a hole is left or boards go back); up to the hole there were some boards, how many with the new ones (a friend counts on); on the mended bridge, go to the fourth board. The hole is two or three boards wide, later up to five |
| Playground | Queueing at the slide | all 7, kept small (agreed 8 December 2026, [station plans](station-plans.md)): children of the playground wait at the ladder (who is first); they stand far apart and move closer (more, fewer or the same number); more come (how many now), some go home (how many still wait); the friends join: somebody makes room (stand in the third place, between the fox and the hedgehog; the child taps a place and the child's character goes there) or a friend says their place; who stands in front of you or behind you; the line moves up (which place are you in now). After "Let's check." somebody counts from the ladder. In the end everybody slides |
| Playground | At the ice-cream van | all 5, kept small (agreed 8 December 2026, [station plans](station-plans.md)): we queue at the van (who is last, how many are in front of us); at the front the seller's chain of rings is broken (which ring comes next, short or long pattern; which ring goes into the gap; which ring is swapped), and whoever mends it gets ice cream; everybody picks a flavour; are there enough cones; share the scoops fairly or say how many each gets; on the bench, how many more scoops you have. A ring the child picks is hung in until somebody says the pattern and swaps it; scoops stay where the child puts them until a friend passes one over |
| Playground | Helping the little frog home | all 10, kept small (agreed 8 December 2026, [station plans](station-plans.md)): Pip, a very small frog, hops along lily pads with numbers (0 to 5, or 0 to 10) to his mum: a friend counts the pads and sometimes skips one (did they count right?); one pad further each time (where now?); where is the four; which pad is he on; which number is under the leaf; a number bigger than three; hop two pads forward or back (where will he land?); how many hops to the fly; how many hops are still missing to get home. Pip hops to the pad the child taps, or as many hops as the child says, until somebody reads the pad or counts the hops. At home Pip and his mum dive: "Three, two, one! Splash!" |
| Playground | At the seesaw and in the sandpit | all 5, kept small (agreed 8 December 2026, [station plans](station-plans.md)): which side of the seesaw will go down; who is heavier, or the guest says "I am heavier than you"; Piko sits on the light side and it seesaws; at the measuring stick, does the head reach the line; in the sandpit, which bucket fills the mould faster, how often must the small one still pour, how often does it fit into the big one; share the sand cakes. The seesaw tips to the heavier side whatever was said; the bucket the child picks fills the mould and a friend counts each pour; cakes stay where the child puts them until a friend pushes one across |
| Home | The staircase to the loft bed | all 4, kept small (agreed 8 December 2026, [station plans](station-plans.md)): the staircase of soft block towers has fallen apart (stand the steps up from small to big, by tap or drag; which step goes here); a friend says one step is higher than another (is that right); the top step wobbles and blocks roll under the bed (it needs one more than the step before, how many is that; it needs n and has m, how many are missing; as many go on as the child says, then somebody counts it against the step before); how many steps up to the bed. Steps in the wrong order stand until somebody climbs up and finds one too high. In the end everybody climbs up into the bed |
| Pond | Feeding the ducks | all 4, kept simple (decided 8 December 2026): how many ducks (and counting each once); bread (how many pieces do we need, the child puts it out, feeds the ducks and fetches more from the bag); diving (how many dived, how many are under the water, how many in all, more on top or under, claims); ducks landing or flying away (from five; left out for younger children). The order follows the story: diving only after the feeding, flying away only when fed. Ages 3 and 4 only get "how many dived" of the diving questions |
| Pond | Over the ditch | all 5, kept small (agreed 9 December 2026, [station plans](station-plans.md)): the path ends at a ditch, flowers bloom over there (where are more, where are fewer; somebody says there are more here); the boards are carried to the meadow in turns; two boards pushed to the stick (by tap or drag), which one is longer; somebody lays them in a row by length, sometimes with two swapped (is the row right); somebody says this board reaches across (it is tried; a short one slips into the water and is fished out); everybody walks over the board and leaves wet footprints (how many steps was that; somebody counts and sometimes skips one). A second friend needs another number of steps |
| Treehouse | Tidying the treehouse | all 3, kept small (agreed 9 December 2026, [station plans](station-plans.md)): a secret station, only by Piko's invitation at the end of a day the child ended at home; Piko and the player's character climb the ladder; balls, cards and beads into their boxes (put everything away by tap or drag, what goes in this box, which box does this go into); the boxes onto the shelf, the last one under the nest or between the other two; the balls into the track (3, 5 or 10 places), how many are missing, and the player's character finds them under the nest. A thing in the wrong box stays until Piko says why it goes elsewhere and moves it; a box stands where the child put it until Piko moves it |

# The controller

How PikoPlay decides, from the [data model](model.md), which activity comes next, what is set up there, which question the child gets and how it sounds. The code is `src/core/controller.js`; who speaks by role is `src/core/cast.js`. Both are pure: everything comes in as arguments, nothing is written, randomness comes from outside.

## The child

The child is a small object `{ age, anchors, knowledge, countsTo }`, plus the world's memory:

| Input | From | For |
| --- | --- | --- |
| age | profile, set by parents | first assumption of what the child knows; age group of phrasings; start of the anchor probe |
| countsTo | profile, optional hint by parents | only the start of the anchor probe |
| anchors | `{ count: { low, high }, 'number-words': … }` | corrects the assumption from age, both ways |
| knowledge | `{ 'N6-5': [{ ok: 1, p: 'recognize', day: '2026-12-08' }, …] }`, the latest eight answers per skill, with marks `two`, `slow`, `fixed`, `rushed` where they apply | what the child knows securely, what it practises, what is shaky; which perspective is next |
| memory | `{ today, last, visits, knobs }` | variety and believable knobs |

## Status of a skill

| Status | When |
| --- | --- |
| new | no answer yet |
| secure | of the latest four answers at least three correct, on at least two days, **from at least two perspectives, one of them predict, check or apply**. If at least half of them had only two possible answers, four of five. Slow correct answers do not count. |
| shaky | the latest two real mistakes in a row: rushed taps (faster than half the child's own pace) and self-corrected answers are not real mistakes |
| practising | everything else |

The bold part is new in PikoPlay. The review found that in Eulentour three correct "do" answers on two days made a skill secure; the five perspectives only decided the order of questions. A correct answer is not yet understanding.

## Five steps

1. **known**: what the child can do. Core skills at least two years below its age (if their requirements are too); then the anchor probe adds known steps and removes unknown ones with everything built on them; then the knowledge state adds secure skills and removes shaky ones. Each source is stronger than the one before.
2. **goals**: open skills (not known, all requirements known). Practising first, then new ones (youngest first, at most one year above the age), shaky ones last. Plus one anchor question per ladder whose border is not found, starting near the age.
3. **rankActivities**: the activities where most goals can come up; anchor questions weigh 10, goals by rank. Avoids stations already visited today and the activity last played there.
4. **chooseSetup**: the target range comes from the first goal the activity can ask. Learning knobs take values inside that range, and the state tree decides which values make most goals possible. Memory knobs keep their value for a week.
5. **chooseQuestion** and **phrase**: in each situation, an anchor question first, then the goals in order, none twice. There is no fixed number per visit (decided 9 December 2026): every scene asks one question at most, and the situation changes before the next. `phrase` picks a phrasing of the child's age group (not the one said last), who asks (Piko, or the guest when the question is about what Piko did) and who claims (the guest; nobody without a guest).

`plan` runs steps 1 to 4 and returns `{ station, activity, setup, range, anchorQuestions, questions, most, group }`, plus `task` for an activity with a main task. `rememberVisit` updates the memory afterwards.

## Main tasks

For an activity with a main task (`content/model/main-tasks.js`), `src/core/main-task.js` plans the ladder and `plan` returns it as `p.task`: `{ type, range, start, view, levels, up }`.

- **Start level:** in the first visit the entry level of the age (3: counting together; 4 and 5: saying the number; from 6: the main task). After that, one level above the level the latest visit was solved on, at most the main task. Solving once without help is enough to climb; "secure" is still computed in the background.
- **Going down** happens only within a visit, as help: `below(task, level)` gives the next level after a solution did not fit. The lowest level always ends solved.
- **View:** about every second visit that starts on the main task, the guest tries it first and the child checks (`view: 'check'`).
- **Range:** the stored range, or the start range of the age; one step up for every range in which the main task is secure, up to the top of the age. Two visits in a row solved on level 2 or lower take it one step back.
- **Levels up:** variants such as the diving ducks, from an age and once the main task is secure up to a range.

After the visit, `recordTaskVisit(state, p.task, solvedAt)` stores the ladder per task type, so the next activity of the same type (pasture, mats, cones …) starts where this one left off.

## Recording answers

Stations report the model question they asked: `recordAnswer(model, state, { question, correct, day, slow, fixed, rushed, level })`. It updates `knowledge` and, for anchor questions, `anchors`. On a ladder, `level` is stored with the answer (`lv`); an answer after going down is recorded for the question of its level, so it never counts for the main task. There are no old keys and nothing is guessed from the spoken sentence, so a "fewer" answer can never count for "more".

## The cast

Who speaks follows from the role, not from a share of talk (decided 9 December 2026, [concept](concept.md#who-says-what-piko-the-guest-and-the-player)). `cast.js` names the roles and keeps bringing fair:

- `TEACHER` (Piko) and `PARTNER` (the guest).
- `whoAsks(askers, { notAsking })`: Piko asks the child, unless the question is about what she did; then the guest.
- `whoClaims(claimants)`: the guest, or nobody. Piko never makes a claim for the child to check (`figures.js`: `check.claims` is `['guest']`).
- `groupQuestion(present)`: a question that is not the child's. The player's character or a friend asks, by chance, and a friend answers; never the player's character.
- `whoBrings(present, item, brought)`: bringing things rotates through everybody present, the player's character too; never the same character twice in a row, and over time everybody brings the same amount. A visit calls it through `ctx.brings(item)` (`src/play/visit.js`). It uses `pickSpeaker(candidates, counts)`, whoever has the lowest count, which is no longer used for who speaks.

How a visit uses the roles after an answer is in [stations](stations.md#after-the-childs-answer).

## Simulation

`node tools/simulate.mjs` lets simulated children of 3 to 6 play the built activities for 20 days through the controller. It checks the rules: children get questions, skills become secure, the anchor probe finds its border, and a child that only guesses becomes secure far less often than one that knows. `node tools/simulate.mjs --play` plays real days instead, through every station's script, as a parent's [simulation](frame.md#simulation) does. A simulated child is an assumption, not a measurement; whether real children learn is shown by a test with real children before Version 1.

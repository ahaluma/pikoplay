# The data model

How PikoPlay describes its world, its maths and its questions as data. Everything lives in `content/model/`; `content/model/index.js` builds lookup tables and validates it (`npm run check`). How the game chooses from it is described in [The controller](controller.md).

The model was taken over from Eulentour (`inhalt/modell/`) and translated to English. Only what is built is in it: the skill and question catalogue is complete, stations and activities arrive one by one with their pull requests.

## Overview

```
Station ── setup (with knobs) ── activity ── events
                                               │
          state ──► situation ──► event ──► new state
                                    ▲
             question = skill + perspective
             which one: knowledge state · how it sounds: age

world's memory ──► direction of growth
child's knowledge ──► depth of growth
```

- **One cycle.** State → situation → event → new state. A question and an answer are events like any other, whoever asks or answers.
- **Controlled growth.** *Limit*: an activity has few events (five or six on one path), and each asks one question at most; there is no fixed number of questions to the child (decided 9 December 2026). *Merge*: after an answer the activity goes on at a fixed point, whatever the answer was. *Forget*: the memory keeps only a few chosen things.

## Files

| File | Content |
| --- | --- |
| `skills.js` | 91 skills |
| `families.js` | 57 families, each in a domain (number, pattern, space, measure) |
| `questions.js` | 218 question types: answer form and the scene a question needs |
| `phrasings.js` | phrasings per question type and age group |
| `perspectives.js` | perspectives, age groups, domains, answer forms |
| `terms.js` | words a child must understand for a question |
| `figures.js` | who may ask the child, who makes claims, who asks the group |
| `stations.js` | built stations with setup and knobs |
| `activities.js` | built activities with their events |
| `states/` | state models of the activities |
| `memory.js` | what the world remembers and when it forgets |
| `anchors.js` | anchor ladders for placement |
| `main-tasks.js` | the ladder of each main task: levels down, entry by age, ranges, levels up |
| `index.js` | `buildModel`, `validateModel`, `phrasingsFor`, `allRequired`, `checkSentence` |

## Skills

```js
{ id: 'N8-fewer-5', name: 'Spot fewer up to 5', family: 'N8', range: 5, type: 'concept', age: 5,
  perspectives: ['do', 'recognize', 'predict', 'check'], requires: ['N8-fewer-3', 'N1-fewer', 'N6-5'], core: true }
```

- **A skill is the smallest thing** a child can or cannot do yet. "Count up to 5" and "count up to 10" are two skills; "spot more" and "spot fewer" are two skills, because a child can do one and not yet the other.
- **Ids:** a letter for the domain (`N` number, `P` pattern, `S` space, `M` measure, `G` first grade), the family number, a part (`more`, `fewer`, `same`) and the number range where there is one. Ids never change once released.
- **Requirements** form a network, not a tree; the check rules out circles.
- **Every skill can become secure:** it has at least two perspectives, one of them deep (predict, check or apply). A concept has at least three.

## Questions

A question is exactly one skill in exactly one perspective; its id is `skill:perspective`, for example `N8-fewer-5:recognize`. A harder question (another number range) is another question.

Questions are built from **question types** (`questions.js`): the family with its part and the perspective, the same for every number range (`N8-fewer:recognize`). The type gives the answer form (`act`, `pick3`, `pick2`, `yesno`) and the scene the station must show.

### Phrasings

How a question sounds depends on the child's age group: `little` (under 4), `middle` (4), `big` (5), `school` (6 and up). Each group has at least two equally hard phrasings for variety; a missing group falls back (little → middle, big → middle, school → big).

- **Equally hard** means the same terms (`terms.js`). The check compares the terms of every phrasing with those of the type.
- **Sentence rules:** at most 3 or 4 sentences; no limit on words per sentence (decided 9 December 2026: clarity comes first, though a short sentence is still better than a long one that says the same); no question tag, no negative question, no interjection or verdict, no quotation marks, and no words on how to operate the game (tap, drag, button…): handling is shown, never said.
- **Placeholders:** `{things}`, `{figure}`, `{who}`, `{n}`, `{m}`, `{k}`, `{place}`, `{hideout}`. A check phrasing always names `{who}`, the one who makes the claim.
- **Other languages** have their own phrasings with the same keys and the same rules, written in the language ([languages](languages.md)).
- **A station may use its own wording** for a question whose shared phrasings describe another scene ([stations](stations.md)). It follows the same rules: every age group, at least two each, the same terms. Where a station asks more simply on purpose, it declares the other terms (`TERMS` in its `phrasings.js`; the pond asks "How many dived?" instead of "Which card shows as many?"), and all its wordings of that question must then share those.
- **Only what can be asked needs phrasings.** Every question a built event or an anchor ladder can ask must have them; the others get theirs with the station that asks them (the check lists the gaps as notes).

### Who asks

Who speaks follows from the role ([concept](concept.md#who-says-what-piko-the-guest-and-the-player), [controller](controller.md#the-cast)). Piko or the guest may ask the child (`figures.js`); Piko asks wherever she may, and the guest asks when the question is about what Piko did. Only the guest makes a claim for the child to check: Piko never claims anything wrong. Questions that are not the child's go to the group: then the player's character may ask too, and somebody else answers.

## Stations, setup and knobs

```js
{ id: 'pond', name: 'Pond', kind: 'place',
  setup: { id: 'pond', knobs: [
    { id: 'range', values: [3, 5, 10, 20], learning: true },
    { id: 'guests', from: 1, to: 1, memory: true },
    { id: 'ducks', from: 2, to: 20, learning: true, memory: true },
    { id: 'bread', from: 1, to: 10, learning: true } ],
  activities: ['feed-ducks'] } }
```

- The station gives the range of every knob (`from`/`to` or `values`).
- `learning: true`: the knowledge state sets the knob so that fitting questions become possible, with the smallest amount that still fits (small numbers first, [concept](concept.md)). A skill with a range uses that range; a skill without one uses 3, except skills marked `large` (counting to 20, estimating).
- `memory: true`: the world's memory keeps it believable; it does not jump from day to day.

## Activities and events

An activity is a sequence of events in a setup, with occasions (what it is about, for the model; what the friends actually say on arrival is the station's own conversation), orders, a sentence and a tip for parents, free parts and an end. An event lists in `questions` the model questions its situation allows, already resolved by number range.

**Merge:** after an answer the activity continues at the next position of its order. A follow-up (`followUp` → an event with `followUpOnly`) has no follow-up of its own, so it always leads back to the same point.

## State models

A state model (`states/`) describes what *is* in an activity and how events change it. Activities with fixed orders use the building block `sequence()`: each file only describes the activity's **world** (`{ ducks, bread }`), when an event is possible (`when`), what it changes (`then`) and which number a question is about (`number`, `numberOf`).

`src/core/state-tree.js` computes from it:

- `situation(model, sm, state)`: the possible events and the questions they allow, already in the fitting number range. So the situation decides which skills can show.
- `tree(model, sm, start)`: walks every path and merges equal states (`key`).
- `checkTree`, `checkStateModels`: no dead end, no circle, every path ends, never more questions than allowed, every event occurs, every named question can be asked in some situation.

## Memory

A few entries, each with a purpose (`direction`, `believable`, `pattern`, `variety`) and a rule to **forget**: `{ keep: n }`, `{ days: n }` or `'never'`. Memory for later features comes with them; `greetings` holds each character's greeting pattern (`src/core/greeting-pattern.js`).

## Anchor ladders

| Ladder | Steps |
| --- | --- |
| `count` | find how many up to 3, 5, 10 |
| `number-words` | number words up to 3, 5, 10; count to 20 |

`src/core/anchor-probe.js` keeps for each ladder only `{ low, high }`: the highest known and the lowest unknown step. The controller starts near the child's age and moves one step up or down; with three or four steps, at most three questions are needed.

## Main tasks

Decided on 10 December 2026 (`plans/hauptaufgabe-stufen-konzept.md`). An activity with a main task is a ladder. On top is the whole practical problem, which needs several skills together (feeding the ducks: put out enough bread for every duck). Below it are the levels down, each one skill on its own. The lowest level is not scored and always ends solved, so every visit ends with the problem solved. Above the main task are larger ranges and variants such as the diving ducks.

| Field | Meaning |
| --- | --- |
| `type` | the task type; the child's state is kept per type (`state.tasks[type]`), so "known" holds across places |
| `main` | `apply` (the child does it) and `check` (the guest does it first, about every second visit) |
| `down` | levels 1, 2, 3 … with their question type (or `null`), the guest's hint, and `always` for the lowest |
| `entry`, `start`, `top` | by age: the first level, the first range, the highest range |
| `up` | variants from an age, once the main task is secure up to a range: another activity (`activity`, the diving ducks), or a later event of the same activity (`event`, the animals coming and going at the pasture), which the station's `leaveOut` drops until then |
| `played` | the station's script plays the ladder; until then the controller only plans it |

`npm run check` makes sure that every level down lies below the main task in the net of requirements, that only the lowest always ends solved, and that nobody starts on it.

## From Eulentour to PikoPlay

| Eulentour | PikoPlay |
| --- | --- |
| Fähigkeit `Z8-weniger-5`, Familie `Z8` | skill `N8-fewer-5`, family `N8` |
| Perspektive Ma, Er, Vo, Pr, An | perspective `do`, `recognize`, `predict`, `check`, `apply` |
| Frage `Z8-weniger-5·Er` | question `N8-fewer-5:recognize` |
| 338 questions, each with its own scene | 218 question types, questions built from them |
| `frueher` (old learning steps) | gone: stations report model questions |
| Stellschraube | knob |
| Vorhaben, Ereignis | activity, event |
| Gedächtnis der Welt | memory |
| Eule fragt, Eule behauptet | Piko asks, the guest claims (by role) |

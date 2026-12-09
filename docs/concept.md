# PikoPlay – Concept for Version 1

PikoPlay is the clean rebuild of the preschool maths game that grew up as *Eulentour Vorschule* (repository `ahaluma/eulentour-vs`, state of 6 December 2026). Most ideas and a lot of code come from there. This document says what PikoPlay is, what stays, what changes, and how we get to Version 1.

Where this document and the code disagree, the code wins and this document is fixed.

## In one sentence

PikoPlay is a maths game for children aged 3 to 6: the child walks through a small world as its own character, together with friends, meets everyday situations and does maths along the way, without it ever feeling like a test.

## Project language

The project language is **English**: code, identifiers, comments, documentation, commit messages and pull requests. Developers anywhere in the world should be able to read and extend it. The game itself is built in English first. German comes now, pulled forward on request (8 December 2026); Nepali follows later. Other languages only touch what is spoken or written, never the logic, and are written in the language rather than translated word for word ([languages](languages.md)).

**German texts come from Eulentour.** For every station, not only the pond, the German texts are imported from `eulentour-vs` as far as they exist there (phrasings, lines, names, parents' texts). Only what Eulentour does not have is written new, directly in German. One-to-one translations from English never carry the same meaning and cultural feel (decided 8 December 2026).

## What is different from Eulentour

1. **A group of friends instead of a leading owl.** The owl is called **Piko**. She is one friend among others, not the teacher. Who brings things, who asks, who makes a mistake and who checks rotates. The player's own character also asks questions on its own.
2. **The code does what the model promises.** The gaps the review found are not carried over (see below).
3. **One way to build a station.** One station format, no leftovers from the first prototype.

## Who it is for

- **Children aged 3 to 6.** Children who are further along get first-grade content. Age is only the starting point.
- **Parents** set up to six children per device, set the play time, see in the parents' view what their child can do and get ideas for everyday life.
- **Parents can play it themselves** (decided 8 December 2026): for an age they choose, every question that age can get comes up once, with no play time, and nothing counts for any child. Afterwards they get a report built like a child's learning report, with every question, their answer and whether it fitted ([the frame](frame.md#playing-it-yourself)).

## What stays

- **Voluntary.** No points and no rewards for correct answers, no praise as a verdict, no tricks that keep a child at the screen. The stars on the chalkboards in the treehouse and the bedroom stay: they belong to games played against each other and have nothing to do with learning.
- **A natural end.** The child can go home at any time. When the play time is over, the group gets tired.
- **Maths lives in everyday life.** Picnic, pond, playground, home, brook. Maths is never a separate game, it is what the situation needs anyway. When a number changes, you see why.
- **Do, answer, watch.** Doing nothing is never a mistake. There is no "Do you want to join?".
- **Five perspectives** on every skill: do, recognize, predict, check, apply.
- **No arithmetic symbols** in preschool.
- **Everything is spoken.** Children do not read: the picture explains the situation, speech carries the request. Handling is shown by gaze, a pointing hand and a glow; the maths question is said.
- **Tap help:** golden rings, glowing things, after a pause the pointing hand.
- **Moving things: tap or drag, always both.** Wherever a child moves a thing from one place to another (bread from the bag to the board), both ways work and count the same. *Tap:* tap the thing, then tap the destination (with only one thing, tapping the destination is enough; with only one destination, tapping the thing is enough). *Drag:* put a finger on the thing and move it there. Destinations are **magnetic** with a big radius (about 110 screen pixels beyond their edge): a thing that comes near is pulled in, the destination's ring lights up, and letting go there lands it; a tap that near counts as a tap on the destination. Let go far from any destination, the thing slides back, which is never a mistake. Every station follows this rule (decided 8 December 2026).
- **Counting by hand: every tap is the next one** (decided 8 December 2026, a rule for every counting task). When the child counts, nothing has to be hit: every tap anywhere on the screen lights up the next thing and a friend says the next number. The child sets the pace; hitting small things is fine motor skill, not maths, and frustrates. This holds for "count them" questions and for checking: after an answer that does not fit, the child counts along ("You count them, I will count along."), and only when nothing is tapped for a while does the friend count alone. What is still learned is that every number word belongs to exactly one thing, and that the last number says how many.
- **Patterns to discover:** the changing greetings and the baby frog with its names.
- **The secret treehouse** with its three games.
- **Technology:** static HTML, CSS and JavaScript, no server, no build step, no third-party packages. Works offline. Data stays on the device.

## What is new

### Characters: Smiley and thirteen animals

The child picks one of fourteen characters: Smiley and thirteen animals. Nine animals exist already (bear, dino, fox, hare, cat, squirrel, hedgehog, frog, mouse). New are **polar bear, kangaroo, penguin and unicorn**, each with its own nature, greeting and voice. The other nine smileys of Eulentour (queen, cook, wizard, …) are gone.
**The child's voice.** Parents can give the child's sex in the profile (girl, boy, or not given). It decides the voice of the player's character: with a sex, it speaks like a girl or a boy (a fitting device voice where there is one, otherwise a high or low pitch); without, it speaks with its character's own voice. Guests always sound different from the child.

### The story comes first

**A rule for every station** (decided 8 December 2026). The story is as important as the maths. The children count, compare or share because the story needs it, never because a question turns up out of nowhere. Before every question, the scene gives its reason: we need to know how many ducks there are, because every duck should get bread; we watch the divers, because we want them all to come back up; more ducks land, and we wonder whether the bread is still enough.

**What is asked about was said or seen first.** A claim is said by the one who makes it, in their own words ("Ich glaube, das reicht."), before anybody asks whether it is right; nobody is quoted with something they never said. Nobody judges, agrees with or checks their own claim when somebody else is there. In the treehouse, where Piko is alone with the child, she asks about her own words ("Stimmt das?"). What happens comes before the talk about it: the ducks land first, then somebody says or asks how many there are now. And the order of a visit follows the story: the ducks dive for crumbs only after the feeding, and they only fly away once they are full; more ducks may land before the feeding (is the bread still enough?) or after it.

The friends talk like real friends on an outing, as in Eulentour ("Oh, die Enten warten schon!", "Ich mag Enten füttern.", "Die sehen hungrig aus."): they arrive and chat, notice things, enjoy what happens (the ducks gobbling the bread, the water sparkling), and say goodbye. Each such moment has several wordings, by age group, so no two visits sound the same. The player's character takes part by asking ("Where are the ducks?", "Can we come back tomorrow?"), never by telling.

**A dialogue, never a monologue** (decided 9 December 2026, a rule for every station). Which friend says a sentence does not matter; what matters is that the talk goes back and forth. Nobody says more than two sentences in a row, unless they belong together so closely that handing them round would sound unnatural (a reason and its question: "Every duck should get a piece of bread. Put the bread out."). A reason and its question stay with one speaker; from three sentences on, they are shared between two. This holds for the story, for the questions among the friends and for what follows the child's own doing.

**Not one question after another** (decided 9 December 2026). There is no fixed number of questions to the child in a visit: only what the child is learning decides which questions go to the child, and it may be more than before. But two questions never follow each other directly, or it would feel like a test. Between two questions the situation changes: the answer plays out (the bread goes on the board, the ducks eat), something happens, the friends talk about it.

### Every answer counts: mistakes are allowed

**The most important rule of the game, for every station** (decided 8 December 2026, as in Eulentour). Mistakes are allowed. Every answer, right or wrong, becomes part of the scene: the friends act on it, the situation changes, and what follows shows whether it fits, which may bring new questions. Nobody says "wrong"; a friend may agree with an answer that fits. For example: Piko asks how many pieces of bread we need, and the child answers 7. Seven pieces go on the board, and the feeding begins. If there are more ducks than 7, some are still waiting; if there are fewer, bread is left on the board.

How the friends react to an answer of the child, the same in every station:

1. **The child answers, and the player's character says the answer** ("Seven ducks.", pointing where the child pointed). Doing something (putting bread out, moving ducks) speaks for itself.
2. **If the answer fits,** another character may simply agree. The agreement has several wordings, and the same one never comes twice in a row (decided 9 December 2026): "Das glaube ich auch.", "Das stimmt." (Eulentour), "Das sehe ich auch so.", "Das denke ich auch.", "Ja, finde ich auch." After the child's own "Ja, das stimmt." the friend does not answer "Das stimmt." again. Then the scene goes on with it.
3. **If it does not fit,** somebody says "Let's check." and somebody else checks, by counting, showing or simply going on (the feeding shows whether the bread was enough). Piko or the guest says it and the other one checks. The player's character never says it to its own answer: saying the answer and then "Let's check." would be a monologue (decided 9 December 2026). In the treehouse, where only Piko is there, Piko says it and the child counts: "Das prüfen wir. Zähl du, ich zähle mit."
4. **The answer still counts** for the skill in the background (the controller), never visible to the child.

### Small numbers first

**A rule for every station** (decided 8 December 2026). That a child counts to 20 does not mean every other skill is practised with large amounts. If an idea can be learnt with small numbers, the game uses small numbers: one piece of bread for each duck works with three ducks as well as with nine, and is easier to see. Large amounts come only where the skill itself is about them (counting further, finding how many up to 10, estimating). Technically: a skill with its own number range (spot more up to 5) is practised in that range, starting with the smallest amount in it; a skill without one (seeing at once, sorting, matching) is practised up to 3.

**Somebody comes or goes: one first, later more** (decided 9 December 2026, a rule for every station). A task where something comes or goes has at least two levels: first always one more or one fewer (N9), later more than one (adding N16, taking away N17). A scene where something comes or goes asks about one more when one comes, and about adding only when two or more come; which comes is decided by the child's plan (`wantsOne` and `oneOrMore` in `src/stations/story.js`, and `prefer` in a script when the state model decides how many). Where only ever one comes (the one passing by at the crossroads), only one more and one fewer are asked. Pip's hops on the lily pads follow the rule too: first one pad forward or back, later more.

### Questions: plain, and never twice the same

**A rule for every station** (decided 8 December 2026). A question asks straight out what the child should find, in words a small child knows: "How many dived?" rather than "Which card shows as many?", above all when what is asked about is out of sight. Every question has several wordings of the same difficulty for each age group (at least two, better three), and the game picks one, so each visit sounds a little different.

### The group: everyone takes turns

Piko has no special role any more. For all characters in a scene (player, Piko, guest, side characters with a speaking part):

- **Bringing things rotates, the player's character included** (decided 8 December 2026). Sometimes Piko brings the juice, sometimes the guest the blanket, sometimes the player's character the bread. Nobody brings twice in a row, and over time everybody brings about equally often; the world remembers the last six times. When the player's character brought it, it still only asks ("Shall I get the bread out?"), and a friend says the rest ("Good thing you brought bread.").
- **Always a guest** (decided 9 December 2026). At every station at least one guest is there besides Piko, so that no single character says most of what is said and looks like a teacher. The only exception is the treehouse: there the player's character and Piko are on their own, for playing and for tidying up.
- **Equal share of talk.** Every character other than the player's speaks roughly 1 / (number of characters in the scene). Piko and the guest share what is said about equally.
- **Everyone asks.** Piko and the guest ask the child, and call the child by name (the name in the profile) when they do, so that it is clear who is asked: "Mia, how many ducks are on the pond?" The "you" in the sentence stays. Without the name, just "you", only in the treehouse, where nobody else could be meant, and when the device voice cannot say the name properly (decided 9 December 2026). The player's character asks too, on its own, without the child doing anything, but never the child: it *is* the child, so its questions go to the other characters.
- **What the player's character says.** It asks questions, or says "Let's check." to an answer somebody else gave, never to its own. Anything else it says comes from the child's own interaction: when the child answers, the player's character says the answer. It never announces, explains, counts or comments on its own. This holds for the whole game (decided 8 December 2026).
- **Everyone may be wrong, everyone checks.** A wrong claim to check can come from any character other than the player's, and nobody judges their own claim. "Let's check." is said by the player's character to a friend's answer, and by Piko or the guest to the child's answer (in the treehouse by Piko, and the child counts along); whoever says it, somebody else checks by counting or showing.
- **Showing how** is done by whoever's turn it is among the other characters.
- **Words that fit the scene.** A station may give its questions its own wording, so that the question speaks of what the child sees (ducks diving for crumbs, not someone pushing things under a cloth). The shared wording is the fallback.
- **The treehouse** is still Piko's. She invites because it is her house, not because she leads.

Technically this is one rule in one place (the *cast* of a scene), not special cases in every station.

### Stations: what changes in content

- **Pond:** kept simple (decided 8 December 2026). It trains how many ducks there are, counting each one once, and one piece of bread for each duck: how many pieces do we need, is it enough? The child does the work with their own hands: puts the bread on the board, feeds the ducks, fetches more from the bag. While some ducks are under water (shown down there, seen through the water: pale, deeper, head down, with bubbles and a ring on the surface; decided 9 December 2026): how many dived (asked straight out: "How many dived?"), how many are under the water, how many are there in all, where are more, and is a claim right. Ages 3 and 4 only get the easy one, with one or two divers: how many dived. From five, ducks land or fly away; younger children do not get that scene at all, not even as a question among the friends. The ducks are spread over the pond with room between them, also when more land, so each one is easy to see, tap and count. The reeds, the two bays, the ducklings in a row, ducks swimming apart, the big flock and estimating are gone from the pond; they may come back at stations where they fit better.

- **Bedroom:** "books by size onto the shelf" is gone. New is the **staircase to the loft bed**: it is made of blocks like the bridge at the brook, but of different material and colours, and it is broken. The player's character asks Piko and the guest for help. Together they build it.
- **Picnic:** **see-through cups**, sometimes with different widths. Comparisons are practised there: where is more in it? How high does the juice stand in the wide cup?
- **Ice-cream van:** the broken chain (Eulentour PR 11), as built.
- **Sandpit:** the reworked flow (Eulentour PR 5), as built.
- **Changing objects** (PR 6), estimating and "what comes first?" (PR 8) stay.

### The website around the game

PikoPlay is a small website with the game inside it. Every page is static and works offline ([the frame](frame.md)).

- **Landing page** (`index.html`): for parents. What PikoPlay is, the characters, the places to play (those that are ready and those still coming), and links to play, install and the parents' area.
- **The game** (`play.html`): only the children of the device, one card each with their character's face. A tap starts that child's game, **always full screen and in landscape**: the first tap asks for full screen and locks landscape where the device allows it; held upright, the game turns itself sideways. The screen stays on while playing.
- **Parents' area** (`parents.html`): behind a written sum that small children cannot read. Children, play time, what each child is learning, backup, deleting.
- **Install page** (`install.html`): put PikoPlay on the home screen, with the device's own install button where there is one and the steps for each device otherwise. Installed, it opens full screen; the game turns to landscape, the website pages stay upright when the device is held upright.
- **Built for more stations:** the game only plays stations that are registered (`src/stations/index.js`). A new station is one module and one line there; the game, the controller and the landing page pick it up by themselves.

## What the review asked for, and PikoPlay does from the start

The reviews (ChatGPT, Gemini, checked against the code on 8 December 2026) found one real gap: the model was well described, but the game only used part of it. In PikoPlay:

1. **Every answer lands on the right skill.** Stations report the model's question directly (for example `N8-fewer-5:recognize`). There are no old keys and no guessing from the spoken sentence, so a "fewer" answer never counts for "more".
2. **"Secure" means understood, not only correct.** A skill is secure only when it succeeded from at least two perspectives, one of them predict, check or apply, on two different days. With yes/no answers it takes four out of five; slow answers do not count.
3. **The controller really controls.** What is set up (amounts, guests, sizes) is chosen by the controller (`chooseSetup`). How a question sounds depends on the child's age (`phrase`).
4. **One cycle, one format.** Every station is a sequence of events: state, situation, event, new state. A question and an answer are events too, whoever asks.
5. **No leftovers.** Not carried over: the first prototype's places, the version 2 learning state, the story generator, the old selection and the biscuit placement test.
6. **Simulation is not proof.** The simulation checks the rules. Whether children actually learn is shown by a small test with real children before Version 1.

## What is reused

The rebuild does not copy everything at once. It takes over one part at a time, checks it and adapts it:

| Part | From Eulentour | How |
| --- | --- | --- |
| Data model (skills, questions, setup knobs, anchors) | `inhalt/modell/` | take over in English, adapt who asks |
| Controller and knowledge state | `js/steuerung.js` | take over in English, new rule for "secure" |
| Stage, characters, input, tap help | `js/quer/` | take over, only Smiley and animals |
| Voices, speech, languages | `js/stimmen.js`, `js/sprache*.js` | take over, English first |
| Stations | `js/stationen/` | one at a time into the one format, with the rotating cast |
| Frame, start page, parents' area, storage | `js/quer/rahmen.js`, `startseite.js`, `eltern*` | take over, storage key `pikoplay`; no data is imported from Eulentour, every child starts fresh |
| Tests and content checks | `test/`, `werkzeuge/` | come along with each part |

## The road to Version 1

Every step is its own pull request, is playable or testable, and is accepted before the next one starts.

**Where it stands (9 December 2026):** steps 1 to 7 are done, and German is done for every station. Next are Nepali (step 8) and the test with children (step 9). The current state is in [the state of the work](handoff.md).

1. **Concept** (this document).
2. **Data model and controller:** skills, questions, phrasing by age, setup knobs, memory, anchors, state trees, the controller with the review fixes, the rotating cast. Tests and checks in GitHub Actions.
3. **First station, in English:** the pond (feeding the ducks), from start to end, in the one station format, with the rotating cast and the real controller. This fixes the station format. Three pull requests, because the pond needs the whole stage first:
   1. **Stage and pond scene:** stage, characters, tap help, English speech, the pond backdrop and the ducks, with a preview and no maths yet.
   2. **Station format:** one runner plays the state model through the controller and the cast and reports the exact question; the first events of the pond become playable.
   3. **The rest of the pond:** the remaining events and the end.
4. **Frame:** the website around the game: landing page, the game page with the children's cards (full screen, landscape), parents' area, install page, storage, offline, and the station registry.
5. **The day:** crossroads, taking turns at the signpost, guests, getting tired, going home.
6. **The other stations**, one by one: picnic (with cups), brook, playground (slide, ice-cream van, frog pond, seesaw and sandpit), home (cake, dinner, bedroom with the staircase), the ditch.
7. **Treehouse and patterns:** treehouse with its three games, greetings, baby frog.
8. **German and Nepali.** German was pulled forward on request and came right after the pond (done: the language infrastructure, the German website and the German pond). From now on every new station comes in English and German. Nepali stays here.
9. **Test with 3 to 5 children:** before, right after, after a week. Then corrections.
10. **Version 1.**

## What Version 1 contains

- All stations that run in Eulentour's day today (14 activities and the treehouse), with the changes above.
- English, German and Nepali; up to six children per device; parents' area with backup.
- The website: landing page, install page, full-screen landscape game, offline.
- First-grade content for children who are further along.

Not in Version 1: questions on the way between stations, new places, activities that exist only as data in Eulentour.

## The old game

`eulentour-vs` stays for now (decided 8 December 2026). PikoPlay takes ideas and code from it but no data.

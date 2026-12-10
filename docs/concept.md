# PikoPlay – Concept for Version 1

PikoPlay is the clean rebuild of the preschool maths game that grew up as *Eulentour Vorschule* (repository `ahaluma/eulentour-vs`, state of 6 December 2026). Most ideas and a lot of code come from there. This document says what PikoPlay is, what stays, what changes, and how we get to Version 1.

Where this document and the code disagree, the code wins and this document is fixed. One exception for now: the roles of Piko and the guest, the reactions to an answer and the practical problem (decided 9 December 2026) are written here first and come to the code in steps. The shared part is in the code (December 2026: Piko takes up every answer without a verdict, nobody agrees or says "Let's check.", every answer's ending is shown, Piko counts along, speakers by role, claims for the child only from the guest; [stations](stations.md#after-the-childs-answer)). Still to come station by station: every question as a practical problem with a visible ending, the guest noticing what does not fit and naming its own mistake, and the places where a script still lets Piko make a claim; then the treehouse with a guest. Done for feeding the ducks (December 2026).

## In one sentence

PikoPlay is a maths game for children aged 3 to 6: the child walks through a small world as its own character, together with friends, meets everyday situations and does maths along the way, without it ever feeling like a test.

## Project language

The project language is **English**: code, identifiers, comments, documentation, commit messages and pull requests. Developers anywhere in the world should be able to read and extend it. The game itself is built in English first. German comes now, pulled forward on request (8 December 2026); Nepali follows later. Other languages only touch what is spoken or written, never the logic, and are written in the language rather than translated word for word ([languages](languages.md)).

**German texts come from Eulentour.** For every station, not only the pond, the German texts are imported from `eulentour-vs` as far as they exist there (phrasings, lines, names, parents' texts). Only what Eulentour does not have is written new, directly in German. One-to-one translations from English never carry the same meaning and cultural feel (decided 8 December 2026).

## What is different from Eulentour

1. **Piko is a special teacher, the guest is the child's training partner** (decided 9 December 2026; until then Piko was one friend among others). The owl is called **Piko**. She sets up each situation, asks the maths questions, acts on every answer without a verdict and leads to the correct solution. The guest learns alongside the child and makes the mistakes. Bringing things still rotates, the player's character included, and the player's own character also asks questions on its own ([who says what](#who-says-what-piko-the-guest-and-the-player)).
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
- **Counting by hand: every tap is the next one** (decided 8 December 2026, a rule for every counting task). When the child counts, nothing has to be hit: every tap anywhere on the screen lights up the next thing and the next number word sounds. The child sets the pace; hitting small things is fine motor skill, not maths, and frustrates. Piko counts along aloud, and counts alone only when nothing is tapped for a while (decided 9 December 2026: Piko, not whichever friend). This holds for "count them" questions and for checking: after an answer that does not fit, the child counts and Piko counts along ("You count, I count along."). **Counting always ends by saying the total** ("Five ducks."). What is still learned is that every number word belongs to exactly one thing, and that the last number says how many.
- **Patterns to discover:** the changing greetings and the baby frog with its names.
- **The secret treehouse** with its three games.
- **Technology:** static HTML, CSS and JavaScript, no server, no build step, no third-party packages. Works offline. Data stays on the device.

## What is new

### Characters: Smiley and thirteen animals

The child picks one of fourteen characters: Smiley and thirteen animals. Nine animals exist already (bear, dino, fox, hare, cat, squirrel, hedgehog, frog, mouse). New are **polar bear, kangaroo, penguin and unicorn**, each with its own nature, greeting and voice. The other nine smileys of Eulentour (queen, cook, wizard, …) are gone.
**The child's voice.** Parents can give the child's sex in the profile (girl, boy, or not given). It decides the voice of the player's character: with a sex, it speaks like a girl or a boy (a fitting device voice where there is one, otherwise a high or low pitch); without, it speaks with its character's own voice. Guests always sound different from the child.

### The story comes first

**A rule for every station** (decided 8 December 2026). The story is as important as the maths. The children count, compare or share because the story needs it, never because a question turns up out of nowhere. Before every question, the scene gives its reason: we need to know how many ducks there are, because every duck should get bread; we watch the divers, because we want them all to come back up; more ducks land, and we wonder whether the bread is still enough.

**What is asked about was said or seen first.** A claim is said by the one who makes it, in their own words ("Ich glaube, das reicht."), before anybody asks whether it is right; nobody is quoted with something they never said. Claims come only from the guest, in the treehouse too (decided 9 December 2026). Nobody judges their own claim before the world has shown whether it fits; afterwards the guest may name its own mistake lightly ("Ach, da habe ich mich verzählt.", decided 9 December 2026). What happens comes before the talk about it: the ducks land first, then somebody says or asks how many there are now. And the order of a visit follows the story: the ducks dive for crumbs only after the feeding, and they only fly away once they are full; more ducks may land before the feeding (is the bread still enough?) or after it.

The friends talk like real friends on an outing, as in Eulentour ("Oh, die Enten warten schon!", "Ich mag Enten füttern.", "Die sehen hungrig aus."): they arrive and chat, notice things, enjoy what happens (the ducks gobbling the bread, the water sparkling), and say goodbye. Each such moment has several wordings, by age group, so no two visits sound the same. The player's character takes part by asking ("Where are the ducks?", "Do we have enough bread?", "Can we come back tomorrow?"), never by telling.

**Who speaks follows the role, not a share of talk** (decided 9 December 2026, later the same day; it replaces "a dialogue, never a monologue" and the equal share of talk). There is no share of talk and no limit of sentences in a row. Piko may talk as much as the child needs to learn, several sentences in a row and a monologue included: "The main thing is that the child learns." A conversation among friends is still the normal case, and the story talk (arriving, noticing, enjoying, saying goodbye) may go back and forth between the friends so that it sounds like friends on an outing.

**Not one question after another** (decided 9 December 2026). There is no fixed number of questions to the child in a visit: only what the child is learning decides which questions go to the child, and it may be more than before. But two questions never follow each other directly, or it would feel like a test. Between two questions the situation changes: the answer plays out (the bread goes on the board, the ducks eat), something happens, the friends talk about it.

### Every question is a practical problem

**A rule for every station** (decided 9 December 2026). Every question states one clearly defined practical problem that the child can try out in the game world: "How many pieces of bread do we need if every duck gets one?" rather than "How many ducks are on the pond?" followed by bread later. The child's answer is then itself an attempt: that many pieces go on the board.

- **The scene shows the goal and the rule before the question is asked**: all ducks fed, one piece for each duck. Whoever does not know the problem cannot try it out.
- **One problem per question.** No "and also", no two amounts at once.
- **Every question has a visible ending** (decided 9 December 2026) where the correct solution can be seen, the same for every answer: the divers come up one by one and are counted, the ducks line up in pairs and one is left without a partner. This applies to questions that today have nothing after the answer ("How many dived?", "Where are more?", picture cards).
- **The station report lists, for each question, its problem and what happens in the world after each answer.** A question without such a problem is reworked until it has one, or dropped.
- **The data model stays as it is**: skills, questions, perspectives and the rule for "secure" do not change. What changes is who speaks and what happens in the world after an answer. If rewording a question as a problem would change its skill or perspective (from "how many ducks", N6 recognize, to "how many pieces", N8 apply), the station report says so before anything is built, so that every answer still counts for the right skill.

### One structure, a different skill at every station

**A rule for every station** (the user, 10 December 2026). Every station has the same structure: one main question, the whole practical problem, with sub-tasks below it (the ladder in `content/model/main-tasks.js`). Only the structure is the same, never the content. What the main question trains is different at every station: "Five ducks, five pieces" (one for each) is the main task once, at the pond, and not again at every place with other animals or things. **Each main question comes once in the whole game** (the user, 10 December 2026: "eine Hauptfrage einmal. Das ist Regel"): a new station needs a skill for its main task that no other station has as its main task, and where two stations share one, one of them gets another skill or goes. A sub-task, the lowest level of a ladder included, may still be one for each where it fits, because that is a skill of the youngest.

### Every answer counts: mistakes are allowed

**The most important rule of the game, for every station** (decided 8 December 2026, as in Eulentour; sharpened 9 December 2026). Mistakes are allowed. Every answer, right or wrong, is acted on in the game world, and the world shows whether it fits. Nobody ever says an answer is wrong, and nobody agrees with it either. At the end of every question the child sees and hears the correct solution. For example: Piko asks how many pieces of bread we need if every duck gets one, and the child answers 4. Four pieces go on the board, and the feeding begins. If there are five ducks, one is still waiting; the guest notices, Piko and the child count the ducks together ("One, two, three, four, five. Five ducks."), one more piece is fetched, and Piko says the result ("Five ducks, five pieces.").

How the characters react to an answer of the child, the same in every station (decided 9 December 2026):

1. **The child answers, and the player's character says the answer** ("Four pieces.", pointing where the child pointed). Doing something (putting bread out, moving ducks) speaks for itself.
2. **Somebody acts on it, without a verdict**, usually Piko: "Good, then four.", "Okay, four pieces.", "Then we put four out." The wording may vary or be the same, but no wording comes only after right or only after wrong answers. Nobody agrees ("I think so too.", "That's right." and the other agreeing wordings are gone), and nobody says "Let's check." as a reaction, because it came only after wrong answers and so was a verdict itself.
3. **The world plays the answer out**: the bread lies there, the ducks eat, the divers come up again.
4. **If it fits,** the world shows it: every duck has a piece, none is left over.
5. **If it does not fit,** the world shows it clearly (a duck still waits, a piece is left over), and the guest notices aloud, as an observation: "That one has nothing yet!" Piko invites the child to count or check together ("Shall we count the ducks together? You count, I count along."), the check ends aloud with the correct number ("Five ducks."), and the world is put right: the guest fetches one more piece and the last duck eats.
6. **In both cases somebody says the result**, the same sentence after a right answer and after a wrong one that was counted: "Five ducks, five pieces." It names what is there, never the child.
7. **The answer still counts** for the skill in the background (the controller), never visible to the child.

**When the guest makes a claim**, the guest asks the child for help: "I think that's enough. Right, Mia?" If the child doubts it, the player's character says "I don't think that's right." and Piko says "Then let's count."; the child counts, Piko counts along, the count ends with the total, and the world is put right. If the child goes along with a claim that does not fit, what the guest claimed happens and the world shows it, as with the child's own answer. The question to the child keeps its perspective (a check stays a check); only the speaker and the wording change.

### Small numbers first

**A rule for every station** (decided 8 December 2026). That a child counts to 20 does not mean every other skill is practised with large amounts. If an idea can be learnt with small numbers, the game uses small numbers: one piece of bread for each duck works with three ducks as well as with nine, and is easier to see. Large amounts come only where the skill itself is about them (counting further, finding how many up to 10, estimating). Technically: a skill with its own number range (spot more up to 5) is practised in that range, starting with the smallest amount in it; a skill without one (seeing at once, sorting, matching) is practised up to 3.

**Somebody comes or goes: one first, later more** (decided 9 December 2026, a rule for every station). A task where something comes or goes has at least two levels: first always one more or one fewer (N9), later more than one (adding N16, taking away N17). A scene where something comes or goes asks about one more when one comes, and about adding only when two or more come; which comes is decided by the child's plan (`wantsOne` and `oneOrMore` in `src/stations/story.js`, and `prefer` in a script when the state model decides how many). Where only ever one comes (the one passing by at the crossroads), only one more and one fewer are asked. Pip's hops on the lily pads follow the rule too: first one pad forward or back, later more.

### Questions: plain, and never twice the same

**A rule for every station** (decided 8 December 2026). A question asks straight out what the child should find, in words a small child knows: "How many dived?" rather than "Which card shows as many?", above all when what is asked about is out of sight. Every question has several wordings of the same difficulty for each age group (at least two, better three), and the game picks one, so each visit sounds a little different.

### Who says what: Piko, the guest and the player

Decided 9 December 2026; it replaces "the group: everyone takes turns" of 8 and 9 December, where Piko had no special role, everybody spoke an equal share and anybody could make a wrong claim. For all characters in a scene (player, Piko, guest, side characters with a speaking part):

- **Piko is a special teacher.** She sets up each situation and gives the reason for the question ("I need to know how much bread we need."), asks the maths questions, acts on every answer without a verdict, invites the child to count or check together, and leads to the correct solution. She counts along rather than counting first, and asks rather than explains. **She never makes wrong claims** and never praises the person ("Great!", "Well done!", "You are clever" are never said). She may talk as much as the child needs, a monologue included.
- **The guest is the child's training partner** and learns alongside it. The guest brings things, tries things first ("I'll put some bread out already."), asks out of real need ("I'll get the bread. How many pieces do we need, Mia?"), and **makes all wrong claims**, as typical children's mistakes: counting one twice, forgetting the hidden ones, guessing instead of counting ("That's surely enough."). About half of the guest's claims are right. The guest neither explains nor judges, never says "That's right" to the child's answer, and is pleased with the world ("Now each one has one!"), not with the child. After the world has shown the mistake, the guest may name it lightly ("Oh, I miscounted. I'll get one more.").
- **Always exactly one guest** (decided 9 December 2026), at every station and in the treehouse too, so that the child has a partner who learns alongside it and whom it can help. Further characters join only where the task needs them (fair sharing, the queue at the slide, "who has the most?"), and they have no maths lines of their own.

- **Bringing things rotates, the player's character included** (decided 8 December 2026). Sometimes Piko brings the juice, sometimes the guest the blanket, sometimes the player's character the bread. Nobody brings twice in a row, and over time everybody brings about equally often; the world remembers the last six times. When the player's character brought it, it still only asks ("Shall I get the bread out?"), and a friend says the rest ("Good thing you brought bread.").
- **No share of talk** (decided 9 December 2026). Who speaks follows from the role: Piko asks the maths questions, invites to count, counts along and says the result; the guest claims, notices, tries first and asks for help. The equal share of talk (1 / number of characters) is gone.
- **The child is called by name.** Piko and the guest call the child by name (the name in the profile) when they ask, so that it is clear who is asked: "Mia, how many ducks are on the pond?" The "you" in the sentence stays. Without the name, just "you", only when the device voice cannot say the name properly (decided 9 December 2026; the treehouse now has a guest too).
- **What the player's character says** (decided 8 December 2026, changed 9 December 2026). It asks questions that come from the story ("Do we have enough bread?"), or says what the child answered, including a doubt ("I don't think that's right."). It never says "Let's check.", and it never announces, explains, counts or comments on its own. Its questions go to the other characters, never to the child: it *is* the child.
- **Showing how:** Piko accompanies the showing, the guest tries first.
- **Words that fit the scene.** A station may give its questions its own wording, so that the question speaks of what the child sees (ducks diving for crumbs, not someone pushing things under a cloth). The shared wording is the fallback.
- **The treehouse** is still Piko's, and the guest comes along (decided 9 December 2026). Piko invites both ("Will you play with me in the treehouse?"), and the secret is shared by three. In games for two, the child and the guest play and Piko watches and accompanies; the child never only watches. Memory is played by all three in turn, and the guest has the poor memory. In hiding beads the guest guesses instead of Piko, so Piko never guesses and is never wrong. The ball machine becomes a game for three: yellow is the guest's colour.

Technically this is one rule in one place (the *cast* of a scene), not special cases in every station.

### Still open

These come from the proposal of 9 December 2026 (`plans/piko-lehrerin-vorschlag.md` in the project files) and are not decided. Each will be put to the person in the report of the step that needs it:

- **Treehouse details:** tidying up together (the guest sometimes puts a ball with the cards, the child or Piko notices); keeping the ball machine's amounts (5 blue, 4 red, 3 yellow); after the games with three players, three rows of pairs and "who has the most?", or comparing only the child and the guest; stars for Piko when she plays; room for a third character in the treehouse picture.
- **How each question becomes a practical problem** and what its visible ending looks like (for example the divers coming up one by one, the ducks lining up in pairs): station by station, in each station report.
- **Handing on sentences:** whether the guest still hands a third sentence in a row to Piko (so it never lectures), and whether the story talk keeps rotating between the friends. Taste, not a rule.
- **The youngest:** for 3-year-olds the consequence should show at once and right in front of the child (a waiting duck), with counting together straight after.
- **A tap on a group:** when the child taps a group (the ducks) on its own, the player's character asks "How many are those?" and Piko counts with it. An idea for later.

### Stations: what changes in content

- **Pond:** kept simple (decided 8 December 2026). It trains how many ducks there are, counting each one once, and one piece of bread for each duck: how many pieces do we need, is it enough? The child does the work with their own hands: puts the bread on the board, feeds the ducks, fetches more from the bag. While some ducks are under water (shown down there, seen through the water: pale, deeper, head down, with bubbles and a ring on the surface; decided 9 December 2026): how many dived (asked straight out: "How many dived?"), how many are we still waiting for, how many are there in all, and is the guest's claim right; afterwards the divers come up one by one. "Where are more, on top or under the water?" is gone from the pond (9 December 2026): it had no practical problem there. Every number the child says is tried out: it becomes pieces of bread on the board, crumbs, or the divers we wait for, and Piko says the result after every answer. The pieces of bread are cut in geometric shapes, flat (circle, square, triangle, rectangle) and solid (cube, cuboid); that is only how they look, the pond does not train shapes (the user, 9 December 2026). Ages 3 and 4 only get the easy one, with one or two divers: how many dived. From five, ducks land or fly away; younger children do not get that scene at all, not even as a question among the friends. The ducks are spread over the pond with room between them, also when more land, so each one is easy to see, tap and count. The reeds, the two bays, the ducklings in a row, ducks swimming apart, the big flock and estimating are gone from the pond; they may come back at stations where they fit better.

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

**Where it stands (9 December 2026):** steps 1 to 7 are done, and German is done for every station. Next comes Piko as teacher (decided 9 December 2026, see [who says what](#who-says-what-piko-the-guest-and-the-player)), brought into every station, then Nepali (step 8) and the test with children (step 9). The current state is in [the state of the work](handoff.md).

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

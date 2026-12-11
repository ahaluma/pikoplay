# The frame

The website around the game: the landing page, the game page with the children of the device, the parents' area, the install page, offline play, and the station registry that lets new stations plug in. The code is in `src/frame/` and `src/stations/index.js`; it is taken over from Eulentour (`js/quer/rahmen.js`, `startseite.js`, `elternsperre.js`, `elternblick.js`, `elterndaten.js`, `wachbleiben.js`, `js/speicher.js`, `js/kinder.js`, `sw.js`) and translated. No data is imported from Eulentour: every child starts fresh.

The concept puts the frame at step 4, after the pond. It was pulled forward on request, so that the pond and every later station run inside the real site from the start.

## Pages

| Page | What it is | Script |
| --- | --- | --- |
| `index.html` | landing page for parents: the crossroads with the friends and a board over it (as Eulentour's start board) with play, parents and install; a day with Piko in four steps; what makes PikoPlay different; the places as signpost boards (ready, by invitation, coming); the characters; the parents' area in short | `src/frame/landing.js`, `src/frame/scene.js` |
| `play.html` | the game: one card per child, then the stations, full screen and in landscape. Start address of the installed app | `src/frame/game.js` |
| `parents.html` | the parents' area, behind the gate | `src/frame/parents.js` |
| `install.html` | installing on the home screen, with steps per platform | `src/frame/install.js` |
| `preview.html` | the stage preview for development ([stage](stage.md)) | `src/preview.js` |

`css/site.css` styles the website pages, `css/frame.css` the game page around the stage (`css/stage.css`).

## The game

`play.html` shows only the children of this device: one big card each, with the face of the child's character and the name. Children know their face; the name is for the adults. A small house in the top left goes to the website, a small "Parents" button in the top right to the parents' area. Without a child, the page asks the parents to add one.

A tap on a card:

1. asks for full screen and locks landscape (both only work inside a tap, see below),
2. keeps the screen on (Screen Wake Lock),
3. plays visits until the play time is over.

A visit: the frame makes the plan with the controller, among the registered stations only (`plan(model, childOf(state), { stations: STATION_IDS, memory })`), loads that station's module and calls `play`. When the visit ends, the frame remembers it (`rememberVisit`), adds the play time and saves. Between two visits the group comes back to the signpost at the crossroads, and the child and a friend choose the next place in turn (`signpost()`; [station plans](station-plans.md), "The day"); the visit is then planned only among the places behind the chosen sign. The guest of the day (memory entry `outing`, `src/frame/day.js`) comes along to every place. Only if the signpost cannot be loaded does a big round arrow start the next visit. The house goes back to the cards at any time: the time played so far counts, the answers of a visit that was left in the middle are not kept, and the page loads fresh so no voice or timer of the old visit runs on.

**Play time.** Each child has minutes per day (5, 10, 15, 20). When they are used up and the child has been to two places today, the friends get tired at the signpost: Piko yawns, the guest of the day says goodbye and goes their way, and Piko and the child's character walk off home (`tired()` in `src/frame/game.js`; [station plans](station-plans.md), "The day"). After the goodbye, three quiet pictures close the day, each fading in over the one before (`src/stage/backdrops/evening.js`): Piko at home in the treehouse, playing on the floor with a big gym ball; the child's character at home, playing with its own ball; and the starry sky over the treehouse and the child's house. The sky stays until the house is tapped. A visit that is running plays to its end; nobody gets tired in the middle of a question. At the end of a visit at home, Piko asks whether we go out again; after "no" the day ends there with the goodbye and the evening pictures. Before that goodbye, Piko may tell her secret and invite the child to her treehouse (the first time the child ends a day, later in one case of three, `invites()` in `src/frame/day.js`); after "yes", the treehouse visit comes before the evening pictures. After the goodbye, the same day shows only the evening pictures until "Play again today". "Play again today" in the parents' area gives the day's time again.

## Full screen and landscape

The game is landscape only; there is no portrait layout. The website pages (landing page, parents' area, install page) are the opposite: they follow the device and are upright when it is held upright.

- **Installed app:** the manifest asks for `display: fullscreen` but sets no `orientation`, because a manifest orientation would hold for every page of the app, the parents' area and landing page included. The game turns to landscape by itself, as in the browser.
- **In the browser:** the first tap on a child's card calls `requestFullscreen` and `screen.orientation.lock('landscape')` (`src/frame/screen.js`). Android Chrome allows both. iPhone and iPad allow neither; there the game fills the window. The page turns while that tap is still being handled, so the game waits at most 1.5 seconds for the lock, and a second tap meanwhile starts nothing: one tap starts one visit (`startOnce` in `src/frame/game.js`). Before, a second tap started a second visit beside the first, and two stations talked over one picture.
- **Held upright anyway:** `css/stage.css` turns `#app` by 90 degrees in portrait, so the scene is still landscape.
- **Back on a website page:** the landing page, parents' area and install page ask for `screen.orientation.lock('any')` and unlock where that is refused (`followDevice()` in `src/frame/screen.js`). Unlocking alone is not enough on Android: an app installed while the manifest still said landscape falls back to landscape until Chrome renews the installed app. Their layout is one column on a narrow screen.

## Stations

`src/stations/index.js` lists the stations that have a playable script. The data model (`content/model/stations.js`) says what a station is; the registry says which ones the browser can play. The controller is only asked among registered stations, so a station that exists only as data is never planned.

**Secret stations.** A station with `secret: true` (the treehouse) can be played but is not a place of the day: it is not in `PLACE_IDS`, so the controller never plans it, the signpost has no sign for it and no friend wishes for it. The frame plays it only by invitation (`visit(id, ['treehouse'], { secret: true })`). The treehouse returns `treehouse` (the stars on its chalkboards and the game played last), which the frame keeps in `child.memory.treehouse`. The playground's frog pond returns `frogName` (the baby frog's names, `src/core/frog-name.js`), kept in `child.memory.frogName`.

**Adding a station:** build `src/stations/<id>/index.js`, add one line to `STATIONS`, run `node tools/offline-files.mjs`. The landing page lists it as "Play now" by itself, and the game plans it. Nothing else in the frame changes.

A station module exports `async play(ctx)` and resolves to `{ state, brought, claims }` (`brought` is optional: who brought what lately, kept in the child's memory so that bringing rotates; `claims` too: whether the guest's latest claims were right, kept so that they come out about half and half):

| ctx | |
| --- | --- |
| `root` | an empty element that fills the screen (`id="stage"`) |
| `child` | `{ id, name, state, memory }`; `state.profile` is `{ age, character, countsTo, sex, language, sayName }`; `memory.today` is reset per day |
| `model` | the data model |
| `plan` | the controller's plan for this visit |
| `speed` | 1, or 0.03 with `?fast` |
| `mute` | captions instead of speech, with `?mute` |
| `timeLeft()` | milliseconds of play time left today |
| `sim` | null in the game; in a parent's simulation without pictures `{ quiet: true, answer }`: the visit plays on the quiet stage and the simulated child answers ([simulation](#simulation)) |
| `day` | the day the answers are recorded on; today when not given (a simulation plays days ahead) |

`state` is the child's state after the visit, with every scored answer recorded by `recordAnswer`. If a station's module is missing or broken, the game shows a calm "still being built" card instead of failing.

## Simulation

Parents choose a child and let the game play its days by itself, the child's part included (decided 11 December
2026; being built step by step). The simulation plays on a copy of the child: it starts from what the child has
shown, and nothing goes back into the child's profile.

- **The simulated child** (`src/play/sim-child.js`, pure): `newSimChild(kind)` with one of five kinds (learning,
  knows, half and half, guesses, hesitant). For every answer it first decides whether the answer fits, then how: a
  wrong answer is a typical child's mistake (a number one off, stopping early when counting by hand, another
  thing picked), so the world plays it out as for a real child. A learning child knows what lies two years below
  its age, rarely what lies above it, and gets better with every answer to a skill. A hesitant child sometimes
  gives no answer. It takes a few seconds to think, sometimes long enough for the answer to count as slow.
- **Where it answers:** every answer goes through the stage's `answer(spec)`. For a question to the child, the
  visit runner passes the question, `correct` and `check` along (`src/play/visit.js`), so the simulated child
  knows which choice fits; a `putOut` is checked after every thing put out, because its check looks at the world.
  A choice without a known solution (the signpost, going out again) is the child's own.
- **Without pictures:** a station's `play` takes `sim`; `src/stations/stage-for.js` then gives it the quiet
  stage (`src/stage/quiet-stage.js`, the stage the tests play on) instead of the real one, and the visit runs
  in a moment.
- **The days** (`src/frame/sim-day.js`): `newSim(child, { kind })` copies the child (its state and the world's
  memory, but a day of its own and a new guest). `simulateDay(model, sim, { random })` plays the next day as
  `game.js` plays a child's day: the morning at the crossroads, the signpost (the simulated child chooses when it
  is its turn), the places, home with "Shall we go out again?", the treehouse when Piko invites us, and the
  goodbye at the signpost when the play time is used up. Day 1 is the day the simulation was started, every
  further day the next date, so skills can become secure (two days) and knobs keep their week. On the quiet stage
  a line takes 2.5 seconds and a movement 0.8 seconds (`SPEAKING`, `ACTING`), so the play time runs out about as
  for a child. A visit records its answers (`plan.record`, as a thorough run does); each day keeps its visits, its
  answers, the skills by status (`secure`, `newlySecure`, `practising`, `shaky`), the ladders (`tasks`) and any
  error of a station with its place. `daySummary(day)` is the short line for the end of a day.
- **With pictures** (`play.html?sim=<id>`, `src/frame/game.js`): a card for the parents (in the device's
  language) starts the first day; a tap is needed, because speech and full screen need one. The day plays on the
  real stage with the child's character, voices and the guest of the day, and a small sign "Simulation · day N"
  above it. `stageFor` gives the script stage the simulated child (`scripted.auto`), and
  `ScriptStage.autoAnswer` lets it answer there: a choice shows the cards, thumbs or rings as for a child and the
  simulated child taps the one it chose (a tap in the scene with the pointing hand); feeding, putting out and
  counting along move the things through the station's own callbacks, with a ring at each thing touched; no
  answer lets the waiting run out, so the help shows. The play time is the real time the day took (divided by
  the speed with `?fast`). After the evening pictures the card says how the day went (questions, answers that
  fitted, skills secure and new today, skills practising, scenes that went wrong) and offers the next day or the
  end. The house leaves the day; nothing of it is kept.
- **In the parents' area** (`src/frame/parents.js`): a child's tab **Simulate** (`#child/<id>/sim`) explains the
  simulation and starts one with the kind of child (learning by default) and the speed: as in the game with
  voices (the default), fast with captions (`?fast&mute`), or report only, where the day is played right there
  without pictures. It lists the child's simulations with their report and the next day. The report
  (`#sim/<id>`, `src/frame/sim-report.js`) shows the skills by status over the days in a small table, then
  every day, newest first: minutes, places, questions, answers that fitted, skills secure since that day,
  scenes that went wrong, and folded, every question of the day with the answer, as in the report of a run.
- **Kept** with the data under `sims`, the latest five (`keepSim`, `simsOf`, `removeSim` in
  `src/frame/storage.js`), and in the backup file. Removing a child removes its simulations.
- **For development:** `node tools/simulate.mjs --play [--days 7] [--kind learning] [--minutes 10]` plays real
  days for simulated children aged 3 to 6 and prints a line per day, with any station's error.

## Children

Up to six children per device (`MAX_CHILDREN`, `src/frame/children.js`). Each has:

| Field | Values | Effect |
| --- | --- | --- |
| Name | required, at most 20 characters, letters, hyphen, space; once per device (case does not count) | the friends call the child by it; the form says so when another child has the name. The form is sent only once, so a double tap on "Add" adds one child. Children stored twice under one name lose the twins that never played when the data is loaded (`withoutTwins`) |
| Say the name | on, off (on by default) | when Piko or the guest asks the child something, the question begins with the name ("Mia, how many ducks are there?"). "Hear the name" says it with a friend's voice in the child's language; if the device says it wrongly, the parents switch it off and the friends say "you" |
| Sex | girl, boy, not given | the voice of the player's character ([stage](stage.md#speech)); guests sound different from it |
| Age | 3, 4, 5, 6 | starting point for the controller, the entry level of every main task (3: counting, 4 and 5: say how many, 6: the main task; `entry` in `content/model/main-tasks.js`), speech pace |
| Play time | 5, 10, 15, 20 minutes per day | then the friends get tired |
| Counts safely up to | not sure, 3, 5, 10, 20 | optional; where the counting probe starts |
| Character | Smiley or one of the animals (`PICKABLE`) | the child's own character |
| Language of the game | the languages that are ready ([languages](languages.md)) | what the friends speak with the child; shown only when there is more than one |

Changing the age keeps what the child has shown. New characters (kangaroo, penguin, unicorn) appear in the picker as soon as they are in `content/characters.js`.

## Parents' area

`parents.html`. Behind the **parents' gate**: a written multiplication of two numbers from 3 to 9 ("What is 7 times 6?"), which small children neither read nor solve. A wrong answer brings a new task. Once solved, the area stays open for five minutes in this browser session (`src/frame/gate.js`).

The area is ordered in three levels, as Eulentour's parents' view (`js/quer/elternblick.js`): on opening, parents see only their children; everything else is one tap deeper.

- **Your children:** a card per child with the face, name and age, a line about what it practises, today's play time and an idea for everyday life (the `parents.tip` of the activity that practises what comes now). A tap opens the child. Add a child (up to six).
- **Play it yourself:** "The best way to get to know PikoPlay: play a round yourself, then take the ideas into everyday life." The age and places are folded under "Choose an age and places"; the runs played so far are listed with their reports ([below](#playing-it-yourself)).
- **Help & info:** a quiet list of parts, all closed at first: how PikoPlay works, why nobody says "wrong" (every answer is played out in the world and the solution comes at the end), how the game finds the right step (the ladder of a main task: entry by age, help steps below, one step up after a visit solved without help, larger numbers once the main task is secure), good to know while playing, **this device** (speech, a voice per language, offline; [what a device needs](#what-a-device-needs)), what a device needs, the language of the website (only with more than one), **data on this device** (whether the browser keeps the data permanently and a button to ask for it, download a backup, load a backup, delete everything), privacy, install and offline. "Data on this device" is open while there is no child, because loading a backup is then the one thing to do. "This device" opens by itself when something keeps the game silent (an app's built-in browser, no speech, no voice for a child's language).

**A child** (`#child/<id>`): the face, name, the line from the card (age, character, minutes a day) and what it practises, then four tabs. The tab is in the address (`#child/<id>/profile`), so Cancel and Save in the form come back to it.

- **Learning:** the idea for everyday life, what the child is practising, what comes next (up to three skills) and what it has shown securely, all from the controller (`src/frame/report.js`), as skill names, never as scores.
- **Profile:** name, whether the name is said aloud, age, sex, character, play time, counts safely up to, language of the game (only with more than one), today's play time. Edit, and "Play again today" when the time is used up.
- **Simulate:** a parent's [simulation](#simulation) of the child's days.
- **Data:** download a backup (it holds all children of the device), start learning from scratch, remove the child. Every deletion asks once, in place.

## Playing it yourself

Parents can play the stations themselves (decided 8 December 2026), to see everything the game asks a child of a given age. In the parents' area, "Play it yourself" takes an age (3 to 6) and all places or one, and opens `play.html?run=<id>`. Before the first child is added, the game page offers the same right away (decided 10 December 2026): under "Add a child", one button per age opens `play.html?try=<age>`, which starts a run of all places for that age and turns the address into `?run=<id>`, so parents can play before they make a child profile. The code is `src/core/thorough.js` (pure) and `src/frame/run-report.js`.

- **Every question once.** A run wants every question of the chosen stations' activities whose skill starts at most a year above the age, every number range included (`wantedQuestions`). Each visit gets a plan in the controller's format (`thoroughPlan`) with no question limit (`most: Infinity`) and `thorough: true`, so the visit runner plays the events that can still ask a wanted question. The setup is aimed at the first wanted question some number range makes possible.
- **Until it is through.** After each visit (`afterVisit`) the asked questions leave the list. A question that had its chance and did not come (its event did not come up, or the station leaves it out for this age, or it follows only an answer that did not fit) is given up after three such visits; an activity is done after fifteen visits at most. What was given up shows in the report as "did not come up".
- **No play time, nothing counts.** The parent plays as Smiley in the language of the device. The visit starts from an empty state, so no child's knowledge, memory or play time changes.
- **Generic.** The run reads the stations from the registry and the questions from the model; the visit runner writes the answers into the returned state (`state.answers`, `state.events`), which every station passes on anyway. A new station takes part without any change here.
- **As a day** (decided 10 December 2026). A run of all places is played like a child's day (`src/frame/run-day.js`): the morning at the crossroads, the signpost, the places, home, the treehouse and the evening pictures, with a guest of the day. The signpost offers only the signs that still lead to a game, and a friend's wish is one of them. Each visit plays the next open game of the chosen place (`thoroughPlan` with `stations`). At home, Piko asks whether we go out again while another place still has a game open, and invites us to the treehouse while it still has one; when only the treehouse is left, we go up there. When nothing is left for the day, the friends get tired at the signpost. The next day starts with the next game at the crossroads and a new guest, day after day, until every game of every station has asked what it can. The day is kept in the run (`memory.day`). A run of one place is played visit by visit, as before.
- **Between days** the round arrow plays on, with how many questions are still open and a link to the report. Going home in the middle leaves the visit; the run goes on from there next time.
- **The report** (`parents.html#run/<id>`) is built like a child's learning report, by skill: for each skill whether every answer fitted, some or none, and under it every sentence that was said, the answer (numbers and yes or no), whether it fitted, and whether it took long. Then what did not come up, and the everyday idea of each place. Single answers appear only here, for the parent who played; the child's own report stays without them.

The latest five runs are kept in the stored data (`runs`) and go into the backup file.

## Storage

One entry in `localStorage` under `pikoplay` (`src/frame/storage.js`): `{ version: 1, children: [...], settings, runs, sims }` (`runs`: the parents' own [runs](#playing-it-yourself); `sims`: their [simulations](#simulation)); `settings.language` is the language of the website on this device ([languages](languages.md)). Unreadable data is kept aside under `pikoplay-unreadable` before the game starts fresh. Every change reads the stored data fresh first, so the game and the parents' area open in two tabs do not overwrite each other. A backup file is `{ kind: 'pikoplay-backup', saved, data }`; files from Eulentour are refused.

## What a device needs

PikoPlay runs in a current browser: Chrome, Samsung Internet, Firefox, Edge or Safari. The code uses `structuredClone`, `Array.prototype.at` and ES modules, so it needs Chrome 98 or Safari 15.4 or newer; on Android that is Android 7 or newer (Android 5 gets no Chrome that new). The real condition is speech: the game lives on `speechSynthesis` and a device voice in the child's language. Not tested on real devices yet.

- **An app's built-in browser** (Android WebView, Facebook, Instagram and the like; `inAppBrowser` in `src/frame/device.js`) has no speech output. The game page then shows the parents a strip at the bottom with a button that opens the page in Chrome (an Android intent link, `chromeLink`). The same strip shows in any browser without speech output.
- **iPhone and iPad:** every browser there is Safari inside, so the notes name Safari, not Chrome (`browserFor`), and there is no Chrome button. Safari lets a page speak only right inside a tap: the game wakes speech before it asks for full screen. Safari may clear the data after a week without a visit, and the home screen app keeps its own data, apart from Safari's. So before the first child the game page recommends the home screen first, and "This device" says whether PikoPlay runs from the home screen, how to move children there with a backup file, and to check the silent switch.
- **No voice in the child's language:** the stage shows captions by itself ([stage](stage.md#speech)), and the parents' area says so.
- **Parents' area, "This device":** whether the browser can speak, whether there is a voice for each language the children play in (with a "Listen" button that lets Piko say a sentence), how to add a voice on Android, iPhone and iPad, and whether the game is ready offline. The help lists what a device needs.

## Offline and install

`sw.js` keeps every file listed in `offline-files.json` on the first visit. With internet each file comes fresh and the kept copy is renewed; without internet, or after three seconds of waiting, the kept copy is used. `node tools/offline-files.mjs` writes the list; a test fails while it is stale.

`manifest.webmanifest` starts the installed app on `play.html`. `install.html` offers the browser's own install prompt where there is one (Chrome, Edge, Samsung Internet) and shows the steps for the device otherwise (iPhone and iPad: Share, Add to Home Screen). The icons are drawn from Piko by `node tools/icons.mjs --png`.

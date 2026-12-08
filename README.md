# PikoPlay

A maths game for children aged 3 to 6. The child walks through a small world as its own character, together with Piko the owl and other friends, meets everyday situations and does maths along the way: counting, sharing, comparing, measuring. No points, no symbols, no pressure.

It runs in the browser on phones and tablets, without a server, without an account, and offline. Data stays on the device.

The site: `index.html` (landing page), `play.html` (the game, full screen and landscape), `parents.html` (parents' area), `install.html` (install on the home screen). See [the frame](docs/frame.md).

PikoPlay is the clean rebuild of *Eulentour Vorschule* (`ahaluma/eulentour-vs`). It is built step by step; see the [concept](docs/concept.md) for what it is and the road to Version 1.

The project language is English.

## Play

Serve the folder with any static web server and open it in a browser, for example:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

For now there is only the pond, in English and German ([languages](docs/languages.md)). `?fast` plays everything at 3 % of the time, `?mute` shows captions instead of voices, `?lang=de` shows the site and the game in German whatever is chosen.

## Check and test

Needs Node.js 22, no packages.

```sh
npm run check             # does the data model fit together?
npm test                  # all tests
node tools/simulate.mjs   # simulated children play through the controller
```

Serve the folder with any static server (for example `python3 -m http.server`) and open `play.html` for the game. `?fast` runs it at 3 % of the time, `?mute` shows captions instead of speech. `preview.html` shows the stage alone, without maths. See [the frame](docs/frame.md) and [the stage](docs/stage.md).

## Layout

```
content/model/   the data model: skills, questions, phrasings, stations, activities, state models, memory, anchors
content/         also the characters, and one folder per language (content/lang/)
src/core/        the controller, the rotating cast, state trees, the anchor probe; pure, no DOM
src/play/        plays one visit: walks the state model, asks the controller's questions; no DOM
src/stage/       the stage: characters, things, speech, input, backdrops
src/stations/    the station registry (index.js) and one folder per station
src/frame/       the website around the game: storage, children, parents' area, full screen, offline
css/, fonts/     the look of the stage
*.html           the website and the game: index, play, parents, install (docs/frame.md)
preview.html     the stage alone, without maths
tools/           model check and simulation
test/            node --test
docs/            concept, data model, controller, stations, frame, stage, languages
```

## Documentation

| Document | What it is about |
| --- | --- |
| [Concept](docs/concept.md) | what PikoPlay is, what stays, what changes, the road to Version 1 |
| [Data model](docs/model.md) | skills, questions, phrasings, stations, activities, state models, memory, anchors |
| [Controller](docs/controller.md) | how the next activity, setup, question and phrasing are chosen; the rotating cast |
| [Stations](docs/stations.md) | how a visit is played, the stage, and how to build a station |
| [Frame](docs/frame.md) | the website around the game: landing, game shell, parents' area, install, offline, the station registry |
| [Stage](docs/stage.md) | the scene, characters, speech, input and tap help; the pond preview |
| [Languages](docs/languages.md) | English and German, written in the language; where the texts are |
| [Contributing](CONTRIBUTING.md) | rules for working on the code |

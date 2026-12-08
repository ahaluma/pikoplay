# PikoPlay

A maths game for children aged 3 to 6. The child walks through a small world as its own character, together with Piko the owl and other friends, meets everyday situations and does maths along the way: counting, sharing, comparing, measuring. No points, no symbols, no pressure.

It runs in the browser on phones and tablets, without a server, without an account, and offline. Data stays on the device.

PikoPlay is the clean rebuild of *Eulentour Vorschule* (`ahaluma/eulentour-vs`). It is built step by step; see the [concept](docs/concept.md) for what it is and the road to Version 1.

The project language is English.

## Check and test

Needs Node.js 22, no packages.

```sh
npm run check             # does the data model fit together?
npm test                  # all tests
node tools/simulate.mjs   # simulated children play through the controller
```

To see the stage, serve the folder with any static server (for example `python3 -m http.server`) and open `index.html`: the pond preview. See [the stage](docs/stage.md).

## Layout

```
content/model/   the data model: skills, questions, phrasings, stations, activities, state models, memory, anchors
content/         also the characters
src/core/        the controller, the rotating cast, state trees, the anchor probe; pure, no DOM
src/stage/       the stage: characters, things, speech, input, backdrops
css/, fonts/     the look of the stage
index.html       the pond preview, until the frame replaces it
tools/           model check and simulation
test/            node --test
docs/            concept, data model, controller
```

## Documentation

| Document | What it is about |
| --- | --- |
| [Concept](docs/concept.md) | what PikoPlay is, what stays, what changes, the road to Version 1 |
| [Data model](docs/model.md) | skills, questions, phrasings, stations, activities, state models, memory, anchors |
| [Controller](docs/controller.md) | how the next activity, setup, question and phrasing are chosen; the rotating cast |
| [Stage](docs/stage.md) | the scene, characters, speech, input and tap help; the pond preview |
| [Contributing](CONTRIBUTING.md) | rules for working on the code |

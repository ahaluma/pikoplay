# Contributing

- **Language:** English for code, comments, docs, commits and pull requests.
- **Game languages:** every text a child hears or a parent reads has a key, the same in every language. Write each language in that language; do not translate word for word ([languages](docs/languages.md)).
- **No dependencies, no build step.** Plain ES modules that run in the browser and in Node.js 22.
- **The code is the truth.** Docs describe the code and change with it in the same pull request.
- **Pure core.** `src/core/` and `content/` never touch the DOM or storage; everything comes in as arguments. Only `src/stage/` and the page scripts touch the DOM.
- **Before a pull request:** `npm run check` and `npm test` must pass. They run in GitHub Actions too.
- **Ids never change** once released (skills, questions, activities, events): the knowledge state hangs on them.

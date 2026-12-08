# Languages

PikoPlay speaks English and German; Nepali follows later. The design is taken over from Eulentour (`js/sprachen.js`, `docs/sprache.md`) with one change: English is the language the game is written in, every other language has the same keys.

## Principle: written in the language, not translated word for word

A German text is not a translation of the English one. A sentence for a child of four has to sound like something a German-speaking adult would actually say to that child, with the words German preschools use for the maths (`mehr`, `weniger`, `gleich viele`). One-to-one translations never carry the same meaning and cultural feel.

- Where Eulentour has German wording for the same thing, it is taken from there, as much as possible and for every station: it was written in German and tested with children (decided 8 December 2026, [concept](concept.md#project-language)).
- Where nothing exists yet, the German is written directly in German from the situation, not from the English sentence.
- Keys stay the same in every language, so the game logic never knows which language it is in. What a key says may differ between languages; placeholders such as `{name}` stay the same.

## Which language holds

`src/core/languages.js` keeps the language that holds now, a value that stays until it is set again. Only what is spoken or written asks for it; the controller, the model and the stations' logic stay as they are.

| Where | Language | Set by |
| --- | --- | --- |
| Landing page, install page, parents' area, the cards on the game page | the device's | `settings.language` chosen in the parents' area; without it the browser's |
| While a child plays (speech, the goodbye when tired) | the child's | `profile.language`, chosen per child in the parents' area; a new child gets the device's |
| Anywhere, for checking | the address | `?lang=de` wins over both and is kept on links between the pages; never stored |

**Ready.** A language comes into the choice only when everything a child can hear in it is there (`ready: true` in `LANGUAGES`), so that no child hears half one language and half the other. Until then the choice is hidden and the language can only be looked at with `?lang=<code>`. English and German are ready. A stored language that is not ready is kept but not used.

## Where the texts are

| What | File | |
| --- | --- | --- |
| Website texts (all pages) | `content/lang/ui.js` | one table per language, same keys. The static pages keep their English text, marked with `data-t="key"` (also `data-t-label`, `data-t-content`); a test checks it is the same as the table. `src/frame/i18n.js` writes the page's language in (`translatePage`) and gives `t(key, vars)` to the scripts |
| Skill names, activity tips, station names for parents | `content/lang/<code>/model.js` | English comes from the model itself; `src/frame/model-text.js` picks |
| Character names | `content/lang/<code>/names.js` | German with its cases: `nom` (der Bär), `acc` (den Bären), `dat` (dem Bären) and the pronoun |
| Question phrasings | `content/lang/<code>/phrasings.js` | same question types and age groups as `content/model/phrasings.js`; `phrasingsFor(question, group, code)` picks |
| Terms | `content/lang/<code>/terms.js` | the same term ids, found in that language ("three more" is "drei dazu") |
| A station's own question wording | `src/stations/<id>/phrasings.js` | optional; one table per language with the same question types and every age group; `checkOwnPhrasings` holds it to the same rules |
| What the friends say in every station | `content/lang/talk.js` | one table per language, same keys ("Let's check.") |
| Number words | `content/lang/numbers.js` | up to twenty; `word(n)` in `src/play/visit.js` |
| What the characters say in a station | `src/stations/<id>/lines.js` | one table per language, same keys; `words` holds what the questions fill in (things, the singular, the figure with its cases, place, hideout) |

## Sentences and checks

`npm run check` holds every language's phrasings to the same rules as the English ones (`checkSentence(sentence, group, code)`): words per sentence by age group, no question tag ("oder?"), no negative question ("Ist das nicht …?"), no sounds or verdicts ("Hm", "Super", "Richtig"), no quotation marks, and no words on how to operate the game ("tipp an", "drück"). Each German phrasing uses exactly the terms of its question, so it is as hard as the English one, and only placeholders the English phrasings of the question use, because those are what a station fills in.

**Cases.** A placeholder can name a case: `{figure.dat}` ("den Enten"), `{who.acc}`. `{who}` is always who does something ("der Bär"). Character names in German come with their cases (`content/lang/de/names.js`).

**One, not "1 Enten".** `fill` turns "1 Enten" into "eine Ente" (the station's `singular`) and the verb after or before a 1 into the singular ("1 kommt dazu", "dort ist 1 versteckt"). A name after a full stop starts with a capital letter.

`test/german-pond.test.mjs` plays 200 pond visits in German and fails on any English word, any unfilled placeholder and any "1 Enten".

## Voices

The speaker takes a device voice in the language that holds when it is made (`new Speaker({ language })`, by default the current one): a local voice first, regional ones in the browser's order. The voices for a girl's or a boy's voice of the player's character are known by their names, English and German ones (from Eulentour).

## Adding a language

1. Add it to `LANGUAGES` with `ready: false`.
2. Write its table in `content/lang/ui.js`, `content/lang/<code>/model.js` and `names.js`, and everything a station says. The tests list what is missing.
3. Look at it with `?lang=<code>`.
4. Set `ready: true` once nothing is missing. Then it is in the choice.

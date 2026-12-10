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

**One folder per language** (`content/lang/<code>/`), listed in one place (`content/lang/index.js`, `PACKS`). The game's code names no language: it asks the pack of the language that holds for the part it needs, and a test fails if a script names `en` or `de` or imports one language's files directly. A station does the same in small: one file per language in `lines/` and `phrasings/`, one line per language in its `lines.js` and `phrasings.js`.

| What | File | |
| --- | --- | --- |
| Website texts (all pages) | `content/lang/<code>/ui.js` | one table per language, same keys. The static pages keep their English text, marked with `data-t="key"` (also `data-t-label`, `data-t-content`); a test checks it is the same as the table. `src/frame/i18n.js` writes the page's language in (`translatePage`) and gives `t(key, vars)` to the scripts |
| Skill names, activity tips, station names for parents | `content/lang/<code>/model.js` | English comes from the model itself; `src/frame/model-text.js` picks |
| Character names | `content/lang/<code>/names.js` | German with its cases: `nom` (der Bär), `acc` (den Bären), `dat` (dem Bären) and the pronoun |
| Question phrasings | `content/lang/<code>/phrasings.js` | same question types and age groups as `content/model/phrasings.js`; `phrasingsFor(question, group, code)` picks |
| Terms | `content/lang/<code>/terms.js` | the same term ids, found in that language ("three more" is "drei dazu") |
| A station's own question wording | `src/stations/<id>/phrasings/<code>.js` | optional; one file per language with the same question types and every age group; `checkOwnPhrasings` holds it to the same rules |
| What the friends say in every station | `content/lang/<code>/talk.js` | same keys (taking up an answer, "Shall we look together?"), and the labels for screen readers |
| Number words | `content/lang/<code>/numbers.js` | up to twenty; `word(n)` in `src/play/visit.js` |
| Grammar | `content/lang/<code>/grammar.js` | what the game needs when it puts sentences together: the verb after the number 1 (`one`), and what a question must not do in this language (`sentence`: question tag, negative question, verdict, operating words), the words that point at a thing (`pointing`: a line with one needs a pointing mark, [stage](stage.md#the-pointer)), and optionally words some device voices say wrongly, written the way they should sound (`ear`, only for the speech engine; the caption keeps the real spelling) |
| What the characters say in a station | `src/stations/<id>/lines/<code>.js` | one file per language, same keys; `words` holds what the questions fill in (things, the singular, the figure with its cases, place) |

## Sentences and checks

`npm run check` holds every language's phrasings to the same rules as the English ones (`checkSentence(sentence, group, code)`): sentences in a row by age group (no limit on words per sentence; shorter is still better when it says the same), no question tag ("oder?"), no negative question ("Ist das nicht …?"), no sounds or verdicts ("Hm", "Super", "Richtig"), no quotation marks, and no words on how to operate the game ("tipp an", "drück"). Each German phrasing uses exactly the terms of its question, so it is as hard as the English one, and only placeholders the English phrasings of the question use, because those are what a station fills in.

**Cases.** A placeholder can name a case: `{figure.dat}` ("den Enten"), `{who.acc}`. `{who}` is always who does something ("der Bär"). Character names in German come with their cases (`content/lang/de/names.js`).

**One, not "1 Enten".** `fill` turns "1 Enten" into "eine Ente" (the station's `singular`) and the verb after or before a 1 into the singular ("1 kommt dazu", "dort ist 1 versteckt"), with the rules of the language's own `grammar.js`. A language without such rules, or without cases in its names, needs none. A name after a full stop starts with a capital letter.

`test/german-pond.test.mjs` plays 200 pond visits in German and fails on any English word, any unfilled placeholder and any "1 Enten".

## Voices

The speaker takes a device voice in the language that holds when it is made (`new Speaker({ language })`, by default the current one): a local voice first, regional ones in the browser's order. The voices for a girl's or a boy's voice of the player's character are known by their names, English and German ones (from Eulentour).

## Adding a language

1. Add it to `LANGUAGES` (`src/core/languages.js`) with `ready: false`.
2. Copy a folder in `content/lang/` and write it in the language: `grammar.js`, `numbers.js`, `talk.js`, `ui.js`, `names.js`, `model.js`, `phrasings.js`, `terms.js`. Add the folder to `PACKS` in `content/lang/index.js`.
3. For every station, add `lines/<code>.js` (and `phrasings/<code>.js` if the station has its own wording) and one line in the station's `lines.js` and `phrasings.js`.
4. The tests list what is missing. Look at it with `?lang=<code>`.
5. Set `ready: true` once nothing is missing. Then it is in the choice.

**Not there yet, and needed for some languages:**

- **Script and font.** The game's font (Fredoka) has Latin letters only. Nepali, Arabic or Chinese need a font of their own in `fonts/`. Children do not read, so this concerns the website, the parents' area and the captions.
- **Right to left.** Arabic or Hebrew need the website mirrored (`dir="rtl"`); nothing does that yet.
- **Voices.** Speech uses the device's voices. A language the device has no voice for stays silent; then the captions show. Known girl and boy voice names are listed in `src/stage/voices.js` and want names for the new language.
- **Plural forms.** `singular` covers one and many. A language with more forms (Russian, Arabic) needs its own rule in its `grammar.js`.

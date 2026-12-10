// Playing in the treehouse's own wording of its questions (content/model/phrasings.js has the shared wording):
// putting balls back, how many are missing at the machine and in the track, and how many beads Piko hid. Same rules as the shared
// phrasings (content/model/index.js, checkOwnPhrasings). One file per language.
import en, { machine as enMachine, left as enLeft, colour as enColour, kept as enKept, on as enOn } from './play-phrasings/en.js';
import de, { machine as deMachine, left as deLeft, colour as deColour, kept as deKept, on as deOn } from './play-phrasings/de.js';

export default { en, de };
// The same question type in other words for one event: { eventId: { language: { type: … } } }.
export const EVENT_PHRASINGS = {
  'play-treehouse.game': { en: enMachine, de: deMachine },
  'play-treehouse.left': { en: enLeft, de: deLeft },
  'play-treehouse.colour': { en: enColour, de: deColour },
  'play-treehouse.kept': { en: enKept, de: deKept },
  'play-treehouse.on': { en: enOn, de: deOn },
};

// Questions whose wording here uses other terms than the shared wording.
export const TERMS = {};
export const EVENT_TERMS = { 'play-treehouse.game': { 'N15:recognize': ['how many'], 'N2:recognize': ['how many'] }, 'play-treehouse.on': { 'N18:apply': [] }, 'play-treehouse.left': { 'N15:apply': ['how many', 'missing'] }, 'play-treehouse.colour': { 'N8-more:recognize': [] }, 'play-treehouse.kept': {} };

// The parts of the data model that parents read, in the language of the page: skill names, the everyday
// tip of an activity, station names. English comes from the model itself (content/model/); every other
// language from content/lang/<code>/model.js.
import { language, SOURCE } from '../core/languages.js';
import * as de from '../../content/lang/de/model.js';

export const MODEL_TEXT = { de };

const own = (code) => (code === SOURCE ? null : MODEL_TEXT[code]);

export const skillName = (m, id, code = language()) => own(code)?.skills[id] ?? m.skill[id]?.name ?? id;

export const activityTip = (m, id, code = language()) => own(code)?.activities[id]?.tip ?? m.activity[id]?.parents?.tip ?? '';

export const stationName = (m, id, code = language()) => own(code)?.stations[id] ?? m.station[id]?.name ?? id;

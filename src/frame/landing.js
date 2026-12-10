// The landing page (index.html): draws the friends, lists the places that can be played today and the ones
// still coming, and offers the install button where the browser has one. The places come from the station
// registry, so a new station shows up here by itself.
import { model } from '../../content/model/index.js';
import { PLACE_IDS } from '../stations/index.js';
import { figure, face, nameOf, PICKABLE } from './faces.js';
import { registerOffline } from './offline.js';
import { wireInstall } from './install.js';
import { translatePage, t } from './i18n.js';
import { stationName } from './model-text.js';
import { followDevice } from './screen.js';

// The places of Version 1 (docs/concept.md, the road to Version 1), in the order they come. Their names
// are in content/lang/ui.js (place.<id> and place.<id>.what).
export const ROADMAP = ['crossroads', 'pond', 'pasture', 'picnic', 'brook', 'playground', 'home', 'treehouse'];

followDevice();
translatePage();

const friends = document.getElementById('friends');
if (friends) friends.innerHTML = ['fox', 'piko', 'smiley', 'bear'].filter((c) => c === 'piko' || PICKABLE.includes(c)).map((c) => figure(c)).join('');

const cast = document.getElementById('cast');
if (cast) cast.innerHTML = PICKABLE.map((c) => `<li>${face(c, { label: '' })}<span>${nameOf(c)}</span></li>`).join('');

const places = document.getElementById('places');
if (places) {
  const ready = new Set(PLACE_IDS);
  const known = ROADMAP.map((id) => ({ id, name: t(`place.${id}`), what: t(`place.${id}.what`) }))
    .concat(PLACE_IDS.filter((id) => !ROADMAP.includes(id)).map((id) => ({ id, name: stationName(model, id), what: '' })));
  places.innerHTML = known.map((p) => `<li class="${ready.has(p.id) ? 'ready' : 'coming'}"><b>${p.name}</b><span>${p.what}</span><em>${t(ready.has(p.id) ? 'landing.playNow' : 'landing.comingSoon')}</em></li>`).join('');
}

registerOffline();
wireInstall();

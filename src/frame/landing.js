// The landing page (index.html): the crossroads with the friends, a day with Piko, the places that can be
// played today and the ones still coming, and the install button where the browser has one. The places come
// from the station registry, so a new station shows up here by itself.
import { model } from '../../content/model/index.js';
import { PLACE_IDS, STATIONS } from '../stations/index.js';
import { face, nameOf, PICKABLE } from './faces.js';
import { crossroadsPicture, signPicture } from './scene.js';
import { registerOffline } from './offline.js';
import { wireInstall } from './install.js';
import { translatePage, t } from './i18n.js';
import { stationName, activityTip } from './model-text.js';
import { followDevice } from './screen.js';

// The places of Version 1 (docs/concept.md, the road to Version 1), in the order they come. Their names
// are in content/lang/<code>/ui.js (place.<id> and place.<id>.what).
export const ROADMAP = ['crossroads', 'pond', 'pasture', 'picnic', 'brook', 'playground', 'home', 'treehouse'];
// The signs at the crossroads (src/stage/backdrops/crossroads.js) and the places behind them.
const BEHIND = { pond: ['pond'], meadow: ['pasture', 'picnic'], playground: ['playground'], home: ['home'] };

followDevice();
translatePage();

const ready = new Set(PLACE_IDS);
// A secret place (the treehouse) can be played, but only when Piko invites the child.
const secret = new Set(STATIONS.filter((s) => s.secret).map((s) => s.id));
const signs = Object.keys(BEHIND).filter((s) => BEHIND[s].some((p) => ready.has(p)));

const scene = document.getElementById('scene');
if (scene) scene.innerHTML = crossroadsPicture({ built: signs });

// The little pictures of "A day with Piko": two signs of the signpost, the friends who try it out, the way home.
const pics = {
  meadow: () => signPicture('meadow'),
  pond: () => signPicture('pond'),
  friends: () => `<span class="pair">${face('piko', { label: '' })}${face('fox', { label: '' })}</span>`,
  home: () => signPicture('home', { points: 'left' }),
};
for (const el of document.querySelectorAll('[data-pic]')) el.innerHTML = pics[el.dataset.pic]?.() ?? '';

const cast = document.getElementById('cast');
if (cast) cast.innerHTML = PICKABLE.map((c) => `<li>${face(c, { label: '' })}<span>${nameOf(c)}</span></li>`).join('');

const places = document.getElementById('places');
if (places) {
  const known = ROADMAP.map((id) => ({ id, name: t(`place.${id}`), what: t(`place.${id}.what`) }))
    .concat(PLACE_IDS.filter((id) => !ROADMAP.includes(id)).map((id) => ({ id, name: stationName(model, id), what: '' })));
  const how = (id) => (secret.has(id) ? 'secret' : ready.has(id) ? 'ready' : 'coming');
  const label = { ready: 'landing.playNow', secret: 'landing.byInvitation', coming: 'landing.comingSoon' };
  places.innerHTML = known.map((p) => `<li class="${how(p.id)}"><b>${p.name}</b><span>${p.what}</span><em>${t(label[how(p.id)])}</em></li>`).join('');
}

// Beside "For parents": the children's faces and an idea for everyday life, the way the parents' area shows them.
const parents = document.getElementById('parents-pic');
if (parents) {
  const tip = activityTip(model, 'feed-ducks');
  parents.innerHTML = `<div class="faces">${['fox', 'smiley', 'bear'].filter((c) => PICKABLE.includes(c)).map((c) => face(c, { label: '' })).join('')}</div>
    ${tip ? `<div class="everyday"><b>${t('child.everyday')}</b><p>${tip}</p></div>` : ''}`;
}

registerOffline();
wireInstall();

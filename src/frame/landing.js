// The landing page (index.html): draws the friends, lists the places that can be played today and the ones
// still coming, and offers the install button where the browser has one. The places come from the station
// registry, so a new station shows up here by itself.
import { model } from '../../content/model/index.js';
import { STATION_IDS } from '../stations/index.js';
import { figure, face, nameOf, PICKABLE } from './faces.js';
import { registerOffline } from './offline.js';
import { wireInstall } from './install.js';

// The places of Version 1 (docs/concept.md, the road to Version 1), in the order they come.
export const ROADMAP = [
  { id: 'pond', name: 'Pond', what: 'Feeding the ducks' },
  { id: 'picnic', name: 'Picnic', what: 'Sharing juice and biscuits' },
  { id: 'brook', name: 'Brook', what: 'Building a bridge' },
  { id: 'playground', name: 'Playground', what: 'Slide, seesaw, sandpit and the ice-cream van' },
  { id: 'home', name: 'Home', what: 'Cake, dinner and the staircase to the loft bed' },
  { id: 'treehouse', name: 'Treehouse', what: "Piko's secret games" },
];

const friends = document.getElementById('friends');
if (friends) friends.innerHTML = ['fox', 'piko', 'smiley', 'bear'].filter((c) => c === 'piko' || PICKABLE.includes(c)).map((c) => figure(c)).join('');

const cast = document.getElementById('cast');
if (cast) cast.innerHTML = PICKABLE.map((c) => `<li>${face(c, { label: '' })}<span>${nameOf(c)}</span></li>`).join('');

const places = document.getElementById('places');
if (places) {
  const ready = new Set(STATION_IDS);
  const known = ROADMAP.concat(STATION_IDS.filter((id) => !ROADMAP.some((r) => r.id === id)).map((id) => ({ id, name: model.station[id]?.name ?? id, what: '' })));
  places.innerHTML = known.map((p) => `<li class="${ready.has(p.id) ? 'ready' : 'coming'}"><b>${p.name}</b><span>${p.what}</span><em>${ready.has(p.id) ? 'Play now' : 'Coming soon'}</em></li>`).join('');
}

registerOffline();
wireInstall();

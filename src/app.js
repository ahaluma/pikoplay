// dev.html: choose a character and an age, then visit the pond. A development stand-in: the frame (start
// page, parents' area, storage, offline) replaces it in step 4 and plays src/stations/pond/index.js itself.
import { model } from '../content/model/index.js';
import { plan, rememberVisit, childOf } from './core/controller.js';
import { stamp } from './stage/figures.js';
import { switches } from './stage/tools.js';
import * as pond from './stations/pond/index.js';
import { PICKABLE, CHARACTERS } from '../content/characters.js';

const KEY = 'pikoplay.dev';
const label = (c) => CHARACTERS[c].name.replace(/^the /, '').replace(/^./, (a) => a.toUpperCase());
const app = document.getElementById('app');
// ?fast plays everything at 3 % of the time, ?mute shows captions instead of voices (src/stage/tools.js).
const s = switches(location.search);

const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } };
const save = (data) => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* private mode: nothing kept */ } };
const today = () => new Date().toISOString().slice(0, 10);

function startScreen() {
  const data = load();
  let player = data.state?.profile?.character ?? 'smiley', age = data.state?.profile?.age ?? 4;
  app.innerHTML = `<div class="start"><h1>PikoPlay</h1><p>Who are you?</p><div class="choices characters"></div>
    <p>How old are you?</p><div class="choices ages"></div>
    <button class="go">Go to the pond</button>
    <p class="small">Development version: only the pond, only in English.</p></div>`;
  const chars = app.querySelector('.characters');
  for (const c of PICKABLE) {
    const b = document.createElement('button');
    b.className = 'pick';
    b.dataset.c = c;
    b.innerHTML = `<svg viewBox="-30 -30 60 60"><defs><clipPath id="circle"><circle r="27"/></clipPath></defs>${stamp(c)}</svg>${label(c)}`;
    chars.append(b);
  }
  const ages = app.querySelector('.ages');
  for (const a of [3, 4, 5, 6]) ages.insertAdjacentHTML('beforeend', `<button data-age="${a}">${a}</button>`);
  const mark = () => {
    chars.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === player)));
    ages.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.age) === age)));
  };
  chars.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { player = b.dataset.c; mark(); } });
  ages.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { age = Number(b.dataset.age); mark(); } });
  mark();
  app.querySelector('.go').addEventListener('click', () => {
    const d = load();
    const changed = d.state?.profile?.age !== age;
    d.state = { ...(changed ? {} : d.state), profile: { ...(d.state?.profile ?? {}), age, character: player } };
    save(d);
    play();
  });
}

async function play() {
  const data = load();
  let state = data.state;
  let memory = { ...(data.memory ?? {}), today: data.memory?.day === today() ? data.memory.today ?? [] : [], day: today() };
  const p = plan(model, childOf(state), { memory, now: Date.now() });
  app.innerHTML = '<div id="stage"></div>';
  const root = app.querySelector('#stage');
  const child = { name: 'dev', age: state.profile.age, character: state.profile.character, state, memory };
  ({ state } = await pond.play({ root, child, model, plan: p, speed: s.tempo, mute: s.mute }));
  memory = rememberVisit(model, memory, p, Date.now());
  save({ ...load(), state, memory });
  const again = document.createElement('div');
  again.className = 'again';
  again.innerHTML = '<button class="more">Play again</button><button class="home">Start</button>';
  root.append(again);
  again.querySelector('.more').addEventListener('click', play);
  again.querySelector('.home').addEventListener('click', startScreen);
}

startScreen();

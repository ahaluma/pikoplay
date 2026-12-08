// PikoPlay in the browser, for now: choose a character and an age, then visit the pond. The real frame
// (start page, parents' area, storage, offline) comes in its own step (docs/concept.md, road to Version 1).
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan, rememberVisit, childOf } from './core/controller.js';
import { playVisit } from './play/visit.js';
import { Stage, badge } from './stage/stage.js';
import { CHOICES, NAMES } from './stage/figures.js';
import feedDucks from './stations/pond/feed-ducks.js';

const KEY = 'pikoplay.dev';
const SCRIPTS = { 'feed-ducks': feedDucks };
const app = document.getElementById('app');
const params = new URLSearchParams(location.search);
// ?speed=0.2 plays five times faster (for trying things out); ?mute turns the voices off.
const speed = Number(params.get('speed') ?? 1);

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
  for (const c of CHOICES) {
    const b = document.createElement('button');
    b.className = 'pick';
    b.dataset.c = c;
    b.innerHTML = `<svg viewBox="-30 -30 60 60">${badge(c)}</svg>${NAMES[c]}`;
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
  const sm = stateModels.find((s) => s.activity === p.activity);
  const others = CHOICES.filter((c) => c !== state.profile.character);
  const guest = p.setup.guests ? others[Math.floor(Math.random() * others.length)] : null;
  app.innerHTML = '';
  const stage = new Stage(app, { speed });
  if (params.has('mute')) stage.speaker.on = false;
  stage.speaker.wake();
  const result = await playVisit({ model, sm, plan: p, script: SCRIPTS[p.activity], stage, cast: { player: state.profile.character, guest }, state, day: today() });
  state = result.state;
  memory = rememberVisit(model, memory, p, Date.now());
  save({ ...load(), state, memory });
  const again = document.createElement('div');
  again.className = 'again';
  again.innerHTML = '<button class="more">Play again</button><button class="home">Start</button>';
  app.querySelector('.stage').append(again);
  again.querySelector('.more').addEventListener('click', play);
  again.querySelector('.home').addEventListener('click', startScreen);
}

startScreen();

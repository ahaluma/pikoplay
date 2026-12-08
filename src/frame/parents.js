// The parents' area (parents.html, docs/frame.md#parents-area). Behind a written gate. Everything a parent
// sets up or wants to know: the children (add, edit, remove, up to six), the play time, what each child can
// do in plain sentences with an idea for everyday life, a backup file, and deleting everything.
import { model } from '../../content/model/index.js';
import { load, update, save, clearAll, backupText, backupName, readBackup, emptyData } from './storage.js';
import { SEXES, AGES, MINUTES, COUNTS_TO, NAME_LENGTH, MAX_CHILDREN, cleanName, newChild, addChild, editChild, removeChild,
  resetLearning, restartToday, childById, canAdd, timeLeft, playedToday } from './children.js';
import { report, summaryLine } from './report.js';
import { gateTask, solves, isOpen, open } from './gate.js';
import { face, nameOf, PICKABLE } from './faces.js';
import { registerOffline } from './offline.js';

const main = document.getElementById('parents');
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const countsText = (v) => (v ? `up to ${v}` : 'Not sure');
const SEX_TEXT = { girl: 'Girl', boy: 'Boy', none: 'Not given' };
const minutesText = (ms) => Math.round(ms / 60000);

// ---------- The gate

function gate(then) {
  if (isOpen()) return then();
  const show = (wrong = false) => {
    const task = gateTask();
    main.innerHTML = `<section class="panel gate"><h1>For parents</h1><p>Please solve this to open the parents' area.</p>
      <form autocomplete="off"><label for="gate-answer">What is ${task.a} times ${task.b}?</label>
      <div class="row"><input id="gate-answer" inputmode="numeric" pattern="[0-9]*" maxlength="4" enterkeyhint="done" autofocus><button class="primary">Open</button></div>
      ${wrong ? '<p class="note" role="alert">That was not right. Here is a new one.</p>' : ''}</form>
      <p><a href="play.html">Back to the game</a></p></section>`;
    main.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!solves(task, main.querySelector('#gate-answer').value)) return show(true);
      open();
      then();
    });
  };
  show();
}

// ---------- Overview: all children

function overview() {
  const data = load();
  const cards = data.children.map((c) => {
    const left = timeLeft(c);
    return `<a class="kid" href="#child/${esc(c.id)}">${face(c.state.profile.character, { label: '' })}
      <span><b>${esc(c.name)}</b>, ${c.state.profile.age} years<br><small>${esc(summaryLine(model, c))}</small><br>
      <small>${left > 0 ? `Today: ${minutesText(playedToday(c))} of ${c.minutes} minutes played` : 'Play time for today is over'}</small></span></a>`;
  }).join('');
  main.innerHTML = `<section class="panel"><h1>Your children</h1>
    ${data.children.length ? `<div class="kids">${cards}</div>` : '<p>No child yet. Add one to start playing.</p>'}
    ${canAdd(data) ? '<a class="primary" href="#add">Add a child</a>' : `<p class="note">${MAX_CHILDREN} children is the most per device.</p>`}
    </section>
    ${dataSection(data)}
    ${helpSection()}`;
  wireData();
}

// ---------- Add or edit a child

const choice = (name, values, chosen, text = (v) => v) => `<div class="choice" role="radiogroup">${values.map((v) => `<label><input type="radio" name="${name}" value="${v}"${v === chosen ? ' checked' : ''}><span>${text(v)}</span></label>`).join('')}</div>`;

function form(child = null) {
  const data = load();
  if (!child && !canAdd(data)) { location.hash = ''; return; }
  const p = child?.state.profile ?? { age: 4, character: 'smiley', countsTo: null };
  main.innerHTML = `<section class="panel"><h1>${child ? `Edit ${esc(child.name)}` : 'Add a child'}</h1>
    <form class="child-form" autocomplete="off">
      <label for="name">Name</label><input id="name" name="name" maxlength="${NAME_LENGTH}" autocapitalize="words" spellcheck="false" value="${esc(child?.name ?? '')}" required>
      <p class="note">The friends in the game call the child by this name.</p>
      <fieldset><legend>Sex</legend>${choice('sex', [...SEXES, 'none'], p.sex ?? 'none', (v) => SEX_TEXT[v])}
        <p class="note">Optional. The child's character then speaks with a girl's or a boy's voice.</p></fieldset>
      <fieldset><legend>Age</legend>${choice('age', AGES, p.age)}</fieldset>
      <fieldset><legend>Play time per day, in minutes</legend>${choice('minutes', MINUTES, child?.minutes ?? data.settings.minutes)}
        <p class="note">When it is over, the friends get tired and say goodbye until tomorrow.</p></fieldset>
      <fieldset><legend>Counts safely up to</legend>${choice('countsTo', COUNTS_TO, p.countsTo ?? 0, countsText)}
        <p class="note">Optional. The game starts its counting questions there and checks while playing.</p></fieldset>
      <fieldset><legend>Which character is the child?</legend><div class="choice characters">${PICKABLE.map((c) => `<label><input type="radio" name="character" value="${c}"${c === p.character ? ' checked' : ''}><span>${face(c)}<small>${esc(nameOf(c))}</small></span></label>`).join('')}</div></fieldset>
      <div class="buttons"><a class="secondary" href="${child ? `#child/${esc(child.id)}` : '#'}">Cancel</a><button class="primary">${child ? 'Save' : 'Add'}</button></div>
    </form></section>`;
  const f = main.querySelector('form');
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(f));
    const fields = { name: v.name, age: Number(v.age), minutes: Number(v.minutes), countsTo: Number(v.countsTo), character: v.character, sex: v.sex === 'none' ? null : v.sex };
    if (!cleanName(fields.name)) { f.name.focus(); return; }
    if (child) {
      update((d) => editChild(d, child.id, fields));
      location.hash = `#child/${child.id}`;
    } else {
      const c = newChild(fields);
      update((d) => addChild(d, c));
      location.hash = `#child/${c.id}`;
    }
  });
}

// ---------- One child

function childPage(id) {
  const child = childById(load(), id);
  if (!child) { location.hash = ''; return; }
  const r = report(model, child), p = child.state.profile;
  const list = (items, empty) => (items.length ? `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : `<p class="note">${empty}</p>`);
  const left = timeLeft(child);
  main.innerHTML = `<p><a href="#">All children</a></p>
    <section class="panel"><div class="child-head">${face(p.character, { label: '' })}<div><h1>${esc(child.name)}</h1>
      <p>${p.sex ? `${SEX_TEXT[p.sex]}, ` : ''}${p.age} years, plays as ${esc(nameOf(p.character))}, ${child.minutes} minutes a day</p></div></div>
      <div class="buttons"><a class="secondary" href="#edit/${esc(child.id)}">Edit</a>
      ${left > 0 ? '' : '<button class="secondary" data-act="again">Play again today</button>'}</div></section>
    <section class="panel"><h2>For everyday life</h2><p>${esc(r.tip)}</p></section>
    <section class="panel"><h2>What ${esc(child.name)} is learning</h2>
      ${r.played ? '' : '<p class="note">Nothing played yet. This fills up while your child plays.</p>'}
      <h3>Practising now</h3>${list(r.practising, 'Nothing yet.')}
      <h3>Coming next</h3>${list(r.next, 'Nothing new right now.')}
      <h3>Can already, shown while playing</h3>${list(r.secure, 'Nothing shown securely yet.')}
      <p class="note">"Shown securely" means answered right from at least two sides (for example doing it and checking a friend's claim), on two different days. It is an estimate, not a test.</p></section>
    <section class="panel"><h2>Data of ${esc(child.name)}</h2>
      <div class="buttons"><button class="secondary" data-act="reset">Start learning from scratch</button><button class="danger" data-act="remove">Remove ${esc(child.name)}</button></div>
      <div class="confirm" hidden></div></section>`;
  main.querySelector('[data-act=again]')?.addEventListener('click', () => { update((d) => restartToday(d, id)); childPage(id); });
  main.querySelector('[data-act=reset]').addEventListener('click', () => confirm(`Start ${esc(child.name)}'s learning from scratch? Name, age, character and play time stay.`, 'Start from scratch', () => { update((d) => resetLearning(d, id)); childPage(id); }));
  main.querySelector('[data-act=remove]').addEventListener('click', () => confirm(`Remove ${esc(child.name)} and everything ${esc(child.name)} played?`, 'Remove', () => { update((d) => removeChild(d, id)); location.hash = ''; }));
}

// Asks once, in place, with Cancel and a red button.
function confirm(question, yes, then) {
  const box = main.querySelector('.confirm');
  box.hidden = false;
  box.innerHTML = `<p>${question}</p><div class="buttons"><button class="secondary" data-c="no">Cancel</button><button class="danger" data-c="yes">${yes}</button></div>`;
  box.querySelector('[data-c=no]').addEventListener('click', () => { box.hidden = true; });
  box.querySelector('[data-c=yes]').addEventListener('click', then);
  box.scrollIntoView({ block: 'nearest' });
}

// ---------- Data: keep, back up, delete

function dataSection(data) {
  return `<section class="panel"><h2>Data on this device</h2>
    <p>Everything stays in this browser on this device. There is no account and nothing is sent anywhere.</p>
    <p class="note" id="persist-status"></p>
    <div class="buttons">${data.children.length ? '<button class="secondary" data-act="backup">Download a backup</button>' : ''}
      <label class="secondary file">Load a backup<input type="file" accept=".json,application/json" hidden data-act="restore"></label>
      ${data.children.length ? '<button class="danger" data-act="wipe">Delete everything</button>' : ''}</div>
    <div class="confirm" hidden></div></section>`;
}

async function wireData() {
  const status = main.querySelector('#persist-status');
  const s = navigator.storage;
  if (s?.persisted) {
    const kept = await s.persisted().catch(() => false);
    status.innerHTML = kept ? 'This browser keeps the data permanently.'
      : 'The browser may clear the data when space runs low or after weeks without a visit. <button class="link" data-act="persist">Ask to keep it</button> or download a backup now and then.';
    status.querySelector('[data-act=persist]')?.addEventListener('click', async () => { await s.persist().catch(() => false); wireData(); });
  }
  main.querySelector('[data-act=backup]')?.addEventListener('click', () => {
    const data = load(), url = URL.createObjectURL(new Blob([backupText(data)], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: backupName(data) });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  main.querySelector('[data-act=restore]').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const data = readBackup(await file.text());
    if (!data) { confirmData('This file is not a PikoPlay backup, or it holds no child.', null); return; }
    confirmData(`Load this backup with ${data.children.map((c) => esc(c.name)).join(', ')}? It replaces everything on this device.`, () => { save(data); location.hash = ''; overview(); });
  });
  main.querySelector('[data-act=wipe]')?.addEventListener('click', () => confirmData('Delete all children and everything they played on this device? Download a backup first if you want to keep it.', () => { clearAll(); save(emptyData()); overview(); }));
}

function confirmData(question, then) {
  const box = main.querySelectorAll('.confirm');
  const el = box[box.length - 1];
  el.hidden = false;
  el.innerHTML = `<p>${question}</p><div class="buttons"><button class="secondary" data-c="no">${then ? 'Cancel' : 'OK'}</button>${then ? '<button class="danger" data-c="yes">Yes</button>' : ''}</div>`;
  el.querySelector('[data-c=no]').addEventListener('click', () => { el.hidden = true; });
  el.querySelector('[data-c=yes]')?.addEventListener('click', then);
}

function helpSection() {
  return `<section class="panel help"><h2>Help</h2>
    <details><summary>How PikoPlay works</summary><p>Your child walks through a small world as its own character, together with Piko the owl and other friends. Maths is what the situation needs anyway: how many ducks, is there enough bread. There are no points, stars or streaks, and doing nothing is never a mistake.</p></details>
    <details><summary>Good to know while playing</summary><ul><li>Turn the sound on: everything is spoken, your child does not need to read.</li><li>The game plays full screen and sideways. Hold the device sideways.</li><li>Each child taps their own picture to start. The house in the corner goes back.</li><li>When the play time is over, the friends get tired. You can give more time here with "Play again today".</li></ul></details>
    <details><summary>Privacy</summary><p>PikoPlay stores everything only in this browser. No account, no tracking, no ads. Speech uses your device's own voice.</p></details>
    <details><summary>Install and offline</summary><p>Once opened, PikoPlay also works without internet. <a href="install.html">Install it on the home screen</a> for the best full-screen experience.</p></details>
  </section>`;
}

// ---------- Routing by the address: #, #add, #child/<id>, #edit/<id>

function route() {
  const [what, id] = location.hash.slice(1).split('/');
  if (what === 'add') form();
  else if (what === 'edit') form(childById(load(), id));
  else if (what === 'child') childPage(id);
  else overview();
  scrollTo(0, 0);
}

addEventListener('hashchange', () => gate(route));
registerOffline();
gate(route);

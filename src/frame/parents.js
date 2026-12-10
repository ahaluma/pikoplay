// The parents' area (parents.html, docs/frame.md#parents-area). Behind a written gate. Everything a parent
// sets up or wants to know: the children (add, edit, remove, up to six), the play time, what each child can
// do in plain sentences with an idea for everyday life, a backup file, and deleting everything.
import { model } from '../../content/model/index.js';
import { load, update, save, clearAll, backupText, backupName, readBackup, emptyData, keepRun, removeRun, runById } from './storage.js';
import { SEXES, AGES, MINUTES, COUNTS_TO, NAME_LENGTH, MAX_CHILDREN, cleanName, newChild, addChild, editChild, removeChild,
  resetLearning, restartToday, childById, canAdd, nameTaken, timeLeft, playedToday, mayPlayAgain } from './children.js';
import { report, summaryLine } from './report.js';
import { gateTask, solves, isOpen, open } from './gate.js';
import { face, nameOf, PICKABLE } from './faces.js';
import { registerOffline } from './offline.js';
import { translatePage, deviceLanguage, keepAddressLanguage, t, languageName } from './i18n.js';
import { choosable, languageFromBrowser, language, bcp } from '../core/languages.js';
import { newRun } from '../core/thorough.js';
import { runReport } from './run-report.js';
import { stationName } from './model-text.js';
import { Speaker } from '../stage/speech.js';
import { STATION_IDS } from '../stations/index.js';
import { deviceCheck, deviceVoices, chromeLink } from './device.js';
import { followDevice } from './screen.js';

followDevice();

const main = document.getElementById('parents');
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const countsText = (v) => (v ? t('form.countsUpTo', { n: v }) : t('form.notSure'));
const sexText = (v) => t(`form.${v}`);
// The languages a parent can choose here: the ready ones, and the one from ?lang= while checking. With only
// one, there is nothing to choose and the choice is not shown.
const LANGUAGE_CHOICE = choosable(location.search);
const minutesText = (ms) => Math.round(ms / 60000);

// ---------- The gate

function gate(then) {
  if (isOpen()) return then();
  const show = (wrong = false) => {
    const task = gateTask();
    main.innerHTML = `<section class="panel gate"><h1>${t('gate.h')}</h1><p>${t('gate.p')}</p>
      <form autocomplete="off"><label for="gate-answer">${t('gate.task', { a: task.a, b: task.b })}</label>
      <div class="row"><input id="gate-answer" inputmode="numeric" pattern="[0-9]*" maxlength="4" enterkeyhint="done" autofocus><button class="primary">${t('gate.open')}</button></div>
      ${wrong ? `<p class="note" role="alert">${t('gate.wrong')}</p>` : ''}</form>
      <p><a href="play.html">${t('gate.back')}</a></p></section>`;
    keepAddressLanguage(main);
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
      <span><b>${esc(c.name)}</b>, ${t('overview.years', { age: c.state.profile.age })}<br><small>${esc(summaryLine(model, c))}</small><br>
      <small>${left > 0 ? t('overview.today', { played: minutesText(playedToday(c)), minutes: c.minutes }) : t('overview.over')}</small></span></a>`;
  }).join('');
  main.innerHTML = `<section class="panel"><h1>${t('overview.h')}</h1>
    ${data.children.length ? `<div class="kids">${cards}</div>` : `<p>${t('overview.none')}</p>`}
    ${canAdd(data) ? `<a class="primary" href="#add">${t('overview.add')}</a>` : `<p class="note">${t('overview.most', { n: MAX_CHILDREN })}</p>`}
    </section>
    ${runSection(data)}
    ${languageSection()}
    ${dataSection(data)}
    ${deviceSection()}
    ${helpSection()}`;
  wireLanguage();
  wireRun();
  wireData();
  wireDevice(data);
}

// ---------- Playing it yourself: a thorough run (src/core/thorough.js) and its report

const dateText = (ms) => new Date(ms).toLocaleDateString(bcp(language()), { day: 'numeric', month: 'long' });
const placesText = (run) => (run.stations.length === STATION_IDS.length ? t('run.all') : run.stations.map((s) => stationName(model, s)).join(', '));
const playLink = (run) => `play.html?run=${encodeURIComponent(run.id)}`;

function runSection(data) {
  const runs = [...(data.runs ?? [])].reverse().map((r) => `<li>${t('run.item', { age: r.age, places: esc(placesText(r)), date: dateText(r.started) })},
    ${r.finished ? t('run.finished') : t('run.unfinished')}: <a href="#run/${esc(r.id)}">${t('run.report')}</a>${r.finished ? '' : ` · <a href="${playLink(r)}">${t('run.continue')}</a>`}</li>`).join('');
  return `<section class="panel"><h2>${t('run.h')}</h2><p>${t('run.p')}</p>
    <form class="run-form">
      <fieldset><legend>${t('run.age')}</legend>${choice('run-age', AGES, 4)}</fieldset>
      <fieldset><legend>${t('run.places')}</legend>${choice('run-places', ['all', ...STATION_IDS], 'all', (v) => (v === 'all' ? t('run.all') : esc(stationName(model, v))))}</fieldset>
      <div class="buttons"><button class="primary">${t('run.start')}</button></div>
    </form>
    ${runs ? `<h3>${t('run.list')}</h3><ul>${runs}</ul>` : ''}</section>`;
}

function wireRun() {
  const f = main.querySelector('.run-form');
  f?.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(f));
    const run = newRun(model, { age: Number(v['run-age']), stations: v['run-places'] === 'all' ? STATION_IDS : [v['run-places']] });
    update((d) => keepRun(d, run));
    const shown = new URLSearchParams(location.search).get('lang');
    location.href = playLink(run) + (shown ? `&lang=${encodeURIComponent(shown)}` : '');
  });
}

function runPage(id) {
  const run = runById(load(), id);
  if (!run) { location.hash = ''; return; }
  const r = runReport(model, run);
  const shown = (v) => (typeof v === 'boolean' ? t(v ? 'run.yes' : 'run.no') : String(v));
  const answer = (a) => {
    if (a.none) return t('run.noAnswer');
    const parts = [];
    if (a.value !== null) parts.push(t('run.answer', { value: esc(shown(a.value)) }));
    parts.push(a.correct ? t('run.fits') : t('run.notFits'));
    if (!a.correct && a.expected !== null && a.value !== null) parts.push(t('run.expected', { value: esc(shown(a.expected)) }));
    if (a.slow) parts.push(t('run.slow'));
    return parts.join(', ');
  };
  const skills = r.skills.map((s) => `<li><b>${esc(s.name)}</b>: ${t(`run.how.${s.how}`)}
    <ul>${s.answers.map((a) => `<li>${t('run.said', { text: esc(a.text) })} (${t(`run.p.${a.perspective}`)}): ${answer(a)}</li>`).join('')}</ul></li>`).join('');
  const missing = r.notReached.map((s) => `<li>${esc(s.name)} (${s.perspectives.map((p) => t(`run.p.${p}`)).join(', ')})</li>`).join('');
  const tips = [...new Map(r.places.map((p) => [p.tip, p])).values()].filter((p) => p.tip).map((p) => `<li><b>${esc(p.name)}</b>: ${esc(p.tip)}</li>`).join('');
  main.innerHTML = `<p><a href="#">${t('run.back')}</a></p>
    <section class="panel"><h1>${t('run.reportH', { age: r.age })}</h1>
      <p>${t('run.reportP', { date: dateText(r.started), asked: r.asked })}</p>
      ${r.finished ? '' : `<p class="note">${t('run.stillOpen')}</p><div class="buttons"><a class="primary" href="${playLink(run)}">${t('run.continue')}</a></div>`}</section>
    <section class="panel"><h2>${t('run.skills')}</h2>${skills ? `<ul class="run-skills">${skills}</ul>` : `<p class="note">${t('run.nothing')}</p>`}
      <p class="note">${t('run.note')}</p></section>
    ${missing ? `<section class="panel"><h2>${t(r.finished ? 'run.notReachedH' : 'run.openH')}</h2>${r.finished ? `<p class="note">${t('run.notReachedP')}</p>` : ''}<ul>${missing}</ul></section>` : ''}
    ${tips ? `<section class="panel"><h2>${t('run.everyday')}</h2><ul>${tips}</ul></section>` : ''}
    <section class="panel"><div class="buttons"><button class="danger" data-act="remove-run">${t('run.remove')}</button></div><div class="confirm" hidden></div></section>`;
  main.querySelector('[data-act=remove-run]').addEventListener('click', () => confirm(t('run.removeAsk'), t('run.removeYes'), () => { update((d) => removeRun(d, id)); location.hash = ''; }));
}

// ---------- The language of this device: the website and the parents' area

function languageSection() {
  if (LANGUAGE_CHOICE.length < 2) return '';
  return `<section class="panel"><h2>${t('language.h')}</h2><p class="note">${t('language.p')}</p>
    <form class="device-language">${choice('language', LANGUAGE_CHOICE, deviceLanguage(), languageName)}</form></section>`;
}

function wireLanguage() {
  main.querySelector('.device-language')?.addEventListener('change', (e) => {
    update((d) => ({ ...d, settings: { ...d.settings, language: e.target.value } }));
    location.reload();
  });
}

// ---------- Add or edit a child

const choice = (name, values, chosen, text = (v) => v) => `<div class="choice" role="radiogroup">${values.map((v) => `<label><input type="radio" name="${name}" value="${v}"${v === chosen ? ' checked' : ''}><span>${text(v)}</span></label>`).join('')}</div>`;

function form(child = null) {
  const data = load();
  if (!child && !canAdd(data)) { location.hash = ''; return; }
  const p = child?.state.profile ?? { age: 4, character: 'smiley', countsTo: null, language: newChildLanguage() };
  const languages = LANGUAGE_CHOICE.includes(p.language) ? LANGUAGE_CHOICE : [...LANGUAGE_CHOICE, p.language];
  main.innerHTML = `<section class="panel"><h1>${child ? t('form.edit', { name: esc(child.name) }) : t('form.add')}</h1>
    <form class="child-form" autocomplete="off">
      <label for="name">${t('form.name')}</label><input id="name" name="name" maxlength="${NAME_LENGTH}" autocapitalize="words" spellcheck="false" value="${esc(child?.name ?? '')}" required>
      <p class="note">${t('form.nameNote')}</p>
      <p class="note" role="alert" data-name-taken hidden>${t('form.nameTaken')}</p>
      <div class="say-name"><label><input type="checkbox" name="sayName"${p.sayName === false ? '' : ' checked'}> <span>${t('form.sayName')}</span></label>
        <button type="button" class="secondary" data-hear-name>${t('form.hearName')}</button></div>
      <p class="note">${t('form.sayNameNote')}</p>
      <fieldset><legend>${t('form.sex')}</legend>${choice('sex', [...SEXES, 'none'], p.sex ?? 'none', sexText)}
        <p class="note">${t('form.sexNote')}</p></fieldset>
      <fieldset><legend>${t('form.age')}</legend>${choice('age', AGES, p.age)}
        <p class="note">${t('form.ageNote')}</p></fieldset>
      ${languages.length > 1 ? `<fieldset><legend>${t('form.language')}</legend>${choice('language', languages, p.language, languageName)}
        <p class="note">${t('form.languageNote')}</p></fieldset>` : `<input type="hidden" name="language" value="${esc(p.language)}">`}
      <fieldset><legend>${t('form.minutes')}</legend>${choice('minutes', MINUTES, child?.minutes ?? data.settings.minutes)}
        <p class="note">${t('form.minutesNote')}</p></fieldset>
      <fieldset><legend>${t('form.countsTo')}</legend>${choice('countsTo', COUNTS_TO, p.countsTo ?? 0, countsText)}
        <p class="note">${t('form.countsNote')}</p></fieldset>
      <fieldset><legend>${t('form.character')}</legend><div class="choice characters">${PICKABLE.map((c) => `<label><input type="radio" name="character" value="${c}"${c === p.character ? ' checked' : ''}><span>${face(c)}<small>${esc(nameOf(c))}</small></span></label>`).join('')}</div></fieldset>
      <div class="buttons"><a class="secondary" href="${child ? `#child/${esc(child.id)}` : '#'}">${t('form.cancel')}</a><button class="primary">${t(child ? 'form.save' : 'form.addButton')}</button></div>
    </form></section>`;
  const f = main.querySelector('form');
  // The name the way a friend will say it, in the language chosen for the child: if it sounds wrong, the
  // parents switch the name off and the friends say "you".
  f.querySelector('[data-hear-name]').addEventListener('click', () => {
    const name = cleanName(f.name.value);
    if (name) new Speaker({ language: new FormData(f).get('language') }).speak('piko', `${name}.`);
  });
  const taken = f.querySelector('[data-name-taken]');
  f.name.addEventListener('input', () => { taken.hidden = true; });
  // The form is sent once: a double tap on "Add" would otherwise add the child twice (the page changes only
  // after the address does).
  let sent = false;
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sent) return;
    const v = Object.fromEntries(new FormData(f));
    const fields = { name: v.name, age: Number(v.age), minutes: Number(v.minutes), countsTo: Number(v.countsTo), character: v.character, sex: v.sex === 'none' ? null : v.sex, language: v.language, sayName: v.sayName === 'on' };
    if (!cleanName(fields.name)) { f.name.focus(); return; }
    if (nameTaken(load(), fields.name, child?.id)) { taken.hidden = false; f.name.focus(); return; }
    sent = true;
    f.querySelector('button.primary').disabled = true;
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
  const name = esc(child.name);
  const line = t('child.line', { age: p.age, character: esc(nameOf(p.character)), minutes: child.minutes });
  const spoken = LANGUAGE_CHOICE.length > 1 ? `, ${languageName(p.language)}` : '';
  main.innerHTML = `<p><a href="#">${t('child.all')}</a></p>
    <section class="panel"><div class="child-head">${face(p.character, { label: '' })}<div><h1>${name}</h1>
      <p>${p.sex ? `${sexText(p.sex)}, ` : ''}${line}${spoken}</p></div></div>
      <div class="buttons"><a class="secondary" href="#edit/${esc(child.id)}">${t('child.edit')}</a>
      ${mayPlayAgain(child) ? `<button class="secondary" data-act="again">${t('child.again')}</button>` : ''}</div></section>
    <section class="panel"><h2>${t('child.everyday')}</h2><p>${esc(r.tip)}</p></section>
    <section class="panel"><h2>${t('child.learning', { name })}</h2>
      ${r.played ? '' : `<p class="note">${t('child.notPlayed')}</p>`}
      <h3>${t('child.practising')}</h3>${list(r.practising, t('child.practisingNone'))}
      <h3>${t('child.next')}</h3>${list(r.next, t('child.nextNone'))}
      <h3>${t('child.secure')}</h3>${list(r.secure, t('child.secureNone'))}
      <p class="note">${t('child.secureNote')}</p></section>
    <section class="panel"><h2>${t('child.data', { name })}</h2>
      <div class="buttons"><button class="secondary" data-act="reset">${t('child.reset')}</button><button class="danger" data-act="remove">${t('child.remove', { name })}</button></div>
      <div class="confirm" hidden></div></section>`;
  main.querySelector('[data-act=again]')?.addEventListener('click', () => { update((d) => restartToday(d, id)); childPage(id); });
  main.querySelector('[data-act=reset]').addEventListener('click', () => confirm(t('child.resetAsk', { name }), t('child.resetYes'), () => { update((d) => resetLearning(d, id)); childPage(id); }));
  main.querySelector('[data-act=remove]').addEventListener('click', () => confirm(t('child.removeAsk', { name }), t('child.removeYes'), () => { update((d) => removeChild(d, id)); location.hash = ''; }));
}

// Asks once, in place, with Cancel and a red button.
function confirm(question, yes, then) {
  const box = main.querySelector('.confirm');
  box.hidden = false;
  box.innerHTML = `<p>${question}</p><div class="buttons"><button class="secondary" data-c="no">${t('data.cancel')}</button><button class="danger" data-c="yes">${yes}</button></div>`;
  box.querySelector('[data-c=no]').addEventListener('click', () => { box.hidden = true; });
  box.querySelector('[data-c=yes]').addEventListener('click', then);
  box.scrollIntoView({ block: 'nearest' });
}

// ---------- Data: keep, back up, delete

function dataSection(data) {
  return `<section class="panel"><h2>${t('data.h')}</h2>
    <p>${t('data.p')}</p>
    <p class="note" id="persist-status"></p>
    <div class="buttons">${data.children.length ? `<button class="secondary" data-act="backup">${t('data.backup')}</button>` : ''}
      <label class="secondary file">${t('data.restore')}<input type="file" accept=".json,application/json" hidden data-act="restore"></label>
      ${data.children.length ? `<button class="danger" data-act="wipe">${t('data.wipe')}</button>` : ''}</div>
    <div class="confirm" hidden></div></section>`;
}

async function wireData() {
  const status = main.querySelector('#persist-status');
  const s = navigator.storage;
  if (s?.persisted) {
    const kept = await s.persisted().catch(() => false);
    status.innerHTML = kept ? t('data.kept') : t('data.mayClear');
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
    if (!data) { confirmData(t('data.notBackup'), null); return; }
    confirmData(t('data.restoreAsk', { names: data.children.map((c) => esc(c.name)).join(', ') }), () => { save(data); location.hash = ''; overview(); });
  });
  main.querySelector('[data-act=wipe]')?.addEventListener('click', () => confirmData(t('data.wipeAsk'), () => { clearAll(); save(emptyData()); overview(); }));
}

function confirmData(question, then) {
  const box = main.querySelectorAll('.confirm');
  const el = box[box.length - 1];
  el.hidden = false;
  el.innerHTML = `<p>${question}</p><div class="buttons"><button class="secondary" data-c="no">${t(then ? 'data.cancel' : 'data.ok')}</button>${then ? `<button class="danger" data-c="yes">${t('data.yes')}</button>` : ''}</div>`;
  el.querySelector('[data-c=no]').addEventListener('click', () => { el.hidden = true; });
  el.querySelector('[data-c=yes]')?.addEventListener('click', then);
}

// ---------- This device: speech, a voice per language, offline (src/frame/device.js)

function deviceSection() {
  return `<section class="panel device"><h2>${t('device.h')}</h2><p>${t('device.p')}</p><ul class="checks" id="device-checks"></ul></section>`;
}

// The languages worth checking: the children's, else the device's; each one only once.
function languagesToCheck(data) {
  const codes = data.children.map((c) => c.state.profile.language ?? deviceLanguage());
  return [...new Set(codes.length ? codes : [deviceLanguage()])];
}

async function offlineReady() {
  try {
    return Boolean((await navigator.serviceWorker?.getRegistration?.())?.active);
  } catch {
    return false;
  }
}

async function wireDevice(data) {
  const list = main.querySelector('#device-checks');
  if (!list) return;
  const codes = languagesToCheck(data);
  const [voices, offline] = await Promise.all([deviceVoices(), offlineReady()]);
  const check = deviceCheck({ codes, voices, offline });
  const item = (ok, html) => `<li class="${ok ? 'ok' : 'warn'}">${html}</li>`;
  const chrome = chromeLink();
  const rows = [];
  if (check.inApp) rows.push(item(false, `${t('device.speech.inApp')}${chrome ? ` <a class="primary" href="${esc(chrome)}">${t('device.chrome')}</a>` : ''}`));
  else rows.push(item(check.speech === 'ok', t(check.speech === 'ok' ? 'device.speech.ok' : 'device.speech.none')));
  if (check.speech === 'ok' && !check.inApp) {
    for (const code of codes) {
      const state = check.voices[code];
      rows.push(item(state === 'ok', `${t(`device.voice.${state}`, { language: languageName(code) })} <button class="secondary" data-listen="${code}">${t('device.listen')}</button>`));
    }
    if (Object.values(check.voices).some((v) => v !== 'ok')) rows.push(`<li class="hint">${t('device.voice.install')}</li>`);
  }
  rows.push(item(check.offline, t(check.offline ? 'device.offline.ok' : 'device.offline.no')));
  if (check.ios && !check.inApp) {
    rows.push(item(check.app, t(check.app ? 'device.ios.app' : 'device.ios.safari')));
    if (check.speech === 'ok') rows.push(`<li class="hint">${t('device.ios.mute')}</li>`);
  }
  // The page may have moved on while the voices were loading.
  if (!list.isConnected) return;
  list.innerHTML = rows.join('');
  for (const b of list.querySelectorAll('[data-listen]')) {
    b.addEventListener('click', () => new Speaker({ language: b.dataset.listen }).speak('piko', t('device.sample', {}, b.dataset.listen)));
  }
}

function helpSection() {
  const playing = ['sound', 'sideways', 'start', 'tired'].map((k) => `<li>${t(`help.playing.${k}`)}</li>`).join('');
  return `<section class="panel help"><h2>${t('help.h')}</h2>
    <details><summary>${t('help.how.h')}</summary><p>${t('help.how.p')}</p></details>
    <details><summary>${t('help.answers.h')}</summary><p>${t('help.answers.p')}</p></details>
    <details><summary>${t('help.levels.h')}</summary><p>${t('help.levels.p')}</p></details>
    <details><summary>${t('help.playing.h')}</summary><ul>${playing}</ul></details>
    <details><summary>${t('help.device.h')}</summary><ul>${[1, 2, 3, 4].map((n) => `<li>${t(`help.device.${n}`)}</li>`).join('')}</ul></details>
    <details><summary>${t('help.privacy.h')}</summary><p>${t('help.privacy.p')}</p></details>
    <details><summary>${t('help.offline.h')}</summary><p>${t('help.offline.p')}</p></details>
  </section>`;
}

// ---------- Routing by the address: #, #add, #child/<id>, #edit/<id>, #run/<id>

function route() {
  const [what, id] = location.hash.slice(1).split('/');
  if (what === 'add') form();
  else if (what === 'edit') form(childById(load(), id));
  else if (what === 'child') childPage(id);
  else if (what === 'run') runPage(decodeURIComponent(id ?? ''));
  else overview();
  keepAddressLanguage(main);
  scrollTo(0, 0);
}

// A new child speaks the device's language when it can be chosen, else the browser's.
function newChildLanguage() {
  const device = deviceLanguage();
  return LANGUAGE_CHOICE.includes(device) ? device : languageFromBrowser(navigator.languages, LANGUAGE_CHOICE);
}

addEventListener('hashchange', () => gate(route));
translatePage();
registerOffline();
gate(route);

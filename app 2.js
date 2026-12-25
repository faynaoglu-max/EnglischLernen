'use strict';
/* ---------- Kurs einlesen ---------- */
const FARBEN = ['#d3221a', '#0a5cd6', '#007a3d', '#bf5200', '#8a2a9b', '#007880', '#c92a70', '#8a5020', '#4a5568', '#4c7600', '#0070a8', '#a3195b'];
const plain = s => s.replace(/\[([^|\]]+)[^\]]*\]/g, '$1');
const UNITS = [];
const ITEMS = new Map();
{
  let u, l, d, r;
  for (const z of KURS.trim().split('\n')) {
    if (z.startsWith('## ')) { l = { title: z.slice(3), items: [] }; u.lessons.push(l); }
    else if (z.startsWith('# ')) UNITS.push(u = { title: z.slice(2), color: FARBEN[UNITS.length], lessons: [] });
    else if (z.startsWith('> ')) { const [t, x] = z.slice(2).split(' :: '); l.tip = { t, x }; }
    else if (z.startsWith('@ ')) u.dialog = d = { title: z.slice(2), lines: [] };
    else if (z.startsWith('A|')) d.lines.push({ a: z.slice(2) });
    else if (z.startsWith('B|')) d.lines.push({ b: z.slice(2).split('|') });
    else if (z.startsWith('% ')) u.read = r = { title: z.slice(2), qs: [] };
    else if (z.startsWith('? ')) { const [q, ...o] = z.slice(2).split('|'); r.qs.push({ q, o }); }
    else if (z.includes('|')) {
      const i = z.indexOf('|'), j = z.lastIndexOf('|'), raw = z.slice(i + 1, j), en = plain(raw);
      const it = { pic: z.slice(0, i), raw, en, de: z.slice(j + 1), lesson: l };
      l.items.push(it);
      if (!ITEMS.has(en)) ITEMS.set(en, it);
    } else if (r) r.text = z;
  }
}
// Stationen: 4 Lektionen, Dialog, Lesen, Test
const STOPS = UNITS.flatMap((u, n) => [
  ...u.lessons.map((l, k) => ({ id: `${n}-${k}`, u, n, kind: 'lesson', title: l.title, sub: 'Lektion', l })),
  { id: `${n}-d`, u, n, kind: 'dialog', title: u.dialog.title, sub: 'Gespräch' },
  { id: `${n}-r`, u, n, kind: 'read', title: u.read.title, sub: 'Lesen und Hören' },
  { id: `${n}-t`, u, n, kind: 'test', title: 'Test', sub: `Prüfe, was du aus „${u.title}“ kannst` }
]);

/* ---------- Speicher ---------- */
const KEY = 'linie-a1-v1';
let S = { done: {}, words: {}, days: {}, set: { voice: 'en-GB', rate: 0.9, de: true, speak: true, goal: 30, mic: 'auto' } };
const merge = o => { if (o && typeof o === 'object' && o.words && o.set) S = { ...S, ...o, set: { ...S.set, ...o.set } }; };
try { merge(JSON.parse(localStorage.getItem(KEY))); } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const day = (off = 0) => { const d = new Date(); d.setDate(d.getDate() + off); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const STEPS = [0, 1, 2, 4, 8, 16, 35];
function grade(it, ok) {
  const w = S.words[it.en] || { b: 0 };
  w.b = ok ? Math.min(6, w.b + 1) : Math.max(0, w.b - 2);
  w.d = day(ok ? STEPS[w.b] : 0);
  S.words[it.en] = w;
}
const due = () => Object.keys(S.words).filter(k => ITEMS.has(k) && S.words[k].d <= day()).sort((a, b) => S.words[a].b - S.words[b].b).map(k => ITEMS.get(k));
const streak = () => { let n = 0, i = S.days[day()] ? 0 : -1; while (S.days[day(i)]) { n++; i--; } return n; };

/* ---------- Helfer ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const I = {
  map: '<circle cx="6" cy="5" r="2.500"/><circle cx="18" cy="19" r="2.500"/><path d="M6 7.500V12a3 3 0 0 0 3 3h6a3 3 0 0 1 3 1.500"/>',
  redo: '<path d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 1.500h14V18"/>',
  gram: '<path d="M4 6h16M4 12h10M4 18h13"/>',
  me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  spk: '<path d="M4 9.500v5h4l5 4v-13l-5 4zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>'
};
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const stars = n => `<span class="stars" role="img" aria-label="${n} von 3 Sternen">${[1, 2, 3].map(k => `<svg viewBox="0 0 24 24" class="${k <= n ? 'y' : ''}"><path d="M12 2l3 6.700 7.300.8-5.400 5 1.500 7.200L12 18l-6.400 3.700 1.500-7.200-5.400-5 7.300-.8z"/></svg>`).join('')}</span>`;

/* ---------- Bilder ---------- */
const PASTELL = ['#cfe6ff', '#ffe3b8', '#d3f2d6', '#ffd6de', '#e5dbff', '#fff0a8', '#c8f1ef', '#ffdcc7'];
const split = s => typeof Intl.Segmenter === 'function' ? [...new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(s)].map(x => x.segment) : [...s];
function pic(it, cls = '') {
  const p = it.pic, h = [...it.en].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7);
  let bg = PASTELL[h % PASTELL.length], c;
  const big = (t, size, x = '') => `<span style="font-size:${size};${x}">${t}</span>`;
  const k = p[1] === ':' ? p[0] : '', v = p.slice(2);
  if (k === 'n') c = `<b style="font-size:min(62cqh,42cqw)">${v}</b>`;
  else if (k === 'c') { bg = '#dfe3ea'; c = `<svg viewBox="0 0 100 100"><path d="M50 8C75 6 94 24 92 50S74 94 48 92 6 74 8 48 26 9 50 8Z" fill="${v}" stroke="#161a26" stroke-opacity=".25"/></svg>`; }
  else if (k === 'b') c = big(v, 'min(82cqh,62cqw)');
  else if (k === 'l') c = big(v, 'min(24cqh,18cqw)');
  else if (k === 'd') c = `<svg viewBox="0 0 120 100"><rect x="8" y="10" width="104" height="84" rx="10" fill="#fff"/><path d="M8 34V20a10 10 0 0 1 10-10h84a10 10 0 0 1 10 10v14z" fill="#d3221a"/><path d="M34 4v14M86 4v14" stroke="#161a26" stroke-width="5" stroke-linecap="round"/><text x="60" y="73" text-anchor="middle" font-size="${v.length > 7 ? 19 : v.length > 3 ? 23 : 32}" font-weight="700" fill="#161a26">${v}</text></svg>`;
  else if (k === 't') {
    const [H, M] = v.split(':').map(Number), a = (H % 12 + M / 60) * 30, m = M * 6;
    c = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#161a26" stroke-width="4"/>${[...Array(12)].map((_, i) => { const w = (i + 1) * Math.PI / 6; return `<text x="${50 + 36 * Math.sin(w)}" y="${54 - 36 * Math.cos(w)}" text-anchor="middle" font-size="11" font-weight="700">${i + 1}</text>`; }).join('')}<g stroke="#161a26" stroke-linecap="round"><path d="M50 50V29" stroke-width="6" transform="rotate(${a} 50 50)"/><path d="M50 50V17" stroke-width="3.500" stroke="#d3221a" transform="rotate(${m} 50 50)"/></g><circle cx="50" cy="50" r="4"/></svg>`;
  }
  else if (k === 'p') {
    const box = (x, y, w = 40) => `<path d="M${x} ${y}h${w}v34h${-w}z" fill="#c98a4b"/><path d="M${x} ${y}h${w}v8h${-w}z" fill="#e0a869"/><path d="M${x + w / 2 - 4} ${y}h8v14h-8z" fill="#f3d9b0"/>`;
    const cat = (x, y, s = 26) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">🐈</text>`;
    const face = (x, y) => `<text x="${x}" y="${y}" font-size="24" text-anchor="middle">🐱</text>`;
    const g = {
      on: box(40, 58) + cat(60, 55),
      under: `<path d="M34 34h52v8H34zM36 42h6v50h-6zM78 42h6v50h-6z" fill="#8a5a2b"/>` + `<g transform="translate(0 -2)"><path d="M42 6h36v30H42z" fill="#c98a4b"/><path d="M42 6h36v7H42z" fill="#e0a869"/></g>` + cat(60, 88),
      in: face(60, 58) + box(40, 54),
      next: box(20, 58) + cat(82, 88, 30),
      behind: cat(86, 90, 42) + box(26, 42, 56).replace(/v34/, 'v50'),
      front: box(34, 30, 52).replace(/v34/, 'v52') + cat(60, 92, 34),
      between: box(4, 58, 34) + box(82, 58, 34) + cat(60, 88, 28)
    };
    c = `<svg viewBox="0 0 120 100"><path d="M0 92h120" stroke="#161a26" stroke-opacity=".3" stroke-width="2"/>${g[v]}</svg>`;
  } else {
    const g = split(p), n = g.length;
    c = n === 1 ? big(p, 'min(66cqh,58cqw)') : n === 2 ? big(p, 'min(56cqh,36cqw)') : n === 3 ? big(p, 'min(46cqh,26cqw)')
      : `<span style="font-size:min(36cqh,34cqw);text-align:center;line-height:1.12">${g.slice(0, 2).join('')}<br>${g.slice(2).join('')}</span>`;
  }
  return `<div class="pic ${cls}" style="background:${bg}">${c}</div>`;
}

/* ---------- Sprachausgabe ---------- */
const GUT = { 'en-GB': ['Serena', 'Kate', 'Daniel', 'Martha', 'Arthur', 'Google UK English Female'], 'en-US': ['Ava', 'Samantha', 'Allison', 'Evan', 'Nicky', 'Aaron', 'Google US English'] };
const synth = window.speechSynthesis;
function voice() {
  const lang = S.set.voice, all = synth.getVoices().filter(v => v.lang.replace('_', '-').startsWith(lang));
  for (const n of GUT[lang]) { const v = all.find(v => v.name.startsWith(n)); if (v) return v; }
  return all.find(v => v.default) || all[0] || null;
}
if (synth) { synth.getVoices(); }
function speak(t, slow, then) {
  if (!synth) return then && then();
  synth.cancel();
  const u = new SpeechSynthesisUtterance(t.replace(/’/g, "'"));
  u.lang = S.set.voice; const v = voice(); if (v) u.voice = v;
  u.rate = slow ? 0.55 : S.set.rate;
  if (then) u.onend = then;
  window._u = u; // hält das Objekt am Leben, sonst bricht Safari ab
  synth.speak(u);
}

/* ---------- Vergleichen ---------- */
const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const num = n => n < 20 ? ONES[n] : n < 100 ? TENS[n / 10 | 0] + (n % 10 ? ' ' + ONES[n % 10] : '') : n === 100 ? 'a hundred' : String(n);
const norm = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/\d+/g, d => num(+d))
  .replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/n't\b/g, ' not').replace(/\b(i)'m\b/g, '$1 am').replace(/'re\b/g, ' are').replace(/'d\b/g, ' would').replace(/'ll\b/g, ' will')
  .replace(/\b(it|he|she|that|what|there|where|who)'s\b/g, '$1 is').replace(/[-–]/g, ' ').replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim();
function lev(a, b) {
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++)c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; }
  return p[b.length];
}

/* ---------- Übungen zusammenstellen ---------- */
const words = it => it.en.replace(/[.!?,]/g, '').split(' ');
const others = (it, n) => mix([...new Map(it.lesson.items.filter(x => x.pic !== it.pic && x.en !== it.en).map(x => [x.pic, x])).values()]).slice(0, n);
const kinds = it => {
  const n = words(it).length, k = ['hear', 'text'];
  if (it.raw !== it.en) k.push('gap', 'gap');
  if (n >= 3 && n <= 9) k.push('build');
  if (n <= 5) k.push('write');
  if (S.set.speak && canSay) k.push('say');
  return k;
};
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
const canRecord = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
const canSay = !!Rec || canRecord;
const recording = () => canRecord && (!Rec || S.set.mic === 'rec');
function make(t, it) {
  if (t === 'pick' || t === 'hear') return { t, it, opts: mix([it, ...others(it, 3)]) };
  if (t === 'text') return { t, it, opts: mix([it, ...others(it, 2)]).map(x => x.en), ok: it.en };
  if (t === 'gap') { const o = it.raw.match(/\[([^\]]+)\]/)[1].split('|'); return { t, it, opts: mix(o), ok: o[0] }; }
  if (t === 'build') { let w; do w = mix(words(it)); while (w.join(' ') === words(it).join(' ')); return { t, it, w, sel: [] }; }
  return { t, it };
}
function lessonQueue(l) {
  const q = [], a = l.items, half = Math.ceil(a.length / 2);
  for (const g of [a.slice(0, half), a.slice(half)]) {
    q.push({ t: 'intro', items: g });
    mix(g).forEach(it => q.push(make('pick', it)));
    q.push(...spread(g));
  }
  return [...q, ...spread(mix(a).slice(0, 6))];
}
function spread(list) { // möglichst unterschiedliche Übungsarten hintereinander
  const used = {};
  return mix(list).map(it => {
    const k = mix(kinds(it)).sort((x, y) => (used[x] || 0) - (used[y] || 0))[0];
    used[k] = (used[k] || 0) + 1;
    return make(k, it);
  });
}

/* ---------- Ansichten ---------- */
let tab = 'map', X = null, timer = 0;
const nextStop = () => STOPS.find(s => !S.done[s.id]) || null;
const setColor = c => document.documentElement.style.setProperty('--u', c);
function render() {
  clearTimeout(timer);
  const n = due().length;
  $('#app').innerHTML = `<main id="page">${PAGES[tab]()}</main><nav aria-label="Bereiche"><div>${[['map', 'Lernen', 'map'], ['redo', 'Üben', 'redo'], ['words', 'Wörter', 'book'], ['gram', 'Grammatik', 'gram'], ['me', 'Ich', 'me']].map(([k, t, i]) => `<button data-tab="${k}" ${tab === k ? 'aria-current="page"' : ''}>${ico(i)}${t}${k === 'redo' && n ? `<em aria-label="${n} fällig">${n > 99 ? '99+' : n}</em>` : ''}</button>`).join('')}</div></nav>`;
}
const PAGES = {
  map() {
    const s = nextStop(), cur = s || STOPS[0], today = S.days[day()] || 0, k = streak();
    setColor(cur.u.color);
    return `<div class="hero"><div class="w"><div class="top"><span>Heute ${today} von ${S.set.goal} Übungen</span><span>${k ? k + (k === 1 ? ' Tag' : ' Tage') + ' in Folge' : 'Englisch A1'}</span></div>
      <p>${s ? `Nächster Halt · ${esc(cur.u.title)}` : 'Endstation erreicht'}</p><h1>${s ? esc(cur.title) : 'Du hast alle Stationen geschafft'}</h1>
      <div class="track" aria-hidden="true">${STOPS.filter(x => x.n === cur.n).map(x => `<i class="${S.done[x.id] ? 'd' : x === s ? 'n' : ''}"></i>`).join('')}</div>
      ${s ? `<button class="btn" data-stop="${s.id}">${Object.keys(S.done).length ? 'Weiterfahren' : 'Losfahren'}</button>` : '<button class="btn" data-tab="redo">Wiederholen</button>'}</div></div>
      <div class="w">${UNITS.map((u, n) => {
        const st = STOPS.filter(x => x.n === n), d = st.filter(x => S.done[x.id]).length;
        return `<details class="unit" style="--u:${u.color}" ${n === cur.n ? 'open' : ''}><summary><b>${n + 1}</b><h2>${esc(u.title)}</h2><span class="mute">${d}/${st.length}</span></summary>
        <ol class="stops">${st.map(x => `<li><button data-stop="${x.id}" class="${S.done[x.id] ? 'done' : ''} ${x === s ? 'now' : ''}"><i></i><span>${esc(x.title)}<small>${esc(x.sub)}</small></span>${S.done[x.id] ? stars(S.done[x.id]) : ''}</button></li>`).join('')}</ol></details>`;
      }).join('')}</div>`;
  },
  redo() {
    const n = due().length, all = Object.keys(S.words).length;
    return `<div class="w plain"><h1>Üben</h1><p style="margin:10px 0 20px">${!all ? 'Hier landen alle Wörter und Sätze aus deinen Lektionen. Mach zuerst die erste Lektion.' : n ? `${n} ${n === 1 ? 'Eintrag ist' : 'Einträge sind'} heute dran. Was du gut kannst, kommt seltener wieder.` : 'Für heute ist alles wiederholt. Du kannst trotzdem frei üben.'}</p>
    ${n ? `<button class="btn" data-go="due">Wiederholung starten</button><br>` : ''}
    <div class="two" style="margin:0"><button class="btn alt" data-go="hear" ${all ? '' : 'disabled'}>Hören</button><button class="btn alt" data-go="write" ${all ? '' : 'disabled'}>Schreiben</button><button class="btn alt" data-go="build" ${all ? '' : 'disabled'}>Sätze bauen</button><button class="btn alt" data-go="say" ${all && canSay ? '' : 'disabled'}>Sprechen</button></div>
    ${canSay ? '' : '<p class="mute" style="margin-top:14px">Dieser Browser gibt kein Mikrofon frei. Sprechübungen gehen auf dem iPhone in Safari.</p>'}</div>`;
  },
  words() {
    return `<div class="w plain"><h1>Wörter und Sätze</h1><input class="field" id="find" type="search" placeholder="Auf Englisch oder Deutsch suchen" aria-label="Suchen" autocomplete="off"><div id="hits">${hits('')}</div></div>`;
  },
  gram() {
    return `<div class="w plain"><h1>Grammatik</h1>${UNITS.map((u, n) => `<h2 class="grouph">${n + 1}. ${esc(u.title)}</h2>${u.lessons.map(l => `<div class="gram"><h3>${esc(l.tip.t)}</h3><p>${esc(l.tip.x)}</p></div>`).join('')}`).join('')}</div>`;
  },
  me() {
    const w = Object.values(S.words), wk = [...Array(7)].map((_, i) => day(i - 6)), mx = Math.max(S.set.goal, ...wk.map(d => S.days[d] || 0)), o = S.set;
    const sel = (id, v, a) => `<select id="${id}">${a.map(([x, t]) => `<option value="${x}" ${String(x) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
    return `<div class="w plain"><h1>Dein Fortschritt</h1>
    <div class="nums"><div><b>${Object.keys(S.done).length}</b>von ${STOPS.length} Stationen</div><div><b>${w.length}</b>gelernte Einträge</div><div><b>${w.filter(x => x.b >= 4).length}</b>davon sicher</div></div>
    <h2>Übungen diese Woche</h2><div class="week">${wk.map(d => { const v = S.days[d] || 0; return `<div>${v || ''}<i style="height:${v / mx * 70}%"></i>${new Date(d + 'T12:00').toLocaleDateString('de-DE', { weekday: 'short' })}</div>`; }).join('')}</div>
    <h2 class="grouph">Einstellungen</h2>
    <label class="opt" for="voice">Aussprache${sel('voice', o.voice, [['en-GB', 'Britisch'], ['en-US', 'Amerikanisch']])}</label>
    <label class="opt" for="rate">Sprechtempo${sel('rate', o.rate, [[0.7, 'Langsam'], [0.9, 'Mittel'], [1, 'Normal']])}</label>
    <label class="opt" for="goal">Tagesziel${sel('goal', o.goal, [[15, '15 Übungen'], [30, '30 Übungen'], [60, '60 Übungen'], [100, '100 Übungen']])}</label>
    <label class="opt" for="de">Deutsche Übersetzung zeigen<input type="checkbox" id="de" ${o.de ? 'checked' : ''}></label>
    <label class="opt" for="speak">Sprechübungen<input type="checkbox" id="speak" ${o.speak ? 'checked' : ''}></label>
    ${Rec && canRecord ? `<label class="opt" for="mic">Aussprache prüfen${sel('mic', o.mic, [['auto', 'Automatisch'], ['rec', 'Selbst anhören']])}</label>` : ''}
    <div class="two"><button class="btn alt" data-act="test">Stimme testen</button><button class="btn alt" data-act="export">Sichern</button><button class="btn alt" data-act="import">Laden</button><button class="btn alt" data-act="reset">Zurücksetzen</button></div>
    <input type="file" id="file" accept=".json,application/json" hidden>
    <p class="mute" style="margin-top:16px">Dein Fortschritt liegt nur auf diesem Gerät. „Sichern“ legt eine Datei an, die du später wieder laden kannst. Bei Sprechübungen wertet der Spracherkennungsdienst deines Browsers die Aufnahme aus, zum Beispiel der von Apple oder Google. Bei „Selbst anhören“ bleibt die Aufnahme auf dem Gerät und wird nicht gespeichert.</p></div>`;
  }
};
function hits(q) {
  q = q.trim().toLowerCase();
  const row = it => { const b = S.words[it.en]?.b || 0; return `<button class="word" data-say="${esc(it.en)}">${pic(it)}<span>${esc(it.en)}<small>${esc(it.de)}</small></span><span class="lvl" style="flex:none" role="img" aria-label="Stufe ${b} von 6">${[1, 2, 3].map(k => `<i class="${b >= k * 2 - 1 ? 'y' : ''}"></i>`).join('')}</span></button>`; };
  if (q) { const r = [...ITEMS.values()].filter(i => (i.en.replace(/’/g, "'") + ' ' + i.de).toLowerCase().includes(q.replace(/’/g, "'"))); return r.length ? r.map(row).join('') : '<p style="padding:20px 0">Nichts gefunden.</p>'; }
  return UNITS.map((u, n) => `<details class="unit" style="--u:${u.color}"><summary><b>${n + 1}</b><h2>${esc(u.title)}</h2><span class="mute">${u.lessons.reduce((a, l) => a + l.items.length, 0)}</span></summary><div data-unit="${n}"></div></details>`).join('');
}

/* ---------- Ablauf einer Übungsrunde ---------- */
function start(stop, queue) {
  X = { stop, q: queue, i: 0, right: 0, count: queue.filter(e => !free(e)).length, seen: new Set() };
  if (stop) setColor(stop.u.color);
  $('#app').innerHTML = `<div id="play"><header class="w"><button data-act="quit" aria-label="Beenden">${ico('x')}</button><div class="bar"><i></i></div></header><main id="ex" class="w"></main><footer id="foot"></footer></div>`;
  show();
}
const free = e => ['intro', 'read', 'dend'].includes(e.t);
function open(id) {
  const s = STOPS.find(x => x.id === id);
  if (s.kind === 'lesson') start(s, lessonQueue(s.l));
  else if (s.kind === 'test') start(s, spread(mix(s.u.lessons.flatMap(l => l.items)).slice(0, 20)));
  else if (s.kind === 'read') start(s, [{ t: 'read', r: s.u.read }, ...s.u.read.qs.map(q => ({ t: 'q', r: s.u.read, q: q.q, opts: mix(q.o), ok: q.o[0] }))]);
  else { const L = s.u.dialog.lines; start(s, [...L.flatMap((x, i) => x.b ? [{ t: 'dlg', L, i, opts: mix(x.b), ok: x.b[0] }] : []), { t: 'dend', L }]); }
}
function practice(k) {
  const pool = k === 'due' ? due().slice(0, 20) : mix(Object.keys(S.words).filter(w => ITEMS.has(w)).map(w => ITEMS.get(w))).filter(it => k !== 'build' || words(it).length >= 3).slice(0, 15);
  if (!pool.length) return ask('Noch nichts da', 'Mach zuerst eine Lektion mit ganzen Sätzen.', [['OK']]);
  setColor(UNITS[1].color);
  start(null, k === 'due' ? spread(pool) : pool.map(it => make(k, it)));
}
const say = (t, txt = '') => `<div class="say"><button class="spk" data-say="${esc(t)}" aria-label="Anhören">${ico('spk')}</button>${txt ? `<p lang="en">${txt}</p>` : ''}<button class="spk s" data-slow="${esc(t)}" aria-label="Langsam anhören">0,5×</button></div>`;
const list = o => `<div class="ans" lang="en">${o.map((x, i) => `<button data-a="${i}">${esc(x)}</button>`).join('')}</div>`;
const chat = (L, n) => `<div class="chat" lang="en">${L.slice(0, n).map(x => `<button class="${x.b ? 'me' : ''}" data-say="${esc(x.a || x.b[0])}">${esc(x.a || x.b[0])}</button>`).join('')}</div>`;
function foot(html = '', cls = '') { const f = $('#foot'); f.className = cls; f.innerHTML = html ? `<div class="w">${html}</div>` : ''; }
function show() {
  clearTimeout(timer); stopRec();
  const e = X.q[X.i], ex = $('#ex');
  $('.bar i').style.width = X.i / X.q.length * 100 + '%';
  if (!e) return finish();
  X.locked = false; foot();
  const it = e.it, next = t => foot(`<button class="btn" data-act="next">${t}</button>`);
  const H = {
    intro: () => { next('Weiter'); return `<p class="task">Neu: Tippe auf die Bilder und sprich nach.</p><div class="grid" style="max-height:none">${e.items.map(x => `<button class="tile" data-say="${esc(x.en)}">${pic(x)}<span class="cap"><span lang="en">${esc(x.en)}</span>${S.set.de ? `<small>${esc(x.de)}</small>` : ''}</span></button>`).join('')}</div>`; },
    pick: () => { later(it.en); return `<p class="task">Welches Bild passt?</p>${say(it.en, esc(it.en))}${tiles(e)}`; },
    hear: () => { later(it.en); return `<p class="task">Hör zu. Welches Bild passt?</p>${say(it.en)}${tiles(e)}`; },
    text: () => `<p class="task">Was passt zum Bild?</p>${pic(it, 'one')}${list(e.opts)}`,
    gap: () => `<p class="task">Was fehlt?</p>${pic(it, 'one')}<div class="say"><p lang="en">${esc(it.raw).replace(/\[[^\]]+\]/, '<span class="gap">&nbsp;</span>')}</p></div>${list(e.opts)}`,
    build: () => { later(it.en); foot('<button class="btn" data-act="check" disabled>Prüfen</button>'); return `<p class="task">Bau den Satz.</p>${pic(it, 'one')}<div id="b" lang="en"></div>`; },
    write: () => { later(it.en); foot('<button class="btn" data-act="check">Prüfen</button>'); return `<p class="task">Schreib auf Englisch, was du hörst.</p>${pic(it, 'one')}${say(it.en)}<input class="field" id="inp" lang="en" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="done" aria-label="Deine Antwort">`; },
    say: () => { later(it.en); foot('<button class="btn alt" data-act="skip">Gerade nicht sprechen</button>'); return `<p class="task">Hör zu und sprich nach.</p>${pic(it, 'one')}${say(it.en, esc(it.en))}<button class="mic" data-act="mic" aria-label="Aufnahme starten">${ico('mic')}</button><p class="heard" id="heard" aria-live="polite">Tippe auf das Mikrofon</p><div id="sayx"></div>`; },
    dlg: () => { later(e.L[e.i - 1].a); return `<p class="task">Was antwortest du?</p>${chat(e.L, e.i)}${list(e.opts)}`; },
    dend: () => { foot('<button class="btn alt" data-act="all" style="margin-bottom:10px">Ganzes Gespräch anhören</button><button class="btn" data-act="next">Weiter</button>'); return `<p class="task">Das ganze Gespräch. Tippe auf einen Satz, um ihn zu hören.</p>${chat(e.L, 99)}`; },
    read: () => { next('Zu den Fragen'); return `<p class="task">Lies den Text und hör ihn dir an.</p>${say(e.r.text)}<p class="text" lang="en">${esc(e.r.text)}</p>`; },
    q: () => `<p class="task">Beantworte die Frage.</p>${say(e.r.text)}<p class="text" lang="en">${esc(e.r.text)}</p><h2 lang="en" style="margin-bottom:12px">${esc(e.q)}</h2>${list(e.opts)}`
  };
  ex.innerHTML = H[e.t](); ex.scrollTop = 0;
  if (e.t === 'say') sayHint();
  if (e.t === 'dlg') ex.scrollTop = ex.scrollHeight;
  if (e.t === 'build') { e.sel = []; drawBuild(e); }
  if (e.t === 'write') $('#inp').onkeydown = k => { if (k.key === 'Enter') { k.preventDefault(); check(); } };
}
const later = t => { timer = setTimeout(() => speak(t), 250); };
const tiles = e => `<div class="grid">${e.opts.map((x, i) => `<button class="tile" data-a="${i}">${pic(x)}</button>`).join('')}</div>`;
function drawBuild(e) {
  $('#b').innerHTML = `<div class="slot">${e.sel.map((i, k) => `<button data-out="${k}">${esc(e.w[i])}</button>`).join('')}</div><div class="pool">${e.w.map((w, i) => `<button data-in="${i}" class="${e.sel.includes(i) ? 'off' : ''}">${esc(w)}</button>`).join('')}</div>`;
  $('[data-act=check]').disabled = e.sel.length !== e.w.length;
}
function result(ok, { note = '', auto = false } = {}) {
  if (X.locked) return; X.locked = true; clearTimeout(timer);
  const e = X.q[X.i], it = e.it;
  if (!e.redo) {
    if (ok) X.right++;
    if (it && (!X.seen.has(it) || !ok)) { grade(it, ok); X.seen.add(it); }
  }
  if (!ok) X.q.push({ ...e, redo: true, sel: [], opts: e.opts && mix(e.opts) });
  S.days[day()] = (S.days[day()] || 0) + 1; save();
  if (it && !(auto && e.t === 'pick')) speak(it.en);
  else if (e.t === 'dlg') speak(e.ok);
  if (ok && auto) { timer = setTimeout(go, 1100); return; }
  const sol = it ? it.en : e.ok;
  foot(`<div class="f" role="status"><b class="h">${ok ? note || 'Richtig' : 'Nicht ganz'}</b>${ok && !it ? '' : `<span lang="en">${esc(sol)}</span>`}${it && S.set.de ? `<br><span class="mute">${esc(it.de)}</span>` : ''}</div><button class="btn" data-act="next">Weiter</button>`, ok ? 'ok' : 'no');
}
const go = () => { X.i++; show(); };
function check() {
  const e = X.q[X.i]; if (X.locked) return;
  if (e.t === 'build') return result(e.sel.map(i => e.w[i]).join(' ') === words(e.it).join(' '));
  const a = norm($('#inp').value.replace(/\d/g, 'x')), b = norm(e.it.en); if (!a) return;
  $('#inp').blur();
  const near = a !== b && b.length > 10 && lev(a, b) === 1;
  result(a === b || near, near ? { note: 'Fast perfekt, achte auf die Schreibung' } : {});
}
function finish() {
  synth?.cancel();
  const p = X.count ? X.right / X.count : 1, s = X.stop, test = s?.kind === 'test', pass = !test || p >= .8, n = p >= .9 ? 3 : p >= .7 ? 2 : 1;
  if (s && pass) S.done[s.id] = Math.max(S.done[s.id] || 0, n);
  save();
  const tip = s?.kind === 'lesson' ? s.l.tip : null;
  $('#ex').innerHTML = `<div class="end">${pass ? stars(n) : ''}<h1>${!pass ? 'Noch nicht ganz' : test ? 'Test bestanden' : s ? 'Station geschafft' : 'Runde geschafft'}</h1><p>${X.right} von ${X.count} beim ersten Versuch richtig${pass ? '' : '. Zum Bestehen brauchst du 80 Prozent.'}</p>${tip ? `<div class="tip"><h2>${esc(tip.t)}</h2><p style="margin-top:6px">${esc(tip.x)}</p></div>` : ''}</div>`;
  foot(`${pass ? '' : `<button class="btn alt" data-stop="${s.id}" style="margin-bottom:10px">Noch einmal</button>`}<button class="btn" data-act="home">Fertig</button>`);
}

/* ---------- Sprechen ---------- */
// Weg 1: Der Browser erkennt die Sprache und bewertet sie.
// Weg 2: Aufnehmen, anhören und selbst vergleichen. Springt ein, wenn Weg 1 nicht geht.
let rec = null, tape = null, fails = 0;
function stopRec() {
  if (rec) { const r = rec; rec = null; clearTimeout(r.t1); clearTimeout(r.t2); try { r.abort(); } catch (e) { } }
  if (tape) { const t = tape; tape = null; t.end(); }
}
function sayHint() {
  const x = $('#sayx'); if (!x) return;
  x.innerHTML = Rec && canRecord ? `<button class="btn alt" data-act="swap" style="font-size:16px">${recording() ? 'Automatisch prüfen lassen' : 'Aufnehmen und selbst vergleichen'}</button>` : '';
  $('.mic').style.display = '';
  $('#heard').textContent = recording() ? 'Tippe auf das Mikrofon und sprich nach' : 'Tippe auf das Mikrofon';
}
function useTape(why) {
  if (!canRecord) { $('#heard').textContent = why + ' Du kannst die Übung überspringen.'; return; }
  S.set.mic = 'rec'; save(); sayHint();
  $('#heard').textContent = why + ' Tippe noch einmal auf das Mikrofon: Du nimmst dich jetzt auf und vergleichst selbst.';
}
function listen() {
  if (X.locked) return;
  synth?.cancel(); clearTimeout(timer);
  return recording() ? record() : recognize();
}
function recognize() {
  const e = X.q[X.i], mic = $('.mic'), h = $('#heard');
  if (rec) { rec.judge(); return; }
  if (!Rec) return useTape('Dieser Browser erkennt keine Sprache.');
  const want = norm(e.it.en), W = want.split(' ');
  const hits = t => { const B = t.split(' '); return W.map(w => B.some(b => b === w || (w.length > 4 && lev(b, w) <= 1))); };
  const score = t => hits(t).filter(Boolean).length / W.length;
  const r = rec = new Rec();
  let best = '', done = false;
  r.lang = S.set.voice; r.interimResults = true; r.continuous = false; r.maxAlternatives = 5;
  const close = () => { done = true; clearTimeout(r.t1); clearTimeout(r.t2); if (rec === r) rec = null; mic.classList.remove('on'); try { r.abort(); } catch (x) { } };
  // iPhones melden oft nie ein Endergebnis, deshalb wird nach kurzer Stille selbst ausgewertet
  r.judge = () => {
    if (done) return; close();
    if (!best) { if (++fails >= 2) useTape('Die Spracherkennung liefert hier nichts.'); else h.textContent = 'Ich habe nichts gehört. Versuch es noch einmal.'; return; }
    fails = 0;
    const k = hits(best), p = score(best);
    h.innerHTML = W.map((w, i) => `<span class="${k[i] ? 'g' : 'r'}">${esc(w)}</span>`).join(' ');
    if (p >= .75) result(true, { note: p === 1 ? 'Sehr gut gesprochen' : 'Gut verständlich' });
    else h.innerHTML += `<br><small>Verstanden: ${esc(best)}. Versuch es noch einmal.</small>`;
  };
  r.onresult = ev => {
    if (done) return;
    const res = [...ev.results], first = norm(res.map(x => x[0].transcript).join(' '));
    for (const t of [first, ...res.flatMap(x => [...x].map(a => norm(a.transcript)))]) if (t && (!best || score(t) > score(best) || (score(t) === score(best) && lev(t, want) < lev(best, want)))) best = t;
    if (score(best) === 1 || res[res.length - 1].isFinal) return r.judge();
    clearTimeout(r.t1); r.t1 = setTimeout(r.judge, 1500);
  };
  r.onerror = ev => {
    if (done || ev.error === 'aborted') return;
    if (ev.error === 'no-speech') return r.judge();
    close(); useTape(`Die Spracherkennung geht hier nicht (${ev.error}).`);
  };
  r.onend = () => r.judge();
  r.t2 = setTimeout(r.judge, 9000);
  try { r.start(); mic.classList.add('on'); h.textContent = 'Sprich jetzt'; } catch (x) { close(); useTape('Die Spracherkennung startet hier nicht.'); }
}
async function record() {
  const mic = $('.mic'), h = $('#heard'), x = X, i = X.i;
  if (tape) { tape.stop(); return; }
  let stream;
  const t = tape = { stop() { }, end() { stream?.getTracks().forEach(k => k.stop()); } };
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch (err) {
    if (tape === t) { tape = null; h.textContent = err.name === 'NotAllowedError' ? 'Das Mikrofon ist gesperrt. Erlaube es in den iPhone-Einstellungen unter Apps, Safari, Mikrofon und öffne die App neu.' : `Das Mikrofon lässt sich nicht öffnen (${err.name}).`; }
    return;
  }
  if (tape !== t || X !== x || x.i !== i) { t.end(); return; }
  try {
    const m = new MediaRecorder(stream), parts = [];
    const lim = setTimeout(() => t.stop(), 8000);
    t.stop = () => { clearTimeout(lim); if (m.state !== 'inactive') m.stop(); };
    m.ondataavailable = ev => { if (ev.data.size) parts.push(ev.data); };
    m.onstop = () => {
      clearTimeout(lim); t.end(); mic.classList.remove('on');
      if (tape !== t) return; tape = null;
      if (!parts.length) { h.textContent = 'Die Aufnahme ist leer. Versuch es noch einmal.'; return; }
      if (x.tape) URL.revokeObjectURL(x.tape);
      x.tape = URL.createObjectURL(new Blob(parts, { type: m.mimeType || 'audio/mp4' }));
      mic.style.display = 'none'; h.textContent = 'Hör dir beides an. Klingt es ähnlich?';
      $('#sayx').innerHTML = `<div class="two" style="margin:0"><button class="btn alt" data-act="mine">Meine Aufnahme</button><button class="btn alt" data-say="${esc(x.q[i].it.en)}">Vorbild</button><button class="btn alt" data-act="again">Noch einmal</button><button class="btn" data-act="good">Klingt gut</button></div>`;
    };
    m.start(); mic.classList.add('on'); h.textContent = 'Sprich jetzt. Tippe zum Beenden noch einmal.';
  } catch (err) { t.end(); if (tape === t) tape = null; h.textContent = `Die Aufnahme geht hier nicht (${err.name}).`; }
}
let player = null;
function playMine() {
  synth?.cancel();
  player = player || new Audio(); player.src = X.tape;
  player.play().catch(() => { const h = $('#heard'); if (h) h.textContent = 'Die Aufnahme lässt sich nicht abspielen. Nimm dich noch einmal auf.'; });
}

/* ---------- Dialogfenster ---------- */
function ask(t, p, b) {
  const d = $('#dlg'); d.innerHTML = `<h2>${t}</h2><p>${p}</p>${b.map(([x], i) => `<button class="btn ${i ? 'alt' : ''}" data-i="${i}">${x}</button>`).join('')}`;
  d.onclick = e => { const i = e.target.dataset.i; if (i === undefined) return; d.close(); b[i][1]?.(); };
  d.showModal();
}
const home = () => { stopRec(); synth?.cancel(); X = null; render(); scrollTo(0, 0); };
const ACT = {
  next: () => go(), check, home, mic: listen, mine: playMine,
  again: () => sayHint(),
  good() { player?.pause(); $('#sayx').innerHTML = ''; result(true, { note: 'Gut gemacht' }); },
  swap() { stopRec(); $('.mic').classList.remove('on'); S.set.mic = recording() ? 'auto' : 'rec'; fails = 0; save(); sayHint(); },
  quit: () => X.q[X.i] ? ask('Runde beenden?', 'Die Station gilt dann noch nicht als geschafft. Geübte Wörter bleiben gespeichert.', [['Weiter üben'], ['Beenden', home]]) : home(),
  skip() { stopRec(); X.count--; go(); },
  all() { const L = X.q[X.i].L, x = X, i = X.i; const f = k => { if (X === x && X.i === i && k < L.length) speak(L[k].a || L[k].b[0], false, () => f(k + 1)); }; f(0); },
  test: () => speak('Hello! Welcome to line A one.'),
  export() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'linie-a1-fortschritt.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); },
  import: () => $('#file').click(),
  reset: () => ask('Alles zurücksetzen?', 'Dein gesamter Fortschritt wird gelöscht. Das lässt sich nicht rückgängig machen.', [['Behalten'], ['Löschen', () => { S.done = {}; S.words = {}; S.days = {}; save(); render(); }]])
};
document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || b.closest('dialog')) return;
  const d = b.dataset;
  if (d.tab) { tab = d.tab; render(); scrollTo(0, 0); }
  else if (d.say) speak(d.say);
  else if (d.slow) speak(d.slow, true);
  else if (d.stop) open(d.stop);
  else if (d.go) practice(d.go);
  else if (d.act) ACT[d.act]();
  else if (X && !X.locked) {
    const e = X.q[X.i];
    if (d.a !== undefined) {
      const pick = e.t === 'pick' || e.t === 'hear', right = x => pick ? x === e.it : x === e.ok, ok = right(e.opts[d.a]);
      document.querySelectorAll('[data-a]').forEach(x => { if (right(e.opts[x.dataset.a])) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      if (e.t === 'gap') $('.gap').textContent = e.ok;
      result(ok, { auto: pick || e.t === 'dlg' });
    }
    else if (d.in !== undefined) { e.sel.push(+d.in); drawBuild(e); }
    else if (d.out !== undefined) { e.sel.splice(d.out, 1); drawBuild(e); }
  }
});
document.addEventListener('input', e => { if (e.target.id === 'find') $('#hits').innerHTML = hits(e.target.value); });
document.addEventListener('toggle', e => { // Wortlisten erst beim Aufklappen füllen
  const x = e.target.querySelector?.('[data-unit]');
  if (x && e.target.open && !x.firstChild) x.innerHTML = UNITS[x.dataset.unit].lessons.map(l => l.items.map(it => { const b = S.words[it.en]?.b || 0; return `<button class="word" data-say="${esc(it.en)}">${pic(it)}<span>${esc(it.en)}<small>${esc(it.de)}</small></span><span class="lvl" style="flex:none" role="img" aria-label="Stufe ${b} von 6">${[1, 2, 3].map(k => `<i class="${b >= k * 2 - 1 ? 'y' : ''}"></i>`).join('')}</span></button>`; }).join('')).join('');
}, true);
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'file') {
    try { const o = JSON.parse(await t.files[0].text()); if (!o.words || !o.done || !o.days || !o.set) throw 0; merge(o); for (const k in S.done) S.done[k] = +S.done[k] || 1; for (const k in S.days) S.days[k] = +S.days[k] || 0; for (const k in S.words) S.words[k] = { b: +S.words[k].b || 0, d: String(S.words[k].d) }; S.set.goal = +S.set.goal || 30; S.set.rate = +S.set.rate || .9; if (!GUT[S.set.voice]) S.set.voice = 'en-GB'; save(); render(); ask('Geladen', 'Dein Fortschritt ist wieder da.', [['OK']]); }
    catch (x) { ask('Das hat nicht geklappt', 'Diese Datei ist keine Sicherung aus dieser App.', [['OK']]); }
  } else if (t.id in S.set) { S.set[t.id] = t.type === 'checkbox' ? t.checked : t.id === 'voice' || t.id === 'mic' ? t.value : +t.value; save(); }
});
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });

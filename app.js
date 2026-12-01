// HTML Visual Studio · see, edit and learn HTML.
import {
  EditorView, hoverTooltip, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection, dropCursor,
  highlightSpecialChars, Decoration, EditorState, Compartment, StateEffect, StateField, defaultKeymap, history, historyKeymap,
  undo as cmUndo, redo as cmRedo, indentWithTab, undoDepth, redoDepth, searchKeymap, highlightSelectionMatches, openSearchPanel,
  autocompletion, completionKeymap, closeBrackets, closeBracketsKeymap, foldGutter, foldKeymap, indentOnInput, bracketMatching,
  syntaxHighlighting, defaultHighlightStyle, html as langHtml, css as langCss, javascript as langJs, oneDark, zipSync,
} from './vendor/cm.js';
import { parse, parseAttrs, withId, setAttr, styleToObj, objToStyle, escHtml, resolvePath, VOID } from './lib/parse.js';
import { agentScript } from './lib/agent.js';
import { TAGS, ATTRS, CSS_PROPS, tagInfo, mdn, mdnCss, LESSONS } from './lib/learn.js';
import { runChecks } from './lib/checks.js';
import { TEMPLATES } from './lib/templates.js';
import { HTML_SNIPPETS, CSS_SNIPPETS, HTML_GROUPS, CSS_GROUPS } from './lib/snippets.js';

// ================================================================ small helpers
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = (tag, attrs, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'text') el.textContent = v;
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(9)) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
  return el;
};
const clip = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
const plural = (n, a, b) => `${n} ${n === 1 ? a : b || a + 's'}`;
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const MOD = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl';
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

const ICONS = {
  folder: 'M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', plus: 'M12 5v14M5 12h14', cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',
  undo: 'M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3', redo: 'M15 14l5-5-5-5M20 9H9a5 5 0 0 0 0 10h3', download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z', sun: 'M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01', upload: 'M12 16V4M7 9l5-5 5 5M5 20h14',
  wand: 'M15 4V2M15 10V8M11 6h2M17 6h2M3 21l12-12M14 7l3 3', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
  cursor: 'M4 4l7 17 2.5-7.5L21 11z', hand: 'M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8a8 8 0 0 0 16 0v-3a2 2 0 0 0-4 0',
  monitor: 'M3 4h18v12H3zM8 20h8M12 16v4', tablet: 'M6 2h12v20H6zM11 18h2', phone: 'M8 2h8v20H8zM11 18h2', reload: 'M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5',
  terminal: 'M4 17l6-5-6-5M12 19h8', x: 'M6 6l12 12M18 6L6 18', file: 'M14 3H6v18h12V7zM14 3v4h4', code: 'M8 6l-6 6 6 6M16 6l6 6-6 6',
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5', paint: 'M19 3H5v6h14zM12 9v4M10 13h4v8h-4z', check: 'M5 12l5 5 9-10', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  copy: 'M8 8h12v12H8zM4 16V4h12', trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3', up: 'M12 19V5M6 11l6-6 6 6', down: 'M12 5v14M6 13l6 6 6-6',
  type: 'M5 6V4h14v2M12 4v16M9 20h6', ext: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6', book: 'M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z',
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n] || ''}"/></svg>`;
const ic = (n) => h('i', { 'data-i': n, html: icon(n) });
const hydrateIcons = (root = document) => $$('i[data-i]', root).forEach((el) => { if (!el.firstChild) el.innerHTML = icon(el.dataset.i); });

function toast(msg, opts = {}) {
  for (const old of $$('#toasts .toast')) if (old.firstChild.textContent === msg) old.remove();
  const t = h('div', { class: 'toast', role: 'status' }, h('span', {}, msg), opts.action ? h('button', { onclick: () => { t.remove(); opts.action.run(); } }, opts.action.label) : null);
  $('#toasts').append(t);
  setTimeout(() => t.remove(), opts.ms || (opts.action ? 6000 : 3200));
}

function modal(build, { wide } = {}) {
  return new Promise((resolve) => {
    const d = h('dialog', { class: wide ? 'wide' : '' });
    const close = (v) => { d.close(); d.remove(); resolve(v); };
    d.append(h('div', { class: 'dlg' }, build(close)));
    d.addEventListener('cancel', (e) => { e.preventDefault(); close(null); });
    d.addEventListener('click', (e) => { if (e.target === d) close(null); });
    document.body.append(d);
    hydrateIcons(d);
    d.showModal();
  });
}

// ================================================================ files
const TEXT_EXT = /\.(html?|css|js|mjs|cjs|json|txt|md|svg|xml|csv|webmanifest)$/i;
const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif', svg: 'image/svg+xml', ico: 'image/x-icon', bmp: 'image/bmp', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4', woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf', pdf: 'application/pdf', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', html: 'text/html', htm: 'text/html', json: 'application/json', txt: 'text/plain', md: 'text/markdown', xml: 'application/xml', csv: 'text/csv' };
const ext = (p) => (p.split('.').pop() || '').toLowerCase();
const mimeOf = (p) => MIME[ext(p)] || 'application/octet-stream';
const isHtml = (p) => /\.html?$/i.test(p);
const isImage = (p) => /^image\//.test(mimeOf(p));
const textFile = (text) => ({ kind: 'text', text });
const readAsDataURL = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(blob); });
async function fileFromBlob(path, blob) {
  if (TEXT_EXT.test(path)) return { kind: 'text', text: await blob.text(), size: blob.size };
  return { kind: 'binary', data: await readAsDataURL(blob), size: blob.size, mime: blob.type || mimeOf(path) };
}
const urlFor = (p) => { const f = P.files[p]; if (!f) return null; return f.kind === 'text' ? `data:${mimeOf(p)};charset=utf-8,${encodeURIComponent(textOf(p))}` : f.data; };
const bytesOf = (p) => { const f = P.files[p]; if (f.kind === 'text') return new TextEncoder().encode(textOf(p)); const b = atob(f.data.split(',')[1] || ''); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };

// ================================================================ storage (IndexedDB: projects can hold pictures)
const idb = new Promise((res) => { try { const r = indexedDB.open('htmlv', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch { res(null); } });
const idbGet = async (k) => { const d = await idb; if (!d) return null; return new Promise((res) => { const t = d.transaction('kv').objectStore('kv').get(k); t.onsuccess = () => res(t.result ?? null); t.onerror = () => res(null); }); };
const idbSet = async (k, v) => { const d = await idb; if (!d) return false; return new Promise((res) => { const t = d.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = () => res(true); t.onerror = () => res(false); }); };

// ================================================================ project
let P = { name: 'My project', files: {}, page: 'index.html', active: 'index.html', lesson: null };
const states = new Map(); // path -> EditorState
const textOf = (p) => (states.has(p) ? states.get(p).doc.toString() : P.files[p]?.text ?? '');
const save = debounce(async () => {
  for (const [p, f] of Object.entries(P.files)) if (f.kind === 'text') f.text = textOf(p);
  const ok = await idbSet(P.lesson ? 'lesson' : 'project', JSON.parse(JSON.stringify(P)));
  $('#saved').hidden = !ok;
}, 700);

function loadProject(proj, { keepView } = {}) {
  P = { name: proj.name || 'My project', files: proj.files, page: proj.page, active: proj.active || proj.page, lesson: proj.lesson || null };
  if (!P.files[P.page]) P.page = pickPage(P.files);
  if (!P.files[P.active]) P.active = P.page;
  states.clear();
  SEL = null; missing = []; clearLogs(); lastScroll = 0;
  openFile(P.active, { force: true });
  renderFiles(); renderPagePick(); render(true); refreshChecks(); renderInspector(); renderOutline(); renderLearn();
  if (!keepView) save();
}
const pickPage = (files) => { const html = Object.keys(files).filter(isHtml).sort((a, b) => a.split('/').length - b.split('/').length || a.localeCompare(b)); return html.find((p) => /(^|\/)index\.html?$/i.test(p)) || html[0] || Object.keys(files)[0] || 'index.html'; };
const fromTemplate = (t) => ({ name: t.name, files: Object.fromEntries(Object.entries(t.files).map(([p, s]) => [p, textFile(s)])), page: 'index.html' });

// ================================================================ code editor
const langC = new Compartment(), themeC = new Compartment();
const setMark = StateEffect.define();
const markField = StateField.define({
  create: () => Decoration.none,
  update(deco, tr) {
    deco = deco.map(tr.changes);
    for (const e of tr.effects) if (e.is(setMark)) deco = e.value ? Decoration.set([Decoration.mark({ class: 'cm-hv-sel' }).range(e.value.from, e.value.to)]) : Decoration.none;
    return deco;
  },
  provide: (f) => EditorView.decorations.from(f),
});
const langFor = (p) => (isHtml(p) || /\.(svg|xml)$/i.test(p) ? langHtml() : /\.css$/i.test(p) ? langCss() : /\.(m?js|json)$/i.test(p) ? langJs() : []);
const lightTheme = EditorView.theme({
  '&': { backgroundColor: 'var(--panel)', color: 'var(--ink)' },
  '.cm-gutters': { backgroundColor: 'var(--panel)', color: 'var(--faint)', border: 'none' },
  '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: 'color-mix(in srgb, var(--acc) 6%, transparent)' },
  '.cm-content': { caretColor: 'var(--acc)' },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground': { backgroundColor: 'color-mix(in srgb, var(--acc) 22%, transparent) !important' },
}, { dark: false });
const markTheme = EditorView.baseTheme({ '.cm-hv-sel': { backgroundColor: 'color-mix(in srgb, #C4623A 16%, transparent)', borderRadius: '2px' } });
const themeExt = () => (document.documentElement.dataset.theme === 'dark' ? oneDark : [lightTheme, syntaxHighlighting(defaultHighlightStyle, { fallback: true })]);

// Plain-English tips when hovering a tag, attribute or CSS property in the code.
const explainHover = hoverTooltip((view, pos) => {
  const path = P.active;
  const line = view.state.doc.lineAt(pos);
  const t = line.text;
  let s = pos - line.from, e = s;
  while (s > 0 && /[\w-]/.test(t[s - 1])) s--;
  while (e < t.length && /[\w-]/.test(t[e])) e++;
  if (s === e) return null;
  const word = t.slice(s, e).toLowerCase();
  let title, text, link;
  const before = t.slice(0, s);
  if (isHtml(path)) {
    if (/<\/?$/.test(before) && TAGS[word]) { [title, text] = TAGS[word]; title = `<${word}> · ${title}`; link = mdn(word); }
    else if (before.lastIndexOf('<') > before.lastIndexOf('>') && /^\s*=/.test(t.slice(e)) && ATTRS[word]) { title = word; text = ATTRS[word]; }
    else if (/style="[^"]*$/.test(before) && /^\s*:/.test(t.slice(e)) && CSS_PROPS[word]) { title = word; text = CSS_PROPS[word]; link = mdnCss(word); }
  }
  if (!title && (/\.css$/i.test(path) || /<style/i.test(view.state.doc.sliceString(0, line.from))) && /^\s*:/.test(t.slice(e)) && CSS_PROPS[word]) { title = word; text = CSS_PROPS[word]; link = mdnCss(word); }
  if (!title) return null;
  return { pos: line.from + s, end: line.from + e, above: true, create: () => ({ dom: h('div', {}, h('b', {}, title), h('div', {}, text), link ? h('a', { href: link, target: '_blank', rel: 'noopener' }, 'Learn more on MDN') : null) }) };
}, { hoverTime: 350 });

function makeState(path, doc) {
  return EditorState.create({
    doc,
    extensions: [
      lineNumbers(), highlightActiveLineGutter(), highlightSpecialChars(), history(), foldGutter(), drawSelection(), dropCursor(),
      EditorState.allowMultipleSelections.of(true), indentOnInput(), bracketMatching(), closeBrackets(), autocompletion(),
      highlightActiveLine(), highlightSelectionMatches(), EditorView.lineWrapping, markField, markTheme, explainHover,
      keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...searchKeymap, ...historyKeymap, ...foldKeymap, ...completionKeymap, indentWithTab]),
      langC.of(langFor(path)), themeC.of(themeExt()),
      EditorView.updateListener.of((u) => onEditorUpdate(path, u)),
    ],
  });
}
const stateFor = (p) => { if (!states.has(p)) states.set(p, makeState(p, P.files[p]?.text ?? '')); return states.get(p); };

let view;
function initEditor() {
  view = new EditorView({ parent: $('#cm'), state: makeState('index.html', '') });
}

function openFile(path, { force } = {}) {
  if (!P.files[path]) return;
  if (!force && path === P.active && !$('#cm').hidden) return;
  if (P.files[P.active] && states.has(P.active) && view) states.set(P.active, view.state);
  P.active = path;
  $('#code-name').textContent = path;
  const f = P.files[path];
  if (f.kind === 'binary') {
    $('#cm').hidden = true;
    const iv = $('#img-view');
    iv.hidden = false;
    iv.replaceChildren(
      isImage(path) ? h('img', { src: f.data, alt: '' }) : h('div', { class: 'empty' }, h('b', {}, path), 'This file can’t be shown as text.'),
      h('div', { class: 'muted' }, `${path} · ${(f.size / 1024).toFixed(0)} KB`),
      isImage(path) ? h('button', { class: 'btn sm', onclick: () => insertHtml(`<img src="${relFromPage(path)}" alt="">`) }, ic('plus'), 'Add this picture to the page') : null,
    );
  } else {
    $('#img-view').hidden = true;
    $('#cm').hidden = false;
    view.setState(stateFor(path));
    view.dispatch({ effects: themeC.reconfigure(themeExt()) });
  }
  renderFiles();
  updateUndo();
  save();
}

let checkTimer;
function onEditorUpdate(path, u) {
  if (u.docChanged) {
    if (!P.files[path]) return;
    P.files[path].text = u.state.doc.toString();
    states.set(path, u.state);
    const visual = u.transactions.some((t) => t.isUserEvent('input.visual'));
    if (path === P.page || /\.(css|js|mjs|svg)$/i.test(path) || isImage(path)) render(visual);
    if (path === P.page) { renderOutline(); if (!visual) renderInspectorSoon(); }
    clearTimeout(checkTimer); checkTimer = setTimeout(() => { refreshChecks(); refreshLesson(); }, 500);
    save();
  }
  if (u.selectionSet && !u.docChanged && path === P.page && u.view.hasFocus) {
    const id = nodeAt(u.state.selection.main.head);
    if (id != null && id !== SEL) setSel(id, { from: 'code' });
  }
  updateUndo();
}
function updateUndo() {
  const s = view?.state;
  $('#b-undo').disabled = !s || !undoDepth(s) || $('#cm').hidden;
  $('#b-redo').disabled = !s || !redoDepth(s) || $('#cm').hidden;
}

// Applies an edit to a file and records it as one undoable step.
function changeFile(path, from, to, insert, { visual = true } = {}) {
  if (P.active !== path) openFile(path);
  view.dispatch({ changes: { from, to, insert }, userEvent: visual ? 'input.visual' : 'input', scrollIntoView: false });
}

// ================================================================ page model
let cache = { src: null, parsed: null };
const pageSrc = () => textOf(P.page);
function parsed() {
  const src = pageSrc();
  if (cache.src !== src) cache = { src, parsed: parse(src) };
  return cache.parsed;
}
const nodeOf = (id) => (id == null ? null : parsed().nodes[id] || null);
function nodeAt(pos) {
  let hit = null;
  for (const n of parsed().nodes) { if (n.start > pos) break; if (pos >= n.start && pos <= n.end) hit = n; }
  return hit && !['html', 'head', 'body'].includes(hit.tag) ? hit.id : null;
}
const openTag = (n) => pageSrc().slice(n.start, n.openEnd);
const attrOf = (n, name) => parseAttrs(openTag(n)).attrs.find((a) => a.name === name)?.value ?? null;
const ancestors = (n) => { const out = []; for (let p = nodeOf(n.parent); p; p = nodeOf(p.parent)) out.unshift(p); return out; };
const relFromPage = (target) => { const from = P.page.split('/').slice(0, -1), to = target.split('/'); while (from.length && to.length > 1 && from[0] === to[0]) { from.shift(); to.shift(); } return '../'.repeat(from.length) + to.join('/'); };

// ================================================================ preview
const TOKEN = Math.random().toString(36).slice(2);
let SEL = null, MODE = store.get('hv-mode') || 'edit', lastScroll = 0, missing = [];
const frames = [$('#frame')];
frames.push(Object.assign(document.createElement('iframe'), { title: 'Page preview', className: 'back' }));
frames[1].setAttribute('sandbox', $('#frame').getAttribute('sandbox'));
$('#frame-wrap').append(frames[1]);
let front = 0, swapTimer = null, pendingBack = false;
frames.forEach((f, i) => { Object.assign(f.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', border: '0', background: '#fff', visibility: i === front ? 'visible' : 'hidden' }); });
$('#frame-wrap').style.position = 'relative';
const frontWin = () => frames[front].contentWindow;
const post = (m) => frontWin()?.postMessage({ hv: TOKEN, ...m }, '*');

// Finds a project file for a reference. If the exact path is missing but exactly one file has
// that name (common when files were picked one by one, losing their folders), that one is used.
function findFile(from, ref) {
  const p = resolvePath(from, ref);
  if (!p) return null;
  if (P.files[p]) return p;
  const base = p.split('/').pop().toLowerCase();
  const c = Object.keys(P.files).filter((x) => x.split('/').pop().toLowerCase() === base);
  return c.length === 1 ? c[0] : null;
}
const rewriteCss = (css, from, seen = new Set()) => css
  .replace(/@import\s+(?:url\(\s*)?['"]?([^'")\s;]+)['"]?\s*\)?\s*;/g, (m, u) => { const p = findFile(from, u); if (!p || seen.has(p)) return m; seen.add(p); return rewriteCss(textOf(p), p, seen); })
  .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (m, q, u) => { const p = findFile(from, u.trim()); return p ? `url("${urlFor(p)}")` : m; });

// Builds what the frame shows: local files packed in, and (for the preview) element ids + the helper script.
function buildPage(path, { forPreview = true } = {}) {
  const src = textOf(path);
  const { nodes } = path === P.page ? parsed() : parse(src);
  const local = (v) => findFile(path, v);
  let out = '', cursor = 0;
  const idTag = (open, id) => (forPreview ? withId(open, id) : open);
  for (const n of nodes) {
    if (n.start < cursor) continue;
    out += src.slice(cursor, n.start);
    let open = src.slice(n.start, n.openEnd);
    cursor = n.openEnd;
    const a = (name) => parseAttrs(open).attrs.find((x) => x.name === name)?.value;
    if (n.tag === 'link' && /stylesheet/i.test(a('rel') || '') && local(a('href'))) {
      const p = local(a('href'));
      out += `<style${forPreview ? ` data-hv="${n.id}"` : ''} data-file="${p}">${rewriteCss(textOf(p), p)}</style>`;
      continue;
    }
    if (n.tag === 'script' && local(a('src')) && P.files[local(a('src'))].kind === 'text') {
      const p = local(a('src'));
      out += idTag(setAttr(open, 'src', null), n.id) + textOf(p).replace(/<\/script/gi, '<\\/script');
      continue;
    }
    for (const attr of ['src', 'href', 'poster', 'data']) {
      const v = a(attr);
      if (v == null || (attr === 'href' && n.tag !== 'link')) continue;
      const p = local(v);
      if (p) open = setAttr(open, attr, urlFor(p));
    }
    const ss = a('srcset');
    if (ss) open = setAttr(open, 'srcset', ss.split(',').map((c) => { const [u, ...d] = c.trim().split(/\s+/); const p = local(u); return [p ? urlFor(p) : u, ...d].join(' '); }).join(', '));
    const st = a('style');
    if (st && /url\(/.test(st)) open = setAttr(open, 'style', rewriteCss(st, path));
    out += idTag(open, n.id);
    if (n.tag === 'style' && n.explicit) { out += rewriteCss(src.slice(n.openEnd, n.closeStart), path); cursor = n.closeStart; }
    if (forPreview && n.tag === 'head') out += agentScript({ mode: MODE, sel: SEL, scroll: lastScroll, token: TOKEN });
  }
  out += src.slice(cursor);
  if (forPreview && !nodes.some((n) => n.tag === 'head')) {
    const agent = agentScript({ mode: MODE, sel: SEL, scroll: lastScroll, token: TOKEN });
    const m = out.match(/<!doctype[^>]*>/i);
    out = m ? out.slice(0, m.index + m[0].length) + agent + out.slice(m.index + m[0].length) : agent + out;
  }
  return out;
}

// Renders into the hidden frame and swaps when it's ready, so the preview doesn't flash.
const renderNow = () => {
  const back = frames[1 - front];
  if (!P.files[P.page] || !isHtml(P.page)) { back.srcdoc = '<!doctype html><body style="font:15px system-ui;color:#888;display:grid;place-items:center;height:90vh;margin:0">Open or create an .html file to see it here.</body>'; swap(); return; }
  missing = [];
  clearLogs();
  pendingBack = true;
  back.srcdoc = buildPage(P.page);
  clearTimeout(swapTimer);
  swapTimer = setTimeout(swap, 1500);
};
const renderSoon = debounce(renderNow, 280);
function render(now) { if (now) renderNow(); else renderSoon(); }
function swap() {
  clearTimeout(swapTimer);
  if (!pendingBack && frames[1 - front].srcdoc === '') return;
  pendingBack = false;
  front = 1 - front;
  frames[front].style.visibility = 'visible';
  frames[1 - front].style.visibility = 'hidden';
  frames[front].id = 'frame'; frames[1 - front].removeAttribute('id');
}

addEventListener('message', (e) => {
  const m = e.data;
  if (!m || m.hv !== TOKEN) return;
  const isFront = e.source === frames[front].contentWindow, isBack = e.source === frames[1 - front].contentWindow;
  if (!isFront && !isBack) return;
  if (m.type === 'ready' && isBack && pendingBack) { swap(); return; }
  if (m.type === 'log') { addLog(m.level, m.text, m.line); return; }
  if (m.type === 'missing') { if (!missing.some((x) => x.url === m.url)) { missing.push(m); refreshChecksSoon(); } return; }
  // Keyboard focus can stay in the frame that was just swapped out, so shortcuts count from either.
  if (m.type === 'key') {
    if (m.key === 'z') m.shift ? redo() : undo();
    else if (m.key === 'y') redo();
    else if (m.key === 's') toast('Your work saves automatically in this browser. Use Download to get the files.');
    else if (m.key === 'delete' && SEL != null) deleteNode(SEL);
    return;
  }
  if (!isFront) return;
  if (m.type === 'scroll') lastScroll = m.y;
  if (m.type === 'select') setSel(m.id, { from: 'preview' });
  if (m.type === 'text') setNodeText(m.id, m.text);
  if (m.type === 'cantEdit') toast('This holds other elements (like bold words or links). Double-click the exact words you want, or edit it in the code.');
  if (m.type === 'editing') { const seen = +(store.get('hv-edit-tip') || 0); if (seen < 3) { store.set('hv-edit-tip', String(seen + 1)); toast('Type to change the words. Press Enter to finish, Esc to cancel.', { ms: 2500 }); } }
  if (m.type === 'link') followLink(m.href, m.newTab);
  if (m.type === 'rect' && m.id === SEL) { computed = m.styles; fillComputed(); }
});

function followLink(href, newTab) {
  const p = resolvePath(P.page, href);
  if (p && P.files[p] && isHtml(p)) { setPage(p); toast(`Showing ${p}`); return; }
  if (/^(https?:|mailto:|tel:)/i.test(href)) { toast(`This link goes to ${clip(href, 60)}`, { action: { label: 'Open it', run: () => window.open(href, '_blank', 'noopener') } }); return; }
  toast(p ? `This link goes to ${p}, which isn’t in your project.` : `This link goes to “${href}”.`);
}

function setMode(m) {
  MODE = m;
  store.set('hv-mode', m);
  $$('#modes button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
  post({ type: 'mode', mode: m });
}
function setPage(p) {
  if (!P.files[p]) return;
  P.page = p; SEL = null; lastScroll = 0; cache = { src: null, parsed: null };
  renderPagePick(); render(true); renderInspector(); renderOutline(); refreshChecks(); save();
  openFile(p);
}

// ================================================================ console
let logs = [], consoleOpened = false;
const FRIENDLY = [
  [/is not defined/, 'The script uses a name that doesn’t exist. Check the spelling, or make sure the script that defines it loads first.'],
  [/Cannot (read|set) propert(y|ies) of (null|undefined)/, 'The script tried to use something that isn’t there. Often it looked for an element by id or class that doesn’t exist on the page, or doesn’t exist yet when the script runs (try moving the <script> to the end of the body).'],
  [/is not a function/, 'The script called something as a function that isn’t one. Check the spelling and brackets.'],
  [/Unexpected (token|end|identifier)|missing \) |Invalid or unexpected/, 'There’s a typo in the script: usually a missing bracket, quote or comma near that line.'],
  [/localStorage|sessionStorage|SecurityError|document\.cookie/i, 'The preview runs pages in a safe sandbox where saving data is switched off. This will work on a real website.'],
];
function addLog(level, text, line) {
  logs.push({ level, text, line });
  if (logs.length > 200) logs.shift();
  const body = $('#console-body');
  const why = level === 'error' ? FRIENDLY.find(([re]) => re.test(text))?.[1] : null;
  body.append(h('div', { class: 'log ' + level }, text, why ? h('span', { class: 'why' }, why) : null));
  body.scrollTop = body.scrollHeight;
  const errs = logs.filter((l) => l.level === 'error').length;
  $('#console-count').hidden = !logs.length;
  $('#console-count').textContent = logs.length;
  $('#console-count').style.background = errs ? 'var(--bad)' : '';
  if (level === 'error' && body.hidden && !consoleOpened) { consoleOpened = true; toggleConsole(true); }
}
function clearLogs() { logs = []; $('#console-body').replaceChildren(); $('#console-count').hidden = true; }
function toggleConsole(open = $('#console-body').hidden) { $('#console-body').hidden = !open; $('#console-toggle').setAttribute('aria-expanded', String(open)); }

// ================================================================ selection
function setSel(id, { from } = {}) {
  const n = nodeOf(id);
  SEL = n ? id : null;
  if (from !== 'preview') post({ type: 'select', id: SEL, scroll: true });
  if (n && from !== 'code') revealInCode(n);
  // In a lesson, keep the steps in view while the learner clicks around.
  if (n && from === 'preview' && !(P.lesson && rightTab === 'learn')) setRightTab('inspect');
  computed = null;
  if (n) post({ type: 'rect', id: SEL });
  renderInspector();
  markOutline();
}
function revealInCode(n) {
  if (P.active !== P.page) openFile(P.page);
  if ($('#cm').hidden) return;
  view.dispatch({ effects: [setMark.of({ from: n.start, to: n.end }), EditorView.scrollIntoView(n.start, { y: 'center' })] });
}
function selectInCode(n) {
  revealInCode(n);
  view.dispatch({ selection: { anchor: n.start, head: n.openEnd } });
  view.focus();
}

// ================================================================ visual edits (all become normal undoable code edits)
function setNodeAttr(id, name, value) {
  const n = nodeOf(id); if (!n) return;
  const open = openTag(n);
  const next = setAttr(open, name, value);
  if (next !== open) changeFile(P.page, n.start, n.openEnd, next);
}
const canEditText = (n) => n && n.explicit && !VOID.has(n.tag) && !['html', 'head', 'body', 'script', 'style'].includes(n.tag) && !/<(?!br\b|\/br\b|!--)/i.test(pageSrc().slice(n.openEnd, n.closeStart));
function setNodeText(id, text) {
  const n = nodeOf(id);
  if (!canEditText(n)) { toast('This text is made of several parts. Change it in the code instead.'); render(true); return; }
  const inner = pageSrc().slice(n.openEnd, n.closeStart);
  const lead = inner.match(/^\s*/)[0], trail = inner.match(/\s*$/)[0];
  const body = text.split('\n').map(escHtml).join('<br>\n' + (lead.match(/[ \t]*$/)?.[0] || ''));
  const next = (inner.trim() ? lead : '') + body + (inner.trim() ? trail : '');
  if (next !== inner) changeFile(P.page, n.openEnd, n.closeStart, next);
}
function lineSpan(src, from, to) {
  const ls = src.lastIndexOf('\n', from - 1) + 1;
  const le = src.indexOf('\n', to);
  const pre = src.slice(ls, from), post = src.slice(to, le === -1 ? src.length : le);
  return !pre.trim() && !post.trim() ? [ls, le === -1 ? src.length : le + 1] : [from, to];
}
function deleteNode(id) {
  const n = nodeOf(id); if (!n || ['html', 'head', 'body'].includes(n.tag)) return;
  if (!n.explicit) { toast('This element isn’t closed properly, so it can’t be removed safely. Fix it in the code.'); return; }
  const [a, b] = lineSpan(pageSrc(), n.start, n.end);
  const name = tagInfo(n.tag)[0];
  SEL = null;
  changeFile(P.page, a, b, '');
  renderInspector();
  toast(`Deleted ${name.toLowerCase()}.`, { action: { label: 'Undo', run: undo } });
}
const subtreeSize = (n) => parsed().nodes.filter((x) => x.start >= n.start && x.start < n.end).length;
function duplicateNode(id) {
  const n = nodeOf(id); if (!n || ['html', 'head', 'body'].includes(n.tag)) return;
  const src = pageSrc();
  const ls = src.lastIndexOf('\n', n.start - 1) + 1;
  const indent = /^\s*$/.test(src.slice(ls, n.start)) ? src.slice(ls, n.start) : '';
  const text = src.slice(n.start, n.end);
  const newStart = n.end + 1 + indent.length;
  changeFile(P.page, n.end, n.end, '\n' + indent + text);
  const nn = parsed().nodes.find((x) => x.start === newStart);
  setSel(nn ? nn.id : id + subtreeSize(n));
}
function moveNode(id, dir) {
  const n = nodeOf(id); if (!n) return;
  const siblings = (n.parent === -1 ? parsed().root.children : nodeOf(n.parent).children).map(nodeOf).filter((x) => !['head', 'body'].includes(x.tag));
  const i = siblings.indexOf(n), j = i + dir;
  if (j < 0 || j >= siblings.length) { toast(dir < 0 ? 'It’s already first in its container.' : 'It’s already last in its container.'); return; }
  const [a, b] = dir < 0 ? [siblings[j], n] : [n, siblings[j]];
  if (!a.explicit || !b.explicit) { toast('Something nearby isn’t closed properly. Fix it in the code first.'); return; }
  const src = pageSrc();
  const at = src.slice(a.start, a.end), bt = src.slice(b.start, b.end), gap = src.slice(a.end, b.start);
  changeFile(P.page, a.start, b.end, bt + gap + at);
  const pos = dir < 0 ? a.start : a.start + bt.length + gap.length;
  const nn = parsed().nodes.find((x) => x.start === pos);
  if (nn) setSel(nn.id);
}
function setStyleProp(id, prop, value) {
  const n = nodeOf(id); if (!n) return;
  const o = styleToObj(attrOf(n, 'style'));
  if (value === '' || value == null) delete o[prop]; else o[prop] = value;
  setNodeAttr(id, 'style', objToStyle(o) || null);
}

// Inserts HTML after the selected element, or at the cursor, or at the end of the body.
function insertHtml(snippet) {
  if (!P.files[P.page]) { toast('Open or create an HTML page first.'); return; }
  const src = pageSrc();
  const n = nodeOf(SEL);
  let at, indent = '  ';
  if (n && !['html', 'head', 'body'].includes(n.tag) && n.explicit && !ancestors(n).some((x) => x.tag === 'head')) {
    at = n.end;
    const ls = src.lastIndexOf('\n', n.start - 1) + 1;
    indent = /^\s*$/.test(src.slice(ls, n.start)) ? src.slice(ls, n.start) : '';
  } else if (P.active === P.page && view.hasFocus) {
    at = view.state.selection.main.head;
  } else {
    const body = parsed().nodes.find((x) => x.tag === 'body');
    at = body && body.explicit ? body.closeStart : src.length;
  }
  const text = '\n' + snippet.trim().split('\n').map((l) => indent + l).join('\n') + (n ? '' : '\n');
  changeFile(P.page, at, at, text);
  const first = parsed().nodes.find((x) => x.start === at + 1 + indent.length);
  if (first) setSel(first.id);
  toast('Added. It’s selected, so you can edit it right away.', { action: { label: 'Undo', run: undo } });
}
function insertCss(snippet) {
  const { nodes } = parsed();
  const link = nodes.find((x) => x.tag === 'link' && /stylesheet/i.test(attrOf(x, 'rel') || '') && P.files[resolvePath(P.page, attrOf(x, 'href'))]);
  if (link) {
    const p = resolvePath(P.page, attrOf(link, 'href'));
    const t = textOf(p);
    changeFile(p, t.length, t.length, (t.endsWith('\n') ? '\n' : '\n\n') + snippet.trim() + '\n', { visual: false });
    view.dispatch({ effects: EditorView.scrollIntoView(view.state.doc.length) });
    toast(`Added to ${p}. Change the class name or selector to choose what it styles.`);
    return;
  }
  const style = nodes.find((x) => x.tag === 'style' && x.explicit);
  if (style) { changeFile(P.page, style.closeStart, style.closeStart, '\n' + snippet.trim() + '\n'); toast('Added to the <style> block in the head.'); return; }
  const head = nodes.find((x) => x.tag === 'head');
  const at = head && head.explicit ? head.closeStart : 0;
  changeFile(P.page, at, at, `  <style>\n${snippet.trim()}\n  </style>\n`);
  toast('Added a <style> block to the head.');
}

function undo() { if (!$('#cm').hidden) { cmUndo(view); afterHistory(); } }
function redo() { if (!$('#cm').hidden) { cmRedo(view); afterHistory(); } }
function afterHistory() { if (SEL != null && !nodeOf(SEL)) SEL = null; render(true); renderInspector(); }

// ================================================================ inspector
let computed = null;
const renderInspectorSoon = debounce(() => renderInspector(), 250);
function keepFocus(fn) {
  const a = document.activeElement;
  const k = a?.dataset?.k, s = a?.selectionStart, e = a?.selectionEnd;
  fn();
  if (k) { const el = $(`#p-inspect [data-k="${k}"]`); if (el) { el.focus(); try { el.setSelectionRange(s, e); } catch {} } }
}
function renderInspector() { keepFocus(buildInspector); }

function buildInspector() {
  const pane = $('#p-inspect');
  const n = nodeOf(SEL);
  if (!n) {
    const src = pageSrc();
    const doc = new DOMParser().parseFromString(src, 'text/html');
    pane.replaceChildren(
      h('div', { class: 'empty' }, h('b', {}, 'Click anything on the page'), 'Its name, what it does and how to change it show up here. Double-click words in the preview to change them.'),
      P.files[P.page] ? h('div', { class: 'card' },
        h('h3', {}, 'This page'),
        h('p', {}, h('b', {}, 'Title: '), doc.title || '(none)'),
        h('p', {}, `${plural(doc.body?.querySelectorAll('*').length || 0, 'element')} · ${plural(doc.querySelectorAll('h1,h2,h3,h4,h5,h6').length, 'heading')} · ${plural(doc.images.length, 'image')} · ${plural(doc.links.length, 'link')}`),
        h('p', { class: 'muted' }, 'Tip: hover over a tag in the code for a plain-English explanation.')) : null,
    );
    return;
  }
  const [name, about] = tagInfo(n.tag);
  const open = openTag(n);
  const info = parseAttrs(open);
  const val = (a) => info.attrs.find((x) => x.name === a)?.value ?? '';
  const k = (s) => ({ 'data-k': s });
  const field = (label, input, hint, code) => h('div', { class: 'field' }, h('label', {}, h('span', {}, label), code ? h('code', {}, code) : null), input, hint ? h('small', {}, hint) : null);
  const attrInput = (a, extra = {}) => {
    const el = h('input', { class: 'inp', value: val(a), ...k('a:' + a), ...extra });
    el.addEventListener('input', debounce(() => setNodeAttr(n.id, a, el.value === '' && !['alt'].includes(a) ? null : el.value), 350));
    return el;
  };
  const crumbs = h('div', { class: 'crumbs' }, [...ancestors(n), n].filter((x) => x.tag !== 'html').map((x, i, arr) => [i ? '›' : null, h('button', { onclick: () => setSel(x.id), title: tagInfo(x.tag)[0] }, x.tag)]));
  const parts = [crumbs, h('div', { class: 'card' },
    h('h3', {}, name, h('code', {}, `<${n.tag}>`)),
    h('p', {}, about),
    h('a', { href: mdn(n.tag), target: '_blank', rel: 'noopener', class: 'muted' }, 'Learn more on MDN ↗'))];

  // Words
  if (canEditText(n)) {
    const ta = h('textarea', { class: 'inp', rows: '3', ...k('text') });
    ta.value = new DOMParser().parseFromString(`<div>${pageSrc().slice(n.openEnd, n.closeStart).replace(/<br\s*\/?>\s*/gi, '\n')}</div>`, 'text/html').body.textContent.trim();
    ta.addEventListener('input', debounce(() => setNodeText(n.id, ta.value), 350));
    parts.push(h('div', { class: 'sec' }, h('h4', {}, 'Words'), field('Text', ta, 'Or double-click the words in the preview.')));
  } else if (n.explicit && !VOID.has(n.tag) && !['html', 'head', 'body'].includes(n.tag)) {
    const kids = n.children.map(nodeOf).filter(Boolean);
    if (kids.length) parts.push(h('div', { class: 'sec' }, h('h4', {}, 'Inside it'), h('div', { class: 'row', style: 'flex-wrap:wrap' }, kids.slice(0, 12).map((c) => h('button', { class: 'chip', onclick: () => setSel(c.id), title: tagInfo(c.tag)[0] }, `<${c.tag}>`)))));
  }

  // Type-specific settings
  const specific = [];
  if (n.tag === 'a') {
    specific.push(field('Goes to', attrInput('href', { list: 'hv-pages', placeholder: 'https://… or page.html or #section' }), ATTRS.href, 'href'));
    const nt = h('input', { type: 'checkbox', checked: val('target') === '_blank' ? true : null });
    nt.addEventListener('change', () => { setNodeAttr(n.id, 'target', nt.checked ? '_blank' : null); setNodeAttr(n.id, 'rel', nt.checked ? 'noopener' : null); });
    specific.push(h('label', { class: 'row', style: 'gap:8px;margin-bottom:10px' }, nt, 'Open in a new tab'));
  }
  if (['img', 'video', 'audio', 'source', 'iframe', 'script'].includes(n.tag)) {
    const images = Object.keys(P.files).filter((p) => (n.tag === 'img' ? isImage(p) : n.tag === 'script' ? /\.m?js$/.test(p) : /^(video|audio)\//.test(mimeOf(p))));
    const srcIn = attrInput('src', { list: 'hv-assets', placeholder: n.tag === 'img' ? 'images/photo.jpg or https://…' : '' });
    specific.push(field('File', srcIn, images.length ? 'Pick a file from your project or paste a web address.' : 'Drop a picture into the Files panel to use it here.', 'src'));
    specific.push(h('datalist', { id: 'hv-assets' }, images.map((p) => h('option', { value: relFromPage(p) }))));
  }
  if (n.tag === 'img') {
    const alt = attrInput('alt', { placeholder: 'Describe what the picture shows' });
    specific.push(field('Description (alt text)', alt, info.attrs.some((a) => a.name === 'alt') ? ATTRS.alt : 'Missing. ' + ATTRS.alt, 'alt'));
    specific.push(h('div', { class: 'two' }, field('Width', attrInput('width', { inputmode: 'numeric' }), null, 'width'), field('Height', attrInput('height', { inputmode: 'numeric' }), null, 'height')));
  }
  if (['input', 'textarea', 'select'].includes(n.tag)) {
    if (n.tag === 'input') specific.push(field('Kind of field', attrInput('type', { list: 'hv-types', placeholder: 'text' }), ATTRS.type, 'type'), h('datalist', { id: 'hv-types' }, ['text', 'email', 'tel', 'number', 'date', 'password', 'checkbox', 'radio', 'file', 'range', 'color', 'url', 'search', 'submit'].map((t) => h('option', { value: t }))));
    specific.push(field('Hint text', attrInput('placeholder'), ATTRS.placeholder, 'placeholder'), field('Name', attrInput('name'), ATTRS.name, 'name'));
    const req = h('input', { type: 'checkbox', checked: info.attrs.some((a) => a.name === 'required') ? true : null });
    req.addEventListener('change', () => setNodeAttr(n.id, 'required', req.checked ? '' : null));
    specific.push(h('label', { class: 'row', style: 'gap:8px;margin-bottom:10px' }, req, 'Must be filled in (required)'));
  }
  if (specific.length) parts.push(h('div', { class: 'sec' }, h('h4', {}, 'Settings'), specific));

  // Look (inline style)
  if (!['html', 'head', 'meta', 'link', 'script', 'style', 'title', 'br'].includes(n.tag) && !ancestors(n).some((x) => x.tag === 'head')) {
    const st = styleToObj(val('style'));
    const look = (label, prop, input, shown = input) => {
      input.dataset.k = 's:' + prop;
      input.dataset.prop = prop;
      input.addEventListener(input.tagName === 'SELECT' ? 'change' : 'input', debounce(() => setStyleProp(n.id, prop, input.value.trim()), 350));
      return h('div', { class: 'field' }, h('label', { title: CSS_PROPS[prop] || '' }, h('span', {}, label), h('code', {}, prop)), shown);
    };
    const colour = (label, prop) => {
      const txt = h('input', { class: 'inp', value: st[prop] || '', placeholder: '' });
      const pick = h('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(st[prop] || '') ? st[prop] : '#000000', 'aria-label': label + ' picker' });
      pick.addEventListener('input', () => { txt.value = pick.value; txt.dispatchEvent(new Event('input')); });
      return look(label, prop, txt, h('div', { class: 'color' }, pick, txt));
    };
    const sel = (opts, cur) => h('select', { class: 'inp' }, h('option', { value: '' }, '(not set)'), opts.map((o) => h('option', { value: o, selected: cur === o ? true : null }, o)));
    parts.push(h('div', { class: 'sec' }, h('h4', {}, 'Look', h('span', { class: 'muted', style: 'text-transform:none;letter-spacing:0;font-weight:400' }, 'writes CSS in style="…"')),
      h('div', { class: 'two' }, colour('Text colour', 'color'), colour('Background', 'background-color')),
      h('div', { class: 'two' }, look('Text size', 'font-size', h('input', { class: 'inp', value: st['font-size'] || '', placeholder: 'e.g. 18px' })), look('Line up', 'text-align', sel(['left', 'center', 'right', 'justify'], st['text-align']))),
      h('div', { class: 'two' }, look('Space inside', 'padding', h('input', { class: 'inp', value: st.padding || '', placeholder: 'e.g. 16px' })), look('Space outside', 'margin', h('input', { class: 'inp', value: st.margin || '', placeholder: 'e.g. 0 auto' }))),
      h('div', { class: 'two' }, look('Rounded corners', 'border-radius', h('input', { class: 'inp', value: st['border-radius'] || '', placeholder: 'e.g. 12px' })), look('Width', 'width', h('input', { class: 'inp', value: st.width || '', placeholder: 'e.g. 50%' }))),
      Object.keys(st).length ? h('div', {}, Object.entries(st).map(([p, v]) => h('div', { class: 'prop' }, h('code', {}, p), h('span', {}, v), CSS_PROPS[p] ? h('small', {}, CSS_PROPS[p]) : null))) : null));
  }

  // All attributes
  const rows = info.attrs.filter((a) => a.name !== 'style').map((a) => {
    const input = h('input', { class: 'inp', value: a.value ?? '', ...k('x:' + a.name) });
    input.addEventListener('input', debounce(() => setNodeAttr(n.id, a.name, input.value), 350));
    return h('div', { class: 'field' }, h('div', { class: 'lbl' }, h('code', {}, a.name), h('button', { class: 'ib sm', title: `Remove ${a.name}`, 'aria-label': `Remove ${a.name}`, onclick: () => setNodeAttr(n.id, a.name, null) }, ic('x'))), input, ATTRS[a.name] ? h('small', {}, ATTRS[a.name]) : null);
  });
  const newName = h('input', { class: 'inp', placeholder: 'name', 'aria-label': 'New attribute name', ...k('nn') });
  const newVal = h('input', { class: 'inp', placeholder: 'value', 'aria-label': 'New attribute value', ...k('nv') });
  const addAttr = () => { const nm = newName.value.trim().toLowerCase(); if (!/^[a-z_:][\w:.-]*$/.test(nm)) { toast('Attribute names are letters, numbers and dashes, like data-id.'); return; } setNodeAttr(n.id, nm, newVal.value); };
  newVal.addEventListener('keydown', (e) => { if (e.key === 'Enter') addAttr(); });
  parts.push(h('div', { class: 'sec' }, h('h4', {}, 'Attributes'), rows.length ? rows : h('p', { class: 'muted' }, 'No attributes yet. Attributes are extra settings written inside the opening tag, like href="…" or class="…".'),
    h('div', { class: 'row' }, newName, newVal, h('button', { class: 'btn sm', onclick: addAttr }, 'Add'))));

  // Code + actions
  parts.push(h('div', { class: 'sec' }, h('h4', {}, 'The code'), h('div', { class: 'codebox' }, clip(pageSrc().slice(n.start, n.end), 600))));
  const top = ['html', 'head', 'body'].includes(n.tag);
  parts.push(h('div', { class: 'acts' },
    h('button', { class: 'btn sm', onclick: () => selectInCode(n) }, ic('code'), 'Show in code'),
    canEditText(n) ? h('button', { class: 'btn sm', onclick: () => { if (MODE !== 'edit') setMode('edit'); post({ type: 'edit', id: n.id }); } }, ic('type'), 'Edit on page') : null,
    top ? null : h('button', { class: 'btn sm', onclick: () => duplicateNode(n.id) }, ic('copy'), 'Duplicate'),
    top ? null : h('button', { class: 'btn sm', onclick: () => moveNode(n.id, -1), title: 'Move up' }, ic('up')),
    top ? null : h('button', { class: 'btn sm', onclick: () => moveNode(n.id, 1), title: 'Move down' }, ic('down')),
    top ? null : h('button', { class: 'btn sm danger', onclick: () => deleteNode(n.id) }, ic('trash'), 'Delete')));
  parts.push(h('datalist', { id: 'hv-pages' }, Object.keys(P.files).filter(isHtml).map((p) => h('option', { value: relFromPage(p) })), parsed().nodes.filter((x) => attrOf(x, 'id')).slice(0, 50).map((x) => h('option', { value: '#' + attrOf(x, 'id') }))));
  pane.replaceChildren(...parts);
  fillComputed();
}
// Shows what the browser is actually using as placeholders, so empty boxes still teach.
const toHex = (c) => { const m = String(c).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/); if (!m || m[4] === '0') return null; return '#' + [m[1], m[2], m[3]].map((x) => (+x).toString(16).padStart(2, '0')).join(''); };
function fillComputed() {
  if (!computed) return;
  for (const pick of $$('#p-inspect .color')) {
    const txt = pick.querySelector('[data-prop]'), sw = pick.querySelector('input[type=color]');
    const hex = toHex(computed[txt.dataset.prop]);
    if (!txt.value && hex) sw.value = hex;
  }
  for (const el of $$('#p-inspect [data-prop]')) {
    const v = computed[el.dataset.prop];
    if (v && !el.value && el.tagName === 'INPUT') el.placeholder = 'now: ' + v.replace(/rgba?\(0, 0, 0, 0\)/, 'transparent');
  }
}

// ================================================================ checks
let issues = [];
const refreshChecksSoon = debounce(() => refreshChecks(), 300);
function refreshChecks() {
  const pane = $('#p-check');
  if (!P.files[P.page] || !isHtml(P.page)) { pane.replaceChildren(h('div', { class: 'empty' }, 'Open an HTML page to check it.')); return; }
  const src = pageSrc();
  const p = parsed();
  let marked = '', cur = 0;
  for (const n of p.nodes) { if (n.start < cur) continue; marked += src.slice(cur, n.start) + withId(src.slice(n.start, n.openEnd), n.id); cur = n.openEnd; }
  marked += src.slice(cur);
  const doc = new DOMParser().parseFromString(marked, 'text/html');
  issues = runChecks({ src, parsed: p, doc, files: P.files, path: P.page, missing, findFile });
  const probs = issues.filter((i) => i.level === 'problem').length, tips = issues.length - probs;
  $('#check-count').hidden = !probs;
  $('#check-count').textContent = probs;
  const fixBtn = (it) => {
    if (!it.fix) return null;
    const labels = { path: 'Fix the path', doctype: 'Add it', lang: 'Add lang="en"', charset: 'Add it', viewport: 'Add it', title: 'Add a title', description: 'Add one', alt: 'Describe it', href: 'Set the link', goto: 'Show in code' };
    return h('button', { class: 'btn sm', onclick: () => applyFix(it) }, labels[it.fix.kind] || 'Fix');
  };
  pane.replaceChildren(
    h('div', { class: 'card' },
      h('div', { class: 'score' }, h('b', {}, issues.length ? String(issues.length) : '✓'), h('div', {}, h('div', {}, issues.length ? `${plural(probs, 'problem')}, ${plural(tips, 'suggestion')}` : 'No problems found'), h('div', { class: 'muted' }, `Checking ${P.page} for broken code, missing files, accessibility and search basics.`)))),
    ...issues.map((it) => h('div', { class: 'issue ' + it.level },
      h('span', { class: 'pill ' + it.level }, it.level === 'problem' ? 'Problem' : 'Suggestion'),
      h('b', { style: 'margin-top:6px' }, it.title), h('p', {}, it.why),
      h('div', { class: 'row' }, it.id != null && nodeOf(it.id) ? h('button', { class: 'btn sm', onclick: () => { setSel(it.id); } }, ic('eye'), 'Show me') : null, fixBtn(it)))),
  );
}
function headInsert(lines) {
  const { nodes } = parsed();
  const head = nodes.find((x) => x.tag === 'head');
  if (head) { changeFile(P.page, head.openEnd, head.openEnd, '\n  ' + lines); return; }
  const htmlN = nodes.find((x) => x.tag === 'html');
  if (htmlN) { changeFile(P.page, htmlN.openEnd, htmlN.openEnd, `\n<head>\n  ${lines}\n</head>`); return; }
  changeFile(P.page, 0, 0, `<head>\n  ${lines}\n</head>\n`);
}
function applyFix(it) {
  const f = it.fix, nodes = parsed().nodes;
  if (f.kind === 'doctype') changeFile(P.page, 0, 0, '<!DOCTYPE html>\n');
  else if (f.kind === 'lang') { const n = nodes.find((x) => x.tag === 'html'); if (n) setNodeAttr(n.id, 'lang', 'en'); else toast('Add an <html lang="en"> tag around the page first.'); }
  else if (f.kind === 'charset') headInsert('<meta charset="UTF-8">');
  else if (f.kind === 'viewport') headInsert('<meta name="viewport" content="width=device-width, initial-scale=1">');
  else if (f.kind === 'description') headInsert('<meta name="description" content="Describe this page in one or two sentences.">');
  else if (f.kind === 'title') { const t = nodes.find((x) => x.tag === 'title'); if (t && t.explicit) { setSel(t.id); setRightTab('inspect'); } else headInsert('<title>My page</title>'); }
  else if (f.kind === 'alt' || f.kind === 'href') { setSel(it.id); setRightTab('inspect'); setTimeout(() => $(`#p-inspect [data-k="a:${f.kind}"]`)?.focus(), 50); }
  else if (f.kind === 'path') { setNodeAttr(it.id, f.attr, relFromPage(f.to)); toast(`Now points to ${relFromPage(f.to)}.`, { action: { label: 'Undo', run: undo } }); }
  else if (f.kind === 'goto') { openFile(P.page); view.dispatch({ selection: { anchor: f.at }, effects: EditorView.scrollIntoView(f.at, { y: 'center' }) }); view.focus(); }
  if (['doctype', 'lang', 'charset', 'viewport', 'description'].includes(f.kind)) toast('Fixed.', { action: { label: 'Undo', run: undo } });
}

// ================================================================ outline
function renderOutline() {
  const box = $('#outline');
  if (!P.files[P.page] || !isHtml(P.page)) { box.replaceChildren(); return; }
  const { nodes } = parsed();
  const body = nodes.find((x) => x.tag === 'body');
  const list = body ? nodes.filter((x) => x.start > body.start && x.start < body.end) : nodes;
  const base = body ? body.depth + 1 : 0;
  const src = pageSrc();
  box.replaceChildren(...list.slice(0, 800).map((n) => {
    const id = attrOf(n, 'id'), cls = attrOf(n, 'class');
    const inner = n.explicit ? src.slice(n.openEnd, n.closeStart).replace(/<[^>]*>/g, ' ') : '';
    const desc = id ? '#' + id : n.tag === 'img' ? attrOf(n, 'alt') || attrOf(n, 'src') : clip(inner, 40) || (cls ? '.' + cls.split(/\s+/)[0] : '');
    return h('button', { class: 'onode', 'data-id': n.id, style: `padding-left:${6 + Math.min(10, n.depth - base) * 12}px`, title: tagInfo(n.tag)[0], 'aria-current': n.id === SEL ? 'true' : null, onclick: () => setSel(n.id) }, h('code', {}, n.tag), h('span', {}, desc));
  }), list.length > 800 ? h('p', { class: 'muted pad' }, `…and ${list.length - 800} more`) : null);
  if (!list.length) box.replaceChildren(h('p', { class: 'muted pad' }, 'The page body is empty.'));
}
function markOutline() { $$('#outline .onode').forEach((b) => b.setAttribute('aria-current', String(+b.dataset.id === SEL))); }

// ================================================================ files panel
function renderFiles() {
  const list = $('#file-list');
  const paths = Object.keys(P.files).sort((a, b) => { const da = a.split('/').length, db = b.split('/').length; return a.split('/').slice(0, -1).join('/').localeCompare(b.split('/').slice(0, -1).join('/')) || da - db || a.localeCompare(b); });
  let folder = null;
  const rows = [];
  for (const p of paths) {
    const dir = p.split('/').slice(0, -1).join('/');
    if (dir !== folder) { folder = dir; if (dir) rows.push(h('div', { class: 'folder' }, ic('folder'), dir)); }
    const f = P.files[p];
    const kind = isHtml(p) ? 'code' : /\.css$/i.test(p) ? 'paint' : isImage(p) ? null : /\.m?js$/i.test(p) ? 'terminal' : 'file';
    rows.push(h('button', { class: 'file', 'aria-current': p === P.active ? 'true' : null, title: p, style: dir ? 'padding-left:22px' : null, onclick: () => openFile(p), ondblclick: () => renameFile(p) },
      kind ? ic(kind) : h('img', { class: 'thumb', src: f.kind === 'binary' ? f.data : urlFor(p), alt: '' }),
      h('span', { class: 'nm' }, p.split('/').pop()),
      p === P.page ? h('span', { class: 'tag', title: 'This page is in the preview' }, 'preview') : isHtml(p) ? h('span', { class: 'tag', style: 'background:none', onclick: (e) => { e.stopPropagation(); setPage(p); }, title: 'Show in the preview' }, 'view') : null,
      h('span', { class: 'ib sm x', role: 'button', title: 'Delete file', 'aria-label': `Delete ${p}`, onclick: (e) => { e.stopPropagation(); removeFile(p); } }, ic('x'))));
  }
  list.replaceChildren(...rows);
  if (!rows.length) list.replaceChildren(h('p', { class: 'muted pad' }, 'No files yet.'));
}
function renamePaths(from, to) {
  const f = P.files[from];
  if (f.kind === 'text') f.text = textOf(from);
  delete P.files[from]; P.files[to] = f;
  states.delete(from);
  if (P.page === from) P.page = to;
  if (P.active === from) P.active = to;
}
function renameFile(p) {
  const to = prompt('Rename file (you can include a folder, like images/logo.png):', p);
  if (!to || to === p) return;
  if (P.files[to]) { toast('A file with that name already exists.'); return; }
  const wasActive = P.active === p;
  renamePaths(p, to.replace(/^\/+/, ''));
  if (wasActive) openFile(P.active, { force: true });
  renderFiles(); renderPagePick(); render(true); refreshChecks(); save();
  toast('Renamed. Remember to update any links or src="…" that used the old name; the Check panel will point them out.');
}
function removeFile(p) {
  const f = P.files[p], st = states.get(p);
  delete P.files[p]; states.delete(p);
  if (P.page === p) P.page = pickPage(P.files);
  if (P.active === p) P.active = P.page;
  if (P.files[P.active]) openFile(P.active, { force: true });
  renderFiles(); renderPagePick(); render(true); refreshChecks(); save();
  toast(`Deleted ${p}.`, { action: { label: 'Undo', run: () => { P.files[p] = f; if (st) states.set(p, st); renderFiles(); renderPagePick(); render(true); refreshChecks(); save(); } } });
}
function newFile() {
  const name = prompt('New file name, e.g. about.html, style.css or script.js:', Object.keys(P.files).length ? 'about.html' : 'index.html');
  if (!name) return;
  const p = name.trim().replace(/^\/+/, '');
  if (P.files[p]) { openFile(p); return; }
  const tpl = isHtml(p) ? `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>${p.replace(/\.html?$/i, '')}</title>\n</head>\n<body>\n  <h1>${p.replace(/\.html?$/i, '')}</h1>\n</body>\n</html>\n` : /\.css$/i.test(p) ? '/* Styles */\n' : '';
  P.files[p] = textFile(tpl);
  if (isHtml(p) && !P.files[P.page]) P.page = p;
  renderFiles(); renderPagePick(); openFile(p); save();
  if (/\.css$/i.test(p)) toast(`To use it, add <link rel="stylesheet" href="${relFromPage(p)}"> inside the page’s <head>.`, { action: { label: 'Add it for me', run: () => headInsert(`<link rel="stylesheet" href="${relFromPage(p)}">`) } });
  if (/\.m?js$/i.test(p)) toast(`To use it, add <script src="${relFromPage(p)}"></script> before </body>.`, { action: { label: 'Add it for me', run: () => { const b = parsed().nodes.find((x) => x.tag === 'body'); const at = b?.explicit ? b.closeStart : pageSrc().length; changeFile(P.page, at, at, `  <script src="${relFromPage(p)}"></script>\n`); } } });
}
function renderPagePick() {
  const pick = $('#page-pick');
  const pages = Object.keys(P.files).filter(isHtml);
  pick.replaceChildren(...pages.map((p) => h('option', { value: p, selected: p === P.page ? true : null }, p)));
  pick.hidden = pages.length < 2;
}

// ================================================================ add panel
function renderAdd() {
  const q = $('#add-find').value.trim().toLowerCase();
  const group = (title, items, fn) => {
    const shown = items.filter(([, label]) => !q || label.toLowerCase().includes(q) || title.toLowerCase().includes(q));
    return shown.length ? h('div', { class: 'add-group' }, h('h4', {}, title), h('div', { class: 'add-grid' }, shown.map(([key, label]) => h('button', { onclick: () => fn(key), title: `Add: ${label}` }, label)))) : null;
  };
  $('#add-list').replaceChildren(
    ...HTML_GROUPS.map(([t, items]) => group(t, items, (key) => insertHtml(HTML_SNIPPETS[key]))),
    h('div', { class: 'add-group' }, h('h4', { style: 'color:var(--acc2);margin-top:22px' }, 'Styles (CSS)'), h('p', { class: 'muted pad', style: 'margin-top:0' }, 'These add CSS rules to your style sheet. Then add the class to an element to use it.')),
    ...CSS_GROUPS.map(([t, items]) => group(t, items, (key) => insertCss(CSS_SNIPPETS[key]))),
  );
}

// ================================================================ lessons
const doneLessons = () => { try { return JSON.parse(store.get('hv-done') || '[]'); } catch { return []; } };
let lessonState = [];
async function startLesson(id) {
  const L = LESSONS.find((x) => x.id === id);
  if (!L) return;
  lessonState = [];
  if (!P.lesson) { for (const [p, f] of Object.entries(P.files)) if (f.kind === 'text') f.text = textOf(p); await idbSet('project', JSON.parse(JSON.stringify(P))); }
  loadProject({ name: L.title, files: Object.fromEntries(Object.entries(L.files).map(([p, s]) => [p, textFile(s)])), page: 'index.html', lesson: id });
  setRightTab('learn');
  setView(innerWidth > 1100 ? 'split' : 'preview');
}
async function leaveLesson() {
  const saved = await idbGet('project');
  loadProject(saved && saved.files && !saved.lesson ? saved : fromTemplate(TEMPLATES[1]));
  renderLearn();
}
function refreshLesson() {
  if (!P.lesson) return;
  const L = LESSONS.find((x) => x.id === P.lesson);
  const doc = new DOMParser().parseFromString(pageSrc(), 'text/html');
  const files = Object.fromEntries(Object.keys(P.files).map((p) => [p, { text: textOf(p) }]));
  const next = L.steps.map((s) => { try { return !!s.check(doc, files); } catch { return false; } });
  const changed = JSON.stringify(next) !== JSON.stringify(lessonState);
  const finished = next.every(Boolean) && !lessonState.every(Boolean);
  lessonState = next;
  if (finished) { const d = new Set(doneLessons()); d.add(L.id); store.set('hv-done', JSON.stringify([...d])); toast('Lesson complete. Nice work!'); }
  if (changed) renderLearn();
}
function renderLearn() {
  const pane = $('#p-learn');
  const done = doneLessons();
  if (P.lesson) {
    const L = LESSONS.find((x) => x.id === P.lesson);
    if (lessonState.length !== L.steps.length) { lessonState = L.steps.map(() => false); setTimeout(refreshLesson, 0); }
    const all = lessonState.every(Boolean);
    const i = LESSONS.indexOf(L);
    pane.replaceChildren(
      h('div', { class: 'card' },
        h('p', { class: 'muted', style: 'margin:0' }, `Lesson ${i + 1} of ${LESSONS.length}`),
        h('h3', {}, L.title),
        h('p', {}, L.intro),
        L.steps.map((s, k) => h('div', { class: 'step' + (lessonState[k] ? ' done' : '') },
          h('span', { class: 'tick' }, lessonState[k] ? h('span', { html: icon('check'), style: 'width:14px;height:14px;display:flex' }) : null),
          h('div', {}, h('div', { class: 'what' }, s.do), lessonState[k] ? null : h('details', {}, h('summary', {}, 'Show me how'), h('pre', {}, s.hint)))))),
      all ? h('div', { class: 'banner' }, 'Lesson complete. Everything is ticked off.') : h('p', { class: 'muted pad' }, 'Steps tick themselves off as you go.'),
      h('div', { class: 'acts' },
        all && LESSONS[i + 1] ? h('button', { class: 'btn primary sm', onclick: () => startLesson(LESSONS[i + 1].id) }, `Next: ${LESSONS[i + 1].title}`) : null,
        h('button', { class: 'btn sm', onclick: () => startLesson(L.id) }, 'Start over'),
        h('button', { class: 'btn sm', onclick: leaveLesson }, 'Back to my project')),
    );
    return;
  }
  pane.replaceChildren(
    h('div', { class: 'card' }, h('h3', {}, 'Learn HTML by doing'), h('p', {}, 'Short lessons, a few minutes each. You edit a real page and each step ticks itself off when it works. Your own project is saved and waiting when you’re done.')),
    h('div', { class: 'lesson-list' }, LESSONS.map((L, i) => h('button', { onclick: () => startLesson(L.id) }, h('span', { class: 'n' + (done.includes(L.id) ? ' done' : '') }, done.includes(L.id) ? '✓' : String(i + 1)), h('span', {}, h('b', {}, L.title), h('small', {}, `About ${L.minutes} minutes`))))),
    h('div', { class: 'card' }, h('h3', {}, 'Learning as you work'), h('p', {}, 'Hover over any tag, attribute or CSS property in the code for a plain-English explanation. Click anything in the preview and the Inspect tab says what it is and how to change it.')),
  );
}

// ================================================================ opening files (drop, picker, folder)
const SKIP = /(^|\/)(\.|node_modules\/|__MACOSX\/|Thumbs\.db$)/;
async function entriesToFiles(entries) {
  const out = [];
  const walk = async (entry, prefix) => {
    if (out.length > 400) return;
    if (entry.isFile) { const f = await new Promise((res, rej) => entry.file(res, rej)); out.push({ path: prefix + entry.name, file: f }); }
    else if (entry.isDirectory) {
      const reader = entry.createReader();
      let batch;
      do { batch = await new Promise((res, rej) => reader.readEntries(res, rej)); for (const e of batch) await walk(e, prefix + entry.name + '/'); } while (batch.length);
    }
  };
  for (const e of entries) await walk(e, '');
  return out;
}
async function openDropped(list) {
  list = list.filter((x) => !SKIP.test(x.path));
  if (!list.length) { toast('Nothing to open there.'); return; }
  // A single dropped folder: use its contents as the project root.
  const firsts = new Set(list.map((x) => x.path.split('/')[0]));
  if (firsts.size === 1 && list.every((x) => x.path.includes('/'))) { const root = [...firsts][0] + '/'; list.forEach((x) => { x.path = x.path.slice(root.length); }); }
  const total = list.reduce((s, x) => s + x.file.size, 0);
  if (total > 150e6) { toast('That’s over 150 MB. Drop just the site’s files (HTML, CSS, scripts and pictures).'); return; }
  const files = {};
  for (const x of list) files[x.path] = await fileFromBlob(x.path, x.file);
  const hasHtml = Object.keys(files).some(isHtml);
  let mode = 'add';
  if (hasHtml && Object.keys(P.files).length) {
    mode = await modal((close) => [
      h('h2', {}, `Open ${plural(Object.keys(files).length, 'file')}`),
      h('p', {}, P.lesson ? 'You’re in a lesson. Opening these starts a new project.' : 'Open them as a new project, or add them to the one you have open? Your current project is replaced if you open a new one, so download it first if you want to keep it.'),
      h('div', { class: 'acts' }, h('button', { class: 'btn', onclick: () => close(null) }, 'Cancel'), P.lesson ? null : h('button', { class: 'btn', onclick: () => close('add') }, 'Add to this project'), h('button', { class: 'btn primary', onclick: () => close('new') }, 'Open as new project')),
    ]);
    if (!mode) return;
  } else if (hasHtml) mode = 'new';
  if (mode === 'new') {
    loadProject({ name: list[0].path.split('/')[0], files, page: pickPage(files) });
    setView('split');
    const probs = issues.filter((i) => i.level === 'problem').length;
    toast(`Opened ${plural(Object.keys(files).length, 'file')}.${probs ? ` The Check tab found ${plural(probs, 'problem')}.` : ''}`, probs ? { action: { label: 'See them', run: () => setRightTab('check') } } : {});
  } else {
    Object.assign(P.files, files);
    for (const p of Object.keys(files)) states.delete(p);
    if (!P.files[P.page]) P.page = pickPage(P.files);
    renderFiles(); renderPagePick(); render(true); refreshChecks(); save();
    const imgs = Object.keys(files).filter(isImage);
    toast(`Added ${plural(Object.keys(files).length, 'file')}.`, imgs.length === 1 ? { action: { label: 'Put it on the page', run: () => insertHtml(`<img src="${relFromPage(imgs[0])}" alt="">`) } } : {});
  }
}
function initDrop() {
  let depth = 0;
  const ov = $('#drop-overlay');
  const hasFiles = (e) => [...(e.dataTransfer?.types || [])].includes('Files');
  addEventListener('dragenter', (e) => { if (!hasFiles(e)) return; e.preventDefault(); depth++; ov.hidden = false; });
  addEventListener('dragleave', (e) => { if (!hasFiles(e)) return; depth = Math.max(0, depth - 1); if (!depth) ov.hidden = true; });
  addEventListener('dragover', (e) => { if (hasFiles(e)) e.preventDefault(); });
  addEventListener('drop', async (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault(); depth = 0; ov.hidden = true;
    $$('dialog[open]').forEach((d) => d.close());
    const items = [...e.dataTransfer.items].filter((i) => i.kind === 'file');
    const entries = items.map((i) => i.webkitGetAsEntry?.()).filter(Boolean);
    const list = entries.length ? await entriesToFiles(entries) : [...e.dataTransfer.files].map((f) => ({ path: f.name, file: f }));
    openDropped(list);
  });
  const pick = (input) => input.addEventListener('change', () => { const list = [...input.files].map((f) => ({ path: f.webkitRelativePath || f.name, file: f })); input.value = ''; openDropped(list); });
  pick($('#file-input')); pick($('#folder-input'));
}

// ================================================================ download
function download(name, data, type) {
  const a = h('a', { href: URL.createObjectURL(new Blob([data], { type })), download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function exportAs(kind) {
  $('#m-export').hidden = true;
  if (!P.files[P.page] && kind !== 'zip') { toast('There’s no HTML page to download yet.'); return; }
  const base = P.page.split('/').pop().replace(/\.html?$/i, '');
  if (kind === 'page') download(P.page.split('/').pop(), pageSrc(), 'text/html');
  if (kind === 'single') { download(`${base}-single-file.html`, buildPage(P.page, { forPreview: false }), 'text/html'); toast('Downloaded a single file with everything packed inside.'); }
  if (kind === 'tab') { const w = window.open(URL.createObjectURL(new Blob([buildPage(P.page, { forPreview: false })], { type: 'text/html' })), '_blank'); if (!w) toast('Your browser blocked the new tab. Allow pop-ups for this site and try again.'); }
  if (kind === 'zip') {
    const z = {};
    for (const p of Object.keys(P.files)) z[p] = bytesOf(p);
    download(`${(P.name || 'website').replace(/[^\w-]+/g, '-').toLowerCase()}.zip`, zipSync(z, { level: 6 }), 'application/zip');
  }
}

// ================================================================ layout and chrome
function setView(v) {
  store.set('hv-view', v);
  $('#work').className = 'work v-' + v;
  $$('#views button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
  if (v !== 'preview') requestAnimationFrame(() => view.requestMeasure());
}
function setDevice(d) {
  store.set('hv-device', d);
  $$('#devices button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.device === d)));
  $('#stage').classList.toggle('dev', d !== 'full');
  $('#frame-wrap').style.width = d === 'tablet' ? '768px' : d === 'phone' ? '390px' : '';
}
let rightTab = 'inspect';
function setRightTab(t) {
  rightTab = t;
  $$('#right [data-rtab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.rtab === t)));
  for (const k of ['inspect', 'check', 'learn']) $('#p-' + k).hidden = k !== t;
}
function setLeftTab(t) {
  $$('#left [data-ltab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.ltab === t)));
  for (const k of ['files', 'add', 'outline']) $('#p-' + k).hidden = k !== t;
}
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : '';
  store.set('hv-theme', dark ? 'dark' : 'light');
  $('#b-theme').innerHTML = icon(dark ? 'sun' : 'moon');
  view.dispatch({ effects: themeC.reconfigure(themeExt()) });
}
function initGutter() {
  const g = $('#gutter'), work = $('#work');
  let drag = false;
  g.addEventListener('pointerdown', (e) => { drag = true; g.classList.add('drag'); g.setPointerCapture(e.pointerId); frames.forEach((f) => (f.style.pointerEvents = 'none')); });
  g.addEventListener('pointermove', (e) => { if (!drag) return; const r = work.getBoundingClientRect(); const pct = Math.min(80, Math.max(20, ((e.clientX - r.left) / r.width) * 100)); work.style.setProperty('--split', pct + '%'); });
  g.addEventListener('pointerup', () => { drag = false; g.classList.remove('drag'); frames.forEach((f) => (f.style.pointerEvents = '')); store.set('hv-split', work.style.getPropertyValue('--split')); view.requestMeasure(); });
  g.addEventListener('keydown', (e) => { if (!/Arrow(Left|Right)/.test(e.key)) return; const cur = parseFloat(getComputedStyle(work).getPropertyValue('--split')) || 46; work.style.setProperty('--split', Math.min(80, Math.max(20, cur + (e.key === 'ArrowLeft' ? -4 : 4))) + '%'); });
  const s = store.get('hv-split'); if (s) work.style.setProperty('--split', s);
}
function format() {
  if ($('#cm').hidden) return;
  const path = P.active, src = view.state.doc.toString();
  let out;
  if (isHtml(path)) {
    const INLINE = /^(a|abbr|b|br|cite|code|em|i|img|input|kbd|label|mark|q|s|small|span|strong|sub|sup|time|u|wbr|button|select|option)$/i;
    const lines = src.replace(/>\s*\n\s*</g, '>\n<').split('\n');
    let depth = 0, raw = null;
    out = lines.map((line) => {
      const t = line.trim();
      if (raw) { if (new RegExp(`</${raw}>`, 'i').test(t)) { raw = null; depth = Math.max(0, depth - 1); return '  '.repeat(depth) + t; } return line; }
      if (!t) return '';
      const close = t.match(/^<\/([a-z][\w-]*)/i);
      if (close) depth = Math.max(0, depth - 1);
      const res = '  '.repeat(depth) + t;
      const open = t.match(/^<([a-z][\w-]*)/i);
      if (open && !close && !VOID.has(open[1].toLowerCase()) && !INLINE.test(open[1]) && !/\/>$/.test(t) && !new RegExp(`</${open[1]}>\\s*$`, 'i').test(t)) {
        if (/^(script|style|pre|textarea)$/i.test(open[1])) raw = open[1];
        depth++;
      }
      return res;
    }).join('\n');
  } else if (/\.css$/i.test(path)) {
    let depth = 0;
    out = src.split('\n').map((l) => { const t = l.trim(); if (t.startsWith('}')) depth = Math.max(0, depth - 1); const r = t ? '  '.repeat(depth) + t : ''; depth += (t.match(/{/g) || []).length - (t.match(/}/g) || []).length + (t.startsWith('}') ? 1 : 0); depth = Math.max(0, depth); return r; }).join('\n');
  } else { toast('Tidy works on HTML and CSS files.'); return; }
  if (out !== src) { view.dispatch({ changes: { from: 0, to: src.length, insert: out }, userEvent: 'input' }); toast('Tidied the indentation.', { action: { label: 'Undo', run: undo } }); }
}

// ================================================================ welcome, new, help
function chooser(title, intro) {
  return modal((close) => {
    const drop = h('div', { class: 'bigdrop' }, ic('upload'), h('b', {}, 'Drop a web page or a whole website folder here'), h('span', { class: 'muted' }, 'Pictures, styles and scripts load along with it. Nothing is uploaded; it all stays in your browser.'),
      h('div', { class: 'row', style: 'margin-top:6px' }, h('button', { class: 'btn', onclick: () => { close(); $('#file-input').click(); } }, 'Choose files'), h('button', { class: 'btn', onclick: () => { close(); $('#folder-input').click(); } }, 'Choose a folder')));
    drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('on'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('on'));
    return [
      h('h2', {}, title), intro ? h('p', {}, intro) : null, drop,
      h('div', { class: 'choices' },
        TEMPLATES.map((t) => h('button', { class: 'choice', onclick: () => { close(); loadProject(fromTemplate(t)); setRightTab('inspect'); } }, h('b', {}, ic(t.id === 'blank' ? 'file' : 'code'), t.name), h('span', {}, t.blurb))),
        h('button', { class: 'choice', onclick: () => { close(); setRightTab('learn'); startLesson(LESSONS[0].id); } }, h('b', {}, ic('cap'), 'Learn HTML from scratch'), h('span', {}, `${LESSONS.length} short lessons. You edit a real page and each step ticks off as you go.`))),
      h('div', { class: 'acts' }, h('button', { class: 'btn ghost', onclick: () => close() }, 'Close')),
    ];
  }, { wide: true });
}
function help() {
  modal((close) => [
    h('h2', {}, 'How this works'),
    h('div', { class: 'choices' },
      h('div', { class: 'choice' }, h('b', {}, ic('upload'), 'Drop in a site'), h('span', {}, 'Drag an HTML file or a whole folder onto the window. Its styles, scripts and pictures load with it. Nothing leaves your computer.')),
      h('div', { class: 'choice' }, h('b', {}, ic('cursor'), 'Click to edit'), h('span', {}, 'Click anything in the preview to select it; double-click words to change them. The Inspect tab explains what it is and lets you change links, pictures and colours.')),
      h('div', { class: 'choice' }, h('b', {}, ic('check'), 'Check it'), h('span', {}, 'The Check tab lists problems in plain English: missing pictures, broken tags, things that hurt Google or screen readers. Many have a one-click fix.')),
      h('div', { class: 'choice' }, h('b', {}, ic('cap'), 'Learn as you go'), h('span', {}, 'Hover any tag in the code for an explanation, or take the short lessons in the Learn tab.')),
      h('div', { class: 'choice' }, h('b', {}, ic('hand'), 'Try it'), h('span', {}, 'Switch the preview to “Try it” to use buttons, menus and forms like a visitor. Links to other pages in your project open them.')),
      h('div', { class: 'choice' }, h('b', {}, ic('download'), 'Take it with you'), h('span', {}, 'Your work saves in this browser automatically. Download the page, a single packed file, or the whole project as a zip.'))),
    h('p', { class: 'muted' }, `Shortcuts: ${MOD}+Z undo · ${MOD}+Shift+Z redo · ${MOD}+F find · Delete removes the selected element · Esc closes things.`),
    h('div', { class: 'acts' }, h('button', { class: 'btn ghost', onclick: () => { close(); chooser('Start something new'); } }, 'Start something new'), h('button', { class: 'btn primary', onclick: () => close() }, 'Got it')),
  ], { wide: true });
}

// ================================================================ start
async function init() {
  hydrateIcons();
  initEditor();
  initDrop();
  initGutter();
  setView(store.get('hv-view') || (innerWidth < 900 ? 'preview' : 'split'));
  setDevice(store.get('hv-device') || 'full');
  setMode(MODE);
  setTheme(document.documentElement.dataset.theme === 'dark');
  renderAdd();

  $('#b-open').onclick = () => chooser('Open your files', 'Drop them anywhere on the window, or choose them here.');
  $('#b-new').onclick = () => chooser('Start something new');
  $('#b-learn').onclick = () => setRightTab('learn');
  $('#b-help').onclick = help;
  $('#b-undo').onclick = undo;
  $('#b-redo').onclick = redo;
  $('#b-theme').onclick = () => setTheme(document.documentElement.dataset.theme !== 'dark');
  $('#b-newfile').onclick = newFile;
  $('#b-openfolder').onclick = () => $('#folder-input').click();
  $('#b-format').onclick = format;
  $('#b-search').onclick = () => { if (!$('#cm').hidden) openSearchPanel(view); };
  $('#b-reload').onclick = () => { clearLogs(); render(true); };
  $('#b-export').onclick = (e) => { e.stopPropagation(); const m = $('#m-export'); m.hidden = !m.hidden; $('#b-export').setAttribute('aria-expanded', String(!m.hidden)); };
  document.addEventListener('click', (e) => { if (!e.target.closest('.menu-wrap')) $('#m-export').hidden = true; });
  $$('[data-export]').forEach((b) => (b.onclick = () => exportAs(b.dataset.export)));
  $$('#views button').forEach((b) => (b.onclick = () => setView(b.dataset.view)));
  $$('#devices button').forEach((b) => (b.onclick = () => setDevice(b.dataset.device)));
  $$('#modes button').forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
  $$('[data-rtab]').forEach((b) => (b.onclick = () => setRightTab(b.dataset.rtab)));
  $$('[data-ltab]').forEach((b) => (b.onclick = () => setLeftTab(b.dataset.ltab)));
  $('#page-pick').onchange = (e) => setPage(e.target.value);
  $('#add-find').oninput = renderAdd;
  $('#console-toggle').onclick = () => toggleConsole();
  document.addEventListener('keydown', (e) => {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key.toLowerCase() === 's') { e.preventDefault(); toast('Your work saves automatically in this browser. Use Download to get the files.'); }
    if (e.key === 'Escape' && SEL != null && !e.target.closest?.('.cm-editor, dialog')) setSel(null);
    if ((e.key === 'Delete' || e.key === 'Backspace') && SEL != null && (e.target === document.body || e.target.closest?.('#outline'))) { e.preventDefault(); deleteNode(SEL); }
  });

  const saved = (await idbGet('lesson')) && store.get('hv-in-lesson') === '1' ? await idbGet('lesson') : await idbGet('project');
  if (saved && saved.files && Object.keys(saved.files).length) loadProject(saved, { keepView: true });
  else {
    loadProject(fromTemplate(TEMPLATES[1]));
    if (!store.get('hv-welcomed')) { store.set('hv-welcomed', '1'); chooser('Welcome to HTML Visual Studio', 'See a web page, change it by clicking, find problems, and learn how HTML works as you go. Start any way you like:'); }
  }
  addEventListener('beforeunload', () => store.set('hv-in-lesson', P.lesson ? '1' : '0'));
}
init();

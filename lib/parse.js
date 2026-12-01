// A forgiving HTML scanner that records where every element sits in the source text.
// The preview gets a data-hv="<id>" on each opening tag, so anything clicked in the
// preview maps straight back to its exact place in the code.

export const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const RAW = new Set(['script', 'style', 'textarea', 'title', 'xmp', 'iframe', 'noembed', 'noframes']);
// Tags whose end tag may legally be left out.
export const OPTIONAL_CLOSE = new Set(['p', 'li', 'dt', 'dd', 'tr', 'td', 'th', 'thead', 'tbody', 'tfoot', 'option', 'optgroup', 'html', 'head', 'body', 'colgroup', 'caption', 'rt', 'rp']);
const P_CLOSERS = new Set(['address', 'article', 'aside', 'blockquote', 'details', 'div', 'dl', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'main', 'menu', 'nav', 'ol', 'p', 'pre', 'section', 'table', 'ul']);
const AUTO = { li: ['li'], dt: ['dt', 'dd'], dd: ['dt', 'dd'], tr: ['tr', 'td', 'th'], td: ['td', 'th'], th: ['td', 'th'], option: ['option'], thead: ['tbody', 'tfoot'], tbody: ['tbody', 'thead', 'tfoot'], tfoot: ['tbody', 'thead'] };

// Finds the '>' that ends a tag, skipping quoted attribute values.
function tagEnd(src, i) {
  let q = null;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (q) { if (c === q) q = null; }
    else if (c === '"' || c === "'") q = c;
    else if (c === '>') return j;
  }
  return -1;
}

const ATTR_RE = /([^\s"'>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
// Attributes of an opening tag, with offsets relative to the tag's start.
export function parseAttrs(open) {
  const m = open.match(/^<([^\s>\/]+)/);
  if (!m) return { name: '', attrs: [], selfClose: false };
  const attrs = [];
  const body = open.slice(m[0].length).replace(/\/?>$/, '');
  const base = m[0].length;
  ATTR_RE.lastIndex = 0;
  let a;
  while ((a = ATTR_RE.exec(body))) {
    const value = a[2] ?? a[3] ?? a[4] ?? null;
    attrs.push({ name: a[1].toLowerCase(), raw: a[1], value, start: base + a.index, end: base + a.index + a[0].length });
  }
  return { name: m[1].toLowerCase(), attrs, selfClose: /\/>$/.test(open) };
}

export function parse(src) {
  const nodes = [];
  const problems = [];
  const stack = [];
  const root = { id: -1, tag: '#root', children: [] };
  const top = () => stack[stack.length - 1];
  const close = (node, at, end, explicit) => { node.closeStart = at; node.end = end; node.explicit = explicit; };
  let i = 0;
  const n = src.length;
  while (i < n) {
    const lt = src.indexOf('<', i);
    if (lt === -1) break;
    if (src.startsWith('<!--', lt)) { const e = src.indexOf('-->', lt + 4); i = e === -1 ? n : e + 3; continue; }
    if (src[lt + 1] === '!' || src[lt + 1] === '?') { const e = src.indexOf('>', lt); i = e === -1 ? n : e + 1; continue; }
    if (src[lt + 1] === '/') {
      const m = src.slice(lt).match(/^<\/([a-zA-Z][\w:-]*)\s*>?/);
      if (!m) { i = lt + 1; continue; }
      const name = m[1].toLowerCase();
      const gt = src.indexOf('>', lt);
      const end = gt === -1 ? n : gt + 1;
      const idx = stack.map((s) => s.tag).lastIndexOf(name);
      if (idx === -1) {
        if (!['br', 'p'].includes(name)) problems.push({ kind: 'stray-close', tag: name, start: lt, end });
      } else {
        while (stack.length > idx + 1) {
          const s = stack.pop();
          close(s, lt, lt, false);
          if (!OPTIONAL_CLOSE.has(s.tag)) problems.push({ kind: 'unclosed', id: s.id, tag: s.tag, start: s.start, end: s.openEnd });
        }
        close(stack.pop(), lt, end, true);
      }
      i = end;
      continue;
    }
    if (!/[a-zA-Z]/.test(src[lt + 1] || '')) { i = lt + 1; continue; }
    const gt = tagEnd(src, lt + 1);
    if (gt === -1) { problems.push({ kind: 'broken-tag', start: lt, end: n }); break; }
    const open = src.slice(lt, gt + 1);
    const info = parseAttrs(open);
    const tag = info.name;
    // Implied end tags (a new <li> ends the previous one, a block ends an open <p>, …).
    if (P_CLOSERS.has(tag) && top()?.tag === 'p') close(stack.pop(), lt, lt, false);
    if (AUTO[tag] && top() && AUTO[tag].includes(top().tag)) close(stack.pop(), lt, lt, false);
    const parent = top() || root;
    const node = { id: nodes.length, tag, start: lt, openEnd: gt + 1, closeStart: gt + 1, end: gt + 1, explicit: true, attrs: info.attrs, selfClose: info.selfClose, parent: parent.id, children: [], depth: stack.length };
    nodes.push(node);
    parent.children.push(node.id);
    i = gt + 1;
    if (VOID.has(tag) || info.selfClose) continue;
    if (RAW.has(tag)) {
      const re = new RegExp(`</${tag}\\s*>`, 'ig');
      re.lastIndex = gt + 1;
      const m = re.exec(src);
      if (m) { close(node, m.index, m.index + m[0].length, true); i = m.index + m[0].length; }
      else { close(node, n, n, false); problems.push({ kind: 'unclosed', id: node.id, tag, start: lt, end: gt + 1 }); i = n; }
      continue;
    }
    stack.push(node);
  }
  while (stack.length) {
    const s = stack.pop();
    close(s, n, n, false);
    if (!OPTIONAL_CLOSE.has(s.tag)) problems.push({ kind: 'unclosed', id: s.id, tag: s.tag, start: s.start, end: s.openEnd });
  }
  return { nodes, root, problems };
}

// The opening tag with data-hv added (and optionally other changes), for the preview.
export function withId(open, id) {
  const at = open.endsWith('/>') ? open.length - 2 : open.length - 1;
  return `${open.slice(0, at)} data-hv="${id}"${open.slice(at)}`;
}

export const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// Rebuilds an opening tag with one attribute set (value null removes it).
export function setAttr(open, name, value) {
  const info = parseAttrs(open);
  const a = info.attrs.find((x) => x.name === name);
  if (a) {
    if (value == null) return (open.slice(0, a.start).replace(/\s+$/, '') + open.slice(a.end));
    return open.slice(0, a.start) + `${a.raw}="${escAttr(value)}"` + open.slice(a.end);
  }
  if (value == null) return open;
  const at = open.endsWith('/>') ? open.length - 2 : open.length - 1;
  const before = open.slice(0, at).replace(/\s+$/, '');
  return `${before} ${name}="${escAttr(value)}"${open.endsWith('/>') ? ' />' : '>'}`;
}

export function styleToObj(s) {
  const o = {};
  for (const part of String(s || '').split(';')) {
    const k = part.indexOf(':');
    if (k < 0) continue;
    const p = part.slice(0, k).trim().toLowerCase();
    if (p) o[p] = part.slice(k + 1).trim();
  }
  return o;
}
export const objToStyle = (o) => Object.entries(o).filter(([, v]) => v !== '' && v != null).map(([k, v]) => `${k}: ${v}`).join('; ');

// Decodes entities the way a browser would, for comparing source text with what's shown.
export function decode(s) {
  const t = document.createElement('textarea');
  t.innerHTML = s;
  return t.value;
}

// Resolves a path like "../img/a.png" against the folder of `from`.
export function resolvePath(from, ref) {
  if (!ref || /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref)) return null;
  const clean = ref.split('#')[0].split('?')[0];
  if (!clean) return null;
  const parts = clean.startsWith('/') ? [] : from.split('/').slice(0, -1);
  for (const seg of clean.replace(/^\//, '').split('/')) {
    if (seg === '..') parts.pop(); else if (seg && seg !== '.') parts.push(seg);
  }
  try { return decodeURIComponent(parts.join('/')); } catch { return parts.join('/'); }
}

// Runs inside the preview frame. The frame is sandboxed (no access to the editor),
// so everything goes through postMessage.
export function agentScript({ mode, sel, scroll, token }) {
  const run = function (MODE, SEL, SCROLL, TOKEN) {
    const post = (m) => parent.postMessage({ hv: TOKEN, ...m }, '*');
    let mode = MODE, sel = SEL, editing = null;
    const css = ':host{all:initial}.b{position:fixed;pointer-events:none;z-index:2147483646;border-radius:2px;transition:all .06s}.h{outline:1.5px dashed #C4623A;background:rgba(196,98,58,.06)}.s{outline:2px solid #C4623A;outline-offset:1px}.t{position:fixed;pointer-events:none;z-index:2147483647;background:#C4623A;color:#fff;font:600 11px/1.6 system-ui,sans-serif;padding:0 6px;border-radius:4px 4px 4px 0;white-space:nowrap}.e{outline:2px solid #2F7D57;outline-offset:2px;background:rgba(47,125,87,.06)}';
    let host, hb, sb, tag, ready = false;
    const ui = () => {
      if (ready || !document.body) return;
      ready = true;
      host = document.createElement('hv-ui');
      const sh = host.attachShadow({ mode: 'closed' });
      sh.innerHTML = `<style>${css}</style><div class="b h" hidden></div><div class="b s" hidden></div><div class="t" hidden></div>`;
      [hb, sb, tag] = sh.querySelectorAll('div');
      document.documentElement.appendChild(host);
    };
    const idOf = (el) => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) if (e.hasAttribute('data-hv')) return e; return null; };
    const box = (b, el) => {
      if (!el || !el.isConnected) { b.hidden = true; return; }
      const r = el.getBoundingClientRect();
      Object.assign(b.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
      b.hidden = false;
      return r;
    };
    const find = (id) => (id == null ? null : document.querySelector(`[data-hv="${id}"]`));
    let hov = null;
    const label = (el) => {
      if (!el) { tag.hidden = true; return; }
      const r = el.getBoundingClientRect();
      tag.textContent = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.classList.length ? '.' + [...el.classList].slice(0, 2).join('.') : '');
      tag.style.left = Math.max(0, r.left) + 'px';
      tag.style.top = Math.max(0, r.top - 18) + 'px';
      tag.hidden = false;
    };
    const paint = () => {
      if (!ready) return;
      if (mode !== 'edit') { hb.hidden = sb.hidden = tag.hidden = true; return; }
      const s = find(sel);
      box(sb, s);
      sb.className = 'b ' + (editing ? 'e' : 's');
      if (hov && hov !== s) { box(hb, hov); label(hov); } else { hb.hidden = true; s ? label(s) : (tag.hidden = true); }
    };
    let st;
    addEventListener('scroll', () => { paint(); clearTimeout(st); st = setTimeout(() => post({ type: 'scroll', y: scrollY }), 120); }, true);
    addEventListener('resize', paint);
    document.addEventListener('mouseover', (e) => { if (mode !== 'edit' || editing) return; hov = idOf(e.target); paint(); });
    document.addEventListener('mouseleave', () => { hov = null; paint(); });
    const leaf = (el) => [...el.childNodes].every((c) => c.nodeType === 3 || c.nodeType === 8 || (c.nodeType === 1 && c.tagName === 'BR'));
    const stopEdit = (save) => {
      const el = editing; if (!el) return;
      editing = null;
      el.contentEditable = 'false'; el.removeAttribute('contenteditable');
      if (save && el.innerText !== el._hvOrig) post({ type: 'text', id: +el.getAttribute('data-hv'), text: el.innerText.replace(/\n$/, '') });
      else if (!save) el.innerText = el._hvOrig;
      paint();
    };
    const startEdit = (el) => {
      if (!leaf(el) || ['IMG', 'INPUT', 'VIDEO', 'AUDIO', 'IFRAME', 'SELECT', 'TEXTAREA', 'HTML', 'BODY'].includes(el.tagName)) { post({ type: 'cantEdit', id: +el.getAttribute('data-hv') }); return; }
      editing = el; el._hvOrig = el.innerText;
      el.contentEditable = 'plaintext-only';
      if (el.contentEditable !== 'plaintext-only') el.contentEditable = 'true';
      el.focus();
      const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      paint();
      post({ type: 'editing', id: +el.getAttribute('data-hv') });
    };
    document.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (mode !== 'edit') {
        if (a) {
          const href = a.getAttribute('href') || '';
          if (href.startsWith('#')) return;
          e.preventDefault();
          post({ type: 'link', href, newTab: a.target === '_blank' });
        }
        return;
      }
      if (editing && editing.contains(e.target)) return;
      if (editing) stopEdit(true);
      e.preventDefault(); e.stopPropagation();
      const el = idOf(e.target);
      if (!el) return;
      sel = +el.getAttribute('data-hv');
      paint();
      post({ type: 'select', id: sel });
    }, true);
    document.addEventListener('dblclick', (e) => {
      if (mode !== 'edit') return;
      const el = idOf(e.target); if (!el) return;
      e.preventDefault(); startEdit(el);
    }, true);
    document.addEventListener('keydown', (e) => {
      if (editing) {
        if (e.key === 'Escape') { e.preventDefault(); stopEdit(false); }
        else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); stopEdit(true); }
        return;
      }
      if ((e.metaKey || e.ctrlKey) && 'zys'.includes(e.key.toLowerCase())) { e.preventDefault(); post({ type: 'key', key: e.key.toLowerCase(), shift: e.shiftKey }); }
      const t = e.target;
      if (mode === 'edit' && sel != null && (e.key === 'Delete' || e.key === 'Backspace') && !(t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) { e.preventDefault(); post({ type: 'key', key: 'delete' }); }
    }, true);
    document.addEventListener('focusout', (e) => { if (editing && e.target === editing) stopEdit(true); }, true);
    document.addEventListener('submit', (e) => { e.preventDefault(); post({ type: 'log', level: 'info', text: 'A form was submitted. In the preview nothing is sent anywhere; on a real website this would go to: ' + (e.target.getAttribute('action') || 'this same page') }); }, true);
    addEventListener('message', (e) => {
      const m = e.data || {};
      if (m.hv !== TOKEN) return;
      if (m.type === 'mode') { mode = m.mode; if (editing) stopEdit(true); paint(); }
      if (m.type === 'select') {
        sel = m.id; const el = find(sel);
        if (el && m.scroll) { const r = el.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
        setTimeout(paint, m.scroll ? 350 : 0); paint();
      }
      if (m.type === 'edit') { const el = find(m.id); if (el) startEdit(el); }
      if (m.type === 'rect') { const el = find(m.id); post({ type: 'rect', id: m.id, rect: el ? el.getBoundingClientRect().toJSON() : null, styles: el ? (() => { const cs = getComputedStyle(el); const o = {}; for (const p of ['color', 'background-color', 'font-size', 'font-family', 'font-weight', 'text-align', 'padding', 'margin', 'border-radius', 'width', 'height', 'display']) o[p] = cs.getPropertyValue(p); return o; })() : null }); }
    });
    // Errors, console output and missing files, reported in plain terms.
    addEventListener('error', (e) => {
      const t = e.target;
      if (t && t !== window && t.tagName) {
        const url = t.getAttribute('src') || t.getAttribute('href') || '';
        post({ type: 'missing', url, tag: t.tagName.toLowerCase(), id: t.getAttribute('data-hv') });
      } else post({ type: 'log', level: 'error', text: e.message, line: e.lineno });
    }, true);
    addEventListener('unhandledrejection', (e) => post({ type: 'log', level: 'error', text: String(e.reason && e.reason.message || e.reason) }));
    for (const level of ['log', 'info', 'warn', 'error']) {
      const orig = console[level];
      console[level] = (...a) => { try { post({ type: 'log', level, text: a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' ').slice(0, 2000) }); } catch {} orig.apply(console, a); };
    }
    const init = () => { ui(); if (SCROLL) scrollTo(0, SCROLL); paint(); post({ type: 'ready', title: document.title }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
    addEventListener('load', () => { if (SCROLL) scrollTo(0, SCROLL); paint(); });
    new ResizeObserver(paint).observe(document.documentElement);
  };
  return `<script data-hv-agent>(${run.toString()})(${JSON.stringify(mode)},${JSON.stringify(sel)},${Number(scroll) || 0},${JSON.stringify(token)});<\/script>`;
}

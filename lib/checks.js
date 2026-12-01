// Page checks: things that break pages, hurt accessibility or hurt search, each with
// a plain explanation. `fix` names a one-click fix the app knows how to apply.
import { resolvePath } from './parse.js';

const node = (el) => (el ? Number(el.getAttribute('data-hv')) : null);
const ASSET_ATTRS = [['img', 'src'], ['script', 'src'], ['link', 'href'], ['source', 'src'], ['video', 'src'], ['video', 'poster'], ['audio', 'src'], ['iframe', 'src'], ['input', 'src']];

export function runChecks({ src, parsed, doc, files, path, missing, findFile }) {
  const out = [];
  const add = (level, title, why, id = null, fix = null) => out.push({ level, title, why, id, fix });
  const head = doc.head, body = doc.body;

  // ---- broken structure
  for (const p of parsed.problems) {
    if (p.kind === 'unclosed') add('problem', `<${p.tag}> is never closed`, `Everything after it may end up inside it. Add </${p.tag}> where it should end.`, p.id);
    if (p.kind === 'stray-close') add('problem', `Extra closing tag </${p.tag}>`, 'There’s a closing tag with no matching opening tag. Remove it, or check that the opening tag isn’t misspelled.', null, { kind: 'goto', at: p.start });
    if (p.kind === 'broken-tag') add('problem', 'A tag is cut off', 'A < starts a tag but it’s never finished with >. Everything after it may not show.', null, { kind: 'goto', at: p.start });
  }

  // ---- page basics
  if (!/^\s*(<!--[\s\S]*?-->\s*)*<!doctype html>/i.test(src)) add('problem', 'Missing <!DOCTYPE html>', 'Without it, browsers fall back to an old “quirks” mode and some styles behave differently. It goes on the very first line.', null, { kind: 'doctype' });
  if (!doc.documentElement.getAttribute('lang')) add('tip', 'Say what language the page is in', 'Add lang="en" (or your language) to <html>. Screen readers use it to pronounce words, and Google uses it too.', node(doc.documentElement), { kind: 'lang' });
  if (!head.querySelector('meta[charset]') && !/<meta[^>]+charset/i.test(src)) add('tip', 'No character set', '<meta charset="UTF-8"> makes sure accented letters, symbols and emoji show correctly.', null, { kind: 'charset' });
  if (!head.querySelector('meta[name=viewport]')) add('problem', 'Won’t fit phone screens', 'Without a viewport setting, phones show a tiny zoomed-out desktop version of the page.', null, { kind: 'viewport' });
  const title = doc.querySelector('title');
  if (!title || !title.textContent.trim()) add('problem', 'No page title', 'The <title> is what shows on the browser tab and as the headline in Google results.', node(title), { kind: 'title' });
  if (!head.querySelector('meta[name=description]')) add('tip', 'No description for Google', 'A <meta name="description" content="…"> gives Google a summary to show under your title. Aim for about 150 characters.', null, { kind: 'description' });

  // ---- headings
  const hs = [...body.querySelectorAll('h1,h2,h3,h4,h5,h6')];
  const h1s = hs.filter((h) => h.tagName === 'H1');
  if (!h1s.length && body.children.length) add('tip', 'No main heading (h1)', 'Each page should have one <h1> saying what it’s about. It helps visitors, screen readers and Google.');
  if (h1s.length > 1) add('tip', `${h1s.length} main headings (h1)`, 'Usually a page has just one h1. Use h2 for section headings.', node(h1s[1]));
  let last = 0;
  for (const h of hs) {
    const lv = +h.tagName[1];
    if (last && lv > last + 1) { add('tip', `Heading jumps from h${last} to h${lv}`, `Headings work like an outline. After an h${last}, the next level down is h${last + 1}. Change the tag, not the look; use CSS to change size.`, node(h)); break; }
    last = lv;
  }
  for (const h of hs) if (!h.textContent.trim() && !h.querySelector('img[alt]')) add('problem', `Empty <${h.tagName.toLowerCase()}>`, 'A heading with no words confuses screen readers. Add text or remove it.', node(h));

  // ---- images and media
  for (const img of body.querySelectorAll('img')) {
    if (!img.hasAttribute('alt')) add('problem', 'Image has no alt text', 'Describe the image with alt="…" so people using screen readers know what it shows, and so Google can understand it. For purely decorative images, use alt="".', node(img), { kind: 'alt' });
    else if (/\.(png|jpe?g|gif|webp|svg)$/i.test(img.getAttribute('alt'))) add('tip', 'Alt text is a file name', 'Alt text should describe the picture, not repeat its file name.', node(img), { kind: 'alt' });
  }
  for (const v of body.querySelectorAll('video[autoplay]:not([muted])')) add('tip', 'Autoplay video isn’t muted', 'Browsers block autoplaying videos with sound. Add muted so it actually plays.', node(v));

  // ---- links
  for (const a of body.querySelectorAll('a')) {
    const name = (a.textContent || '').trim() || a.getAttribute('aria-label') || [...a.querySelectorAll('img')].map((i) => i.getAttribute('alt')).join('').trim();
    if (!name) add('problem', 'Link has no words', 'Screen readers announce this as just “link”. Add text, or an aria-label for icon links.', node(a));
    const href = a.getAttribute('href');
    if (href == null) add('tip', 'Link goes nowhere', 'This <a> has no href, so it can’t be clicked. Add href="…" with where it should go.', node(a), { kind: 'href' });
    else if (href === '#' || href === '') add('tip', 'Placeholder link (#)', 'This link doesn’t go anywhere yet. Replace # with a real address before publishing.', node(a), { kind: 'href' });
    else if (/^www\./i.test(href)) add('problem', 'Link is missing https://', `Without https:// the browser treats “${href}” as a file on your own site, and the link breaks.`, node(a), { kind: 'href' });
    if (a.getAttribute('target') === '_blank' && !/noopener|noreferrer/.test(a.getAttribute('rel') || '')) add('tip', 'New-tab link without rel="noopener"', 'Add rel="noopener" so the site you link to can’t control this tab.', node(a));
  }

  // ---- forms
  for (const f of body.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]), textarea, select')) {
    const labelled = (f.id && doc.querySelector(`label[for="${CSS.escape(f.id)}"]`)) || f.closest('label') || f.getAttribute('aria-label') || f.getAttribute('aria-labelledby') || f.getAttribute('title');
    if (!labelled) add('problem', `Form field has no label`, 'Each field needs a <label> so people know what to type, and so screen readers can say it. Placeholder text isn’t enough; it disappears when typing starts.', node(f));
  }
  for (const b of body.querySelectorAll('button')) if (!b.textContent.trim() && !b.getAttribute('aria-label') && !b.querySelector('img[alt]')) add('problem', 'Button has no words', 'Add text or an aria-label so people know what it does.', node(b));

  // ---- ids
  const seen = new Map();
  for (const el of doc.querySelectorAll('[id]')) {
    const id = el.id;
    if (seen.has(id)) add('problem', `The id “${id}” is used twice`, 'An id must be unique on a page. Links to #' + id + ' and scripts will only find the first one. Use a class for shared styling.', node(el));
    else seen.set(id, el);
  }
  for (const a of doc.querySelectorAll('a[href^="#"]')) {
    const t = a.getAttribute('href').slice(1);
    if (t && !seen.has(t) && !doc.getElementsByName(t).length) add('problem', `Link to #${t} goes nowhere`, `Nothing on the page has id="${t}", so the link won’t jump anywhere.`, node(a));
  }

  // ---- outdated tags
  for (const t of ['center', 'font', 'marquee', 'blink', 'big', 'tt', 'frame', 'frameset', 'strike']) for (const el of doc.getElementsByTagName(t)) add('tip', `<${t}> is outdated`, 'This tag was removed from HTML. Browsers may still show it, but use CSS instead.', node(el));

  // ---- files
  for (const [tag, attr] of ASSET_ATTRS) {
    for (const el of doc.querySelectorAll(`${tag}[${attr}]`)) {
      const v = el.getAttribute(attr);
      if (tag === 'link' && !/stylesheet|icon/i.test(el.getAttribute('rel') || '')) continue;
      const p = resolvePath(path, v);
      const near = p && !files[p] && findFile ? findFile(path, v) : null;
      if (near) { add('problem', `Wrong path: ${v}`, `The page looks for “${p}”, but your project has it at “${near}”. The preview uses ${near} for now; fix the path so it also works once the site is published (web hosts are strict about folders and capital letters).`, node(el), { kind: 'path', attr, to: near }); continue; }
      if (p && !files[p]) add('problem', `Missing file: ${v}`, files && Object.keys(files).length > 1 ? `The page asks for “${p}”, but it isn’t in your project. Drop the file in (keeping its folder), or check the spelling; file names are case-sensitive on most web hosts.` : `The page asks for “${p}”. Drop the whole folder in, not just the HTML file, so its pictures and styles come too.`, node(el));
    }
  }
  for (const m of missing || []) if (/^https?:/i.test(m.url)) add('problem', `Couldn’t load ${m.url}`, 'That address didn’t load. Check it’s typed correctly and that the file still exists.', m.id != null ? +m.id : null);
  for (const [p, f] of Object.entries(files)) if (f.kind === 'binary' && f.size > 1_000_000 && /^image\//.test(f.mime) && src.includes(p.split('/').pop())) add('tip', `${p} is ${(f.size / 1e6).toFixed(1)} MB`, 'Large images make pages slow, especially on phones. Resize to about 2000 px wide and save as WebP or JPEG; aim for under 300 KB.');

  // ---- style habits
  const inline = body.querySelectorAll('[style]').length;
  if (inline > 25) add('tip', `${inline} elements use style="…"`, 'That works, but moving repeated styles into a style sheet with classes makes changes much easier: change one rule instead of every element.');
  for (const t of body.querySelectorAll('table')) if (t.querySelectorAll('img, form, nav').length && !t.querySelector('th')) { add('tip', 'Table used for layout?', 'Tables are for data. For page layout, CSS flexbox or grid works better on phones and with screen readers.', node(t)); break; }

  const order = { problem: 0, tip: 1 };
  return out.sort((a, b) => order[a.level] - order[b.level]);
}

// Plain-English explanations shown in the Explain panel and in code hover tips.

export const TAGS = {
  html: ['Page', 'The whole page. Everything else sits inside it. Its lang attribute tells browsers and screen readers what language the page is in.'],
  head: ['Behind the scenes', 'Information about the page that visitors don’t see directly: the title in the browser tab, links to style sheets, and settings for phones and search engines.'],
  body: ['Visible page', 'Everything visitors actually see on the page lives inside the body.'],
  title: ['Tab title', 'The text shown on the browser tab and as the headline in Google results. Every page should have one.'],
  meta: ['Page setting', 'A setting about the page. Common ones: charset (which letters it can show), viewport (makes it fit phones) and description (the summary Google shows).'],
  link: ['Linked file', 'Connects another file to the page, most often a style sheet (CSS) that controls how the page looks, or the little icon shown on the tab.'],
  style: ['Styles', 'CSS written right inside the page. It controls colours, fonts, spacing and layout.'],
  script: ['Script', 'JavaScript: code that makes the page do things, like opening a menu or checking a form.'],
  noscript: ['No-script fallback', 'Shown only when a browser has JavaScript turned off.'],
  header: ['Header', 'The top area of a page or section, usually holding the logo and main menu.'],
  nav: ['Menu', 'A group of links for getting around the site. Screen readers let people jump straight to it.'],
  main: ['Main content', 'The main content of the page. A page should have only one, so screen readers can skip straight to it.'],
  section: ['Section', 'A themed part of the page, like “Services” or “Contact”. Usually starts with a heading.'],
  article: ['Article', 'A self-contained piece that would make sense on its own, like a blog post or a product card.'],
  aside: ['Side content', 'Content related to the page but not the main point, like a sidebar or a pull-out tip.'],
  footer: ['Footer', 'The bottom area of a page or section: contact details, copyright, small links.'],
  div: ['Box', 'A plain container with no meaning of its own. Used to group things so they can be styled or laid out together.'],
  span: ['Inline wrapper', 'A plain wrapper for a few words inside a line of text, usually so they can be styled differently.'],
  h1: ['Main heading', 'The most important heading. Most pages have exactly one; it tells visitors and Google what the page is about.'],
  h2: ['Heading (level 2)', 'A section heading under the main heading. Headings should go in order, like an outline: h1, then h2, then h3.'],
  h3: ['Heading (level 3)', 'A sub-heading inside an h2 section.'],
  h4: ['Heading (level 4)', 'A smaller sub-heading inside an h3 section.'],
  h5: ['Heading (level 5)', 'A small sub-heading. Rarely needed.'],
  h6: ['Heading (level 6)', 'The smallest heading level. Rarely needed.'],
  p: ['Paragraph', 'A paragraph of text. Browsers add a little space above and below each one.'],
  a: ['Link', 'Clickable text or image that goes somewhere. The href attribute says where.'],
  img: ['Image', 'Shows a picture. src says which file, and alt describes it for people who can’t see it and for Google.'],
  picture: ['Responsive picture', 'Offers different image files for different screens; the browser picks the best one.'],
  source: ['Media source', 'One file option for a picture, video or audio player.'],
  figure: ['Figure', 'An image, chart or code sample together with its caption.'],
  figcaption: ['Caption', 'The caption for a figure.'],
  video: ['Video', 'Plays a video file. The controls attribute shows play and volume buttons.'],
  audio: ['Audio', 'Plays a sound file.'],
  iframe: ['Embedded page', 'Shows another web page inside this one, such as a YouTube video or a Google Map.'],
  svg: ['Vector graphic', 'A drawing made of shapes rather than pixels, so it stays sharp at any size. Often used for icons and logos.'],
  canvas: ['Drawing area', 'A blank area that JavaScript can draw on, used for charts and games.'],
  ul: ['Bulleted list', 'A list where order doesn’t matter. Each item is an li.'],
  ol: ['Numbered list', 'A list where order matters, like steps in a recipe. Each item is an li.'],
  li: ['List item', 'One item in a list.'],
  dl: ['Description list', 'Pairs of terms (dt) and their descriptions (dd), like a glossary or FAQ.'],
  dt: ['Term', 'The term being described in a description list.'],
  dd: ['Description', 'The description of the term above it.'],
  table: ['Table', 'Data in rows and columns, like a price list or schedule. Not for page layout.'],
  thead: ['Table header', 'The heading row(s) of a table.'],
  tbody: ['Table body', 'The main rows of a table.'],
  tfoot: ['Table footer', 'Summary rows at the bottom of a table, like totals.'],
  tr: ['Table row', 'One row in a table.'],
  th: ['Header cell', 'A heading cell that labels a row or column.'],
  td: ['Table cell', 'One cell of data in a table.'],
  caption: ['Table caption', 'A title for the table.'],
  form: ['Form', 'A group of fields people fill in and send, like a contact form. action says where the answers go.'],
  label: ['Field label', 'The name of a form field. Clicking it focuses the field, and screen readers read it out.'],
  input: ['Form field', 'A box people type in or choose from. The type attribute decides which kind: text, email, checkbox, date and more.'],
  textarea: ['Text box', 'A multi-line box for longer messages.'],
  select: ['Dropdown', 'A dropdown list of options.'],
  option: ['Dropdown option', 'One choice in a dropdown.'],
  button: ['Button', 'Something to press: sends a form or runs a script.'],
  fieldset: ['Field group', 'Groups related form fields together, with a legend as its title.'],
  legend: ['Group title', 'The title of a field group.'],
  blockquote: ['Quote', 'A quote from somewhere else, shown set apart from the text.'],
  q: ['Inline quote', 'A short quote inside a sentence.'],
  cite: ['Citation', 'The title of a work being referenced.'],
  pre: ['Pre-formatted text', 'Text shown exactly as typed, keeping spaces and line breaks. Often used for code.'],
  code: ['Code', 'A piece of computer code, shown in a monospace font.'],
  strong: ['Important text', 'Text that’s important, shown in bold.'],
  b: ['Bold', 'Bold text, for style only. Use strong when the words are genuinely important.'],
  em: ['Emphasis', 'Stressed text, shown in italics, like how you’d say it out loud.'],
  i: ['Italic', 'Italic text, for style (names of ships, foreign words). Also often used for icons.'],
  u: ['Underline', 'Underlined text. Use sparingly; people may think it’s a link.'],
  small: ['Small print', 'Side comments and fine print.'],
  mark: ['Highlight', 'Highlighted text, like a highlighter pen.'],
  br: ['Line break', 'Starts a new line without starting a new paragraph. Good for addresses and poems.'],
  hr: ['Divider', 'A horizontal line that marks a change of topic.'],
  abbr: ['Abbreviation', 'An abbreviation; its title gives the full words.'],
  time: ['Date or time', 'A date or time that computers can read too.'],
  address: ['Contact details', 'Contact information for the page or its author.'],
  details: ['Expandable box', 'A box that opens and closes when clicked. The summary is the part always shown.'],
  summary: ['Expandable title', 'The clickable title of an expandable box.'],
  dialog: ['Pop-up', 'A pop-up box (modal) that appears over the page.'],
  template: ['Template', 'Hidden HTML that scripts can copy into the page later.'],
  center: ['Centered (outdated)', 'An old tag that’s no longer part of HTML. Use the CSS text-align: center instead.'],
  font: ['Font (outdated)', 'An old tag that’s no longer part of HTML. Use CSS to set fonts and colours.'],
  marquee: ['Scrolling text (outdated)', 'An old tag that’s no longer part of HTML and isn’t accessible.'],
};

export const ATTRS = {
  href: 'Where the link goes. https://… for another website, /page or page.html for this site, #id to jump to a spot on this page, mailto: for email, tel: for phone.',
  src: 'Which file to show or play. A path to a file in your project, or a full web address.',
  alt: 'Describes the image for people using screen readers, and for Google. Shown if the image can’t load. Use alt="" for purely decorative images.',
  title: 'Extra information shown as a tooltip when you hover.',
  id: 'A unique name for this element. Used for #links that jump to it, and by CSS and scripts. Each id should be used only once per page.',
  class: 'One or more style names. CSS uses them to style every element that shares a class.',
  style: 'CSS written directly on this element. Handy for quick changes; for a whole site, a style sheet is easier to manage.',
  lang: 'The language of the page, like en for English or es for Spanish. Helps screen readers pronounce words correctly.',
  target: 'Where the link opens. _blank opens a new tab.',
  rel: 'How the linked file relates to this page. On links that open a new tab, noopener keeps the other site from controlling this one.',
  type: 'What kind of field, button or file this is.',
  name: 'The field’s name when the form is sent, so you know which answer is which.',
  placeholder: 'Hint text shown in an empty field. It disappears when people type, so it doesn’t replace a label.',
  required: 'The form can’t be sent until this field is filled in.',
  value: 'The starting value, or what gets sent for this option.',
  for: 'Which field this label belongs to (matches the field’s id).',
  action: 'Where the form’s answers are sent.',
  method: 'How the form is sent: get (in the address) or post (hidden, for most forms).',
  width: 'The width, in pixels. Setting width and height on images stops the page jumping as it loads.',
  height: 'The height, in pixels.',
  loading: 'lazy means the image only loads when someone scrolls near it, making the page faster.',
  controls: 'Shows play, pause and volume buttons.',
  autoplay: 'Starts playing on its own. Browsers only allow this when the video is also muted.',
  muted: 'Starts with the sound off.',
  loop: 'Starts again when it reaches the end.',
  charset: 'Which set of letters and symbols the page uses. utf-8 covers every language and emoji.',
  content: 'The value of this page setting.',
  viewport: 'Makes the page fit phone screens instead of showing a tiny desktop version.',
  'aria-label': 'A name read out by screen readers when there’s no visible text, e.g. on an icon-only button.',
  'aria-hidden': 'Hides this from screen readers (for decorative things).',
  role: 'Tells assistive technology what this element is for.',
  tabindex: 'Controls whether you can reach this with the Tab key.',
  disabled: 'Greys out the field or button so it can’t be used.',
  checked: 'Ticked by default.',
  selected: 'Chosen by default.',
  colspan: 'How many columns this cell stretches across.',
  rowspan: 'How many rows this cell stretches across.',
  srcset: 'Several sizes of the same image, so phones download a smaller file.',
  sizes: 'How wide the image will be shown, to help pick from srcset.',
  download: 'Downloads the file instead of opening it.',
  allowfullscreen: 'Lets an embedded video go full screen.',
  frameborder: 'An old way to hide an embedded page’s border. CSS border: none does the same.',
  defer: 'Runs the script after the page has loaded, so the page shows sooner.',
  async: 'Loads the script without holding up the page.',
};

export const CSS_PROPS = {
  color: 'Text colour.',
  background: 'Background colour or image (shorthand for several background settings).',
  'background-color': 'Background colour.',
  'background-image': 'A picture or gradient behind the content.',
  'font-size': 'How big the text is. px is fixed; rem is relative to the page’s base size, which respects people’s settings.',
  'font-family': 'Which font to use, with backups in case the first isn’t available.',
  'font-weight': 'How bold the text is: 400 is normal, 700 is bold.',
  'line-height': 'Space between lines of text. Around 1.5 is comfortable for paragraphs.',
  'letter-spacing': 'Space between letters.',
  'text-align': 'Lines up text left, right, centre or justified.',
  'text-decoration': 'Underlines and strike-throughs. none removes a link’s underline.',
  'text-transform': 'Changes case: uppercase, lowercase or capitalize.',
  margin: 'Space outside the element, pushing other things away. One value for all sides, or top right bottom left.',
  padding: 'Space inside the element, between its edge and its content.',
  border: 'A line around the element: width, style and colour, like 1px solid #ccc.',
  'border-radius': 'Rounds the corners. 50% on a square makes a circle.',
  width: 'How wide the element is. % is relative to its container.',
  height: 'How tall the element is. Usually best left to the content.',
  'max-width': 'The widest it may get. Great for keeping text readable on big screens.',
  'min-height': 'The shortest it may get.',
  display: 'How it’s laid out: block (own line), inline (in a line of text), flex or grid (lays out its children), none (hidden).',
  flex: 'How a flex item grows and shrinks to fill space.',
  'flex-direction': 'Lays flex children out in a row or a column.',
  'flex-wrap': 'Lets flex children wrap onto a new line when there’s no room.',
  'justify-content': 'Spreads children along the main direction: start, center, space-between…',
  'align-items': 'Lines children up across the other direction (e.g. vertically in a row).',
  gap: 'Space between the children of a flex or grid container.',
  'grid-template-columns': 'Defines grid columns. repeat(3, 1fr) makes three equal columns.',
  position: 'How the element is placed: static (normal), relative, absolute, fixed (stays on screen) or sticky.',
  top: 'Offset from the top, for positioned elements.',
  left: 'Offset from the left, for positioned elements.',
  right: 'Offset from the right, for positioned elements.',
  bottom: 'Offset from the bottom, for positioned elements.',
  'z-index': 'Which element sits on top when they overlap. Bigger numbers are on top.',
  opacity: 'See-through-ness: 1 is solid, 0 is invisible.',
  'box-shadow': 'A shadow around the element.',
  transition: 'Animates changes smoothly (like a hover colour) over time.',
  transform: 'Moves, rotates or scales the element without affecting layout.',
  animation: 'Runs a named animation (@keyframes).',
  overflow: 'What happens when content is too big: visible, hidden or scroll.',
  cursor: 'The mouse pointer shown on hover. pointer is the hand used for links.',
  'object-fit': 'How an image fills its box: cover crops to fill, contain fits it all in.',
  'list-style': 'The bullet or number style of a list. none removes bullets.',
  'box-sizing': 'border-box makes width include padding and border, which is easier to reason about.',
  'text-shadow': 'A shadow behind text.',
  float: 'An older way to wrap text around images. Flexbox and grid are easier for layouts.',
  'font-style': 'italic or normal.',
  'vertical-align': 'Lines up inline things vertically, e.g. an icon with text.',
  'white-space': 'Whether text wraps and keeps spaces. nowrap keeps it on one line.',
  outline: 'A line around the element that doesn’t take up space; used for keyboard focus.',
  filter: 'Visual effects like blur() or grayscale().',
  'backdrop-filter': 'Blurs what’s behind the element, for a frosted-glass look.',
};

export const tagInfo = (t) => TAGS[t] || [t.includes('-') ? 'Custom element' : t.toUpperCase(), t.includes('-') ? 'A custom element defined by a script on the page.' : 'An HTML element.'];
export const mdn = (t) => `https://developer.mozilla.org/en-US/docs/Web/HTML/Element/${t}`;
export const mdnCss = (p) => `https://developer.mozilla.org/en-US/docs/Web/CSS/${p}`;

// ---------------------------------------------------------------- lessons
const page = (body, head = '') => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My page</title>
  <link rel="stylesheet" href="style.css">${head}
</head>
<body>
${body}
</body>
</html>
`;
const baseCss = `body {
  font-family: system-ui, sans-serif;
  max-width: 700px;
  margin: 40px auto;
  padding: 0 20px;
  line-height: 1.6;
  color: #222;
}
`;
const sunset = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6C177"/><stop offset=".6" stop-color="#E07A5F"/><stop offset="1" stop-color="#3D405B"/></linearGradient></defs><rect width="800" height="450" fill="url(#s)"/><circle cx="400" cy="300" r="90" fill="#FCE7C8" opacity=".9"/><path d="M0 330 Q200 290 400 330 T800 330 V450 H0Z" fill="#3D405B"/></svg>`;

const txt = (doc, sel) => (doc.querySelector(sel)?.textContent || '').trim();
const cssText = (files) => Object.entries(files).filter(([p]) => p.endsWith('.css')).map(([, f]) => f.text || '').join('\n') + [...(files['index.html']?.text || '').matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
const rule = (css, sel, prop) => { const re = new RegExp(`(^|[},\\s])${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*(,[^{]*)?\\{([^}]*)\\}`, 'gi'); let m, out = null; while ((m = re.exec(css))) { const p = new RegExp(`(^|;|\\s)${prop}\\s*:\\s*([^;]+)`, 'i').exec(m[3]); if (p) out = p[2].trim(); } return out; };

export const LESSONS = [
  {
    id: 'first', title: 'Your first page', minutes: 3,
    intro: 'A web page is plain text with tags. A tag like <h1> starts something and </h1> ends it. Whatever is between them is what shows up. Try editing the text: in the code, or double-click it in the preview.',
    files: { 'index.html': page('  <h1>Hello, world</h1>\n  <p>This is my first web page.</p>'), 'style.css': baseCss },
    steps: [
      { do: 'Change the main heading to your name.', check: (d) => txt(d, 'h1') && txt(d, 'h1') !== 'Hello, world', hint: 'Double-click “Hello, world” in the preview and type, or edit the text between <h1> and </h1>.' },
      { do: 'Change the paragraph to say something about you.', check: (d) => txt(d, 'p') && txt(d, 'p') !== 'This is my first web page.', hint: 'The paragraph is the text between <p> and </p>.' },
    ],
  },
  {
    id: 'structure', title: 'Headings and paragraphs', minutes: 4,
    intro: 'Headings work like an outline: one <h1> for the page, then <h2> for each section. Each paragraph goes in its own <p>.',
    files: { 'index.html': page('  <h1>Sunrise Bakery</h1>\n  <p>Fresh bread every morning.</p>\n'), 'style.css': baseCss },
    steps: [
      { do: 'Add a section heading (<h2>) that says “Opening hours”.', check: (d) => [...d.querySelectorAll('h2')].some((h) => /opening hours/i.test(h.textContent)), hint: 'Type <h2>Opening hours</h2> on a new line after the paragraph. Or use Add → Typography → H2 and change its text.' },
      { do: 'Under it, add a paragraph with your hours.', check: (d) => { const h = [...d.querySelectorAll('h2')].find((x) => /opening hours/i.test(x.textContent)); let n = h?.nextElementSibling; return n?.tagName === 'P' && n.textContent.trim().length > 2; }, hint: 'Right after the </h2>, type <p>Mon–Fri 7am–3pm</p>.' },
    ],
  },
  {
    id: 'links', title: 'Links', minutes: 4,
    intro: 'A link is an <a> tag. Its href says where it goes; the words between the tags are what people click.',
    files: { 'index.html': page('  <h1>My favourite sites</h1>\n  <p>Here are a few places I like on the web.</p>\n'), 'style.css': baseCss },
    steps: [
      { do: 'Add a link to https://wikipedia.org with the words “Wikipedia”.', check: (d) => [...d.querySelectorAll('a')].some((a) => /wikipedia\.org/i.test(a.getAttribute('href') || '') && /wikipedia/i.test(a.textContent)), hint: 'Type <a href="https://wikipedia.org">Wikipedia</a> inside the paragraph.' },
      { do: 'Make it open in a new tab with target="_blank".', check: (d) => [...d.querySelectorAll('a')].some((a) => /wikipedia/i.test(a.getAttribute('href') || '') && a.getAttribute('target') === '_blank'), hint: 'Add target="_blank" inside the opening <a …> tag, after the href.' },
    ],
  },
  {
    id: 'images', title: 'Images', minutes: 4,
    intro: 'Images use <img>. It has no closing tag. src says which file to show, and alt describes the picture for people who can’t see it. Your project has a picture in the images folder (look in Files).',
    files: { 'index.html': page('  <h1>Our holiday</h1>\n  <p>The view from the hotel on the last night.</p>\n'), 'style.css': baseCss + 'img {\n  max-width: 100%;\n  border-radius: 12px;\n}\n', 'images/sunset.svg': sunset },
    steps: [
      { do: 'Show images/sunset.svg on the page.', check: (d) => [...d.querySelectorAll('img')].some((i) => /sunset\.svg/.test(i.getAttribute('src') || '')), hint: 'Type <img src="images/sunset.svg"> after the paragraph.' },
      { do: 'Give it a description in an alt attribute.', check: (d) => [...d.querySelectorAll('img')].some((i) => /sunset/.test(i.getAttribute('src') || '') && (i.getAttribute('alt') || '').trim().length > 3), hint: 'Add alt="Sunset over the hills" inside the <img …> tag. Or select the image and fill in Alt text in the Edit panel.' },
    ],
  },
  {
    id: 'lists', title: 'Lists', minutes: 3,
    intro: 'A bulleted list is a <ul> (unordered list). Each item inside it is an <li>. Use <ol> instead for numbered steps.',
    files: { 'index.html': page('  <h1>Shopping list</h1>\n'), 'style.css': baseCss },
    steps: [
      { do: 'Add a bulleted list with at least three items.', check: (d) => [...d.querySelectorAll('ul')].some((u) => u.querySelectorAll(':scope > li').length >= 3), hint: '<ul>\n  <li>Bread</li>\n  <li>Milk</li>\n  <li>Eggs</li>\n</ul>' },
      { do: 'Add a numbered list (<ol>) with two steps.', check: (d) => [...d.querySelectorAll('ol')].some((u) => u.querySelectorAll(':scope > li').length >= 2), hint: 'Same as above but with <ol> and </ol>.' },
    ],
  },
  {
    id: 'css', title: 'Styling with CSS', minutes: 5,
    intro: 'HTML says what things are; CSS says how they look. A CSS rule picks elements (like h1) and sets properties (like color). Open style.css in Files to edit it.',
    files: { 'index.html': page('  <h1>Sunrise Bakery</h1>\n  <p>Fresh bread every morning.</p>'), 'style.css': baseCss + '\nh1 {\n  font-size: 2.5rem;\n}\n' },
    steps: [
      { do: 'In style.css, give h1 a colour (for example color: tomato;).', check: (d, f) => !!rule(cssText(f), 'h1', 'color'), hint: 'Inside the h1 { … } rule, add a line: color: tomato;' },
      { do: 'Give the page a background colour (background on body).', check: (d, f) => !!(rule(cssText(f), 'body', 'background') || rule(cssText(f), 'body', 'background-color')), hint: 'Inside body { … }, add: background: #fdf6ec;' },
    ],
  },
  {
    id: 'layout', title: 'Side by side with flexbox', minutes: 5,
    intro: 'Boxes stack on top of each other by default. Setting display: flex on their container lines them up in a row. gap adds space between them.',
    files: { 'index.html': page('  <h1>Our services</h1>\n  <div class="cards">\n    <div class="card">Design</div>\n    <div class="card">Build</div>\n    <div class="card">Launch</div>\n  </div>'), 'style.css': baseCss + '\n.card {\n  background: #fff4e8;\n  padding: 24px;\n  border-radius: 12px;\n}\n' },
    steps: [
      { do: 'Make a rule for .cards with display: flex.', check: (d, f) => /flex/.test(rule(cssText(f), '.cards', 'display') || ''), hint: 'In style.css add:\n.cards {\n  display: flex;\n}' },
      { do: 'Add some space between the cards with gap.', check: (d, f) => !!rule(cssText(f), '.cards', 'gap'), hint: 'Inside .cards { … }, add: gap: 16px;' },
    ],
  },
  {
    id: 'forms', title: 'A contact form', minutes: 5,
    intro: 'Forms collect information. Each field is an <input> (or <textarea>), and each needs a <label> so people (and screen readers) know what it’s for. The label’s for matches the field’s id.',
    files: { 'index.html': page('  <h1>Contact us</h1>\n  <form>\n\n  </form>'), 'style.css': baseCss + 'label, input, textarea, button {\n  display: block;\n  margin: 6px 0;\n}\n' },
    steps: [
      { do: 'Inside the form, add an email field: <input type="email" id="email">.', check: (d) => !!d.querySelector('form input[type=email]'), hint: '<input type="email" id="email">' },
      { do: 'Give it a label: <label for="email">Email</label>.', check: (d) => { const i = d.querySelector('form input[type=email]'); return !!(i && i.id && d.querySelector(`label[for="${i.id}"]`)) || !!i?.closest('label'); }, hint: 'Put <label for="email">Email</label> just above the input.' },
      { do: 'Add a button that says Send.', check: (d) => [...d.querySelectorAll('form button, form input[type=submit]')].some((b) => /send/i.test(b.textContent || b.value)), hint: '<button>Send</button>' },
    ],
  },
];

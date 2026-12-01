// Starter projects for "New".
const doc = (title, body, desc) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="stylesheet" href="style.css">
</head>
<body>
${body}
</body>
</html>
`;

export const TEMPLATES = [
  {
    id: 'blank', name: 'Blank page', blurb: 'An empty page with the basics already set up.',
    files: {
      'index.html': doc('My page', '  <h1>My page</h1>\n  <p>Start writing here.</p>', 'A short description of this page.'),
      'style.css': `body {\n  font-family: system-ui, sans-serif;\n  line-height: 1.6;\n  max-width: 720px;\n  margin: 40px auto;\n  padding: 0 20px;\n  color: #222;\n}\n`,
    },
  },
  {
    id: 'landing', name: 'Business landing page', blurb: 'Header, hero, three services, a call to action and a footer.',
    files: {
      'index.html': doc('Juniper & Co. Plant Studio', `  <header class="site-header">
    <a class="logo" href="./">Juniper &amp; Co.</a>
    <nav>
      <a href="#services">Services</a>
      <a href="#about">About</a>
      <a class="button small" href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section class="hero">
      <p class="eyebrow">Plant studio · Santa Rosa</p>
      <h1>Bring the outdoors in.</h1>
      <p class="lede">Houseplants, planters and friendly advice for homes and offices across Sonoma County.</p>
      <a class="button" href="#contact">Book a visit</a>
    </section>

    <section id="services" class="services">
      <h2>What we do</h2>
      <div class="cards">
        <article class="card">
          <h3>Plant styling</h3>
          <p>We pick plants that suit your light, your space and how much time you have.</p>
        </article>
        <article class="card">
          <h3>Office care</h3>
          <p>Weekly visits to water, feed and refresh plants, so they always look their best.</p>
        </article>
        <article class="card">
          <h3>Workshops</h3>
          <p>Hands-on evenings: repotting, propagation and building a terrarium.</p>
        </article>
      </div>
    </section>

    <section id="about" class="about">
      <h2>About us</h2>
      <p>We started Juniper &amp; Co. in 2019 with a van and a lot of ferns. Today we look after plants in more than 80 homes and offices.</p>
    </section>

    <section id="contact" class="cta">
      <h2>Ready for some green?</h2>
      <p>Tell us about your space and we’ll be in touch within a day.</p>
      <a class="button" href="mailto:hello@example.com">Email us</a>
    </section>
  </main>

  <footer class="site-footer">
    <p>© 2026 Juniper &amp; Co. · 123 Fourth St, Santa Rosa, CA</p>
  </footer>`, 'Houseplants, planters and plant care for homes and offices in Sonoma County.'),
      'style.css': `:root {
  --green: #2F5D50;
  --cream: #FBF8F2;
  --ink: #1F2421;
  --accent: #D98F5C;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  color: var(--ink);
  background: var(--cream);
  line-height: 1.6;
}
a { color: var(--green); }
.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 6vw;
}
.logo { font-weight: 700; font-size: 1.2rem; text-decoration: none; }
nav { display: flex; gap: 20px; align-items: center; }
nav a { text-decoration: none; }
.button {
  display: inline-block;
  background: var(--green);
  color: #fff;
  padding: 12px 22px;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 600;
}
.button.small { padding: 8px 16px; }
.hero { padding: 80px 6vw; max-width: 900px; }
.eyebrow { text-transform: uppercase; letter-spacing: .12em; font-size: .8rem; color: var(--accent); font-weight: 700; }
.hero h1 { font-size: clamp(2.4rem, 6vw, 4rem); line-height: 1.05; margin: 10px 0 16px; }
.lede { font-size: 1.2rem; max-width: 560px; }
section { padding: 60px 6vw; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; }
.card { background: #fff; padding: 24px; border-radius: 16px; }
.cta { background: var(--green); color: #fff; text-align: center; }
.cta .button { background: #fff; color: var(--green); }
.site-footer { padding: 30px 6vw; font-size: .9rem; color: #666; }
`,
    },
  },
  {
    id: 'resume', name: 'Résumé', blurb: 'A clean one-page CV that prints well.',
    files: {
      'index.html': doc('Alex Rivera · Résumé', `  <main class="cv">
    <header>
      <h1>Alex Rivera</h1>
      <p class="role">Event coordinator</p>
      <p class="contact"><a href="mailto:alex@example.com">alex@example.com</a> · (707) 555-0123 · Santa Rosa, CA</p>
    </header>

    <section>
      <h2>Summary</h2>
      <p>Organised, calm under pressure, and good with people. Five years running weddings, conferences and community events.</p>
    </section>

    <section>
      <h2>Experience</h2>
      <article>
        <h3>Events coordinator · Hotel Example</h3>
        <p class="dates">2022 – now</p>
        <ul>
          <li>Plan and run 60+ weddings and corporate events a year.</li>
          <li>Cut supplier costs 12% by renegotiating contracts.</li>
        </ul>
      </article>
      <article>
        <h3>Assistant planner · Bright Day Events</h3>
        <p class="dates">2019 – 2022</p>
        <ul>
          <li>Managed timelines, vendors and on-the-day teams.</li>
        </ul>
      </article>
    </section>

    <section>
      <h2>Skills</h2>
      <ul class="skills">
        <li>Budgeting</li>
        <li>Vendor management</li>
        <li>Spanish (fluent)</li>
        <li>Tripleseat</li>
      </ul>
    </section>
  </main>`, 'Résumé of Alex Rivera, event coordinator in Santa Rosa, CA.'),
      'style.css': `body { margin: 0; background: #f2f0ec; font-family: Georgia, serif; color: #222; }
.cv { max-width: 760px; margin: 40px auto; background: #fff; padding: 48px 56px; }
h1 { margin: 0; font-size: 2.4rem; }
.role { margin: 4px 0; font-size: 1.1rem; color: #8a5a3c; }
.contact { font-family: system-ui, sans-serif; font-size: .9rem; color: #555; }
h2 { font-family: system-ui, sans-serif; font-size: .8rem; letter-spacing: .14em; text-transform: uppercase; color: #8a5a3c; border-bottom: 1px solid #e5ded5; padding-bottom: 6px; margin-top: 32px; }
h3 { margin: 16px 0 0; font-size: 1.05rem; }
.dates { margin: 0; color: #777; font-size: .9rem; }
.skills { display: flex; flex-wrap: wrap; gap: 8px; padding: 0; list-style: none; }
.skills li { background: #f4ede6; padding: 4px 12px; border-radius: 99px; font-family: system-ui, sans-serif; font-size: .9rem; }
@media print { body { background: #fff; } .cv { margin: 0; padding: 0; } }
`,
    },
  },
  {
    id: 'menu', name: 'Restaurant menu', blurb: 'A menu with sections, dishes and prices.',
    files: {
      'index.html': doc('Menu · The Courtyard Café', `  <main class="menu">
    <header>
      <p class="kicker">The Courtyard Café</p>
      <h1>Lunch menu</h1>
      <p>Served daily, 11am – 3pm</p>
    </header>

    <section>
      <h2>Starters</h2>
      <ul class="dishes">
        <li><span class="dish">Tomato soup</span><span class="price">$8</span><p>Roasted tomatoes, basil, sourdough.</p></li>
        <li><span class="dish">Burrata</span><span class="price">$14</span><p>Peaches, mint, olive oil.</p></li>
      </ul>
    </section>

    <section>
      <h2>Mains</h2>
      <ul class="dishes">
        <li><span class="dish">Grilled chicken sandwich</span><span class="price">$16</span><p>Aioli, pickles, greens.</p></li>
        <li><span class="dish">Mushroom risotto</span><span class="price">$19</span><p>Parmesan, thyme, lemon.</p></li>
      </ul>
    </section>
  </main>`, 'Lunch menu at The Courtyard Café, served daily 11am to 3pm.'),
      'style.css': `body { margin: 0; background: #1c1a17; color: #f3ede4; font-family: Georgia, serif; }
.menu { max-width: 640px; margin: 0 auto; padding: 60px 24px; }
header { text-align: center; margin-bottom: 40px; }
.kicker { letter-spacing: .2em; text-transform: uppercase; font-size: .8rem; color: #d3a46b; }
h1 { font-size: 3rem; margin: 8px 0; font-weight: 400; }
h2 { color: #d3a46b; font-weight: 400; border-bottom: 1px solid #3a352f; padding-bottom: 8px; }
.dishes { list-style: none; padding: 0; }
.dishes li { margin: 18px 0; display: grid; grid-template-columns: 1fr auto; }
.dish { font-size: 1.15rem; }
.price { color: #d3a46b; }
.dishes p { grid-column: 1 / -1; margin: 2px 0 0; color: #b8afa3; font-style: italic; }
`,
    },
  },
];

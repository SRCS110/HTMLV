// Ready-made blocks the Add panel inserts. (Carried over from v1.)
export const HTML_SNIPPETS = {
  // Structure
  navbar: `<nav style="background:#0f172a;color:#fff;padding:12px 24px;display:flex;justify-content:space-between;align-items:center;border-radius:8px;margin-bottom:16px;">
  <a href="#" style="font-weight:700;font-size:18px;color:#3bf4a3;text-decoration:none;">Brand</a>
  <div style="display:flex;gap:20px;list-style:none;">
    <a href="#" style="color:#fff;text-decoration:none;">Home</a>
    <a href="#" style="color:#94a3b8;text-decoration:none;">About</a>
    <a href="#" style="color:#94a3b8;text-decoration:none;">Work</a>
    <a href="#" style="background:#3bf4a3;color:#0f172a;padding:6px 14px;border-radius:6px;text-decoration:none;font-weight:600;">Contact</a>
  </div>
</nav>
`,
  hero: `<section style="background:linear-gradient(135deg,#0f172a 0%,#1e293b 60%,#0f172a 100%);color:#fff;padding:64px 32px;border-radius:12px;text-align:center;margin-bottom:20px;">
  <span style="display:inline-block;background:rgba(59,244,163,.15);color:#3bf4a3;font-size:12px;font-weight:700;padding:4px 12px;border-radius:20px;border:1px solid rgba(59,244,163,.3);margin-bottom:16px;letter-spacing:1px;text-transform:uppercase;">New Release</span>
  <h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;margin-bottom:16px;line-height:1.1;">Build faster,<br>ship better.</h1>
  <p style="font-size:1.15rem;color:#94a3b8;max-width:520px;margin:0 auto 28px;">A short punchy subheading that explains the core value in one sentence.</p>
  <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
    <a href="#" style="background:#3bf4a3;color:#0f172a;padding:12px 28px;border-radius:8px;font-weight:700;text-decoration:none;">Get Started</a>
    <a href="#" style="border:1px solid rgba(255,255,255,.2);color:#fff;padding:12px 28px;border-radius:8px;text-decoration:none;">Learn More →</a>
  </div>
</section>
`,
  section: `<section style="padding:48px 0;">
  <h2 style="font-size:2rem;font-weight:700;margin-bottom:12px;">Section Title</h2>
  <p style="color:#64748b;max-width:600px;line-height:1.7;">Your section content and narrative goes here. Keep paragraphs focused and scannable.</p>
</section>
`,
  footer: `<footer style="margin-top:48px;padding:32px 24px;border-top:1px solid #e2e8f0;display:grid;grid-template-columns:2fr 1fr 1fr;gap:32px;">
  <div>
    <strong style="font-size:16px;">Brand</strong>
    <p style="color:#64748b;font-size:13px;margin-top:8px;">A short tagline about what the product or company does.</p>
  </div>
  <div>
    <strong style="font-size:12px;text-transform:uppercase;letter-spacing:.5px;color:#94a3b8;">Product</strong>
    <ul style="list-style:none;padding:0;margin-top:8px;space-y:4px;font-size:13px;">
      <li><a href="#" style="color:#64748b;text-decoration:none;">Features</a></li>
      <li><a href="#" style="color:#64748b;text-decoration:none;">Pricing</a></li>
    </ul>
  </div>
  <div>
    <strong style="font-size:12px;text-transform:uppercase;letter-spacing:.5px;color:#94a3b8;">Company</strong>
    <ul style="list-style:none;padding:0;margin-top:8px;font-size:13px;">
      <li><a href="#" style="color:#64748b;text-decoration:none;">About</a></li>
      <li><a href="#" style="color:#64748b;text-decoration:none;">Contact</a></li>
    </ul>
  </div>
</footer>
`,
  grid2: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:20px 0;">
  <div style="background:#f1f5f9;padding:24px;border-radius:10px;">Column 1 content</div>
  <div style="background:#f1f5f9;padding:24px;border-radius:10px;">Column 2 content</div>
</div>
`,
  grid3: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin:20px 0;">
  <div style="background:#f1f5f9;padding:20px;border-radius:10px;">Column 1</div>
  <div style="background:#f1f5f9;padding:20px;border-radius:10px;">Column 2</div>
  <div style="background:#f1f5f9;padding:20px;border-radius:10px;">Column 3</div>
</div>
`,
  card: `<div style="border:1px solid #e2e8f0;padding:24px;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.06);max-width:360px;">
  <span style="font-size:28px;">🚀</span>
  <h3 style="margin:12px 0 6px;font-size:16px;">Card Title</h3>
  <p style="color:#64748b;font-size:14px;line-height:1.6;">A brief description of this card's purpose and content goes here.</p>
  <a href="#" style="display:inline-block;margin-top:14px;font-size:13px;font-weight:600;color:#3bf4a3;">Learn more →</a>
</div>
`,
  sidebar_layout: `<div style="display:grid;grid-template-columns:220px 1fr;gap:24px;margin:20px 0;align-items:start;">
  <aside style="background:#f8fafc;padding:16px;border-radius:10px;border:1px solid #e2e8f0;">
    <strong style="font-size:12px;text-transform:uppercase;letter-spacing:.5px;color:#94a3b8;">Menu</strong>
    <ul style="list-style:none;padding:0;margin-top:10px;font-size:14px;">
      <li style="padding:6px 0;border-bottom:1px solid #e2e8f0;"><a href="#" style="color:#1e293b;text-decoration:none;">Dashboard</a></li>
      <li style="padding:6px 0;border-bottom:1px solid #e2e8f0;"><a href="#" style="color:#64748b;text-decoration:none;">Analytics</a></li>
      <li style="padding:6px 0;"><a href="#" style="color:#64748b;text-decoration:none;">Settings</a></li>
    </ul>
  </aside>
  <main style="background:#fff;padding:24px;border-radius:10px;border:1px solid #e2e8f0;">
    <h2 style="margin-top:0;">Main Content Area</h2>
    <p style="color:#64748b;">Your primary content goes here.</p>
  </main>
</div>
`,
  // Typography
  h1: '<h1>Main Page Heading</h1>\n',
  h2: '<h2>Section Heading</h2>\n',
  h3: '<h3>Subsection Heading</h3>\n',
  para: '<p>Your paragraph text goes here. Keep sentences clear and focused on one idea per paragraph.</p>\n',
  lead: '<p style="font-size:1.2rem;color:#475569;line-height:1.7;max-width:640px;">A lead paragraph draws the reader in with slightly larger text and a more spacious line height.</p>\n',
  quote: `<blockquote style="border-left:4px solid #3bf4a3;padding:12px 20px;margin:20px 0;background:#f0fdf9;border-radius:0 8px 8px 0;">
  <p style="font-size:1.05rem;font-style:italic;color:#1e293b;margin:0 0 8px;">"Design is not just what it looks like. Design is how it works."</p>
  <cite style="font-size:13px;font-weight:700;color:#64748b;font-style:normal;">— Steve Jobs</cite>
</blockquote>
`,
  code_block: `<pre style="background:#1e293b;color:#e2e8f0;padding:20px;border-radius:8px;overflow-x:auto;font-size:13px;line-height:1.6;margin:16px 0;"><code>const greet = (name) => {
  return \`Hello, \${name}!\`;
};

console.log(greet('World'));</code></pre>
`,
  badge: '<span style="display:inline-block;background:#ecfdf5;color:#059669;font-size:11px;font-weight:700;padding:2px 9px;border-radius:20px;border:1px solid #a7f3d0;letter-spacing:.4px;text-transform:uppercase;">New</span>\n',
  // Media
  img: '<img src="https://picsum.photos/seed/studio/800/400" alt="Descriptive alt text" style="max-width:100%;border-radius:10px;display:block;">\n',
  figure: `<figure style="margin:20px 0;">
  <img src="https://picsum.photos/seed/fig/800/360" alt="Figure caption image" style="max-width:100%;border-radius:10px;display:block;">
  <figcaption style="font-size:13px;color:#64748b;margin-top:8px;text-align:center;">Fig 1. A descriptive caption for the image above</figcaption>
</figure>
`,
  video: `<video controls style="max-width:100%;border-radius:10px;display:block;margin:16px 0;">
  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
  Your browser does not support HTML video.
</video>
`,
  audio: `<audio controls style="width:100%;margin:16px 0;">
  <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mpeg">
  Your browser does not support the audio element.
</audio>
`,
  iframe_yt: '<iframe width="100%" height="360" style="border-radius:10px;border:none;display:block;margin:16px 0;" src="https://www.youtube.com/embed/dQw4w9WgXcQ" allowfullscreen></iframe>\n',
  svg_icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#3bf4a3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="12" cy="12" r="10"/>
  <polyline points="12 6 12 12 16 14"/>
</svg>
`,
  bg_img: '<div style="background-image:url(https://picsum.photos/seed/bg/1200/600);background-size:cover;background-position:center;height:320px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:2rem;font-weight:700;text-shadow:0 2px 8px rgba(0,0,0,.5);">Background Image</div>\n',
  avatar: `<div style="display:flex;align-items:center;gap:12px;margin:12px 0;">
  <img src="https://picsum.photos/seed/avatar/80/80" alt="Avatar" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid #3bf4a3;">
  <div>
    <div style="font-weight:700;font-size:14px;">Jane Smith</div>
    <div style="color:#64748b;font-size:12px;">Product Designer</div>
  </div>
</div>
`,
  // Navigation
  link: '<a href="https://example.com" style="color:#3bf4a3;text-decoration:none;font-weight:600;">Link text here →</a>\n',
  btn_solid: '<button style="background:#3bf4a3;color:#0f172a;border:none;padding:10px 22px;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer;">Primary Action</button>\n',
  btn_outline: '<button style="background:transparent;color:#3bf4a3;border:1.5px solid #3bf4a3;padding:10px 22px;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer;">Secondary</button>\n',
  breadcrumb: `<nav aria-label="breadcrumb" style="font-size:13px;margin:12px 0;">
  <ol style="list-style:none;padding:0;display:flex;gap:8px;color:#94a3b8;">
    <li><a href="#" style="color:#3bf4a3;text-decoration:none;">Home</a></li>
    <li style="color:#cbd5e1;">/</li>
    <li><a href="#" style="color:#94a3b8;text-decoration:none;">Products</a></li>
    <li style="color:#cbd5e1;">/</li>
    <li style="color:#1e293b;font-weight:600;">Detail Page</li>
  </ol>
</nav>
`,
  tabs_html: `<div style="margin:20px 0;">
  <div style="display:flex;gap:0;border-bottom:2px solid #e2e8f0;">
    <button style="padding:8px 18px;border:none;border-bottom:2px solid #3bf4a3;margin-bottom:-2px;background:none;font-weight:700;color:#0f172a;cursor:pointer;">Tab One</button>
    <button style="padding:8px 18px;border:none;background:none;color:#94a3b8;cursor:pointer;">Tab Two</button>
    <button style="padding:8px 18px;border:none;background:none;color:#94a3b8;cursor:pointer;">Tab Three</button>
  </div>
  <div style="padding:20px 0;color:#475569;">Active tab content goes here.</div>
</div>
`,
  pagination: `<nav style="display:flex;gap:4px;align-items:center;margin:20px 0;">
  <button style="padding:6px 10px;border:1px solid #e2e8f0;border-radius:6px;background:#fff;color:#94a3b8;cursor:pointer;">←</button>
  <button style="padding:6px 12px;border:1px solid #3bf4a3;border-radius:6px;background:#3bf4a3;color:#0f172a;font-weight:700;cursor:pointer;">1</button>
  <button style="padding:6px 12px;border:1px solid #e2e8f0;border-radius:6px;background:#fff;color:#64748b;cursor:pointer;">2</button>
  <button style="padding:6px 12px;border:1px solid #e2e8f0;border-radius:6px;background:#fff;color:#64748b;cursor:pointer;">3</button>
  <button style="padding:6px 10px;border:1px solid #e2e8f0;border-radius:6px;background:#fff;color:#94a3b8;cursor:pointer;">→</button>
</nav>
`,
  // Lists
  ul: `<ul style="padding-left:1.5rem;line-height:1.8;color:#475569;">
  <li>First item in the list</li>
  <li>Second item with more detail</li>
  <li>Third item closing the set</li>
</ul>
`,
  ol: `<ol style="padding-left:1.5rem;line-height:1.8;color:#475569;">
  <li>First step in the process</li>
  <li>Second step to follow</li>
  <li>Final step to complete</li>
</ol>
`,
  dl: `<dl style="display:grid;grid-template-columns:auto 1fr;gap:4px 20px;font-size:14px;margin:16px 0;">
  <dt style="font-weight:700;color:#1e293b;">Term</dt>
  <dd style="color:#475569;">Definition or description of the term above.</dd>
  <dt style="font-weight:700;color:#1e293b;">Another Term</dt>
  <dd style="color:#475569;">Its corresponding definition.</dd>
</dl>
`,
  table: `<table style="width:100%;border-collapse:collapse;font-size:14px;margin:16px 0;">
  <thead>
    <tr style="background:#f1f5f9;text-align:left;">
      <th style="padding:10px 14px;border:1px solid #e2e8f0;">Name</th>
      <th style="padding:10px 14px;border:1px solid #e2e8f0;">Status</th>
      <th style="padding:10px 14px;border:1px solid #e2e8f0;">Value</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:10px 14px;border:1px solid #e2e8f0;">Row One</td>
      <td style="padding:10px 14px;border:1px solid #e2e8f0;"><span style="background:#ecfdf5;color:#059669;padding:2px 8px;border-radius:12px;font-size:12px;font-weight:600;">Active</span></td>
      <td style="padding:10px 14px;border:1px solid #e2e8f0;">$1,200</td>
    </tr>
    <tr style="background:#fafafa;">
      <td style="padding:10px 14px;border:1px solid #e2e8f0;">Row Two</td>
      <td style="padding:10px 14px;border:1px solid #e2e8f0;"><span style="background:#fff7ed;color:#c2410c;padding:2px 8px;border-radius:12px;font-size:12px;font-weight:600;">Pending</span></td>
      <td style="padding:10px 14px;border:1px solid #e2e8f0;">$840</td>
    </tr>
  </tbody>
</table>
`,
  table_full: `<table style="width:100%;border-collapse:collapse;font-size:14px;margin:16px 0;box-shadow:0 1px 4px rgba(0,0,0,.06);border-radius:10px;overflow:hidden;">
  <thead>
    <tr style="background:#0f172a;color:#fff;text-align:left;">
      <th style="padding:12px 16px;">Project</th>
      <th style="padding:12px 16px;">Owner</th>
      <th style="padding:12px 16px;">Status</th>
      <th style="padding:12px 16px;">Due Date</th>
      <th style="padding:12px 16px;">Budget</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #e2e8f0;">
      <td style="padding:12px 16px;font-weight:600;">Alpha Launch</td>
      <td style="padding:12px 16px;color:#64748b;">J. Smith</td>
      <td style="padding:12px 16px;"><span style="background:#ecfdf5;color:#059669;padding:2px 9px;border-radius:12px;font-size:11px;font-weight:700;">On Track</span></td>
      <td style="padding:12px 16px;color:#64748b;">Sep 30</td>
      <td style="padding:12px 16px;">$24,000</td>
    </tr>
    <tr style="background:#fafafa;border-bottom:1px solid #e2e8f0;">
      <td style="padding:12px 16px;font-weight:600;">Beta Platform</td>
      <td style="padding:12px 16px;color:#64748b;">M. Jones</td>
      <td style="padding:12px 16px;"><span style="background:#fff7ed;color:#c2410c;padding:2px 9px;border-radius:12px;font-size:11px;font-weight:700;">At Risk</span></td>
      <td style="padding:12px 16px;color:#64748b;">Oct 15</td>
      <td style="padding:12px 16px;">$38,000</td>
    </tr>
  </tbody>
</table>
`,
  checklist: `<ul style="list-style:none;padding:0;margin:16px 0;display:flex;flex-direction:column;gap:8px;font-size:14px;">
  <li style="display:flex;align-items:center;gap:10px;"><span style="width:18px;height:18px;border-radius:4px;background:#ecfdf5;border:1.5px solid #3bf4a3;display:inline-flex;align-items:center;justify-content:center;color:#059669;font-size:12px;">✓</span> First completed item</li>
  <li style="display:flex;align-items:center;gap:10px;"><span style="width:18px;height:18px;border-radius:4px;background:#ecfdf5;border:1.5px solid #3bf4a3;display:inline-flex;align-items:center;justify-content:center;color:#059669;font-size:12px;">✓</span> Second completed item</li>
  <li style="display:flex;align-items:center;gap:10px;color:#94a3b8;text-decoration:line-through;"><span style="width:18px;height:18px;border-radius:4px;border:1.5px solid #cbd5e1;display:inline-block;"></span> Pending item to do</li>
</ul>
`,
  // Forms
  form_contact: `<form style="display:flex;flex-direction:column;gap:14px;max-width:480px;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
  <h3 style="margin:0 0 4px;">Contact Us</h3>
  <div>
    <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#475569;">Full Name</label>
    <input type="text" placeholder="Jane Smith" style="width:100%;padding:9px 12px;border:1px solid #e2e8f0;border-radius:7px;font-size:14px;outline:none;">
  </div>
  <div>
    <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#475569;">Email Address</label>
    <input type="email" placeholder="jane@example.com" style="width:100%;padding:9px 12px;border:1px solid #e2e8f0;border-radius:7px;font-size:14px;outline:none;">
  </div>
  <div>
    <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#475569;">Message</label>
    <textarea rows="4" placeholder="How can we help?" style="width:100%;padding:9px 12px;border:1px solid #e2e8f0;border-radius:7px;font-size:14px;outline:none;resize:vertical;"></textarea>
  </div>
  <button type="submit" style="background:#3bf4a3;color:#0f172a;border:none;padding:11px 24px;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer;align-self:flex-start;">Send Message</button>
</form>
`,
  form_login: `<form style="display:flex;flex-direction:column;gap:14px;max-width:360px;padding:32px;border:1px solid #e2e8f0;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.06);">
  <h3 style="margin:0 0 8px;text-align:center;">Sign In</h3>
  <div>
    <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#475569;">Email</label>
    <input type="email" placeholder="you@example.com" style="width:100%;padding:9px 12px;border:1px solid #e2e8f0;border-radius:7px;font-size:14px;">
  </div>
  <div>
    <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#475569;">Password</label>
    <input type="password" placeholder="••••••••" style="width:100%;padding:9px 12px;border:1px solid #e2e8f0;border-radius:7px;font-size:14px;">
  </div>
  <button type="submit" style="background:#0f172a;color:#fff;border:none;padding:11px;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer;width:100%;">Sign In</button>
  <p style="text-align:center;font-size:13px;color:#94a3b8;">No account? <a href="#" style="color:#3bf4a3;font-weight:600;">Create one</a></p>
</form>
`,
  form_subscribe: `<div style="background:linear-gradient(135deg,#0f172a,#1e293b);padding:32px;border-radius:12px;text-align:center;max-width:480px;">
  <h3 style="color:#fff;margin:0 0 8px;">Stay in the loop</h3>
  <p style="color:#94a3b8;font-size:14px;margin-bottom:20px;">Get the latest updates delivered to your inbox.</p>
  <form style="display:flex;gap:8px;max-width:380px;margin:0 auto;">
    <input type="email" placeholder="you@example.com" style="flex:1;padding:10px 14px;border:1px solid rgba(255,255,255,.15);border-radius:8px;background:rgba(255,255,255,.05);color:#fff;font-size:14px;outline:none;">
    <button type="submit" style="background:#3bf4a3;color:#0f172a;border:none;padding:10px 18px;border-radius:8px;font-weight:700;cursor:pointer;white-space:nowrap;">Subscribe</button>
  </form>
</div>
`,
  input_text: '<input type="text" placeholder="Enter value…" style="width:100%;max-width:360px;padding:9px 12px;border:1px solid #e2e8f0;border-radius:7px;font-size:14px;display:block;margin:8px 0;">\n',
  input_select: `<select style="padding:9px 12px;border:1px solid #e2e8f0;border-radius:7px;font-size:14px;width:100%;max-width:240px;display:block;margin:8px 0;">
  <option>Choose option…</option>
  <option>Option A</option>
  <option>Option B</option>
  <option>Option C</option>
</select>
`,
  input_range: `<div style="margin:16px 0;max-width:320px;">
  <label style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:6px;color:#475569;"><span>Volume</span><span>75%</span></label>
  <input type="range" min="0" max="100" value="75" style="width:100%;accent-color:#3bf4a3;">
</div>
`,
  input_file: '<input type="file" style="display:block;margin:8px 0;font-size:13px;color:#475569;">\n',
  input_toggle: `<label style="display:flex;align-items:center;gap:10px;cursor:pointer;font-size:14px;margin:12px 0;">
  <input type="checkbox" style="display:none;" id="toggle-demo">
  <span onclick="this.previousElementSibling.checked=!this.previousElementSibling.checked;this.style.background=this.previousElementSibling.checked?'#3bf4a3':'#e2e8f0'" style="display:inline-block;width:40px;height:22px;background:#e2e8f0;border-radius:11px;transition:.2s;position:relative;cursor:pointer;"></span>
  Enable notifications
</label>
`,
  // Marketing
  pricing: `<div style="border:2px solid #3bf4a3;border-radius:14px;padding:32px;max-width:280px;text-align:center;">
  <span style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:#3bf4a3;">Pro Plan</span>
  <div style="font-size:3rem;font-weight:800;margin:16px 0 4px;">$29<span style="font-size:1rem;color:#64748b;font-weight:400;">/mo</span></div>
  <p style="color:#64748b;font-size:14px;margin-bottom:20px;">Everything you need to ship fast.</p>
  <ul style="list-style:none;padding:0;text-align:left;font-size:14px;margin-bottom:24px;display:flex;flex-direction:column;gap:8px;">
    <li>✓ Unlimited projects</li>
    <li>✓ Priority support</li>
    <li>✓ Advanced analytics</li>
  </ul>
  <button style="background:#3bf4a3;color:#0f172a;border:none;padding:12px;border-radius:8px;font-weight:700;width:100%;font-size:15px;cursor:pointer;">Get Started</button>
</div>
`,
  testimonial: `<figure style="background:#f8fafc;padding:28px;border-radius:12px;border:1px solid #e2e8f0;max-width:500px;margin:16px 0;">
  <blockquote style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#1e293b;font-style:italic;">"This tool completely changed how our team ships products. The speed improvement alone was worth it."</blockquote>
  <figcaption style="display:flex;align-items:center;gap:10px;">
    <img src="https://picsum.photos/seed/person/40/40" alt="" style="width:36px;height:36px;border-radius:50%;object-fit:cover;">
    <div>
      <strong style="font-size:13px;display:block;">Sarah Chen</strong>
      <span style="font-size:12px;color:#64748b;">Head of Design, Acme Corp</span>
    </div>
  </figcaption>
</figure>
`,
  cta: `<div style="background:linear-gradient(135deg,#3bf4a3 0%,#06b6d4 100%);padding:40px 32px;border-radius:14px;text-align:center;margin:24px 0;">
  <h2 style="margin:0 0 12px;font-size:1.8rem;color:#0f172a;font-weight:800;">Ready to get started?</h2>
  <p style="color:rgba(15,23,42,.7);margin-bottom:24px;font-size:15px;">Join thousands of teams building better products.</p>
  <a href="#" style="display:inline-block;background:#0f172a;color:#fff;padding:12px 32px;border-radius:8px;font-weight:700;text-decoration:none;font-size:15px;">Start Free Trial →</a>
</div>
`,
  feature_row: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;margin:24px 0;">
  <div style="padding:20px;border:1px solid #e2e8f0;border-radius:10px;">
    <div style="font-size:28px;margin-bottom:10px;">⚡</div>
    <h3 style="margin:0 0 6px;font-size:15px;">Blazing Fast</h3>
    <p style="font-size:13px;color:#64748b;line-height:1.6;">Optimised for performance at every level of the stack.</p>
  </div>
  <div style="padding:20px;border:1px solid #e2e8f0;border-radius:10px;">
    <div style="font-size:28px;margin-bottom:10px;">🔒</div>
    <h3 style="margin:0 0 6px;font-size:15px;">Secure by Default</h3>
    <p style="font-size:13px;color:#64748b;line-height:1.6;">Enterprise-grade security baked in from day one.</p>
  </div>
  <div style="padding:20px;border:1px solid #e2e8f0;border-radius:10px;">
    <div style="font-size:28px;margin-bottom:10px;">🌍</div>
    <h3 style="margin:0 0 6px;font-size:15px;">Global Scale</h3>
    <p style="font-size:13px;color:#64748b;line-height:1.6;">Deploys to edge servers in 35 regions worldwide.</p>
  </div>
</div>
`,
  stats: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#e2e8f0;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;text-align:center;margin:20px 0;">
  <div style="background:#fff;padding:24px;"><div style="font-size:2rem;font-weight:800;color:#0f172a;">12k+</div><div style="font-size:13px;color:#64748b;margin-top:4px;">Customers</div></div>
  <div style="background:#fff;padding:24px;"><div style="font-size:2rem;font-weight:800;color:#0f172a;">99.9%</div><div style="font-size:13px;color:#64748b;margin-top:4px;">Uptime</div></div>
  <div style="background:#fff;padding:24px;"><div style="font-size:2rem;font-weight:800;color:#0f172a;">4.9★</div><div style="font-size:13px;color:#64748b;margin-top:4px;">Rating</div></div>
</div>
`,
  team_card: `<div style="display:flex;gap:20px;flex-wrap:wrap;margin:16px 0;">
  <div style="text-align:center;padding:20px;border:1px solid #e2e8f0;border-radius:12px;width:160px;">
    <img src="https://picsum.photos/seed/t1/80/80" style="width:64px;height:64px;border-radius:50%;object-fit:cover;margin:0 auto 10px;display:block;" alt="">
    <strong style="font-size:14px;display:block;">Alex Kim</strong>
    <span style="font-size:12px;color:#64748b;">CEO &amp; Founder</span>
  </div>
  <div style="text-align:center;padding:20px;border:1px solid #e2e8f0;border-radius:12px;width:160px;">
    <img src="https://picsum.photos/seed/t2/80/80" style="width:64px;height:64px;border-radius:50%;object-fit:cover;margin:0 auto 10px;display:block;" alt="">
    <strong style="font-size:14px;display:block;">Maya Patel</strong>
    <span style="font-size:12px;color:#64748b;">Lead Designer</span>
  </div>
</div>
`,
  faq: `<div style="border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;margin:16px 0;">
  <details style="padding:16px;border-bottom:1px solid #e2e8f0;">
    <summary style="font-weight:600;cursor:pointer;font-size:14px;">How do I get started with the platform?</summary>
    <p style="margin:12px 0 0;font-size:13px;color:#475569;line-height:1.6;">Sign up for a free account, follow the onboarding flow, and you'll be up and running in under five minutes.</p>
  </details>
  <details style="padding:16px;border-bottom:1px solid #e2e8f0;">
    <summary style="font-weight:600;cursor:pointer;font-size:14px;">Is there a free trial available?</summary>
    <p style="margin:12px 0 0;font-size:13px;color:#475569;line-height:1.6;">Yes — all plans come with a 14-day free trial, no credit card required.</p>
  </details>
  <details style="padding:16px;">
    <summary style="font-weight:600;cursor:pointer;font-size:14px;">Can I cancel my subscription anytime?</summary>
    <p style="margin:12px 0 0;font-size:13px;color:#475569;line-height:1.6;">Absolutely. Cancel any time from your account settings with no penalties or hidden fees.</p>
  </details>
</div>
`,
  alert: `<div style="padding:14px 16px;border-radius:8px;border:1px solid #fde68a;background:#fffbeb;color:#92400e;font-size:14px;display:flex;align-items:flex-start;gap:10px;margin:12px 0;">
  <span style="font-size:18px;line-height:1;">⚠️</span>
  <div><strong>Heads up!</strong> This is an important notice that requires your attention before proceeding.</div>
</div>
`,
  modal_html: `<div style="position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:50;">
  <div style="background:#fff;border-radius:14px;padding:28px;max-width:420px;width:90%;box-shadow:0 20px 60px rgba(0,0,0,.2);">
    <h3 style="margin:0 0 10px;">Modal Title</h3>
    <p style="color:#475569;font-size:14px;line-height:1.6;margin-bottom:20px;">Explain the action or information the user needs to acknowledge here.</p>
    <div style="display:flex;justify-content:flex-end;gap:8px;">
      <button style="padding:8px 18px;border:1px solid #e2e8f0;border-radius:7px;background:#fff;cursor:pointer;font-size:13px;">Cancel</button>
      <button style="padding:8px 18px;border:none;border-radius:7px;background:#3bf4a3;color:#0f172a;font-weight:700;cursor:pointer;font-size:13px;">Confirm</button>
    </div>
  </div>
</div>
`,
  toast: `<div style="position:fixed;bottom:20px;right:20px;background:#0f172a;color:#fff;padding:12px 18px;border-radius:10px;font-size:13px;display:flex;align-items:center;gap:10px;box-shadow:0 4px 20px rgba(0,0,0,.3);border-left:3px solid #3bf4a3;">
  <span>✓</span> Changes saved successfully!
  <button style="background:none;border:none;color:#94a3b8;cursor:pointer;margin-left:8px;font-size:16px;">×</button>
</div>
`
};

// ── CSS SNIPPETS ──────────────────────────────────────────
export const CSS_SNIPPETS = {
  flex_center: `.flex-center {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n`,
  flex_between: `.flex-between {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n`,
  grid_auto: `.auto-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 1.5rem;\n}\n`,
  grid_sidebar: `.sidebar-layout {\n  display: grid;\n  grid-template-columns: 240px 1fr;\n  gap: 2rem;\n  align-items: start;\n}\n@media (max-width: 640px) {\n  .sidebar-layout { grid-template-columns: 1fr; }\n}\n`,
  stack: `.stack > * + * { margin-top: 1rem; }\n`,
  center_abs: `.center-abs {\n  position: absolute;\n  top: 50%; left: 50%;\n  transform: translate(-50%, -50%);\n}\n`,
  sticky_top: `.sticky-top {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n}\n`,
  full_bleed: `.full-bleed {\n  width: 100vw;\n  margin-left: calc(50% - 50vw);\n}\n`,
  type_scale: `:root {\n  --text-xs: 0.75rem;\n  --text-sm: 0.875rem;\n  --text-base: 1rem;\n  --text-lg: 1.125rem;\n  --text-xl: 1.25rem;\n  --text-2xl: 1.5rem;\n  --text-3xl: 1.875rem;\n  --text-4xl: 2.25rem;\n  --text-5xl: 3rem;\n}\n`,
  fluid_type: `h1 {\n  font-size: clamp(1.8rem, 5vw, 3.5rem);\n}\np {\n  font-size: clamp(0.95rem, 2vw, 1.1rem);\n}\n`,
  text_gradient: `.text-gradient {\n  background: linear-gradient(135deg, #3bf4a3, #06b6d4);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n`,
  text_truncate: `.truncate {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.truncate-2 {\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n`,
  text_balance: `h1, h2, h3 {\n  text-wrap: balance;\n}\np {\n  text-wrap: pretty;\n}\n`,
  dropcap: `p:first-of-type::first-letter {\n  float: left;\n  font-size: 3.5em;\n  line-height: 0.8;\n  margin: 4px 10px 0 0;\n  font-weight: 800;\n  color: #3bf4a3;\n}\n`,
  glass: `.glass {\n  background: rgba(255, 255, 255, 0.1);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  border-radius: 14px;\n}\n`,
  neon_glow: `.neon {\n  box-shadow:\n    0 0 5px  #3bf4a3,\n    0 0 20px #3bf4a3,\n    0 0 40px rgba(59, 244, 163, 0.4);\n}\n`,
  gradient_bg: `.gradient-bg {\n  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);\n}\n`,
  mesh_grad: `.mesh-bg {\n  background-color: #0f172a;\n  background-image:\n    radial-gradient(at 20% 50%, rgba(59, 244, 163, 0.15) 0px, transparent 50%),\n    radial-gradient(at 80% 20%, rgba(6, 182, 212, 0.12) 0px, transparent 50%),\n    radial-gradient(at 60% 80%, rgba(139, 92, 246, 0.1) 0px, transparent 50%);\n}\n`,
  box_shadow: `/* Layered shadow system */\n.shadow-sm  { box-shadow: 0 1px 3px rgba(0,0,0,.08); }\n.shadow-md  { box-shadow: 0 4px 12px rgba(0,0,0,.10); }\n.shadow-lg  { box-shadow: 0 8px 24px rgba(0,0,0,.12); }\n.shadow-xl  { box-shadow: 0 20px 50px rgba(0,0,0,.18); }\n`,
  border_grad: `.border-gradient {\n  border: 2px solid transparent;\n  background:\n    linear-gradient(white, white) padding-box,\n    linear-gradient(135deg, #3bf4a3, #06b6d4) border-box;\n  border-radius: 10px;\n}\n`,
  noise_texture: `.noise-bg {\n  position: relative;\n}\n.noise-bg::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");\n  pointer-events: none;\n  border-radius: inherit;\n}\n`,
  neumorphism: `.neumorphic {\n  background: #e8ecf1;\n  border-radius: 16px;\n  box-shadow:\n    6px 6px 12px #c5c9d0,\n    -6px -6px 12px #ffffff;\n}\n`,
  fade_in: `@keyframes fadeIn {\n  from { opacity: 0; transform: translateY(10px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n.fade-in {\n  animation: fadeIn 0.5s ease-out forwards;\n}\n`,
  slide_up: `@keyframes slideUp {\n  from { opacity: 0; transform: translateY(30px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n.slide-up {\n  animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n}\n`,
  pulse: `@keyframes pulse {\n  0%, 100% { transform: scale(1); }\n  50%       { transform: scale(1.04); }\n}\n.pulse { animation: pulse 2s ease-in-out infinite; }\n`,
  spin: `@keyframes spin {\n  from { transform: rotate(0deg); }\n  to   { transform: rotate(360deg); }\n}\n.spin { animation: spin 1s linear infinite; }\n`,
  shake: `@keyframes shake {\n  0%, 100% { transform: translateX(0); }\n  20%, 60% { transform: translateX(-5px); }\n  40%, 80% { transform: translateX(5px); }\n}\n.shake { animation: shake 0.5s ease-in-out; }\n`,
  bounce: `@keyframes bounce {\n  0%, 100% { transform: translateY(0); animation-timing-function: ease-in; }\n  50%       { transform: translateY(-16px); animation-timing-function: ease-out; }\n}\n.bounce { animation: bounce 0.8s infinite; }\n`,
  hover_lift: `.hover-lift {\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.hover-lift:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 12px 24px rgba(0,0,0,.12);\n}\n`,
  hover_glow: `.hover-glow {\n  transition: box-shadow 0.3s ease;\n}\n.hover-glow:hover {\n  box-shadow: 0 0 20px rgba(59, 244, 163, 0.5);\n}\n`,
  btn_style: `.btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 20px;\n  border-radius: 8px;\n  font-weight: 700;\n  font-size: 14px;\n  cursor: pointer;\n  border: none;\n  transition: all 0.2s ease;\n}\n.btn-primary {\n  background: #3bf4a3;\n  color: #0f172a;\n}\n.btn-primary:hover {\n  box-shadow: 0 0 20px rgba(59,244,163,0.4);\n  transform: translateY(-1px);\n}\n.btn-outline {\n  background: transparent;\n  color: #3bf4a3;\n  border: 1.5px solid #3bf4a3;\n}\n`,
  card_style: `.card {\n  background: #fff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 2px 8px rgba(0,0,0,.06);\n  transition: box-shadow 0.2s, transform 0.2s;\n}\n.card:hover {\n  box-shadow: 0 8px 24px rgba(0,0,0,.10);\n  transform: translateY(-2px);\n}\n`,
  input_style: `input, textarea, select {\n  width: 100%;\n  padding: 9px 12px;\n  border: 1px solid #e2e8f0;\n  border-radius: 7px;\n  font-size: 14px;\n  font-family: inherit;\n  outline: none;\n  transition: border-color 0.15s, box-shadow 0.15s;\n}\ninput:focus, textarea:focus, select:focus {\n  border-color: #3bf4a3;\n  box-shadow: 0 0 0 3px rgba(59,244,163,.15);\n}\n`,
  nav_style: `nav {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  background: rgba(255,255,255,0.9);\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid #e2e8f0;\n  padding: 12px 24px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\nnav a {\n  text-decoration: none;\n  color: #475569;\n  font-weight: 500;\n  transition: color 0.15s;\n}\nnav a:hover { color: #0f172a; }\n`,
  badge_style: `.badge {\n  display: inline-block;\n  padding: 2px 9px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.4px;\n  text-transform: uppercase;\n}\n.badge-green  { background: #ecfdf5; color: #059669; border: 1px solid #a7f3d0; }\n.badge-blue   { background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; }\n.badge-red    { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }\n.badge-amber  { background: #fffbeb; color: #b45309; border: 1px solid #fde68a; }\n`,
  tooltip: `.tooltip-wrap { position: relative; display: inline-block; }\n.tooltip-wrap::after {\n  content: attr(data-tip);\n  position: absolute;\n  bottom: calc(100% + 6px);\n  left: 50%;\n  transform: translateX(-50%);\n  background: #0f172a;\n  color: #fff;\n  font-size: 12px;\n  padding: 4px 10px;\n  border-radius: 6px;\n  white-space: nowrap;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.15s;\n}\n.tooltip-wrap:hover::after { opacity: 1; }\n`,
  progress: `.progress-track {\n  background: #e2e8f0;\n  border-radius: 99px;\n  height: 8px;\n  overflow: hidden;\n  margin: 8px 0;\n}\n.progress-bar {\n  height: 100%;\n  border-radius: 99px;\n  background: linear-gradient(90deg, #3bf4a3, #06b6d4);\n  transition: width 0.4s ease;\n}\n`,
  custom_scroll: `::-webkit-scrollbar { width: 7px; height: 7px; }\n::-webkit-scrollbar-track { background: transparent; }\n::-webkit-scrollbar-thumb {\n  background: #cbd5e1;\n  border-radius: 99px;\n}\n::-webkit-scrollbar-thumb:hover { background: #94a3b8; }\n`,
  css_vars: `:root {\n  /* Colors */\n  --color-bg:      #ffffff;\n  --color-surface: #f8fafc;\n  --color-border:  #e2e8f0;\n  --color-text:    #0f172a;\n  --color-muted:   #64748b;\n  --color-accent:  #3bf4a3;\n\n  /* Spacing */\n  --space-xs:  4px;\n  --space-sm:  8px;\n  --space-md:  16px;\n  --space-lg:  24px;\n  --space-xl:  40px;\n  --space-2xl: 64px;\n\n  /* Radius */\n  --r-sm: 4px;\n  --r-md: 8px;\n  --r-lg: 12px;\n  --r-xl: 20px;\n  --r-full: 999px;\n\n  /* Transitions */\n  --ease-fast: 0.15s ease;\n  --ease-mid:  0.3s ease;\n}\n`,
  dark_mode: `@media (prefers-color-scheme: dark) {\n  :root {\n    --color-bg:      #0f172a;\n    --color-surface: #1e293b;\n    --color-border:  #334155;\n    --color-text:    #f1f5f9;\n    --color-muted:   #94a3b8;\n  }\n  body {\n    background: var(--color-bg);\n    color: var(--color-text);\n  }\n}\n`,
  reset: `*, *::before, *::after { box-sizing: border-box; }\nbody { margin: 0; line-height: 1.5; -webkit-font-smoothing: antialiased; }\nimg, video { max-width: 100%; display: block; }\ninput, button, textarea, select { font: inherit; }\np, h1, h2, h3, h4, h5, h6 { overflow-wrap: break-word; }\n`,
  print: `@media print {\n  * { box-shadow: none !important; text-shadow: none !important; }\n  a[href]::after { content: ' (' attr(href) ')'; }\n  nav, aside, .no-print { display: none; }\n  body { font-size: 12pt; color: #000; background: #fff; }\n}\n`
};

// Groups and names for the Add panel.
export const HTML_GROUPS = [["Page Structure", [["navbar", "Navbar"], ["hero", "Hero / Banner"], ["section", "Section"], ["footer", "Footer"], ["grid2", "2-Col Grid"], ["grid3", "3-Col Grid"], ["card", "Card"], ["sidebar_layout", "Sidebar Layout"]]], ["Typography", [["h1", "H1"], ["h2", "H2"], ["h3", "H3"], ["para", "Paragraph"], ["lead", "Lead Text"], ["quote", "Blockquote"], ["code_block", "Code Block"], ["badge", "Badge / Tag"]]], ["Media & Assets", [["img", "Image"], ["figure", "Figure"], ["video", "Video"], ["audio", "Audio"], ["iframe_yt", "YouTube"], ["svg_icon", "SVG Icon"], ["bg_img", "BG Image Div"], ["avatar", "Avatar"]]], ["Navigation & Links", [["link", "Anchor Link"], ["btn_solid", "Solid Button"], ["btn_outline", "Outline Btn"], ["breadcrumb", "Breadcrumb"], ["tabs_html", "Tab Nav"], ["pagination", "Pagination"]]], ["Lists & Data", [["ul", "Bullet List"], ["ol", "Ordered List"], ["dl", "Def. List"], ["table", "Table"], ["table_full", "Full Table"], ["checklist", "Checklist"]]], ["Forms & Inputs", [["form_contact", "Contact Form"], ["form_login", "Login Form"], ["form_subscribe", "Subscribe Form"], ["input_text", "Text Input"], ["input_select", "Select Dropdown"], ["input_range", "Range Slider"], ["input_file", "File Upload"], ["input_toggle", "Toggle Switch"]]], ["Marketing Blocks", [["pricing", "Pricing Card"], ["testimonial", "Testimonial"], ["cta", "CTA Banner"], ["feature_row", "Feature Row"], ["stats", "Stats Block"], ["team_card", "Team Card"], ["faq", "FAQ Accordion"], ["alert", "Alert / Notice"], ["modal_html", "Modal Dialog"], ["toast", "Toast Notice"]]]];
export const CSS_GROUPS = [["Layout", [["flex_center", "Flex Center"], ["flex_between", "Flex Between"], ["grid_auto", "Auto Grid"], ["grid_sidebar", "Sidebar Grid"], ["stack", "Vertical Stack"], ["center_abs", "Abs. Center"], ["sticky_top", "Sticky Top"], ["full_bleed", "Full Bleed"]]], ["Typography", [["type_scale", "Type Scale"], ["fluid_type", "Fluid Type"], ["text_gradient", "Text Gradient"], ["text_truncate", "Truncate"], ["text_balance", "Text Balance"], ["dropcap", "Drop Cap"]]], ["Visual Effects", [["glass", "Glassmorphism"], ["neon_glow", "Neon Glow"], ["gradient_bg", "Gradient BG"], ["mesh_grad", "Mesh Gradient"], ["box_shadow", "Box Shadow"], ["border_grad", "Border Gradient"], ["noise_texture", "Noise Texture"], ["neumorphism", "Neumorphism"]]], ["Animations", [["fade_in", "Fade In"], ["slide_up", "Slide Up"], ["pulse", "Pulse"], ["spin", "Spin"], ["shake", "Shake"], ["bounce", "Bounce"], ["hover_lift", "Hover Lift"], ["hover_glow", "Hover Glow"]]], ["Components", [["btn_style", "Styled Button"], ["card_style", "Card Style"], ["input_style", "Input Style"], ["nav_style", "Nav Style"], ["badge_style", "Badge Style"], ["tooltip", "Tooltip"], ["progress", "Progress Bar"], ["custom_scroll", "Custom Scroll"]]], ["Themes & Tokens", [["css_vars", "CSS Custom Properties"], ["dark_mode", "Dark Mode Root"], ["reset", "Mini Reset"], ["print", "Print Styles"]]]];

# HTML Visual Studio

See, edit and learn HTML in the browser. Live at https://htmlv.srcsdesign.com.

- **Drop in a site.** Drag an HTML file or a whole folder onto the window. Styles, scripts, pictures and fonts load with it. Nothing is uploaded.
- **Edit visually.** Click anything in the preview to select it; double-click words to change them. Every visual change is a normal, undoable code edit.
- **Inspect.** Plain-English explanation of the selected element, with controls for its words, links, pictures, colours, spacing and attributes.
- **Check.** Finds broken tags, missing or misplaced files, accessibility and search problems, with one-click fixes for many.
- **Learn.** Eight short lessons that tick themselves off as you edit; hover any tag, attribute or CSS property in the code for an explanation.
- **Download** the page, a single self-contained file, or the whole project as a zip. Work autosaves in the browser (IndexedDB).

## Files

| Path | What it is |
| --- | --- |
| `index.html`, `app.css`, `app.js` | The app |
| `lib/parse.js` | Maps every element to its exact place in the source (powers click-to-edit) |
| `lib/agent.js` | Helper injected into the sandboxed preview; talks to the app with postMessage |
| `lib/checks.js` | Page checks |
| `lib/learn.js` | Tag, attribute and CSS explanations, and the lessons |
| `lib/templates.js`, `lib/snippets.js` | Starter projects and the Add panel's blocks |
| `vendor/cm.js` | CodeMirror 6 + fflate, bundled with esbuild (no CDN at runtime) |

Static site on GitHub Pages; no build step. The preview runs pages in a sandboxed iframe without access to the app.

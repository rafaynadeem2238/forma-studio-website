# FORMA STUDIO — fictional architecture studio website
HTML5 + CSS3 + vanilla JS only. No build step.

## Run
Open the folder in VS Code and start **Live Server** on `index.html`, or run `python3 -m http.server` and visit http://localhost:8000.
(Opening files via `file://` also works, except project-detail query strings in some browsers.)

## Structure
- `*.html` — six pages. Header and footer are injected by `assets/js/main.js` so they stay identical everywhere.
- `assets/css/style.css` — design tokens (`:root`), layout, components, responsive rules, reduced-motion.
- `assets/js/main.js` — project data (home, listing, detail), filters, menu, reveals, form validation.

## Notes
- All studio details, people and projects are fictional. The contact form sends nothing; it validates, then offers a `mailto:` link.
- All photography is stored locally in `assets/images/` as responsive WebP (`<name>-<width>.webp`). `IMGS` in main.js lists the available widths for each image; `U()`/`SS()` build the `src`/`srcset`. To swap a photo, re-export it at the same widths and names.
- `og-image.jpg` is the social card; for sharing, set its `og:image` to an absolute URL once the site is deployed.
- Project detail text lives in the `P` array in main.js; `project-detail.html?p=<slug>` renders any project.

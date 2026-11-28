# Plan: Banometru redesign → live site on Vercel

Design reference (canvas): https://claude.ai/artifact/KXBoRuASqprzZGDAmkvFeQ
Pages there: Acasă, Obiective, Echipa, Căutare.

## Open questions (answer before building)

- [x] **Bănuț URL**: https://banut-nine.vercel.app/ (nav pill and the "Deschide Bănuț" button, new tab).
- [ ] **Presentation file**: put the `.pptx` in `downloads/` and name it.
- [ ] **Team**: names, roles, photos (or keep placeholders for now).
- [ ] **Domain**: keep `*.vercel.app` or connect a custom domain.

## 1. Port the design into the static site

Stays plain HTML/CSS/JS: no framework, no build step.

- `css/style.css`: rewrite around tokens.
  - Colors: `--paper #FBF8EE`, `--ink #1B2540`, `--pen #2340B8`, `--red #C23A31`,
    `--highlight #FFE45C`, `--mint #A8E6CF`, `--pink #FFB6C8`.
  - Fonts: Bricolage Grotesque (everything), Caveat (one note per page only).
  - Shared pieces: pill nav, buttons (filled / outline), outlined card with hard shadow (`5px 5px 0 var(--ink)`),
    highlighter underline (`linear-gradient` on a `<span class="hl">`), eyebrow label.
- Delete what the redesign drops: grid paper, spiral binding, margin line, wobbly corners, `js/binding.js`.
- Rewrite `index.html`, `objective/index.html`, `team/index.html`, `404.html` to match the canvas.
  Keep the existing Romanian copy and relative links.
- Keep `js/menu.js` (hamburger on phones), restyled for the pill nav.

## 2. Doodles and the scroll cue

- Doodles are inline SVG with `aria-hidden="true"`: sparkle and coin stack (Acasă hero),
  "lei" banknote (Obiective hero), star after "Ce ne propunem", sparkle next to "noi!" (Echipa).
- Large doodles get `class="doodle-lg"` and are hidden under 720px so they never cover text.
- Scroll cue: pinned to the bottom center of the hero (`position: absolute`, takes no layout space, `pointer-events: none`).
  A 2px × 36px track with a 12px accent bar sliding down inside it, and a tiny 10px "Derulează" label under it.
  On Acasă and Obiective heroes. CSS animation only. It stays still under `prefers-reduced-motion`.
  Hide it once the user has scrolled (tiny JS: add a class on the first `scroll` event).

## 3. Bănuț link

- Mascot: the coin with a sprout, taken from the app design (https://claude.ai/artifact/9kJ62mPrG98NFRQhHknN8E, `Welcome.dc.html`).
  Keep its own colors (`#FFC93C` coin, `#5BD6A0` sprout, `#1D1A2F` outline). Save it as `img/banut.svg`.
- Nav: yellow pill "Bănuț ↗" with a small mascot head, on every page.
- Acasă: a mint "Bănuț" card before the presentation card with the full waving mascot, the motto
  ("Fii independent financiar de când ești licean."), a "Deschide Bănuț ↗" button and the "încearcă-l!" note.
- External link: `target="_blank" rel="noopener"`.

## 4. Search (client-side, no server)

- `search-index.json`: one entry per page, objective, the Banuț card and the presentation
  (`title`, `kind`, `url`, `text`). Written by hand; small enough to keep in sync.
- `js/search.js`:
  - Opens a `<dialog>` from the nav "Caută" button, `Ctrl/⌘ K` or `/`. Closes on `Esc`, on the × button or on a backdrop click.
  - Matches without diacritics and case (`normalize('NFD')`), so "inselaciuni" finds "înșelăciuni".
  - Empty input shows suggestion chips. No match shows the "hmm, nimic aici." state.
  - Results are links. `↑/↓` move between them, `Enter` opens one.
  - Accessibility: labelled input, `aria-live` result count, focus returns to the button on close.
- Without JS the "Caută" button is hidden (`.has-js` class already exists).

## 5. Vercel

The site is static, so Vercel serves the folder as-is (Framework preset: **Other**, no build command, output = root).

- Add `vercel.json`:
  ```json
  {
    "cleanUrls": true,
    "trailingSlash": true,
    "headers": [
      { "source": "/(css|js)/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=3600" }] }
    ]
  }
  ```
- `404.html` at the root is picked up automatically by Vercel.
- Add `.vercelignore` with `PLAN.md` and `.claude/` so they are not published.
- `.nojekyll` is only for GitHub Pages: keep it if Pages stays as a backup, otherwise delete it.
- Deploy: import the GitHub repo at vercel.com/new (every push to `main` deploys), or run `vercel` / `vercel --prod` from this folder.

## 6. Check before going live

- [ ] Every page at 375px, 768px and 1280px: nav wraps, doodles never cover text, no sideways scroll.
- [ ] Search: keyboard only, a screen-reader label, no-JS fallback.
- [ ] Contrast: navy on mint/yellow, blue on cream (all ≥ 4.5:1 for body text).
- [ ] All links work on the Vercel preview URL, including the 404 page and the `.pptx` download.

# PICU Companion (a PediaOS product) — project context

Paediatric intensive care drug-dose web app (weight-based doses, infusions, resus sheet,
reference tables, consultant review mode). Plain HTML/CSS/JS, no build step. Part of PediaOS
(sibling of Code Blue Companion, repo `drvigneshn/cbc`).

## Files
- `index.html` — app shell, CSS and JS (one IIFE).
- `drugs.js` — the dataset (`window.DRUGS`, `window.CATS`). Field reference is in its header comment.
- `about.html`, `disclaimer.html`, `privacy.html`, `terms.html` + shared `page.css` — text pages
  (modelled on the cbc repo's about/privacy/terms). Keep their footer links in sync.
- `sw.js` — service worker (offline). `manifest.webmanifest`, icons (`icon.svg` + PNGs).

## Design
Read `DESIGN.md` before UI changes (dose readout, colour meanings, 44px targets, one emphasis
device per element, copy rules).

## Data rules (important)
- The dataset is written independently from standard paediatric references. **Never copy text
  or tables from Frank Shann's "Drug Doses" or any other copyrighted handbook** into this repo.
- Every dose is unverified until a PICU consultant signs it off. Review mode exports a JSON of
  ✓/✎ marks per line (key = `drugId#d<index>` for doses, `drugId#i<index>` for infusions).
  Apply requested changes, then set `rev:'Dr X, YYYY-MM-DD'` on the drug to show it as reviewed.
  Changing a line's position changes its key: append new lines rather than reorder reviewed ones.
- Doses are for children > 1 month unless the line says otherwise. Always give `mx` (max single
  dose) where an adult maximum exists, and `c`/`cl` only when the strength is unambiguous.
- After editing data, run a sanity check: load `drugs.js` in node with `global.window={}` and
  validate units/ranges (see the commit history for the check script idea), and `node --check`
  the app script.
- The patient's weight is deliberately NOT persisted (safety: next patient). Keep it that way.

## Versioning — bump on every change, keep in sync
1. `index.html` header `<span class="vbadge">vX.Y.Z</span>`
2. `index.html` `var VERSION = 'vX.Y.Z';` and both `.ver-txt` spans (gate + footer)
3. `sw.js` `const CACHE = 'picu-vX.Y.Z';` (pushes the update to installed users)
Small change → patch; new feature → minor. The disclaimer gate re-shows once per version.
`sw.js` must only delete its own `picu-` caches.

## Deploying
- **Live at:** https://picu.pediaos.com (GitHub Pages from `main`, root).
- `CNAME` holds `picu.pediaos.com`; DNS is a CNAME at Hostinger (`picu` → `drvigneshn.github.io`).
  `.nojekyll` makes Pages serve files as-is.
- Commit and push to `main`. Always `git fetch` first; never clobber newer work.

## Attribution on commits
End commit messages with the Co-Authored-By line given by the session. Don't open PRs unless asked.

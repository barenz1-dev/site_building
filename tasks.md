# Tasks: "Build Your Website With an Agent" — Interactive Guide

Derived from `PRD-webapp-with-agents.md`. Work top to bottom, one task at a time, in small reviewable increments (per the PRD's own Step 6 / CLAUDE.md working style). Check items off as they land.

## 0. Open decisions (resolve before/while building — PRD Section 9)

- [x] **Layout pattern:** scrolling article (each step = a section) vs. clickable node "map" (like the existing prototype). Want clickable node "map"
- [x] **Outbound links:** does the page stay purely educational, or link out to real agent tools (Claude Code, Cursor, etc.) for the reader to try next? Educational
- [x] **Branding/constraints:** any school/course credit requirements, or a need for this to be embeddable in a report? No school/course credit requirements
- [x] **Copy sign-off:** confirm the Section 5 step copy is final, or gather edits before building the content into markup. Finalized — see PRD Section 5.

## 1. Project setup

- [x] Create `index.html`, `styles.css`, `script.js` at repo root; add `/assets/` for any self-hosted images/icons/fonts. (`/assets/` deferred until a real asset exists.)
- [x] Wire up `<link>`/`<script>` tags between the three files; confirm the page loads via `python3 -m http.server 8000` with no console errors.
- [x] Add base HTML boilerplate: `<!DOCTYPE html>`, `lang` attribute, `viewport` meta, `<title>`, favicon (optional). (Favicon deferred to Task 8.)

## 2. Content

- [x] Finalize the 8-step copy (title + core message per step) from PRD Section 5, incorporating any edits from Task 0.
- [x] Write supporting page chrome copy: page title/hero line, a one-sentence intro framing "process, not code," and a closing line/CTA for Step 8 (now "Iteration and Modifying"). See PRD "Page Chrome Copy".
- [x] ~~If outbound tool links are in scope (Task 0), draft the link list/labels (e.g., Claude Code, Cursor, Copilot) and where they appear on the page.~~ N/A — Task 0 resolved to educational-only, no outbound tool links.

## 3. Structure (semantic HTML)

- [x] Build semantic landmarks: `<header>`, `<main>`, one `<section>`/`<article>` per step (or per node group), `<footer>`. Used `<li class="step-item">` as the per-node group.
- [x] Mark up all 8 steps with heading levels that form a logical outline (e.g., page `<h1>`, step `<h2>`s). Each step's title is a static `<h2>` beside its node button.
- [x] If using the map layout: markup for the path/nodes as a list of buttons (not divs) so they're natively focusable; markup for the modal/dialog (using `<dialog>` or an ARIA-compliant custom dialog). Built one shared native `<dialog>`, populated per-step by JS in Task 5.
- [x] ~~If using the scroll layout...~~ N/A — map layout chosen.
- [x] Add a lightweight in-page nav or progress indicator (e.g., "Step 3 of 8"). Each node button has `aria-label="Step N of 8: <title>"`; dialog also has a "Step N of 8" kicker (populated by Task 5).

## 4. Visual design system (CSS)

- [x] Define design tokens: color palette (background, surface, text, one accent), one heading font + one body font, spacing scale, radius/shadow values. Dark indigo/blurple theme; Inter (headings) + system-ui (body).
- [x] Style global elements: typography scale (h1–h4, body, small/meta text), links, buttons.
- [x] Style the step nodes/sections per chosen layout (Task 0): node circles + connecting path for map layout. CSS Grid (4×2) with dashed connector lines between nodes — see PRD note in plan history for why this replaces the reference prototype's JS-computed curved path.
- [x] Style the modal/dialog (if map layout): backdrop, panel, title, body text, close action.
- [x] Pass a self-check against "distinct and intentional, not default Bootstrap look" (PRD Section 6) — defined palette, no default browser form/button chrome left unstyled. Verified visually via headless-browser screenshot; no console errors.

## 5. Interaction (JavaScript)

- [x] Implement progressive disclosure: click/tap reveals full step detail; collapsed state shows only title/number.
- [x] If map layout: click a node → open modal with that step's detail; click backdrop or close button → dismiss; clicking inside the dialog must not close it. Verified via headless-browser test (screenshot + DOM assertions).
- [x] Keyboard support: all interactive elements reachable via Tab; Enter/Space activates nodes/buttons; Escape closes the modal; focus moves into the modal on open and returns to the trigger node on close (focus trap while open). Native `<dialog>` handles focus-in/trap/Escape; `script.js` restores focus on `close`. Verified Escape + focus-restoration via headless-browser test.
- [x] ~~If scroll layout...~~ N/A — map layout chosen.

## 6. Accessibility pass

- [x] Verify color contrast for text, accent, and interactive states meets WCAG AA. Computed exact ratios for every color pairing on the page; found and fixed 2 failures (inline `<code>` text 3.72→5.45:1, node border 2.04→3.28:1).
- [x] Add ARIA roles/attributes as needed. Native `<dialog>` + `showModal()` implicitly provides `role="dialog"`/`aria-modal="true"` (verified via `:modal` pseudo-class match); `aria-labelledby` set in Task 3. `aria-current` N/A — no persistent "active step" state outside the transient modal.
- [x] Confirm all interactive elements have visible focus states (`:focus-visible`) and accessible names. Verified via screenshot + accessible-name checks. Also found and fixed a real bug: native `<dialog>` doesn't loop Tab back onto its own focusable elements when there's only one (focus was escaping to `<body>`) — added a focus-trap-wrap keydown handler in `script.js`.
- [x] Test full keyboard-only walkthrough of all 8 steps. Verified via headless-browser: Tab order 1→8, Enter and Space both activate nodes, Tab trapped inside open dialog, Escape closes + restores focus to the exact trigger button.

## 7. Responsive layout

- [x] Define mobile breakpoint(s); verify layout at common widths (~360px, ~768px, ~1024px+). Two tiers: ≤900px → 2-column grid, ≤600px → single-column stack. Verified via headless-browser screenshots at 1024/768/360.
- [x] Build the simpler stacked/linear fallback for narrow screens (PRD Section 6). Single-column stack at ≤600px, connector line hidden (not worth redrawing vertically).
- [x] Verify touch targets and that modals/dialogs fit small viewports without clipping. Nodes are 64×64px (well above the ~44px minimum). Found and fixed two real dialog bugs: no `max-height`/scroll (long steps could overflow the viewport) and the dialog opening pre-scrolled past the top (native focus-on-open dragged scroll position down) — both fixed in `styles.css`/`script.js` and verified with Step 7 (the longest step) on a 360×640 viewport.

## 8. Performance & polish

- [x] Confirm no external framework/build dependency crept in; page opens as static files with no bundler. Grepped for React/Vue/Svelte/Webpack/Vite/Parcel/`import`/`require`, checked for `package.json`/lockfiles — none found.
- [x] Keep JS dependency-free and lightweight; check total page weight is reasonable for a single static page. HTML+CSS+JS = ~17KB uncompressed. Found and fixed a real waste: the Google Fonts request loaded weights 600+700 but only 600 is ever used anywhere in `styles.css` (removed the dead `font-weight: 500` on `.step-node-title`, which was silently rendering at 600 via font-matching fallback, and the unused 700 request) — cut total page weight from 65KB to 41KB.
- [x] Add a favicon and social preview meta tags. New `assets/favicon.svg` (matches the step-node visual motif) + `og:title`/`og:description`/`og:type`/`twitter:card` meta tags reusing the finalized PRD chrome copy. Verified via headless browser: favicon loads (200), all meta tags present with correct content.

## 9. QA

- [x] Cross-browser check: current Chrome, Safari, Firefox, Edge. Actually exercised in Chromium, Firefox, and WebKit (Safari's engine) via headless browser — identical rendering, zero console errors in all three. Chrome/Edge covered by Chromium (same engine).
- [x] Validate the "5-minute walkthrough" success criterion. Measured: ~800 words total across hero/intro/all 8 steps in full/footer ≈ 4.0 min at 200 wpm — comfortably under 5 minutes even in the worst case of reading every step (most readers will skim and open fewer). Full 8-step click-through also run end-to-end with zero errors.
- [x] Re-read final copy against PRD Section 5 for fidelity. Programmatically diffed all 8 step titles + body text from the live page against PRD Section 5 — all match verbatim, no drift introduced by later tasks.
- [x] Run through CLAUDE.md's design/interaction/accessibility bar as a final checklist. Re-ran the Task 6 contrast audit (all 7 pairings still pass) and full keyboard walkthrough (still passes) as regressions after Tasks 7–8; re-ran Task 7's responsive breakpoint checks (still pass); confirmed no leftover scroll-based nav artifacts — map + modal is the only pattern in the codebase.

## 10. Deploy

- [x] Choose static host (GitHub Pages, Netlify, or Vercel static per PRD Section 7). GitHub Pages — a remote already exists on this repo. Added `.github/workflows/deploy.yml` (official Pages Actions workflow, stages only `index.html`/`styles.css`/`script.js`/`assets/` into `dist/`, verified locally that this produces exactly the files `index.html` references).
- [ ] Deploy and smoke-test the live URL on both desktop and mobile. **Blocked on you:** no `gh`/Netlify/Vercel CLI or credentials exist in this environment, so I can't flip GitHub Pages on myself. One-time step needed: repo **Settings → Pages → Source: GitHub Actions**. Once that's done and this branch reaches `main`, the workflow deploys automatically — tell me and I'll smoke-test the live URL on desktop and mobile.
- [x] Add the live link to the repo. Added `README.md` with the project description, 8-step list, and the expected Pages URL (flagged as pending the step above, not asserted as already live).

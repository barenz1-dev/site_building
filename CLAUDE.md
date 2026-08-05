# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project summary

This repo builds a single-page, static web experience that teaches beginners the *process* of building a website with an AI coding agent (not the code itself) — an 8-step methodology from defining an idea through shipping and iterating. Primary audience: undergraduates/beginners who've heard of tools like Claude Code, Cursor, or Copilot but haven't used one in a structured way. The page itself is meant to be a portfolio-quality demonstration of the methodology it teaches.

The project has no source files yet (`index.html`, `styles.css`, `script.js`) — it currently consists only of the spec and a reference prototype (see below).

## Repository contents

- `PRD-webapp-with-agents.md` — the product spec of record. Read this before making content or scope decisions; Section 5 has the 8-step copy, Section 6 the interaction/layout requirements, Section 7 the technical requirements.
- `How to Build a Webapp With Agents (standalone).html` — an exported snapshot from a prior prototyping tool (Claude's artifact "bundler" format: `__bundler_*` wrapper divs, a `manifest`/`template` script payload, a custom `x-dc`/`DCLogic` component runtime with `sc-for`/`sc-if`/`{{ }}` templating). **This is not the target stack and is not meant to be extended or built on top of** — it's reference material only, showing the "8 numbered nodes on a windy path, click to open a modal" interaction pattern. Its placeholder step copy is stale (superseded by PRD Section 5) — when implementing the real page, port the *interaction pattern* into plain HTML/CSS/JS from scratch, using the current PRD Section 5 copy.

## Stack constraints (non-negotiable unless the user says otherwise)

- Vanilla HTML5, CSS3, and JavaScript (ES6+) only. No React/Vue/Svelte, no bundlers, no npm build pipeline.
- No backend, database, user accounts, or saved progress.
- Single page — no routing, no CMS, no multi-page site.
- Target file structure when source files are added:
  ```
  /index.html
  /styles.css
  /script.js
  /assets/           (images, icons, fonts if self-hosted)
  ```
- Fonts/icons may come from a CDN, but no framework or build-step dependency may be introduced without the user explicitly asking.

## Preview / running the page

There is no build step. Either open the HTML file directly in a browser, or serve the directory with a lightweight static server:
```
python3 -m http.server 8000
```

## Content fidelity

The 8-step copy in PRD Section 5 is finalized — preserve it closely (light copyediting for length/flow is fine; don't change meaning, order, or the tools/artifacts it names). The steps, in order: Brainstorming Ideas → Agents → System Design → Building a Prototype → Prompting your Prototype → UI Design & Creating a PRD → Context Prompting and Skills → Iteration and Feedback.

Note this content is explicitly framed around Claude's tools (Claude Design, Claude Projects, Claude Code's `/init`) rather than being fully agent-agnostic — that's intentional (Step 2 acknowledges other agents can follow a similar process). Don't genericize it back out.

Steps 5, 6, and 7 each pair their text with reference screenshot(s) from `/assets/` (`step_5.png`, `step_6.1.png`/`step_6.2.png`, `step_7.png`), shown beside the text and click-to-enlarge via a lightbox. See PRD Section 5 for what each image shows.

## Design & interaction bar

- Must look intentional and distinct — not a default/templated look. Defined color palette, one heading font + one body font, consistent spacing.
- Progressive disclosure: show step titles/numbers up front, full explanation on click/tap or scroll-into-view — avoid a wall of text.
- Pick one navigation pattern (scrolling article *or* a clickable node "map" like the reference prototype) and stay consistent with it; don't mix both.
- Must be responsive: if using absolute-positioned nodes on a map layout, provide a simpler stacked layout on narrow viewports.
- Accessibility baseline: semantic landmarks, sufficient color contrast, and keyboard-operable navigation (any dialog/modal must be focusable and closeable via keyboard).

## Working style

Build and review in small increments — implement one section/interaction at a time rather than the whole page at once. This mirrors Step 6 of the page's own content, so the build process should model the methodology being taught.

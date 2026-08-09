# How to Build a Web App With Agents

A single-page, interactive guide that walks a first-time builder through the process of turning an idea into a real website with an AI coding agent — an 8-step methodology from picking an idea through iterating after launch. Built as vanilla HTML, CSS, and JavaScript — no frameworks, no build step.

**Live site:** https://barenz1-dev.github.io/web_how_to/ (goes live once GitHub Pages is enabled for this repo — see below)

## The 8 steps

1. Come up with an idea
2. Tools needed
3. Agents
4. Building a Prototype
5. Prompting your Prototype
6. UI Design & Creating a PRD
7. Building foundational documents
8. Iteration and Modifying

Full detail on each step lives in [`PRD-webapp-with-agents.md`](PRD-webapp-with-agents.md) (Section 5).

## Running locally

No build step — serve the directory with any static file server and open it in a browser:

```
python3 -m http.server 8000
```

## Deployment

Deployed via GitHub Actions (`.github/workflows/deploy.yml`) to GitHub Pages on every push to `main`. To activate it on this repo (one-time step): **Settings → Pages → Source: GitHub Actions**.

## Project docs

- [`PRD-webapp-with-agents.md`](PRD-webapp-with-agents.md) — product requirements and finalized copy.
- [`CLAUDE.md`](CLAUDE.md) — architecture and constraints for anyone (human or agent) working on this codebase.
- [`tasks.md`](tasks.md) — the implementation task list this project was built from, in order.
# web_how_to
# site_building

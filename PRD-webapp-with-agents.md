# PRD: "Build Your Website With an Agent" — Interactive Guide

## 1. Overview

**What it is:** A single-page, article-style website that walks a visitor through the process of building their own website, with special emphasis on how to choose and work with an AI coding agent throughout that process.

**Who it's for:** Undergraduate students (and other beginners) with an idea for a website but no prior experience directing an AI agent to build one. The reader has likely never written a spec, reviewed AI-generated code, or thought about "agent selection" as its own decision.

**One-paragraph pitch:** Most people who want to use an AI agent to build a website don't know where to start — they open a tool and start typing vague requests, then get frustrated with the result. This page is a short, visual, step-by-step companion that teaches the *process* (not the code) — from defining an idea to shipping and iterating — so a beginner walks away with a repeatable method for working with an agent, not just one working webpage.

**Format constraint:** Single HTML page. Vanilla HTML, CSS, and JavaScript only — no frameworks, build tools, or bundlers.

---

## 2. Goals

- Teach the 8-step methodology for building a website with an agent, in an order a first-timer can actually follow.
- Make the content interactive enough that it's more memorable than a static blog post, without requiring the reader to do anything technical.
- Ship something a small student team can build, test, and maintain using only HTML/CSS/JS (no backend, no dependencies to manage).
- Serve as a portfolio-quality artifact that demonstrates both the content (the methodology) and the execution (a clean, distinctive single-page site).

## 3. Non-Goals (out of scope for v1)

- No user accounts, saved progress, or backend/database of any kind.
- No actual code editor or live agent integration embedded in the page (the page *teaches about* agents; it doesn't *run* one).
- No multi-page site, routing, or CMS — everything lives in one HTML document.
- No mobile app; responsive web only.
- No analytics/tracking beyond (optionally) a single lightweight page-view counter, if desired later.

---

## 4. Target Audience & Use Case

- **Primary user:** A student or early-career builder who has a website idea and has heard of AI coding agents (e.g., Claude Code, Cursor, Copilot) but hasn't used one in a structured way.
- **Primary use case:** The user lands on the page (e.g., shared by a professor, in a README, or via social media), scrolls or clicks through the 8 steps, and leaves understanding *what to do before, during, and after* prompting an agent.
- **Context of use:** Likely read once, somewhat quickly, possibly on a phone. Should be skimmable but rewarding on a slower read too.

---

## 5. Content Outline — The 8 Steps

This is the core content spine of the page. Each step should get its own moment on the page (see Section 6 for interaction pattern), with a short title and an expanded explanation. This copy is finalized — preserve wording closely when building it into markup; light copyediting for length/flow is fine, but don't change the meaning, order, or the tools/artifacts it names.

**1. Brainstorming Ideas**
Think about something that might be of interest or helpful for yourself or others. When going through this process for the first time, you may want to start with something small. Some ideas may include:
- A to-do list tailored just for your needs and vibe
- A personal website to document your work
- An online planner or calendar

It's good to start curating your social media algorithms to be a place of inspiration. Following companies, people, and even aesthetics that you like is a great way to get ideas.

**2. Agents**
Now you should decide what assistant you might want to use for building your project. We are modeling this tutorial with Claude's $20/month subscription, but this process can be followed similarly with other agents as well. Claude's $20/month subscription helped us build roughly 2 websites a month working 4 days a week. Larger scale projects, such as a video game, may take a couple months to create. Think about how long your project may take when deciding on an assistant if you plan to purchase any subscriptions. Do some research and see what's a good fit for your needs.

**3. System Design**
Does this project need a database? Will it just be a static site that always acts the same, or does it need some backend processing? What could a good tech stack be? Now is a good time to utilize an agent for suggestions!

**4. Building a Prototype**
When building a web application, it is important to first layout a MVP (Minimum Viable Product), which represents the most basic version of your application that can be built and tested. It can be both overwhelming and exciting to imagine all of the possibilities. Starting with an MVP allows you to test your ideas and make changes to your design if needed without investing too much time. We have images of our MVP and added designs from Cell Archive as an example. Now is also good time to ask questions such as: How many screens might I need? Who are my target users? What are some alternative designs? This can be done on paper, Google Drawings, or wherever you prefer to physically lay out your ideas.

**5. Prompting your Prototype**
Once you have a good idea of how you want your web app to look, you can start creating a prompt for Claude to generate a UI in Claude Design (Step 6). This will likely be the longest, most tedious prompt in the entire project.
Tips for creating a prompt:
- Be clear and descriptive about what you want Claude to perform.
- Provide good examples for edge cases and how they will be used.
- Use XML tags to decipher differences between context, tasks, instructions, examples, and data.

*Reference image (`assets/step_5.png`), shown beside the text:* an example prompt written with XML tags — `<context>`, `<instructions>`, `<task>`.

**6. UI Design & Creating a PRD**
Now that you've written up a decent prompt, go to the claude.ai site. In the bottom left-hand corner of the screen there's a Design button — this is where your prompt will go. You can experiment with any tools provided until you get a look you like. Then, in the upper right-hand corner, download the standalone HTML file.
Now navigate to "Projects" on the Claude site and create a new project. You then need to prompt Claude to generate a PRD.md — to eventually use to create a CLAUDE.md for this project — also providing the standalone HTML file. The PRD is a Product Requirements Document that'll help outline the overall project for Claude. Be sure to download it as a markdown file.

*Reference images (`assets/step_6.1.png`, `assets/step_6.2.png`), shown beside the text:* the Claude Projects home screen for the project, and Claude generating a PRD.md from the prompt and uploaded HTML design.

**7. Context Prompting and Skills**
Once you have a design, it will be crucial to have markdown files that contain information about your project:
- `CLAUDE.md` stores information about the project's status, intended architecture, theming, explanations of different functions, and other constraints. (this is AGENTS.md for other agents than Claude)
- `activity.md` stores all of the steps your agent has taken editing the codebase.
- `tasks.md` stores all of the implementation tasks that it has planned out.
- `plan.md` is where the agent's planning mode stores its output — a general outline of a step to be implemented.
- `PRD.md` is the product requirements document, where the issue, target users, and scope are outlined.

*Creating the documents:* First, make sure your codebase has an integrated agent and has your PRD document and your HTML design. Create `CLAUDE.md` by using `/init` in the Claude Code popup. Once `CLAUDE.md` is created, you can prompt Claude to create a `tasks.md` with all the tasks required to make the app fully functioning. With this done, you can begin prompting to plan out the next task from `tasks.md`, making sure to review it before it implements.
An example prompt: *"Please read CLAUDE.md, PRD.md, and tasks.md to understand the project. Then, plan out implementation for the next available task and wait for my review."*

*Reference image (`assets/step_7.png`), shown beside the text:* VS Code showing the project's `CLAUDE.md`, `PRD`, and `tasks.md` files, with Claude Code's `/init` running in the integrated terminal.

**8. Iteration and Feedback**
After reviewing the plan, tell the agent to start implementation and repeat this process to build your project. As you continue to plan out the next task and implement, constantly push changes and test the functionality of new code before moving on. It's important to see the design and make changes earlier rather than later. Ideation is not a one-time process, and modifying the code between tasks is helpful for creating an app that fits your specific use case. It may also be helpful to get feedback on your project from peers or users. You may get new ideas or insights that can improve your app during the iteration process. A great time to ask for feedback is after you've built your MVP.
Further into app development, you will need to set API keys and environment variables in your web service and database. Claude will likely give you instructions for doing this in `plan.md`'s verification section. If not, ask where to look for the different keys or variables, and where to set them.

### Page Chrome Copy

Finalized supporting copy that frames the 8 steps (hero, background/purpose, closing line). No outbound CTA link — this page is educational-only (see Section 9).

**Page title / hero line (H1), upper-left of the header:**
> How to Build a Web App With Agents

**Background and Purpose**, upper-right of the header, alongside the title (superseded the original one-sentence "process not code" intro line, which sat under the H1 and has been removed):
> Background and Purpose: For an undergraduate research project, we worked with the St. Olaf Biology Department to build them Cell Archive, a file management web application for their research containing features such as graphs, raw data, image processing, groups, and more. The majority of our research was spent learning how to ethically and properly work with agents, which took extensive time to piece together information until we discovered the best process. This site is our way to help others learn and try this out themselves. "Cell Archive" links to https://evan3olds.github.io/stolipid/.

**Closing line** (pairs with Step 8, "Iteration and Feedback"):
> Continue to build on your project by adding new features, upgrading UI designs, and challenging yourself with new skills.

---

## 6. Interaction & Layout Requirements

- **Single page, scroll-based or click-based navigation** (team to decide): either (a) a vertical scrolling article where each step is its own section, or (b) a compact "map" view — similar to the existing prototype — where 8 numbered nodes sit along a path and clicking a node opens the detail in a modal/dialog. Either is acceptable; pick one and be consistent.
- **Progressive disclosure:** show step titles/numbers up front; full explanation appears on click/tap or scroll-into-view, so the page doesn't read as a wall of text.
- **Visual identity:** the page should feel distinct and intentional (not a default Bootstrap look) — a defined color palette, one heading font + one body font, consistent spacing. (See `frontend-design` guidance when implementing.)
- **Responsive:** must work on both desktop and mobile viewports. If using absolute-positioned nodes on a "map," provide a simpler stacked layout on narrow screens.
- **No external framework dependencies.** Fonts/icons may be self-hosted or loaded from a CDN; no React/Vue/build step.
- **Accessibility baseline:** semantic HTML landmarks, sufficient color contrast, keyboard-operable step navigation (buttons/dialogs must be focusable and closeable via keyboard).

---

## 7. Technical Requirements

- **Stack:** HTML5, CSS3, vanilla JavaScript (ES6+). No frameworks, no npm build pipeline required to run the site — it should open/work as static files.
- **File structure (proposed):**
  ```
  /index.html
  /styles.css
  /script.js
  /assets/           (images, icons, fonts if self-hosted)
  ```
- **Hosting:** static hosting (e.g., GitHub Pages, Netlify, Vercel static) — no server-side code needed.
- **Browser support:** current versions of Chrome, Safari, Firefox, Edge. No IE support required.
- **Performance:** page should load fast with no build step; keep JS lightweight (no heavy libraries) since the whole point is a snappy single page.

---

## 8. Success Criteria

- A visitor can go from landing on the page to understanding all 8 steps in under 5 minutes.
- The site works correctly, and looks intentional (not broken/unstyled), on both mobile and desktop.
- The team can point to this project as a demonstration of the very methodology it teaches — i.e., it was itself built using an agent, following these steps.
- Code stays plain HTML/CSS/JS throughout — no accidental framework creep.

---

## 9. Open Questions (resolve before/while building)

- Scroll-based article vs. clickable "map" layout — final decision?
- Is this purely educational content, or should it also link out to real agent tools (Claude Code, Cursor, etc.) for the reader to try next?
- Any school/course branding or constraints (e.g., must credit a class, must be embeddable in a report)?
- Any final content edits to the 8-step copy, or is the draft in Section 5 good to ship?

---

## 10. Notes for CLAUDE.md Derivation

When this PRD is turned into a `CLAUDE.md`, it should translate into instructions covering:
- **Stack lock-in:** explicitly instruct the agent to use only HTML/CSS/JS — no installing frameworks, bundlers, or package managers unless the team asks.
- **Single-file/simple-structure preference:** keep the file structure flat and static-hosting-friendly (see Section 7).
- **Content fidelity:** preserve the 8-step names and core messages in Section 5 unless the team explicitly asks to change them.
- **Design bar:** avoid generic/templated styling — should look designed, not default (tie to `frontend-design` conventions).
- **Working style:** build and review in small increments (this mirrors Step 6 of the PRD's own content — build the site the way the site teaches you to).

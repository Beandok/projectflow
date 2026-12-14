# ProjectFlow

**Work, in flow.** A lightweight project-delivery platform for implementation teams: evidence-based launch readiness, dependency-aware change analysis, executive decision briefs and foundational task/milestone management.

> **Status:** v2 portfolio demonstration, deployed on Vercel. The three sample projects (especially the four-clinic CareLink rollout) are **fully synthetic**. User data is browser-local, never sent to a backend. Source: [GitHub](https://github.com/Beandok/projectflow). Production: [ProjectFlow](https://projectflow-rose-eight.vercel.app).

## Explore the implementation case study

Open **CareLink · Four-Clinic Rollout**, then use the sidebar:

1. **Go-live readiness** — inspect eight mandatory clinical, technical and operational gates, linked evidence, named approvers, and live blockers.
2. **Change impact** — evaluate what a proposed Riverside referral-data fix or milestone delay does to downstream tasks, impacted owners and launch-date exposure. Save/approve/reject proposals without rewriting the baseline automatically.
3. **Executive briefing** — see an actual-data-driven governance brief and export it as Markdown or Print/PDF. Open decisions and unresolved change requests feed the report.

Read [`docs/12-carelink-demo-scenario.md`](docs/12-carelink-demo-scenario.md) for the 3-minute guided walkthrough and [`docs/11-delivery-management.md`](docs/11-delivery-management.md) for architectural assumptions.

## Features

- Active project dashboard with task completion, overdue and blocked metrics
- Create, edit, archive and restore projects
- Task CRUD with priority, due date, ownership, status and milestone associations
- Four-lane drag-and-drop Kanban: To Do, In Progress, Blocked, Completed
- Milestone completion ratios, stakeholder directory, risk and issue register
- Project-level status reporting with downloadable/copyable summary
- Mandatory go-live criteria with linked delivery tasks, evidence notes and sponsor sign-off states
- Transitive task dependencies, requirement and deadline change what-ifs, baseline/forecast comparison and change-control log
- Decision register and exportable Markdown/print-ready executive briefing from live records
- Browser-local persistent storage, JSON export/import, demo reset
- Responsive layout for mobile and desktop; keyboard-editable tasks
- Three seeded projects: Community Music Festival, Healthcare Software Implementation and **CareLink · Four-Clinic Rollout**

## Run locally

Requires **Node.js 20+**, no package installation or API keys.

```sh
npm run dev
```

Visit **http://localhost:4173**. To run checks and create a standalone `dist/` directory:

```sh
npm run build
```

## Deploy to Vercel

The separate [Beandok/projectflow](https://github.com/Beandok/projectflow) repository is already connected to Vercel. New `main` commits trigger production builds. For a fresh install, import the same repo with **Framework Preset: Other**, **Build Command: `npm run build`**, **Output Directory: `dist`**, and **Install Command: empty** (or leave default if Vercel accepts a zero-dependency project). No environment variables required. Deploy and verify the live public URL before describing it as deployed.

Alternatively, publish `dist/` on any static host. There is no backend and no server dependency in the deployed build.

## Screenshots

![Dashboard](assets/dashboard.png)

![Mobile layout](assets/mobile.png)

Headless Chromium smoke checks exercised create/edit flows and navigation using a local-only test harness. Current test suite covers delivery domain logic; a local Chromium interaction smoke test covers readiness evidence editing, dependency forecast, saving a change, and briefing export. Hosted smoke tests remain separate from unit tests.

## Architecture

- `index.html` – accessible entry point
- `src/app.js` – UI rendering, event handlers, forms, drag/drop, reporting
- `src/store.js` – data validation, persistence, versioned migration and selectors
- `src/implementation-demo.js` – fully synthetic, four-clinic rollout case study
- `src/delivery.js` – deterministic go-live, dependency, and briefing analysis
- `src/delivery-ui.js` – three delivery workflows and report export interface
- `src/data.js` – data definitions and fictional seeded demo
- `src/style.css` – responsive design system
- `tests/store.test.mjs` – unit tests run by Node's test runner
- `server.mjs` – local development HTTP server
- `scripts/build.mjs` – static production build
- `docs/` – project management artifact trail

Data is saved to `localStorage` under `projectflow:v1`; the stored object has eight collections: `projects`, `tasks`, `milestones`, `stakeholders`, `risks`, `readiness`, `changes`, and `decisions`. Child records have `projectId` references; tasks may also have `milestoneId`. Data is scoped to the current browser profile. JSON backups are user-managed.

## Limitations and security

- No authentication, multi-user access, cloud synchronization, notifications or hosted DB.
- Approval statuses are workflow states, not independently authenticated signatures. The change forecast is transparent calendar-day propagation, not resource-constrained critical-path prediction. Approved changes do not mutate the original baseline.
- Browser storage can be cleared; use **Settings → Export JSON backup**. Private data should not be entered on shared devices. JSON export is not encrypted.
- Demo stakeholder email addresses are fictional `example.org` addresses.
- UI templates escape user-entered text to prevent HTML injection. Input validation enforces required titles, email format and project date ordering.
- Drag-and-drop is optimized for mouse/trackpad; keyboard users can edit task statuses using the task form (Enter on a card).
- No claim of historical festival metrics, verified stakeholder interviews, production deployment or external user acceptance testing.
- Google Fonts are optional and may require network access; system font fallbacks work offline.

## Portfolio perspective

ProjectFlow demonstrates defining MVP scope, maintaining a project charter and PRD, prioritizing backlog items, coordinating delivery milestones, tracking risks, reporting status and documenting acceptance criteria. See `/docs` for genuine implementation decisions, test cases, and the fictional rollout narrative; technical authorship includes AI-assisted code generation.

## License

No license granted until the repository owner selects one.

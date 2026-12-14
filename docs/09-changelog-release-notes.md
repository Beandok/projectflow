# Release notes

## 2.0.0 · Delivery management case study

- Added Go-live readiness gate with evidence ownership, clinic/site scope, approval status, linked tasks and blocked-launch logic.
- Added transitive task dependencies and editable predecessor links; change-impact forecast of requirement and milestone changes, stakeholders, downstream milestones and target-date exposure.
- Added auditable *workflow status* for proposed changes, explicitly leaving baselines untouched.
- Added executive briefing with current task completions, milestones, risks/blockers, leadership decision queue and change-control decisions; Markdown/Print/PDF export.
- Seeded fully synthetic four-clinic healthcare software rollout with 16 tasks, 6 milestones, 8 gates, 10 stakeholder contacts and an issue/decision register.
- Added version 1 to 2 localStorage migration preserving existing work and additional tests.

# Change log and release notes

## v1.0.0 — 2026-11-16 — Local build

**Added:** Project dashboard, project CRUD/archiving, Kanban tasks, drag/drop, milestones, stakeholder directory, risk/issue register, project reporting, local persistence, JSON backups, seeded fictional projects and responsive UI.

**Verification:** Node syntax checks and 8 unit tests passed; production static bundle generated. Headless Chromium interaction smoke test passed with zero page errors using a local-only harness; public browser URL verification remains pending.

**Known limitations:** Single-device browser storage only; no auth/team synchronization; no public deployment verified; broader device/accessibility QA pending.

**Release status:** Prepared for deployment, **not** published or independently signed off.

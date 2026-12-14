# Testing plan and acceptance evidence

## Automated local verification

Run `npm run build` to perform JavaScript parse checks, Node unit tests and static bundle output. Test cases: sample schema, persistence across new store instances, task editing/status/deletion, progress arithmetic, overdue logic, import validation, import/export/reset, and simulated blocked storage.

**Recorded run (2026-11-16):** Syntax checks passed; 8 Node tests passed; static build generated `dist/`. This is test evidence, not an external QA sign-off.

## Headless browser interaction smoke test

**Recorded run (2026-11-16):** Headless Chromium executed the actual app logic via an inline, local-only test harness after the environment blocked navigation to local HTTP addresses. Verified render, project creation, task creation, task status editing, milestone creation, stakeholder creation, risk creation, reporting view, mobile menu behavior, and no JavaScript page errors. Screenshots captured under `assets/`. This does **not** verify the production network/deployment environment or cross-session browser persistence.

## Manual browser test checklist

- [ ] Create a project, refresh, verify persistence; edit, archive and restore (creation verified in Chromium; reload persistence verified by Node unit test)
- [ ] Create a task, change status by drag/drop and form, refresh, delete
- [ ] Create milestone, attach task, verify progress; delete milestone, verify unlinked task
- [ ] Create/edit/delete stakeholder and risk/issue
- [ ] Test all three severity/status choices and input errors
- [ ] Copy and download report; confirm blocked/overdue counts
- [ ] Export JSON, reset, import backup, verify restoration
- [ ] Test Chrome, Firefox, Safari and mobile layout (Chromium desktop/mobile viewport smoke test passed; other browsers pending)
- [ ] Confirm keyboard navigation and screen reader labels
- [ ] Deploy and verify public link on Vercel

Unchecked items are **not claimed as tested**. No user interviews or UAT participants are invented.


## Version 2 verification · 2026-12-14

- `npm run build`: JS syntax checks, 15 automated Node tests and static output generation completed successfully.
- Domain tests cover: sample-data integrity, go-live rejection/approval logic, transitive requirement and deadline impacts, unchanged baselines, invalid change requests, executive briefing content, legacy-storage migration and existing CRUD behavior.
- Headless Chromium local interaction test covered: default dashboard, eight readiness gates, evidence editor save, change form calculation, impact table, saving a proposal, live executive brief reflecting the saved change, Markdown download. **Zero page errors.** Screenshots in `assets/readiness.png`, `assets/change-impact.png`, and `assets/executive-brief.png`. Browser testing used a local inline harness because navigation to local HTTP hosts was restricted in the test environment.
- No claim of multi-browser, accessibility audit, full security test, production healthcare adoption or real clinical sign-off.

### Acceptance criteria

1. A readiness criterion is approved only with `status=Ready` and `approval=Approved`; unresolved critical issues and blocked tasks prevent a positive recommendation.
2. Change forecasts traverse downstream tasks without modifying the recorded baseline. Date offsets and assumptions are visible, and affected owners/launch exposure appear.
3. Executive export reflects current recorded data (including open change control) and contains a prominent synthetic-data disclaimer.
4. Existing demo projects, their tasks, CRUD flows, local backup and resets remain functional; legacy user data is preserved through a v1→v2 migration.

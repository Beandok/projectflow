# Delivery-management design · ProjectFlow v2

## Objectives and operating principles

The objective is not to predict delivery with artificial intelligence or award an arbitrary project-health score. It is to make the decisions a real implementation manager must prepare visible, attributable, and grounded in operational evidence.

**Go-live readiness** is an explicit stage gate. Each mandatory criterion has a workstream, site/scope, evidence owner, sign-off authority, linked tasks, evidence statement, evidence status and approval status. A gate counts as approved only when evidence status is `Ready` **and** approval is `Approved`. An outstanding critical-severity Issue or a Blocked task prevents a positive readiness recommendation even if every gate has been approved. A positive result means **ready for sponsor decision**, not automatic authority to launch.

**Change impact analysis** evaluates a requested change to a task requirement or a milestone date. Requirements use a selected task as the source and walk every downstream dependency transitively. Deadline changes select a milestone, collect its unfinished linked tasks, and then traverse dependencies. Completed tasks retain original dates. Each affected incomplete task is shown with its baseline and scenario dates. Owners are resolved against stakeholder names, and unmatched assignees are explicitly called out. The analysis identifies milestone touchpoints and affected tasks that fall after the project's current target date. The example uses a uniform whole-calendar-day adjustment; it does **not** automatically infer a new committed project delivery date, resource reallocation, parallel recovery, or constraint-based critical-path scheduling.

A proposal may be saved `Under Review`, then marked `Approved` or `Rejected`. Approval records the governance decision, **not** permission to silently overwrite milestone or task baselines. A manager must separately edit the approved tasks/milestones in the native project-management views. This makes change history visible and avoids hidden schedule mutation.

**Executive briefing** takes the current project's recorded state, never a prewritten story: complete tasks, linked milestone completion, live risks and blocked tasks, open leadership decisions, outstanding change-control requests, and evidence-backed launch posture. It can be downloaded as Markdown or printed/saved to PDF via the browser's print dialog. Planned dates are not represented as completion timestamps; there is no fictitious ROI, UAT-passed metric, or generated summary content.

## Workflow

1. Begin at **CareLink · Four-Clinic Rollout**. Inspect governance approvals and clinical/data/operations readiness gates.
2. Open **Change impact** and inspect the Riverside validation request. Preview a +3-day (or alternate) scenario against `Reconcile migrated care plans at Riverside` and see its downstream UAT, go/no-go and activation dependencies.
3. Save a new proposal, or approve/reject an existing proposal. The baseline schedule remains unchanged. If accepted, update actual task dates through the task board with proper coordination.
4. Open **Executive briefing**. Identify open decisions (including change control), major migration/UAT blockers and upcoming milestones. Export a Markdown brief or use **Print / PDF**.
5. Resolve a task or issue, update readiness evidence and explicit approval, and revisit the executive briefing to see updated figures and recommendations.

## Data model

- Existing `projects`, `tasks`, `milestones`, `stakeholders` and `risks` remain intact.
- `tasks[].dependsOn`: array of task IDs within the same project. Tasks now offer editable predecessor links.
- `readiness[]`: projectId, title, workstream, site, owner, approver, `taskIds[]`, evidence, `status`, `approval`.
- `changes[]`: projectId, title, type (`Requirement`/`Deadline`), anchorId, integer day impact, requestor, rationale, review status and creation timestamp.
- `decisions[]`: projectId, title, owner, needed-by date, recommendation, context and status.

New collections are included in browser-local JSON backup/export, import validation and demo reset. A v1 browser dataset is migrated in place to v2; for the original illustrative workspace a new CareLink scenario is added without modifying the existing two demo project records or user-edited project titles. Current data remains single-browser and single-user. No real patient/clinic records, protected health information, or production integrations are used.

## Known limits

There is no account authentication, collaborative editing, audit-trail provenance or evidence-file upload. Approval status is a modeled workflow decision, not a legally binding e-signature. The schedule what-if is deliberately a transparent, fixed day-offset forecast—not CPM, resource leveling or a Monte Carlo model. No financial or staffing claims are inferred. The baseline is unchanged by saving/approving a proposal. ProjectFlow is a portfolio demonstration and not healthcare deployment software.

# Synthetic demonstration · CareLink Four-Clinic Rollout

**All entities, people, emails, metrics and events below are entirely fictional and synthetic.** The demonstration is designed for portfolio exploration and includes no actual patient information.

## Program overview

*Client:* fictional CareLink ambulatory group. *Solution:* care coordination and referral management platform. *Footprint:* Northside, Riverside, Westbrook, Lakeshore. *Delivery approach:* pilot production Wave 1 for Northside and Riverside, with Westbrook and Lakeshore data rehearsal ahead of a later staged activation. *Sponsor:* Dr. Maya Chen. *Implementation manager:* Jordan Ellis. *Purpose:* replace manual referral handoffs and fragmented care-plan tracking with shared workflows while protecting clinical safety and service continuity.

The illustrative integrated delivery plan contains **16 tasks** across requirements, interfaces, data reconciliation, clinical UAT, training, rollback, governance and activation, with **6 milestones**. The stakeholder register identifies **10 participants** with clinical, operations, technical, education and clinic-site responsibilities. Dates are seeded relative to the date the demo is opened, so decision deadlines remain inspectable.

## Why the program is at risk

Riverside's legacy referral IDs fail reconciliation. This blocks Riverside UAT and drives the downstream clinical UAT exit, go/no-go pack and activation decision. Northside has a fictional 95.8% initial data match and 42 exceptions requiring review; Northside UAT is 27/32 test cases passed. These numbers are **sample evidence text** only, not independently measured product metrics or live system telemetry. Training coverage is short of the ≥90% site target; Riverside evening-shift floor-walker coverage is not assigned.

The readiness checklist has eight gates: signed workflow baseline, Northside high-risk record reconciliation, Riverside data reconciliation, pilot UAT exit, super-user coverage, hypercare staffing, SSO/rollback rehearsal and sponsor launch approval. Each has a named owner and approver, evidence status, sign-off state and traceability to tasks. At the start of the scenario only the baseline is fully approved.

## Three-minute guided walkthrough

**First minute: launch safety.** Select the CareLink project, open **Go-live readiness** and inspect the blocked Riverside data gate. Identify the critical migration issue, blocked tasks and decision authority. Open **Record evidence** to see how a manager would attach evidence statements, status, approvers and task relationships.

**Second minute: change control.** Open **Change impact**. Select the requirement `Reconcile migrated care plans at Riverside` and a **+3-day** impact. The preview traces affected unfinished tasks and shows baseline vs proposed schedule, whose approval is required, and whether any forecast exceeds the Wave 1 target. Save the request and inspect it in the change log. The baseline does not silently move.

**Third minute: executive communication.** Open **Executive briefing**. The document reports recorded completed tasks, upcoming milestones, high-impact issues and requested leadership decisions. It calls for a hold on authorization because of outstanding gates, and includes the pending change request. Export `.md` or use Print/PDF. Resolve an issue or update readiness evidence, then see the brief refresh based on current records.

## No fictional outcome claims

ProjectFlow does not claim this rollout actually happened, that a vendor delivered fixes, or that anyone signed clinical approvals beyond the **synthetic demonstration**. The program has not gone live. The purpose is to show analytical and delivery workflow competence, not claim healthcare implementation results.

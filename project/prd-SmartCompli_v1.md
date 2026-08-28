# SmartCompli V1 — Functional Specification

**Version:** 1.0
**Status:** Final Draft — Ready for Architecture & UX Handoff

> **Trace tags.** Bracketed tags like `[BR-65]` are stable internal requirement-trace identifiers, not citations — they let a reviewer confirm which underlying business requirement a given system behavior satisfies without renumbering as the spec evolves. They are self-contained; nothing in this document requires consulting an external source to understand a requirement's intent.

---

## Table of Contents

| § | Title |
|---|---|
| 1 | Product Overview & Strategic Positioning |
| 2 | Multi-Tenant Platform Architecture & Foundational Guarantees |
| 3 | Roles, Personas & RBAC Permission Model |
| 4 | Functional Modules — Reporter, Approver, Resolver, Compliance Officer, Buyer QA & External Auditor, Labor Grievance Channel |
| 5 | Cross-Cutting Behaviors |
| 6 | Data Architecture & Control Library Schema |
| 7 | Non-Functional Requirements |
| 8 | Reporting & Export Architecture |
| 9 | Trust, Portability & Data Continuity Guarantees |
| 10 | Go-to-Market Scope, Pilot Strategy & Release Waves |
| 11 | Risk Register & Open Dependencies |
| 12 | Appendices |

---

## 1. Product Overview & Strategic Positioning

### 1.1 Product Vision

SmartCompli is a multi-tenant **Compliance Capture Layer** for the Ready-Made Garments (RMG) sector: a system of continuous, structured evidence capture and verified corrective-action closure that sits underneath — and never competes with — the institutional systems of record (RSC, BGMEA, DIFE) and buyer audit programs that already govern RMG compliance. It replaces paper registers and disconnected spreadsheets with one canonical record of compliance evidence, mapped once and resolved into as many framework-specific views as a factory's audit and buyer relationships require.

### 1.2 Problem Statement

RMG factories manage life-and-safety-critical compliance obligations with paper registers and spreadsheets, producing four compounding failure modes: irrecoverable data loss (fire/flood/humidity/turnover), a false sense of control from ungoverned spreadsheets (no audit trail, no enforced workflow, silent version chaos), duplicated effort across overlapping frameworks (the same underlying fact re-written separately for Accord/RSC, BSCI, SMETA, SEDEX, Higg, DIFE, and BGMEA), and zero leadership visibility until a crisis forces it. The most corrosive of these — and the one the Corrective Action Plan (CAP) architecture in §4 exists to eliminate — is that a corrective action has historically been marked "closed" on the word of the same person who reported or performed the fix, with no independent verification. That single failure mode is why the same audit finding reappears audit after audit, and it is why no step in the four-step CAP flow defined in §4 may ever be collapsed, skipped, or self-certified.

### 1.3 Strategic Positioning: Compliance Capture Layer, Never System of Record

Every requirement in this specification is checked against one governing constraint: **SmartCompli captures and surfaces evidence; it never claims primary authority over a record an external system of record already owns.** Concretely:

- **FR-001 [BR-65, BR-67]** — No product surface, in-app copy, or exported artifact shall use the phrase "system of record" (or an equivalent authority claim) to describe SmartCompli's relationship to RSC, DIFE, BGMEA, or a buyer's own compliance system. *Acceptance criteria:* a copy-linting check runs against all customer-facing strings and PDF/CSV export templates before each release; any match on the disallowed phrase blocks release.
- **FR-002 [BR-66]** — Where a finding has already been submitted to an external system of record, SmartCompli shall store that system's confirmation reference as linked metadata on the corresponding internal record, and shall never render its own copy as the authoritative version of that external submission. *Acceptance criteria:* the record detail view displays the external reference (e.g., an RSC CAP ID) as a labeled, non-editable "External Reference" field, visually distinct from SmartCompli-native fields.
- **FR-003 [BR-92, BR-93]** — This positioning is made structurally real, not aspirational, by the Control Library architecture (§2.3): every piece of evidence is captured exactly once against one canonical control and resolved into framework-specific views at export time.

### 1.4 Business Objectives Traceability

Each functional module in §4 onward states, per requirement, which business objective(s) and KPI(s) it serves, so the traceability chain from objective through requirement to acceptance criteria is unbroken end to end.

### 1.5 V1 Scope Boundaries

**In scope for V1** (Wave 1.0 core plus Wave 1.1 enhancements — release sequencing detailed in §10):

- Four compliance domains: Structural, Fire, Electrical, Labor `[BR-01]`.
- Configurable checklist templates: generic Accord/RSC and BSCI/SMETA structural templates, statutory DIFE/BGMEA formats, and the amfori BSCI flagship mapping (§2.3) `[BR-02]`.
- The six-persona model and five strictly-enforced operational roles (§3).
- The uniform, four-step, role-separated CAP flow with no severity- or size-based exception (§4) `[BR-26–BR-31]`.
- Mobile-first, bilingual, offline-tolerant incident reporting including the optional voice/audio log (§4.1) `[BR-05–BR-15]`.
- Anti-rubber-stamp verification mechanics at CAP closure (§4.4) `[BR-38–BR-49]`.
- The Layered Safety Guarantee — existence-ping, manifest, urgent-escalation channel (§2.4) `[BR-76–BR-83]`.
- Tier-1 Day-1 data portability guarantees (§9) `[BR-84–BR-89]`.
- The Control Library architecture (§2.3) `[BR-92–BR-93]`.
- CAPA effectiveness follow-up, QR/NFC asset tagging, fire/evacuation-drill CAP linkage, and the sub-contracted production-unit registry (§5.6), sequenced into Wave 1.1.
- Buyer QA and External Auditor account types, built and fully tested in V1, with production activation for a real buyer pairing gated on the security review in §4.5.3.

**Out of scope for V1:** multi-factory/group rollup dashboards; multi-occupancy shared-building compliance; Buyer QA self-service onboarding/template configuration; ERP/HRMS/payroll integration; predictive risk scoring (the Mock Audit Readiness Score in §4.4.4 is a rules-based composite, never marketed as predictive); full-platform offline support beyond the Reporter and Resolver flows; automated regulatory filing; in-app e-learning; UI languages beyond Bangla and English; a custom framework builder; Sedex/SLCP interoperability; a direct RSC export/import path; third-party notarized hash/escrow of the event log; and three explicitly-rejected verification mechanisms — a minimum-dwell-time gate on Compliance Officer closure, a randomized spot-audit re-review, and cold-read/pairing rotation (§4.4.2).

### 1.6 Target Market

Initial commercial go-to-market targets small and mid-sized RMG factories and subcontractor/2nd-tier factories `[BR-70]`, via a near-zero-touch onboarding motion `[BR-71]`, a time-boxed pilot with a defined success metric `[BR-72]`, and at least two to three parallel pilot relationships rather than single-pilot dependency `[BR-73]`. This segment does not require a live Buyer QA pairing to derive value from Day 1 — the core CAP-flow and compliance-capture value stands independent of any buyer relationship, which is why Buyer QA's production-activation gate (§4.5.3) is decoupled from the core pilot launch (§10).

### 1.7 Guiding Design Principles

Three non-negotiable principles govern every requirement from §2 onward:

1. **Uniform Rigor, No Exceptions `[BR-23, BR-26, BR-27]`.** Every incident, at every severity, at every factory regardless of size, moves through the identical four-step CAP flow. No severity-based tiering of process rigor. No factory-size exception.
2. **Non-Blendable Roles `[BR-19–BR-21]`.** Exactly five operational roles (Reporter, Approver, Resolver, Compliance Officer, Buyer QA); one role per account; one role per session; enforced at the permission layer, not by UI convention.
3. **Domain-Expert Closure, Not Self-Certification `[BR-25, BR-29, BR-30]`.** A CAP can never be closed by the Resolver who fixed it or the Approver who triaged it — only by a Compliance Officer verifying evidence against the specific applicable standard, and never by an automated process regardless of severity.

---

## 2. Multi-Tenant Platform Architecture & Foundational Guarantees

### 2.1 Tenancy Model

**FR-101 [BR-14]** — The platform's data model, tenant-isolation boundary, and access-control layer shall be architected for multiple independent factory-group customers from Day 1, even though V1's customer-facing feature set is scoped to a single factory's day-to-day operations per tenant.

- Each **tenant** = one factory (V1) or one factory group (reserved for a future group-level rollup capability) — a `factory_group_id` foreign key exists on the tenant record from Day 1, unpopulated in V1.
- Every persisted record (incident, CAP, checklist entry, document, user account) carries a non-nullable `tenant_id`. A query-layer guard rejects, at the data-access layer, any read or write that does not carry a resolved `tenant_id` bound to the authenticated session — a defense-in-depth control independent of the application-layer RBAC check in §3, so a bug in one layer alone cannot cause cross-tenant leakage.
- *Edge case:* an account never holds active sessions across more than one tenant simultaneously in V1. Multi-tenant *account* access (e.g., a regional auditor covering several factories) is explicitly not built in V1.

### 2.2 Event-Sourced Data Layer

**FR-102 [BR-13]** — All compliance-record state changes shall be captured as immutable, timestamped, append-only events; current state is a derived projection of event history, never an in-place overwrite.

- No data-access path in the application exposes an `UPDATE`/`DELETE` operation against a compliance-record's historical fields; corrections are modeled as new compensating events (e.g., a "correction" event referencing the event it corrects), never as a mutation of the original.
- This is the substrate the exception-flagging principle (§5.5) and submission-hashing (§4.4.2) are both built on: an event's timestamp is what "back-dated" or "retroactive" is measured against.
- **Edge case — personal-data erasure requests versus an immutable log.** Where an applicable data-protection regulation grants an individual the right to erasure or rectification of their personal data, and that individual's account is named in the event log (as a Reporter, an Approver, a Resolver, or a Compliance Officer of record), the platform satisfies the request by **pseudonymizing the account's directly-identifying fields** (name, contact details, photo-derived identity where separable) on the account record itself, while the event log's structural content — the compliance action taken, its timestamp, its role, and its outcome — remains intact and queryable under a stable but no-longer-identifying account reference. Deleting the underlying event would break the certification-number traceability (§4.4.2) and the audit trail every buyer and auditor relies on; pseudonymizing the identity while preserving the compliance record is what keeps both obligations satisfied at once. This does not apply to Labor grievance records, which never carry filer identity to begin with (§4.6.1).

### 2.3 Control Library Architecture — "One Standard, Many Views"

**FR-103 [BR-92]** — The platform shall maintain a single canonical Control Library: one internal control definition per underlying compliance requirement, stored independently of any framework's document structure. Every framework-specific clause (a BSCI Performance Area item, an RSC CAP category, a DIFE checklist line, a buyer's audit question) maps to exactly one canonical control as a reference/pointer, never as a duplicated definition.

**FR-104 [BR-93]** — Every piece of evidence (photo, document, CAP record, inspection log entry) is stored exactly once and linked via a many-to-many join to every canonical control it satisfies; the export/reporting layer resolves and re-formats that one stored record per framework at render time. No evidence file or CAP record exists as more than one stored copy solely because it satisfies more than one framework.

**FR-105 — Flagship framework mapping.** The first framework fully mapped into the Control Library is the amfori BSCI (Business Social Compliance Initiative) methodology, satisfying the generic structural-template requirement of `[BR-02]`. Because BSCI is a shared, multi-buyer methodology rather than one buyer's proprietary checklist, this mapping does not by itself satisfy a separate, still-open requirement to map at least one specific buyer's own exact checklist — that mapping is completed once a pilot factory's buyer relationship is confirmed (§10.2), and is tracked as an open dependency (§11).

- **Legal constraint:** the amfori BSCI Code of Conduct and Performance Area structure are publicly published, but the detailed audit-protocol indicator text is amfori's proprietary content. The Control Library shall map to BSCI Performance Area **numbers and titles only** (structural references); it shall not reproduce amfori's copyrighted indicator/question text verbatim inside SmartCompli's UI or exports without confirmed redistribution rights. This gates the BSCI template's ship date, not the platform's launch.
- *Edge case — control retirement/versioning:* a framework periodically revises its checklist (e.g., a new BSCI Code of Conduct version). The canonical control a retired clause pointed to is never deleted (evidence history must remain queryable); the mapping table instead versions the framework-to-control pointer (§6.2), so historical exports remain reproducible against the framework version active at the time the evidence was captured.
- *Edge case — one-to-many control satisfaction:* a single canonical control may require more than one piece of evidence to be considered satisfied (e.g., both a fire-extinguisher inspection tag photo and a maintenance log entry). The Control Library records a satisfaction rule per control (a minimum evidence set), not just a link table (§6.2).

### 2.4 Offline-First & Layered Safety Guarantee Architecture

*This subsection specifies the platform-level mechanics backing the Reporter's and Resolver's offline behavior (§4.1, §4.3); it lives here because it is a cross-cutting platform contract, not one module's feature.*

**FR-106 [BR-76]** — The platform's safety claim is defined precisely as: every locally-created incident report either arrives at the server, or its absence is detected and escalated within a stated, tested window. An unqualified "zero lost reports" claim shall never appear in product copy or contracts.

**FR-201 [BR-77]** — Every locally-created report shall transmit a lightweight existence-ping (report ID, tenant ID, device ID, local timestamp) via a payload path decoupled from full-report sync, on the following triggers:
- Immediately upon local report creation, if connectivity is present at that instant.
- Immediately upon any OS-reported transition from offline→online while an unsent ping is pending.
- Immediately upon app foreground/resume, if an unsent ping is pending.
- On a steady-state heartbeat while connectivity remains continuously available, targeting a **60-minute** interval.

The 60-minute figure is the **maximum steady-state heartbeat while continuously connected**, not a delay gate — the immediate-fire triggers above ensure a device that reconnects after an outage proves its existence within seconds, not up to an hour later. The 60-minute target is additionally a best-effort request to the mobile OS's background scheduler rather than a guaranteed wall-clock interval: neither Android's Doze/App-Standby power management nor iOS's Background App Refresh guarantees an exact background wake time, and both may defer background work under battery-saver conditions. The periodic manifest sync (FR-202) is the backstop that absorbs this scheduling slack.

*Acceptance criteria:* a ping is a single small HTTP call (target payload < 1KB) that succeeds or fails independently of whether the full report payload (photo, audio) has finished uploading; ping success is tracked as a distinct sync-state flag from full-report sync success, both visible in the device's local sync-status store.

**FR-202 [BR-78]** — Independent of FR-201's ping path, each device shall periodically transmit a manifest of all currently-held pending report IDs, on its own code path, default interval **4 hours**, tenant-configurable. The manifest call and the ping call share no client-side network module state, so a fault in one (e.g., an exception in ping-handling code) cannot prevent the other from executing on schedule.

**FR-203 [BR-79]** — Any report the Reporter flags as urgent shall have an escalation path architecturally independent of the app's own sync mechanism (e.g., SMS-based). This path does not depend on the same network stack, server endpoint, or authentication session as the primary sync pipeline — a full outage of the primary API shall not also take down the urgent channel.

**FR-204 [BR-80]** — Detected sync gaps escalate on a graduated schedule: no escalation on a single missed heartbeat window (avoids false positives from ordinary OS-scheduler jitter); a **Tier-1 alert to the Approver** at **3 consecutive missed windows (~3 hours)**, since a sync gap concerns an incoming, not-yet-triaged report and is squarely the Approver's domain; escalation extends to the Factory Admin/Management/Monitor/Compliance Officer cohort at **24 hours of total silence** if the Approver has not acted. Where the cohort itself has not acted within a further configurable window, the alert additionally surfaces to SmartCompli's own customer-success channel for a manual check-in — a final-tier safety net so a genuinely silent device is never left unaddressed purely because every internal escalation tier missed it. All thresholds above are tenant-configurable platform settings, not hardcoded constants.

**FR-205 [BR-81]** — Each report generates a human-readable confirmation code, independently lookupable once the report has synced, via a lightweight status-check screen the Reporter can access without full report re-entry.

**FR-206 [BR-82]** — The business process (not a software feature) includes periodic silent-failure spot-check drills, in which the accountable escalation role physically verifies a sample of Reporter submissions against system records.

### 2.5 External Disclosure Boundary

*Architecture-level summary; full Buyer QA/External Auditor functional specification in §4.5.*

**FR-107 [BR-51]** — Buyer QA queries shall be served from a purpose-built, read-only escrowed replica containing only pre-approved fields for a specific tenant-buyer pairing, physically isolated from the operational multi-tenant database — a misconfiguration of the replica cannot expose data belonging to any other tenant or buyer relationship.

**FR-108 [BR-52]** — The escrowed-replica architecture and field-scoping engine shall be built and tested in V1. **Production activation of a live Buyer QA account against any real factory-buyer pairing is blocked** until the scoped security/data-sharing review (§4.5.3) has been completed and signed off. This gate does not block the core V1 pilot launch for factories with no active Buyer QA pairing.

### 2.6 Trust & Portability Guarantees

*Architecture-level summary; full detail in §9.*

**FR-109 [BR-84–BR-89]** — Self-serve full data export, an automatically-pushed shadow copy to factory-owned storage, an open versioned export schema, contractual data-continuity/change-of-control clauses, and an in-app Trust Dashboard are Day-1, non-negotiable platform capabilities co-equal with the CAP flow itself, not a post-launch add-on. All customer-facing language describing these is a **data-portability guarantee**, never a **data-safety guarantee** `[BR-91]`.

---

## 3. Roles, Personas & RBAC Permission Model

### 3.1 Six-Persona Model

**FR-301 [BR-18]** — The platform defines exactly six V1 user-facing personas. This count does not change regardless of any sub-role provisioning within a persona (see FR-303).

| # | Persona | Maps to Operational Role(s) | Module |
|---|---|---|---|
| 1 | Reporter *(incl. Internal Auditor)* | Reporter | §4.1 |
| 2 | Approver | Approver | §4.2 |
| 3 | Resolver | Resolver | §4.3 |
| 4 | Factory Admin / Management / Monitor / Compliance Officer | *(oversight cohort; Compliance Officer is an exclusive sub-role, FR-303)* | §4.4 |
| 5 | External / Third-Party Auditor *(incl. buyer/RSC/DIFE inspectors)* | *(read-only, no operational role)* | §4.5 |
| 6 | Buyer QA / Sourcing Representative | Buyer QA | §4.5 |

### 3.2 Five Enforced Operational Roles & the Non-Blendability Rule

**FR-302 [BR-19]** — Every user account shall be provisioned as exactly one of five operational role types: Reporter, Approver, Resolver, Compliance Officer, Buyer QA. No account shall be provisioned with, or capable of switching into, more than one.

**FR-303 [BR-20, BR-21, BR-25]** — No session shall permit acting in more than one role at a time, regardless of how many separate role-accounts one individual may hold. This is enforced at the permission layer: an action attempted outside a session's single assigned role is **rejected by the system**, not merely hidden by the UI. The Compliance Officer capability is an exclusive, separately-flagged permission within the Factory Admin/Management/Monitor/Compliance Officer persona — never automatically granted to a Factory Admin, Management, or Monitor account in that same persona; only an account explicitly designated Compliance Officer may perform a Step-4 verification/close action.

- *Acceptance criteria (mandatory pre-launch system test, run in CI on every deploy):* for every pair of roles `(A, B)` where `A ≠ B`, an authenticated session as role `A` attempting any endpoint/action gated to role `B` receives an authorization-layer rejection (HTTP 403 or equivalent), logged as a security event. A role-boundary regression here is the single highest-severity class of bug this product can ship, since it directly undermines the separation-of-duties model the entire CAP flow depends on.
- **Edge case — one individual, multiple accounts.** A real person may legitimately hold, e.g., both a Resolver account and (in a different factory or capacity) an Approver account. FR-302/303 constrain what a *single account* and *single session* may do — they do not prevent one human from having two separately-provisioned accounts. **FR-304 [BR-29]** closes the resulting gap: on any *given CAP*, the system shall reject a Compliance Officer verification action where the authenticated Compliance Officer account belongs to the same individual as the Resolver who submitted evidence or the Approver who triaged that specific CAP — a same-CAP conflict check, not a same-account check, closing the loophole where role-separation is technically satisfied by account type but defeated by one person holding two role-accounts and self-verifying their own work under the second. The cross-role identity key is **Employee ID**: every account, regardless of role, carries a mandatory `employee_id` field at provisioning time, and the conflict check matches on this field. At a factory that cannot issue reliable Employee IDs (informal labor arrangements, subcontracted staff without a formal HR record), the check degrades gracefully to a warning banner shown to the Compliance Officer at verification time ("no verified identity match available — confirm this is not your own submission") rather than a silent pass-through, with the degraded state itself logged as an audit event.

### 3.3 RBAC Permission Matrix

**FR-305 [BR-22]** — The system shall enforce the following capability matrix. `✓` = permitted, `–` = denied and rejected at the permission layer, `R` = read-only, `Scoped` = permitted only within a defined visibility boundary (detailed in the module section referenced).

| Capability | Reporter | Approver | Resolver | Compliance Officer | Factory Admin/Mgmt/Monitor (non-CO) | Buyer QA | Ext. Auditor |
|---|---|---|---|---|---|---|---|
| Submit incident/audit-finding report | ✓ (§4.1) | – | – | – | – | – | – |
| Attach photo / voice log to own report | ✓ | – | – | – | – | – | – |
| View own submitted reports | ✓ | – | – | – | – | – | – |
| Triage/assign a CAP (Step 2) | – | ✓ (§4.2) | – | – | – | – | – |
| Delegate own role authority (time-boxed) | – | ✓ (§3.4) | – | ✓ (§3.4) | – | – | – |
| Submit proof-of-fix / RCA / CAPA (Step 3) | – | – | ✓ (§4.3) | – | – | – | – |
| Tag materials used + cost on a CAP | – | – | ✓ | – | – | – | – |
| Verify evidence & Close/Reopen a CAP (Step 4) | – | – | – | ✓ (§4.4) | – | – | – |
| View aggregate dashboards (Mock Score, trends, overdue counts) | – | R (own queue only) | R (own tasks only) | R + ✓ (own queue) | R | Scoped R (§4.5) | – |
| View/receive tiered document-expiry alerts | – | – | – | R | ✓ | – | – |
| Export audit-ready reports (PDF/CSV) | – | – | – | R | ✓ | Scoped (§4.5) | Scoped, time-boxed (§4.5) |
| Access anonymous flag channel (flag a closed CAP) | ✓ | ✓ | ✓ | ✓ | R (receives flags) | – | R (receives escalated flags) |
| View/manage Labor grievance channel | *(files anonymously, no account link)* | Scoped — excluded if named party (§4.6) | – | Scoped — excluded if named party (§4.6) | Scoped — excluded if named party (§4.6) | – | Fallback recipient if full cohort named (§4.6) |
| Manage user accounts / role provisioning | – | – | – | – | ✓ | – | – |
| Configure tenant settings (SLA thresholds, ping cadence, score weights) | – | – | – | – | ✓ | – | – |

*Buyer QA and External Auditor rows are the compact view; full role-specific RBAC constraint tables for both are in §4.5.5.*

**FR-306** — Every row above is enforced server-side; the client application (mobile or web) reflects these constraints in its UI only as a convenience layer (hiding unavailable actions), never as the sole enforcement mechanism.

### 3.4 Delegation Mechanics

**FR-307 [BR-24]** — An Approver may delegate approval authority to another qualified Approver account for a defined, time-boxed period.

- Delegation is recorded as an explicit, auditable event capturing delegating account, receiving account, and effective window (start/end timestamp); the delegation **never creates a blended or shared account** — the receiving Approver acts entirely under their own account and audit identity, with the delegation event providing the "acting under delegated authority from X" annotation on any action taken during the window; the delegation automatically expires and reverts at the window's end with no manual reversal step.
- **Edge case — overlapping delegation chains.** If Approver A delegates to B, and B attempts to further delegate to C while already holding A's delegated authority, the system rejects the second delegation — delegation is single-hop only. An account may act under at most one active delegation grant at a time, and may not re-delegate authority it does not itself natively hold.
- **Edge case — delegation during an in-flight CAP.** A CAP triaged/assigned by the delegate (B, acting under A's delegated authority) during the window remains permanently attributed to B's own account in the audit trail, even after the delegation window expires and reverts — history is never rewritten retroactively.

**FR-308 [BR-34]** — A Compliance Officer may delegate Step-4 verification/closing authority to another qualified Compliance Officer account, mirroring FR-307's mechanics exactly. This gives a factory that can realistically staff only one qualified Compliance Officer account a working, auditable path to temporary coverage without ever creating a blended-role account and without stalling the CAP pipeline during a single Compliance Officer's planned absence (see §4.4.3's staffing precondition).

### 3.5 Session & Account Enforcement Rules

**FR-309** — A login session shall bind to exactly one account and, transitively, exactly one role for its full duration; a role change (e.g., an account's designation is administratively changed from Approver to Compliance Officer) shall force-terminate any active session for that account, requiring re-authentication under the new role — this prevents a stale session token from carrying forward permissions from a role the account no longer holds.

**FR-310** — Shared-device sessions (factory-issued devices used by multiple Reporters, §4.1) are explicitly distinguished from role-based account sessions: a shared device may host sequential single-report identity confirmations without each requiring a full account login, but this lightweight confirmation flow is available **only** to the Reporter role — it is never extended to Approver, Resolver, Compliance Officer, or Buyer QA actions, all of which require full authenticated login regardless of device type.

**FR-311 — Idle session timeout.** Sessions for Approver, Resolver, Compliance Officer, and Buyer QA roles automatically lock after a configurable idle period (default **15 minutes** of no interaction), requiring re-authentication to resume — these roles perform binding compliance actions, so an unattended logged-in device must not remain actionable indefinitely. Reporter shared-device sessions use a shorter effective exposure window by design: the per-report identity confirmation (§4.1.1) re-establishes attribution on every single report regardless of any broader session timeout.

### 3.6 Account Lifecycle & Offboarding

**FR-312** — When an account is deactivated (role change, employment termination, or factory offboarding), the system shall block deactivation until every CAP, delegation grant, and drill/registry ownership currently assigned to that account has been explicitly reassigned to another active, qualified account by the Factory Admin cohort — an account cannot be deactivated while it is the sole owner of in-flight compliance work, since that would silently orphan open CAPs with no accountable party.

- *Edge case:* where a Compliance Officer or Approver account is deactivated while an active delegation naming them as the **delegating** party is still in its effective window, the delegation is automatically terminated at deactivation (the receiving account's temporary authority ends immediately) rather than continuing to reference a now-inactive account.
- *Edge case:* a deactivated account's historical event-log entries (past CAP actions, past closures) are never deleted or reassigned — they remain permanently attributed to that account per the event-sourced model (§2.2), since rewriting history to hide a departed employee's actions would itself be the kind of silent normalization the platform is built to prevent.

---

## 4. Functional Modules

### 4.0 Shared Mechanics: The CAP State Machine

*Placed here once, rather than repeated per module, because all four core modules act on the same state machine.*

**FR-400 [BR-28]** — Every CAP is an instance of the following state machine, with each transition owned by exactly one role:

```
   [Reporter submits]
        │
        ▼
      OPEN ──────────────────────────────────────────┐
        │ Approver assigns (§4.2)                     │
        ▼                                              │
  IN PROGRESS                                          │
        │ Resolver submits evidence (§4.3)             │
        ▼                                              │
 PENDING VERIFICATION                                  │
        │ Compliance Officer verifies (§4.4)           │
        ├─── evidence accepted ──────────► CLOSED      │
        └─── evidence rejected ──────────► REOPENED ───┘
                                          (re-enters IN PROGRESS,
                                           routes to Resolver,
                                           never to Approver)
```

- The state field is derived (event-sourced, FR-102) from the transition history, never directly writable; each transition event is immutably stamped with the acting account, role, and timestamp.
- **Edge case [BR-28]:** a Reopened CAP routes back to the **Resolver**, never the Approver — the original triage/assignment was already correct; only the evidence was insufficient. A mandatory rejection-reason note (free text, non-empty) accompanies every Reopen transition and is visible to the Resolver on their task list.
- **Edge case — CAP created by non-Reporter sources.** The auto-generated fire-drill CAP and the recurrence-linked CAP (§5.6.1, §5.6.3) both enter this identical state machine at OPEN with no exemption `[BR-27]`; the state machine itself never branches on origin.

---

### 4.1 Reporter Module

**Persona:** Frontline floor staff filing incident reports on a shared or personal device. The Internal Auditor role maps onto this same account/role via a dedicated mode (§4.1.6), never a separate account type.

**Objectives served:** eliminating reactive, crisis-driven audit preparation; ensuring no safety-critical report is silently lost; increasing proactive floor-level reporting; full offline-sync recovery within 24 hours.

#### 4.1.1 Core Incident Reporting Flow

**FR-411 [BR-05]** — The Reporter interface shall be mobile-first, persistently bilingual (a single-tap Bangla/English toggle available on every screen, not buried in settings), and icon-first, with in-app photo capture as the primary evidence method and free-text as a secondary, optional layer.

- Every screen in the Reporter flow renders with icon+label pairing sufficient to be operable by a low-literacy user without reading the text label; the language toggle persists the user's last selection per-device, defaulting to Bangla on first launch.
- *Edge case — untranslated content:* where a checklist item, framework label, or system message has no Bangla translation yet available (e.g., a newly added framework clause), the UI falls back to English for that specific string with a small flag icon indicating a pending translation, rather than rendering a blank field or a raw translation key.

**FR-412 [BR-06]** — The reporting experience shall function equivalently on factory-issued shared devices and personal (BYOD) smartphones, with no feature gated to one device ownership type exclusively.

- *Edge case:* a BYOD device's app installation is tenant-scoped at login (the Reporter authenticates their factory/tenant context at first use) — a Reporter switching employers/factories must explicitly re-select tenant context; the app never silently submits a report against a stale tenant from a previous employer.

**FR-413 [BR-07]** — Every report filed from a **shared device** shall require a lightweight, few-second identity-confirmation step (PIN entry or photo/roster tap) attributing the report to the correct individual without a full account login.

- The confirmation step completes in a target of under 5 seconds of user interaction; failure to confirm identity (e.g., wrong PIN three times) blocks report submission on that device with a clear retry/escalation path (contact a supervisor), never silently submits under a default/unknown identity.
- *Edge case:* a BYOD device, being single-user by nature, skips this step only if the device itself is bound to one persistently-authenticated Reporter account — the confirmation requirement is a shared-device control, not a universal per-report control.
- *Edge case — forgotten PIN:* a Reporter who cannot recall their shared-device PIN is never permanently locked out. The Factory Admin cohort can reset an individual roster entry's PIN from the account-management screen, which invalidates the old PIN immediately and requires the Reporter to set a new one on their next identity confirmation.

**FR-414 [BR-09]** — Every submitted report shall route automatically to the Approver responsible for triage upon successful submission (or upon successful sync, if submitted offline — see §4.1.2).

- *Edge case — no Approver provisioned.* If a tenant has zero active Approver accounts, the report still enters OPEN state and is queued; the system surfaces a tenant-configuration alert to the Factory Admin cohort ("N reports awaiting an Approver — no active Approver account exists") rather than silently holding the report with no visible signal to anyone.

#### 4.1.2 Offline Capture & Sync

**FR-415 [BR-08]** — An incident report (including its photo) shall be captured and queued locally on-device the instant it is submitted while offline, with a persistent "pending sync" indicator visible on the report until sync completes, and automatic background sync on reconnect.

- The "pending sync" indicator is visible both on the individual report's detail view and as an aggregate badge/count on the Reporter's home screen; the indicator only clears once **full-payload sync** succeeds, distinct from the lightweight existence-ping (FR-201) which may succeed independently and earlier.
- *Edge case — device storage exhaustion while queued.* If local storage fills before a queued report's photo/audio can be persisted, submission fails loudly and immediately (a blocking error: "not enough storage — free up space and retry") — the app never silently drops the report or accepts it into a queue it cannot actually hold.
- *Edge case — app uninstall/reinstall with pending reports.* A queued-but-unsynced report is lost if the app is uninstalled before its first ping fires — a known residual gap the existence-ping/manifest architecture (§2.4) cannot cover for a device removed before it ever communicates. Tracked as an open risk (§11), not silently absorbed as solved.

**FR-416 [BR-15]** — The Reporter may attach one voice/audio recording of a fixed, selectable duration (10, 15, or 30 seconds) to an incident report as supplementary evidence alongside the required photo. The recording is captured within the SmartCompli app itself; no upload path from the device's gallery or file system exists, consistent with the in-app-capture-only principle (FR-443).

- The three duration options are presented as explicit choices before recording starts, not an open-ended record-until-stopped control, to keep payload size bounded and predictable for the offline queue.
- *Edge case:* the voice log is optional and its absence never blocks report submission — the required evidence is the photo; voice is supplementary.

#### 4.1.3 Compliance Registers & Checklists

**FR-417 [BR-01, BR-02]** — The Reporter (and, per §4.1.6, the Internal Auditor mode) creates entries against four digital compliance domains — Structural, Fire, Electrical, Labor — using the hybrid configurable checklist templates: generic Accord/RSC and BSCI/SMETA structural templates, statutory DIFE/BGMEA formats, and the BSCI flagship mapping (§2.3).

**FR-418 [BR-04]** — Scheduled and ad-hoc inspection logging records timestamp and inspector identity on every entry, whether the entry originates from the ad-hoc floor-incident flow or the Internal Audit Mode.

#### 4.1.4 Cross-Framework Tagging

**FR-419 [BR-03]** — A single finding or CAP may be tagged, at creation or triage, as satisfying more than one applicable framework at once; this tag drives the Control Library's many-to-many mapping (§2.3) so the finding is captured once and surfaced in every relevant export.

#### 4.1.5 Attachments & Evidence

**FR-420 [BR-12]** — Photos, voice/audio logs, certificates, and inspection documents may be attached to a specific compliance record, subject to the in-app-capture-only constraint (FR-443) for photo/audio evidence specifically — document/certificate attachment (e.g., a scanned license) is not subject to the same in-app-camera-only restriction, since it commonly originates from a third-party issuer, not the Reporter's own observation.

#### 4.1.6 Internal Audit Mode

**FR-421 [BR-96]** — The Reporter interface provides a Dedicated Internal Audit Mode/Section, structurally and visually distinct from the default ad-hoc incident-reporting flow, for scheduled, checklist-based internal-audit findings.

- Reuses the existing configurable checklist templates (FR-417) and scheduled-inspection logging (FR-418) rather than a parallel checklist system.
- Every finding created within this mode is tagged `source: internal_audit`, distinct from `source: ad_hoc`, at the data layer — this tag is what allows the Mock Audit Readiness Score (§4.4.4) and Buyer QA reporting (§4.5) to distinguish "found by our own audit program" from "found by a worker on the floor," a distinction BSCI/SMETA/Higg audits weight favorably.
- A finding created in Internal Audit Mode enters the identical four-step CAP flow (§4.0) with no exemption, shortcut, or reduced rigor — there is no code path by which this mode's findings skip Approver triage or Compliance Officer closure.
- *Edge case:* an Internal Auditor operating in this mode remains structurally incapable of triaging, assigning, verifying, or closing any CAP, including ones they themselves created — the Reporter role's permission boundary (§3.3) applies identically regardless of which mode within the Reporter app produced the finding.

#### 4.1.7 Reporter RBAC Constraints

| Constraint | Enforcement |
|---|---|
| Cannot view another Reporter's submitted reports | Query scoped to `submitted_by = current_account_id` at the data-access layer, not just hidden in UI |
| Cannot triage, assign, resolve, verify, or close any CAP | Rejected at permission layer (FR-303) regardless of UI state |
| Cannot edit a report after submission (event-sourced) | Corrections modeled as a new "addendum" event linked to the original, never an overwrite (FR-102) |
| Cannot access Approver/Resolver/Compliance Officer queues or dashboards | Route-level guard denies navigation; direct API calls to those endpoints return 403 |
| BYOD identity-confirmation exemption is deliberate, not exploitable | Exemption applies only when the device is persistently bound to one authenticated account (FR-413) — a shared BYOD-registered device does not qualify |

---

### 4.2 Approver Module

**Persona:** The sole checkpoint after a report or finding is submitted; validates the issue and assigns it to a Resolver (Step 2). Logs in exclusively as Approver, never blended with any other role; has no verification or closing authority at Step 4 under any circumstance.

**Objectives served:** making "closed" mean the same thing for every incident regardless of severity; SLA transparency at the point of triage; countering assignment-stage complacency.

#### 4.2.1 Triage & Assignment Queue

**FR-431 [BR-26 Step 2, BR-33]** — The Approver's operational queue displays every OPEN CAP awaiting triage, with a live, per-CAP SLA countdown computed from the deadline mandated by the applicable framework, buyer, or statutory requirement, dynamically recalculated as time elapses; the queue is re-prioritized so the CAP closest to breach surfaces first.

Where no framework/buyer/statutory SLA is explicitly configured for a given finding category, the system falls back to the following tenant-configurable default:

| Severity | Default Triage SLA (Approver, Step 1→2) | Default Resolution SLA (Resolver, Step 2→3) |
|---|---|---|
| Critical | 24 hours | 7 days |
| High | 48 hours | 14 days |
| Medium | 5 days | 30 days |
| Low | 10 days | 60 days |

This table is a tenant-configurable default, superseded per-finding wherever a specific buyer, framework, or statutory deadline is configured against that finding's category.

- *Edge case — deadline already in the past on arrival.* An offline-queued report (§2.4) may not sync until well after its SLA clock notionally started, since the clock runs from the incident's true effective time, not its sync time. Where the computed deadline is already in the past the instant the CAP first appears in the Approver's queue, the countdown never renders as a negative or nonsensical value — the item displays immediately as **"Overdue"** with the actual elapsed-overdue duration shown, and is pinned to the top of the breach-priority sort alongside any other already-breached item.

**FR-432 [BR-09, BR-26]** — Assigning a CAP to a Resolver transitions its state OPEN → IN PROGRESS (§4.0) and requires selecting a specific Resolver account; assignment to a role/queue in the abstract (not a named account) is not permitted — every CAP has exactly one accountable Resolver at any given time.

- *Edge case — concurrent-assignment race.* Where two Approvers (or an Approver and their active delegate) view the same OPEN CAP simultaneously and both attempt to assign it, the system accepts the first assignment to reach the server and returns an immediate "already assigned to [Resolver], by [Approver]" notice to the second — the CAP is never double-assigned or silently overwritten to reflect only the last write.

**FR-433 [BR-44]** — Where a tenant defines incident-category qualifications (e.g., an electrical finding requiring an electrician-qualified Resolver and a safety-qualified Approver), the system restricts assignment to accounts holding the matching qualification tag. This routing varies by category and available qualified personnel, never by severity.

**FR-434 [BR-45]** — Where more than one qualified Approver exists for a category, the finding may be self-assigned by whichever qualified Approver picks it up first from a shared qualified pool, provided the result remains a single-Approver assignment per CAP (never a shared/co-assignment, consistent with FR-432 and its race-condition handling).

**FR-435 — Duplicate-finding detection hint.** Where two open findings share the same asset tag (§5.6.2) or the same structured location and compliance domain, created within a short configurable window (default 24 hours) of each other, the Approver's queue surfaces a non-blocking "possible duplicate of [finding ID]" hint alongside the newer finding. The Approver retains full discretion to triage both as genuinely separate issues — the hint is advisory, never an automatic merge or rejection, since two independent floor workers spotting the same hazard is itself a useful corroboration signal, not necessarily noise.

#### 4.2.2 Delegation

**FR-436 [BR-24]** — See §3.4 for full delegation mechanics; the Approver-side UI surface is a "Delegate my queue" action requiring selection of a qualified receiving Approver and an explicit start/end window, with the currently-active delegation (if any) always visible at the top of the Approver's own queue view.

#### 4.2.3 Sync-Gap Escalation Receiving

**FR-437 [BR-80]** — The Approver is the primary recipient of Tier-1 sync-gap escalation alerts (FR-204). This alert type is visually distinguishable in the Approver's queue from an ordinary overdue-CAP reminder, since a sync-gap alert may represent a report that has not yet even reached the queue, not an already-visible item running late.

#### 4.2.4 Performance Evaluation Constraint

**FR-438 [BR-37]** — Approver performance is evaluated on triage/assignment-integrity metrics (rate of later-discovered mis-triage, caught at Step 4 or via the anonymous flag channel), never on assignment throughput. No dashboard, report, or export surfaces a "CAPs triaged per week/day" style metric attributed to an individual Approver.

#### 4.2.5 Approver RBAC Constraints

| Constraint | Enforcement |
|---|---|
| Cannot verify evidence or close/reopen any CAP (Step 4) | Rejected at permission layer (FR-303) even for CAPs the Approver personally triaged |
| Cannot submit proof-of-fix on behalf of a Resolver | Rejected at permission layer; Approver has no write access to Step 3 fields |
| Cannot view a Labor grievance case naming them as party/accused | Structural exclusion (§4.6) — record is absent from queue, dashboard, exports, and search, not merely masked |
| Cannot see own "CAPs triaged" throughput as a promoted metric | UI/report layer omits this metric class entirely for Approver-role dashboards (FR-438) |

---

### 4.3 Resolver Module

**Persona:** Performs the physical/procedural remediation, documents Root Cause Analysis and CAPA taken, submits proof including tagged materials/cost. Logs in exclusively as Resolver; cannot verify or close their own CAP under any circumstance.

**Objectives served:** faster, better-documented resolution; a documented root cause as the basis for real verification; reducing repeat findings.

#### 4.3.1 Task List & Assigned Work

**FR-441 [BR-26 Step 3]** — The Resolver's task list displays every CAP currently assigned to their account in IN PROGRESS or REOPENED state, ordered by the resolution-SLA countdown.

- *Edge case — Reopened CAP re-entry:* a Reopened CAP appears in the Resolver's task list with the Compliance Officer's mandatory rejection-reason note prominently displayed, distinguished visually from a first-time assignment, so the Resolver does not need to hunt for why it came back.

#### 4.3.2 Proof-of-Fix Submission

**FR-442 [BR-26 Step 3, BR-38]** — The Resolver submits a same-angle "after" photo alongside the original incident photo; the system renders a visual before/after comparison for the Compliance Officer's Step-4 review. The "after" photo capture UI overlays a translucent ghost of the original "before" photo as a framing guide, to maximize genuine same-angle comparability.

**FR-443 [BR-39]** — All proof-of-fix photos are captured within the SmartCompli app itself; no gallery-upload path exists. Each photo embeds GPS, timestamp, and device-attestation metadata.

- *Edge case — GPS unavailable indoors.* Where GPS signal is unavailable or degraded (common on factory floors with heavy structural shielding), the system captures best-available location data (last-known GPS fix with an accuracy/staleness flag, or Wi-Fi/cell-tower approximate location where available) rather than blocking submission entirely — a missing precise GPS fix is recorded as a flagged data-quality gap on the record, never silently backfilled with a fabricated coordinate.

**FR-444 [BR-36]** — Every proof-of-fix submission includes a structured Root Cause Analysis field (a free-text root-cause narrative, stored alongside a reserved-but-unused `taxonomy_tags` array so a guided taxonomy such as 5-Whys can be layered on in a future release without a schema migration) and a description of the CAPA executed, distinct from and in addition to the materials/cost tagging of FR-445. Both fields are mandatory and non-empty before submission is permitted — the Compliance Officer's Step-4 verification depends on having an actual root cause and corrective action to check against a standard, not merely a photo.

**FR-445 [BR-32]** — On every proof-of-fix submission, the Resolver may tag materials/items used and their cost, from a factory-configurable catalogue or free-text entry, captured as structured data on the CAP's event record. This is explicitly not an inventory or procurement system — no stock-level deduction, no procurement workflow triggered.

**FR-446 [BR-41]** — Every proof-of-fix submission (including RCA/CAPA text) is hashed and timestamped into the append-only event log at the moment of submission, independent of and prior to the Compliance Officer's review — the hash is computed from the submission as the Resolver made it, so a later dispute can verify what was actually submitted versus what the Compliance Officer saw.

#### 4.3.3 Resolver RBAC Constraints

| Constraint | Enforcement |
|---|---|
| Cannot verify or close/reopen own submitted CAP | Rejected at permission layer (FR-303); holds even where, per FR-304's cross-role identity check, the same individual also holds a Compliance Officer account elsewhere |
| Cannot triage or assign any CAP | Rejected at permission layer; Resolver has no write access to Step 2 fields |
| Cannot edit RCA/CAPA text after submission (event-sourced, hashed) | Corrections require a new addendum event; the original hashed submission (FR-446) is immutable |
| Cannot view CAPs not assigned to their own account | Query scoped to `assigned_resolver = current_account_id` |

---

### 4.4 Compliance Officer Module

**Persona:** The exclusive, non-blendable Step-4 sub-role within the Factory Admin/Management/Monitor/Compliance Officer persona; verifies Resolver-submitted evidence against the applicable buyer/framework standard and officially Closes or Reopens the CAP. Never automatically granted to a generic Factory Admin/Management/Monitor account.

**Objectives served:** the entire reason a CAP's closure means something verifiable; audit pass rate; keeping repeat findings below a low single-digit recurrence rate.

#### 4.4.1 Verification Queue

**FR-451 [BR-26 Step 4, BR-35]** — The Compliance Officer's operational queue displays every CAP in PENDING VERIFICATION state assigned to their scope, with a live, per-CAP SLA countdown for the verification/closing leg specifically — computed from the overall applicable deadline minus time already consumed at Steps 1–3 — dynamically recalculated, queue re-prioritized toward imminent overall-SLA breach first. This is a distinct countdown object from the Approver's (FR-431), reflecting that the CAP's total SLA clock spans two separate custody legs; the Compliance Officer's queue never shows a countdown that resets to a fresh full window at Step 4.

#### 4.4.2 Evidence Review & Anti-Rubber-Stamp Mechanics

**FR-452 [BR-38]** — The verification screen renders the before/after photo comparison (produced at FR-442) as the primary visual review surface.

**FR-453 [BR-46]** — No Minimum-Dwell-Time Gate is implemented on the Close action — it is enabled immediately upon the Compliance Officer reaching the verification screen. This is a deliberate exclusion: whoever is logged in as Compliance Officer controls the pace of their own review.

**FR-454 [BR-47]** — No Randomized Spot-Audit mechanism reopens an already-closed CAP for a second Compliance Officer's review. Exactly one Compliance Officer level/access exists per CAP; a closure by the assigned Compliance Officer is final and not subject to a mandatory second-Compliance-Officer cross-check. (Distinct from the ordinary Reopen path at FR-400, which is the *same* Compliance Officer's own deliberate rejection of insufficient evidence at first review — not an externally-imposed later re-review.)

**FR-455 [BR-48]** — No cold-read verification (concealing the Resolver's identity from the reviewing Compliance Officer) and no periodic Compliance-Officer–Resolver pairing rotation are implemented, for consistency with FR-453/FR-454's single, deterministic, Compliance-Officer-controls-the-flow model.

**FR-456 [BR-40]** — Every Compliance Officer closure action generates a serialized certification number, permanently and individually traceable to that Compliance Officer's own account record, generated at the moment of the Close transition (never pre-allocated or reused), globally unique across the tenant, and rendered on any export or report referencing that CAP's closure.

**FR-457 [BR-29, BR-30]** — Neither the Resolver who submitted evidence nor the Approver who triaged a given CAP may perform its Step-4 verification/close (enforced per FR-303/FR-304). No algorithmic or automated process may auto-approve, auto-verify, or auto-close a CAP in place of a human Compliance Officer's action, for any severity level — this holds even for a Low-severity finding; there is no severity threshold below which automated closure becomes permissible.

**FR-458 [BR-28]** — Rejecting submitted evidence transitions the CAP to REOPENED, routing to the Resolver (never the Approver) with a mandatory, non-empty rejection-reason note.

**FR-459 [BR-43]** — An anonymous flag channel allows a Reporter, Resolver, Approver, or Compliance Officer to flag a specific *closed* CAP as suspicious without routing through the Compliance Officer who closed it; flags route directly to the Factory Admin/Management/Monitor/Compliance Officer cohort or an External Auditor.

- *Edge case:* where the flagged closure's own Compliance Officer is the only member of the oversight cohort at a small factory, the flag routes to the **External/Third-Party Auditor** channel as a structural fallback, mirroring the Labor grievance module's full-cohort-implicated escalation pattern (§4.6).

**FR-460 [BR-42]** — Compliance Officer performance is evaluated on process-integrity metrics (rate of later-discovered deficient closure, via FR-459's flag channel) never on closure throughput; no dashboard/report/export surfaces a "CAPs closed per week" style metric attributed to an individual Compliance Officer.

#### 4.4.3 Delegation

**FR-461 [BR-34]** — See §3.4 for full mechanics. Before any pilot factory goes live, the onboarding process confirms that factory can staff **at least one** qualified Compliance Officer account with genuine buyer/framework-standard expertise, and that a second qualified account exists to receive delegation — a factory with structurally only one possible Compliance Officer and no delegation recipient at all is a staffing gap to resolve during onboarding, not a software defect.

#### 4.4.4 Mock Audit Readiness Score

**FR-462 [BR-16]** — The Factory Admin/Management/Monitor/Compliance Officer dashboard displays a live, continuously-recalculated Mock Audit Readiness Score, computed as:

```
Raw Score  =  100%
            − ( [Overdue CAPs ÷ Total Open CAPs]        × 2% )
            − ( [Expired/Critical Docs ÷ Total Tracked Docs] × 5% )
            − ( [Unresolved Checklist Gaps ÷ Total Applicable Checklist Items] × 1% )

Displayed Score = clamp( Raw Score, 0%, 100% )
```

- Each ratio's numerator and denominator are counted **per canonical control** (§2.3), never per framework-surfaced instance — a control mapped to three enabled frameworks counts once, not three times, so a factory tracking more frameworks is never penalized for that fact alone.
- The two count-based terms are expressed as **rates against each factory's own denominator** (overdue-CAP count ÷ total open CAPs; unresolved-gap count ÷ total applicable checklist items) rather than raw counts — a factory that reports more incidents (the behavior this whole platform exists to encourage) must never score worse purely for being more transparent, and a factory that suppresses reporting to keep a count artificially low must gain no score advantage from doing so. This is cross-checked at the platform level by the adoption-health instrumentation (§5.4): if a factory's reporting rate drops sharply while its readiness score rises, that divergence is itself surfaced as an adoption-health anomaly, independent of the score calculation.
- **"Expired/Critical Documents"** = count of tracked certificates/licenses/documents that are either past their expiry date **or** inside the 30-day critical-alert tier `[BR-17]`, whichever condition is true.
- **"Unresolved Checklist Gaps"** counts only controls with **no associated CAP yet raised**; a gap that already has an open or overdue CAP is counted under the Overdue-CAPs term instead, never both, to avoid double-penalizing the same underlying issue.
- **Zero-denominator handling.** A brand-new tenant, or a tenant that has just closed its last open CAP, will legitimately have a denominator of zero on one or more terms (zero open CAPs, zero tracked documents, or zero applicable checklist items configured). Any ratio whose denominator is zero evaluates to **0%** for that term — not an error, not an undefined value, and never a divide-by-zero fault. The absence of open items is the best possible state for that term and must never be computed as a penalty or crash the scoring engine.
- The Raw Score (unclamped, may be recorded as negative internally) is retained for trend analytics distinct from the Displayed Score, so a deeply out-of-compliance factory's trend line remains informative even while its displayed score sits at the 0% floor.

*Acceptance criteria:*
- Recomputation triggers: real-time on any CAP state-transition event or checklist-entry event; plus a nightly scheduled batch job to re-evaluate document-expiry-tier crossings that occur purely from the passage of time (a document does not need a state transition to become expired — it happens at midnight on its expiry date, in the tenant's local time zone, §7.8).
- The three weighting coefficients (2% / 5% / 1%) and the two term-scoping rules above are exposed as tenant-level configuration, not hardcoded, so real operating data can retune them without a schema or code change.
- The dashboard displays the score's three component contributions, not just the final number, so a Factory Admin can see why the score moved — this transparency is also the mechanism by which the anti-gaming safeguard above works in practice: a component that improves suspiciously (e.g., the overdue-CAP ratio dropping because total-open-CAPs shrank, not because overdue count shrank) is visible for a human to sanity-check against the adoption-health metrics (§5.4).
- This score is never labeled or marketed as predictive — it is a rules-based composite of current open items, and the UI copy accompanying it states so explicitly.

#### 4.4.5 Compliance Officer RBAC Constraints

| Constraint | Enforcement |
|---|---|
| Cannot be auto-granted to a Factory Admin/Management/Monitor account | Requires an explicit, separately-flagged provisioning action (FR-303); no default-on behavior |
| Cannot verify/close a CAP where they were the Resolver or Approver on that same CAP | Rejected at permission layer; cross-role identity check per FR-304 |
| Cannot skip, shorten, or auto-close regardless of severity | No code path exists for automated Step-4 transition (FR-457); enforced identically across all four severity tiers |
| Cannot be subjected to, or subject a closure to, a second-Compliance-Officer re-review | No re-review workflow exists in the system (FR-454) |
| Closure throughput never surfaced as a performance metric | UI/report layer omits this metric class for Compliance Officer dashboards (FR-460) |

---

### 4.5 Buyer QA & External Auditor Module

**Persona:** Buyer QA — a brand-side compliance/QA representative monitoring a supplier factory remotely between physical audits, via a scoped, read-only, exclusively-Buyer login. External/Third-Party Auditor — an outside inspector (Accord/RSC, BSCI/SMETA, buyer compliance team, certification body, DIFE) conducting scheduled or surprise audits, needing time-boxed evidence access rather than a standing account.

**Objectives served:** extending continuous, verifiable visibility to buyers without unreviewed cross-tenant risk; earning trust structurally rather than through reputation alone.

**Release-gate note:** everything in this module is built and tested in V1. Only *production activation of a live account against a real factory-buyer pairing* is blocked pending the security review in §4.5.3 — the module's existence does not block the core V1 pilot launch.

#### 4.5.1 Buyer QA Account & Escrowed Replica

**FR-471 [BR-50]** — Buyer QA is its own strictly-scoped, exclusive role login per §3.2; never a blended account, never proxied through another role's session.

**FR-472 [BR-51]** — Buyer QA queries are served from a purpose-built, read-only escrowed replica, containing only pre-approved fields for one specific tenant-buyer pairing, physically isolated from the operational multi-tenant database. The replica's service credentials are provisioned **read-only at the database engine level** — a second, independent enforcement layer beneath the application-level RBAC check (§3.3), so an application-layer bug alone cannot produce a write against the replica or a read outside its scoped field set.

- *Edge case — replication lag.* Because it is a replica, some staleness relative to the operational database is unavoidable. Target: replica lag ≤ **15 minutes** under normal load. Every Buyer QA view displays an "as of [timestamp]" freshness indicator; if lag exceeds **2 hours**, the view additionally renders a staleness warning banner rather than silently presenting old data as current.
- **FR-473 — Multiple concurrent pairings per tenant.** A single factory tenant may have more than one active `BuyerPairing` simultaneously (one per buyer relationship), each independently scoped, gated, and time-boxed — a factory selling to three buyers can run three fully independent Buyer QA views concurrently, with no cross-visibility between them; a change to one pairing's visibility policy never affects another.

#### 4.5.2 Visibility Policy & Access Grants

**FR-474 [BR-53, BR-54]** — A configurable, factory-controlled visibility policy governs exactly which fields (CAP status, verification chain, root-cause narrative text, photos) are exposed to a given Buyer QA account, following minimum-necessary disclosure. The factory sets a visibility **ceiling**; the buyer selects what it wants surfaced **within** that ceiling. A field the factory has toggled OFF never appears as a selectable option to the buyer at all (fails closed, not filtered late). Effective visibility = `factory_ceiling ∩ buyer_selection`, computed at query time.

**FR-475 [BR-55]** — Buyer QA access grants are time-boxed and auto-expiring — default 90-day renewable token tied to an active sourcing purchase order, tenant/pairing-configurable — rather than a permanent standing account. An active session whose underlying grant expires mid-use is force-terminated immediately, never permitted to complete its current view.

**FR-476 [BR-56]** — New pairings default to **"cooling glass" mode**: aggregated status/trend information only, no finding-level detail, until the factory explicitly unlocks specific findings. Unlocking is a per-finding, factory-initiated, auditable action — never a bulk default-open switch.

**FR-477 [BR-57]** — The visibility-policy field taxonomy is modeled so it can later map onto an existing data-sharing consent framework (such as the Social & Labor Convergence Program's) without a redesign, though such interoperability is not itself built in V1.

#### 4.5.3 Security & Activation Gate

**FR-478 [BR-52]** — Production activation of a live Buyer QA account against any real factory-buyer pairing requires all of the following to be complete and signed off:

- **FR-479 [BR-58]** — An automated cross-tenant isolation test suite runs as a CI gate on every deploy: using a real (test) Buyer QA credential, it attempts to query for data outside that credential's approved tenant-buyer-field scope and asserts zero results. A failing test blocks deploy.
- **FR-480 [BR-59]** — A "chaos audit" — a red-team exercise deliberately misusing a real test Buyer QA account to probe for access beyond its intended scope — is performed prior to activating any real pairing; findings are remediated and retested before go-live.
- **FR-481 [BR-60]** — Buyer QA launches first as a single, tightly-scoped pilot pairing (one factory, one buyer) under a bespoke data-sharing agreement, before any broader rollout.
- **FR-482 [BR-61]** — A public, continuously-updated Trust & Security Status page lists which Buyer QA controls exist today versus are in progress, sourced wherever feasible from the same automated test-suite results (FR-479) rather than hand-maintained prose.
- **FR-483 [BR-62]** — A pre-committed, public incident-response protocol specifically covering a Buyer QA scoping failure (notification timeline, remediation steps) is established prior to this gate clearing.

This gate is independent of, and does not block, the general availability of the platform's core CAP-flow functionality (§10).

#### 4.5.4 External Auditor Access & Withheld-Item Transparency

**FR-484 [BR-63]** — External Auditor access to an evidence/report pack is delivered via a time-boxed, auto-expiring ("self-destructing") link — valid until a defined time window **or** a defined number of views, whichever is reached first — rather than a standing account. This also applies to any Buyer QA report pack shared outside the live dashboard.

- *Edge case — link forwarded beyond intended recipient.* Since the link itself carries no full-account authentication, a lightweight access code (a short PIN shared out-of-band with the intended recipient) is bound to the link, with every access attempt individually logged — this keeps views auditable per-recipient even without a standing account.

**FR-485 [BR-64]** — Where a factory withholds a specific finding from a Buyer QA report pack pending internal review, the view displays an explicit marker (e.g., "1 item withheld pending review") rather than presenting an apparently-complete report. A withheld item is never simply omitted without indication. When the factory releases a previously-withheld item, the marker updates/disappears, and the release itself (timestamp, releasing account) is logged as an auditable event.

#### 4.5.5 RBAC Constraints — Buyer QA & External Auditor

| Constraint | Enforcement |
|---|---|
| Buyer QA cannot write, only read, at both the application and database layers | Two independent enforcement layers (FR-472) |
| Buyer QA cannot view a field the factory ceiling excludes | Fails closed at query construction (FR-474) |
| Buyer QA cannot access finding-level detail before factory unlock | "Cooling glass" default (FR-476) |
| External Auditor cannot obtain a standing account | Access is link-based and time/view-boxed only (FR-484) |
| Neither role can be activated against a real pairing before the security review clears | Production-activation switch gated at the platform level (FR-478), independent of the module's own build/test completion |

---

### 4.6 Labor Grievance Channel Module

**Persona context:** Not a new persona — a standing, dedicated Labor-domain grievance/whistleblower channel, anonymized at the point of filing, routed to the Factory Admin/Management/Monitor/Compliance Officer cohort, with a tracked resolution SLA. Enforced entirely within the existing Approver and oversight-cohort personas; no new account type.

**Objectives served:** captures a heavily-weighted BSCI/SMETA/Higg FSLM/SLCP audit criterion as continuous evidence rather than an unaudited paper process; extends the same "closed on one person's word is not closed" principle (§1.2) into the Labor domain specifically.

#### 4.6.1 Anonymity and Structural Recusal

A grievance channel must satisfy two requirements that appear to conflict: **anonymized submission**, and **structural exclusion of any named party** from viewing a grievance that concerns them — excluding someone by name seemingly requires knowing who to exclude. This is resolved by separating two distinct identities:

- **Filer identity** — never captured. A grievance record carries no `filed_by_account_id` field at all; there is no backend linkage to reconstruct who submitted it, by design.
- **Named-party tag** — a structured, optional field on the grievance form ("Is this grievance about a specific person's conduct? select from the account roster"), entirely separate from the free-text narrative and from filer identity. This tag is what the exclusion mechanic (FR-492) keys off — the system can correctly recuse an accused individual without ever knowing who accused them.

**FR-491** — Grievance submission uses the same bilingual, icon-first, offline-tolerant entry surface as ordinary incident reporting (§4.1), but the per-report identity-confirmation step (FR-413) is deliberately **skipped** for grievance submissions specifically, to preserve anonymity — an intentional divergence from the standard Reporter flow. The grievance form additionally provides the structured named-party field described above; selecting a named party is optional, since a grievance may concern a process or condition with no individual accused.

#### 4.6.2 Structural Exclusion Mechanic

**FR-492 [BR-94]** — Where a grievance names, as a party or accused, any account holding an Approver or Factory Admin/Management/Monitor/Compliance Officer role, the system structurally excludes that specific grievance record from that individual's account — queue, dashboard, exports, and search alike — never merely masking its content.

- *Acceptance criteria (mandatory pre-launch system test):* querying any grievance-related endpoint as the named individual's account never returns that specific grievance record in any response payload, at the data-access layer — enforced the same way the RBAC boundary tests are (§3.2).
- Exclusion is dynamic, per-case, automatic from the moment the grievance names the individual, and requires no manual recusal step from any other user. It does not affect that individual's other grievance-channel duties — they still see every grievance that does not name them.

**FR-493 [BR-94 fallback]** — A grievance excluded from a named individual instead routes to the remaining, unaffected members of the oversight cohort. Where **every** cohort member is named as a party in the same grievance, the system escalates it to the **External/Third-Party Auditor** channel as a structural conflict-of-interest fallback, rather than leaving it visible by default to any named party.

**FR-494** — Grievance resolution SLA defaults to **30 days** for a standard grievance and **7 days** for a grievance tagged safety-critical (physical safety, harassment, or endangerment allegations flagged at filing), tenant-configurable, mirroring the CAP SLA fallback pattern (§4.2.1). Reminder/escalation for an approaching or breached grievance SLA reuses the consolidated notification engine (§5.1) rather than a bespoke mechanism.

**FR-495 — Anti-gaming safeguard.** Because naming an individual triggers their exclusion, a malicious filer could name an innocent cohort member solely to hide an unrelated grievance from them. Exclusion never generalizes beyond the specific grievance record naming that individual (already guaranteed by FR-492's per-case scoping); additionally, a full audit trail of every exclusion event (who was excluded, from which case, when) remains visible to the External/Third-Party Auditor channel for oversight, so a pattern of suspicious naming is externally auditable even though no cohort member can see it themselves.

**FR-496 — Grievance state machine.** Distinct from the CAP state machine (§4.0): `Submitted → Under Review → Resolved`, with a mandatory resolution note recorded at closure.

#### 4.6.3 RBAC Constraints — Labor Grievance Channel

| Constraint | Enforcement |
|---|---|
| No account, including a Factory Admin, can ever see who filed a grievance | No filer-identity field exists in the data model (FR-491) |
| A named individual cannot see any grievance naming them, regardless of role | Query-layer exclusion (FR-492), tested at the data-access layer |
| Full-cohort-implicated grievances are invisible to the entire cohort | Escalates to External Auditor (FR-493) |
| Exclusion audit trail is visible only to External/Third-Party Auditor | Scoped read access; not exposed to any factory-side role, including Factory Admin |

---

## 5. Cross-Cutting Behaviors

*This section consolidates mechanics that operate identically across more than one persona/module. Sections 5.1–5.5 consolidate mechanics introduced within the modules above; §5.6 specifies the CAPA follow-up, asset tagging, drill-linkage, and sub-contractor registry capabilities in full.*

### 5.1 Notifications & Reminders Engine

**FR-501 [BR-10]** — A single underlying scheduling/escalation service drives every automated reminder and escalation in the platform: overdue-CAP alerts at both the assignment stage (Approver) and resolution stage (Resolver), upcoming-inspection reminders, tiered certificate/license-expiry alerts (90/60/30 days `[BR-17]`), sync-gap escalation (§2.4), and grievance-SLA reminders. One service, not several bespoke implementations, so a single tenant-level SLA-configuration change applies uniformly everywhere it is relevant.

**FR-502 [BR-10]** — **In-app notification is the mandatory channel** for every alert type above. Email/SMS delivery is a best-effort secondary channel, dependent on a factory having configured reliable contact data and a carrier/email gateway. A factory with no configured email/SMS gateway experiences zero degraded functionality — full in-app alerting continues regardless.

### 5.2 Anonymous Flag Channel

The full specification lives at FR-459 (§4.4.2), since the mechanism verifies closed-CAP integrity and is most load-bearing there. It is cross-cutting because Reporter, Resolver, and Approver accounts — not only Compliance Officer — may also originate a flag against a closed CAP.

### 5.3 Delegation

Full mechanics live at §3.4. Delegation exists **only** for the Approver and Compliance Officer roles — the two roles carrying deadline-bound gatekeeping authority. Reporter, Resolver, Buyer QA, and External Auditor have no delegation mechanic; this is a deliberate scope boundary, not an oversight.

### 5.4 Adoption Health & Disengagement Instrumentation

**FR-541 [BR-95]** — The platform tracks, per account and in aggregate per factory: days since last login; report/CAP submission rate versus that factory's own rolling baseline (trailing 90-day average, recalculated weekly); average time-to-first-triage; and the percentage of registers/checklists with no new entry within a defined staleness window (default 14 days), tenant-configurable.

- *Visibility:* the Factory Admin/Management/Monitor/Compliance Officer cohort sees these metrics for their own factory. SmartCompli's own business/customer-success function additionally sees them in aggregate across tenants, as aggregated usage telemetry rather than raw cross-tenant access to compliance-record content — the one deliberate, narrow exception to the tenant-isolation principle (§2.1), since this is operational product telemetry, not one tenant's compliance data exposed to another.
- A tracked metric trending downward for **3 consecutive rolling-baseline recalculation periods (3 weeks)** without recovery triggers an internal early-warning alert to the customer-success function — not shown to the factory itself, since it is a disengagement-detection signal distinct from the factory-facing Mock Score.
- **Cross-reference:** this instrumentation is the safeguard the Mock Score's anti-gaming design (§4.4.4) relies on — if a factory's reporting rate drops while its readiness score improves, that divergence is itself a visible anomaly here, independent of the score calculation.

### 5.5 Exception Flagging Principle

**FR-551 [BR-49]** — Any exception to standard process timing or sequence — a back-dated entry, a retroactively-created record, a manual override of the normal CAP sequence — is visibly and permanently flagged in the record itself, in the Factory Admin's internal view, and in any external-facing export. No such exception is ever rendered indistinguishable from a normally-timed entry, in any view of the data.

- *Mechanism:* every event carries a derived `is_exception` flag, computed by comparing the event's claimed **effective timestamp** against its true **origin timestamp** (the moment the record was first created in the event log, tamper-evidenced via device attestation where applicable). A mismatch beyond a small clock-skew tolerance (default 5 minutes) sets the flag permanently — it is never subsequently clearable.
- **Critical edge case — offline sync must never be mistaken for back-dating.** A report created offline and synced 10 hours later is **not** an exception: its origin timestamp is the moment of local creation, not the moment it reached the server. The exception check compares claimed-effective-time against local-creation-time, never against sync/arrival time. Getting this comparison backward would incorrectly flag every legitimately offline-queued report as a process exception, alarm-fatiguing the Factory Admin view and falsely damaging a buyer's or auditor's read of the factory's process integrity.

### 5.6 CAPA Follow-Up, Asset Tagging, Drill Linkage & Sub-Contractor Registry

#### 5.6.1 CAPA Effectiveness Follow-Up

**FR-561** — The system schedules an automatic effectiveness follow-up on every closed CAP, at an interval after closure that defaults by severity — Critical 30 days, High 45 days, Medium 60 days, Low 90 days — tenant-configurable, so a critical fix is checked for durability sooner than a low-severity one.

**FR-562** — The follow-up generates a re-inspection task, routed to the original Resolver's queue — they know the asset/location best.

**FR-563** — If a matching incident recurs at the same location/asset, the system automatically links the new report to the original CAP as a recurrence. Where the location was QR/NFC-tagged (§5.6.2), matching is by exact asset ID plus control category (high confidence, auto-linked). Where no asset tag exists, matching falls back to structured location field plus control category (lower confidence) and is surfaced to the Approver as a "possible recurrence — confirm?" prompt rather than auto-linked with full confidence.

- *Edge case — protecting recurrence-rate metric integrity:* the repeat-findings recurrence rate is a headline product metric; a false-positive recurrence link would corrupt it in either direction. The confirm-prompt fallback for non-asset-tagged matches exists specifically to prevent low-confidence matches from auto-polluting this metric.

**FR-564** — A recurrence-linked incident still enters the full four-step CAP flow (§4.0) with no shortcut, additionally tagged `recurrence_of: <original_cap_id>` for reporting and analytics.

#### 5.6.2 QR/NFC Asset Tagging

**FR-565** — Physical QR/NFC asset tags on fixed compliance-relevant assets (fire extinguishers, electrical panels, exits, machinery); the Reporter scans a tag (camera-based QR read or NFC tap) to auto-populate an incident report with the exact asset ID, location, and that asset's prior compliance history.

**FR-566** — An asset registry, managed (create/print/assign) by the Factory Admin cohort; each tag ID is globally unique per tenant, bound to a location and asset-type metadata record.

**FR-567** — Manual-location-entry fallback remains fully available if a tag is missing, damaged, unscannable, or the asset is not yet tagged — this feature is strictly additive; report submission is never blocked by an unreadable or absent tag.

**FR-568** — On scan, the report-creation screen surfaces the asset's prior compliance history via the Control Library's evidence linkage (§2.3) — e.g., "this extinguisher has 2 prior CAPs in the last 6 months" — giving the Reporter and Approver immediate context.

- *Edge case — tag reassignment:* when a physical asset is replaced and its tag ID is reused on the new unit, reassignment must be an explicit, auditable Factory-Admin action, never silent. The reassignment event splits the historical record at the reassignment timestamp, so pre- and post-reassignment history is never blended across two physically different assets.

#### 5.6.3 Fire/Evacuation Drill Linkage

**FR-569** — Scheduling and logging of mandatory fire/emergency evacuation drills as a distinct record type within the Fire domain, captured by the Reporter or Approver conducting the drill: date/time, participating floor/shift, measured evacuation time, and any observed obstruction or failure.

**FR-570** — Where a logged evacuation time exceeds a factory-configured threshold, or an obstruction/failure is recorded, the system automatically generates a CAP through the standard four-step flow (§4.0) — no informal-note escape hatch exists for a failed drill.

- *Edge case — partial-scope drills:* a drill record captures its scope explicitly (which floor/shift was drilled). Threshold-breach CAP generation applies **per scope**, not factory-wide — a failure on one shift is never diluted or hidden by averaging against shifts that were not drilled that day.

**FR-571** — Drill-scheduling reminders integrate into the consolidated notification engine (§5.1), routed to the Approver, mirroring the "upcoming inspections" pattern.

#### 5.6.4 Sub-Contracted Production-Unit Registry

**FR-572** — The Factory Admin/Management/Monitor/Compliance Officer cohort maintains a declared registry of every production unit or sub-contracted facility involved in fulfilling a given buyer order, each entry carrying registration/license documents and current compliance status.

**FR-573** — Where a Buyer QA account is scoped to that order/sourcing relationship (§4.5), that Buyer QA view surfaces the declared production-unit list, subject to the same visibility-policy engine (FR-474).

**FR-574** — Any change made to the production-unit list after order confirmation is visibly flagged in that Buyer QA view — never silently updated.

- *Edge case — order-confirmation reference point:* "order confirmation" is a manually-recorded timestamp entered by the Factory Admin when declaring the registry for that order — there is no purchase-order/ERP integration in V1. This timestamp's reliability is therefore bounded by factory data-entry diligence, a trust-boundary limitation worth naming explicitly rather than treating as fully system-guaranteed.

#### 5.6.5 RBAC Constraints — §5.6 Capabilities

| Capability | Reporter | Approver | Resolver | Compliance Officer | Factory Admin (non-CO) |
|---|---|---|---|---|---|
| Perform CAPA follow-up re-inspection | – | – | ✓ | – | – |
| Scan asset QR/NFC tag on report creation | ✓ | – | – | – | – |
| Manage asset tag registry (create/reassign) | – | – | – | – | ✓ |
| Log a fire/evacuation drill | ✓ | ✓ | – | – | – |
| Configure drill evacuation-time threshold | – | – | – | – | ✓ |
| Manage sub-contractor/production-unit registry | – | – | – | – | ✓ |
| View sub-contractor registry (scoped, if in-order) | – | – | – | – | – *(Buyer QA, scoped — §4.5)* |

---

## 6. Data Architecture & Control Library Schema

### 6.1 Core Entity Catalogue

*An entity list with key fields and relationships, sufficient for architecture and epic-breakdown handoff without prescribing a specific database engine.*

| Entity | Key Fields | Relationships |
|---|---|---|
| **Tenant** | `tenant_id`, `factory_group_id` (nullable), name, region | Root of all tenant-scoped data (§2.1) |
| **Account** | `account_id`, `tenant_id`, `employee_id` (FR-304), `role` (one of 5, FR-302), `status` | Belongs to Tenant; 1:1 with Session at any instant (FR-309) |
| **Session** | `session_id`, `account_id`, `role_at_login`, `started_at`, `expires_at` | Belongs to Account; force-terminated on role change (FR-309) |
| **Finding/Incident** | `finding_id`, `tenant_id`, `source` (`ad_hoc`\|`internal_audit`\|`fire_drill`\|`recurrence`), `severity`, `domain` (Structural/Fire/Electrical/Labor), `effective_at`, `created_at` | Originates a CAP (1:1 at creation); linked to ControlLibraryEntry via evidence (FR-104) |
| **CAP** | `cap_id`, `finding_id`, `state` (§4.0), `assigned_approver_id`, `assigned_resolver_id`, `assigned_co_id`, `sla_deadline`, `certification_number` (FR-456) | References Finding; state-machine-governed |
| **Event** | `event_id`, `entity_type`, `entity_id`, `actor_account_id`, `actor_role`, `effective_at`, `recorded_at`, `payload_hash`, `is_exception` (FR-551) | Append-only log underlying every entity's current-state projection |
| **ControlLibraryEntry** | `control_id`, `title`, `domain`, `satisfaction_rule` | Canonical; referenced by FrameworkMapping and Evidence (many-to-many) |
| **FrameworkMapping** | `framework` (e.g., BSCI), `framework_version`, `clause_ref`, `control_id` | Versioned pointer from a framework clause to one ControlLibraryEntry (§6.2) |
| **Evidence** | `evidence_id`, `type` (photo/audio/document), `storage_ref`, `gps`, `device_attestation`, `hash`, `created_at` | Many-to-many with ControlLibraryEntry; attached to a Finding or CAP |
| **ChecklistTemplate / ChecklistItem** | `template_id`, `framework`, `item_id`, `control_id` | Drives configurable checklists (§4.1.3); each item maps to a ControlLibraryEntry |
| **Document/Certificate** | `document_id`, `type`, `expiry_date`, `criticality_flag` | Feeds tiered alerts (§5.1) and the Mock Score's document term (§4.4.4) |
| **Delegation** | `delegation_id`, `authority_type` (Approver/CO), `delegating_account_id`, `receiving_account_id`, `window_start`, `window_end` | Single-hop only (§3.4) |
| **BuyerPairing / AccessGrant** | `pairing_id`, `tenant_id`, `buyer_id`, `token`, `expiry`, `mode` (cooling-glass/unlocked) | Governs Buyer QA escrowed-replica scope (§4.5) |
| **VisibilityPolicy** | `pairing_id`, `field_name`, `factory_ceiling` (bool), `buyer_selected` (bool) | Computes effective visibility per FR-474 |
| **Grievance** | `grievance_id`, `tenant_id`, `named_party_account_ids[]`, `state`, `severity_tag`, `created_at` — **no filer identity field** | Exclusion computed against `named_party_account_ids` (FR-492) |
| **AdoptionHealthMetric** | `tenant_id`, `account_id` (nullable for tenant-level rollups), `metric_type`, `value`, `period` | Feeds §5.4 |
| **MockScoreSnapshot** | `tenant_id`, `raw_score`, `displayed_score`, `component_breakdown`, `computed_at` | Historical trend distinct from live current score |
| **AssetTag** | `tag_id`, `tenant_id`, `location`, `asset_type`, `reassigned_from` (nullable) | Supports §5.6.2 |
| **FireDrillRecord** | `drill_id`, `scope` (floor/shift), `evacuation_time`, `obstruction_flag` | Supports §5.6.3 |
| **SubcontractorRegistryEntry** | `entry_id`, `order_ref`, `unit_name`, `license_docs[]`, `status`, `confirmed_at` | Supports §5.6.4 |

### 6.2 Control Library Schema Detail

**FR-601 [BR-92]** — `FrameworkMapping` is versioned: each row carries the specific `framework_version` it was valid under, with an effective date range. When a framework revises its checklist, the mapping table adds new rows for the new version; it never overwrites or deletes the prior version's mapping, since historical exports must remain reproducible against the framework version active when the underlying evidence was originally captured.

**FR-602 [BR-92]** — `ControlLibraryEntry.satisfaction_rule` records the minimum evidence set required to consider that control satisfied (e.g., "one inspection-tag photo AND one maintenance-log entry within the last 30 days") — the Control Library is a satisfaction-rule engine, not merely a link table.

### 6.3 Event Sourcing: Retention Policy

**FR-603 [BR-13]** — Default retention for compliance events is **indefinite; no automatic deletion in V1.** Compliance evidence must remain queryable for the life of a buyer relationship and potentially beyond, consistent with typical multi-year audit-retention expectations in the sector. Any tenant-specific retention override is a contractual matter, not a self-service platform setting. Where a named individual's personal data within a retained event must be erased or rectified under applicable data-protection regulation, the account-pseudonymization mechanism (§2.2) is the compliant path — the event itself is retained, its identifying fields are not.

### 6.4 Multi-Tenancy Enforcement Detail

**FR-604 [BR-14]** — Beyond the application-layer `tenant_id` guard (§2.1), the underlying database enforces **row-level security (RLS)** policies keyed on `tenant_id` as a second, independent defense-in-depth layer — a query that somehow bypasses the application guard is still constrained by the database engine itself.

### 6.5 Export Schema Versioning

**FR-605 [BR-86]** — The published export schema versions using additive-only changes within a major version (new optional fields only); a breaking change requires a new major version, with the prior major version supported for a minimum **12-month deprecation window** — so a factory's own shadow-copy tooling does not silently break on a schema change.

---

## 7. Non-Functional Requirements

*NFRs use the `NFR-` prefix to remain distinct from functional requirements while sharing the same traceability discipline.*

### 7.1 Performance

**NFR-701** — Factory Admin/Management/Monitor/Compliance Officer dashboard (including the Mock Score, §4.4.4) targets **< 2 seconds** load time at typical single-tenant data volume.

**NFR-702** — A locally-created incident report (FR-415) saves to the on-device queue in **< 1 second**, regardless of network state — the offline-first guarantee must never be perceptible as "slow" to a Reporter under time pressure.

### 7.2 Availability & Reliability

**NFR-703** — Core API uptime target for V1: **99.5%**, an honestly-committed figure for an early-stage single-region deployment. Overpromising infrastructure reliability would create the same kind of trust liability that the data-portability-not-safety-guarantee distinction (§9) exists to prevent.

**NFR-704** — Buyer QA escrowed-replica lag target: ≤ 15 minutes nominal, 2-hour staleness-warning threshold (§4.5.1).

### 7.3 Security

**NFR-705** — All evidence and document storage is encrypted at rest (AES-256 or equivalent) and in transit (TLS 1.2+).

**NFR-706** — Multi-factor authentication is **required** for Compliance Officer and Buyer QA accounts, given their trust-critical position in the verification chain and external-disclosure boundary respectively; **recommended**, not required, for Approver; **not required** for Resolver or Reporter, consistent with the lightweight PIN-based identity model deliberately chosen for floor-level accessibility (§4.1.1).

**NFR-707** — Photo/audio/document evidence storage access is scoped per tenant and per the RBAC matrix (§3.3) — no storage path is globally readable independent of the application's permission layer.

### 7.4 Scalability

**NFR-708** — Initial capacity-planning target: **50 tenants / 500 concurrent mobile Reporters** platform-wide — a sizing assumption to validate infrastructure choices against, not a hard architectural ceiling.

### 7.5 Localization & Accessibility

**NFR-709** — UI languages: Bangla and English only. Icon-first, low-literacy-accessible design is a Reporter-module-wide requirement (§4.1.1), not limited to any one screen. Untranslated strings fall back to English with a visible pending-translation indicator (§4.1.1) rather than a blank field.

### 7.6 Device & OS Support

**NFR-710** — Minimum supported Android version: **Android 8.0+**, chosen for broad compatibility with low-end devices common on RMG factory floors; iOS supported as a secondary BYOD platform at **iOS 14+**.

### 7.7 UI Conventions: Empty, Loading & Degraded States

**NFR-711** — Every list or queue view (Approver queue, Resolver task list, Compliance Officer verification queue, notification center, dashboards) defines an explicit **empty state** with guidance-appropriate copy (e.g., an Approver queue at zero open CAPs reads "No CAPs awaiting triage" rather than rendering a blank table) — an empty result is never visually indistinguishable from a loading or failed state.

**NFR-712** — Evidence photos load progressively (a low-resolution thumbnail first, full resolution on demand) throughout the application, since factory-floor and remote-viewer connectivity is frequently constrained — a review screen must never appear to hang while a full-resolution image downloads.

**NFR-713** — Any network-dependent action that fails (submission, sync, export generation) surfaces a specific, actionable error state distinguishing "retry available" from "contact support" conditions — a generic unlabeled failure is not acceptable on any binding compliance action.

### 7.8 Time and Time Zone Handling

**NFR-714** — All timestamps are stored in UTC at the data layer and rendered in the tenant's configured local time zone (Bangladesh Standard Time, UTC+6, by default) throughout the UI. SLA countdowns, expiry-tier crossings (§4.4.4), and the exception-flagging clock-skew check (§5.5) all operate against the record's local-creation timestamp as reported by the originating device, reconciled against server-received time only for the purpose of detecting genuine clock tampering, never as a substitute for the device-reported origin time an offline-queued report legitimately carries.

### 7.9 Platform Surfaces & Browser Support

**NFR-715** — SmartCompli ships as two complementary surfaces, not one application: a **mobile-first native/hybrid app** for the Reporter and Resolver roles, whose work happens on the factory floor and requires native camera/microphone/GPS access and offline capability (§2.4); and a **responsive web application** for the Approver, Compliance Officer, Factory Admin/Management/Monitor cohort, and Buyer QA/External Auditor roles, whose work is primarily desk-based review, triage, and oversight better suited to a larger screen. The Approver's triage queue is additionally accessible on mobile web for on-the-go triage, since a breached SLA does not wait for someone to reach a desk — but Compliance Officer verification, Factory Admin configuration, and Buyer QA reporting are desktop/tablet-primary experiences.

**NFR-716** — The web application supports the current and prior major release of Chrome, Edge, Firefox, and Safari at time of launch. A browser below this floor receives a clear, non-blocking "please upgrade your browser" notice rather than a silently broken or partially-rendered interface.

### 7.10 Accessibility Compliance

**NFR-717** — The web application (Approver, Compliance Officer, Factory Admin, Buyer QA/External Auditor surfaces) targets **WCAG 2.1 Level AA** conformance: keyboard navigability, screen-reader-compatible labeling, sufficient color contrast, and no information conveyed by color alone (relevant given the Mock Score's component breakdown and SLA-breach highlighting, §4.4.4/§4.2.1, both of which use color as a primary signal today and must carry a text/icon equivalent). This is a distinct standard from the Reporter mobile app's icon-first, low-literacy accessibility design (§4.1.1) — the two serve different accessibility needs (visual/motor/screen-reader accessibility for desk-based reviewers, versus language- and literacy-driven accessibility for floor-based Reporters) and neither substitutes for the other.

### 7.11 Input Validation & Error-Handling Standards

**NFR-718** — Every user-supplied input across both surfaces is validated against an explicit boundary before acceptance, with a specific, actionable message on rejection — never a silent truncation, a silent drop, or a generic unlabeled failure:

| Input | Boundary | Rejection behavior |
|---|---|---|
| Incident/proof photo | Max 10MB, JPEG/PNG/HEIC only | "Photo too large or unsupported format — retake or choose a smaller image" |
| Voice/audio log | Fixed 10/15/30-second durations only (§4.1.2) | Recording auto-stops at the selected duration; no open-ended file to exceed a size limit |
| Free-text fields (RCA narrative, CAPA description, rejection-reason note) | Max 5,000 characters | Live character counter with a hard stop at the limit, never a silent server-side truncation |
| Document/certificate attachment | Max 25MB, PDF/JPEG/PNG only | Same pattern as photo upload |
| CSV bulk-import (onboarding, §10.3) | Row-count and per-field validation against the published template | Per-row error report identifying exactly which rows failed and why, rather than an all-or-nothing rejection of the whole file |

**NFR-719** — Every list or queue capable of unbounded growth (Approver queue, Compliance Officer queue, export result sets, audit-trail views) paginates beyond a configurable threshold (default 50 items per page) rather than rendering an unbounded list — consistent with the dashboard performance target (NFR-701) and the large-export async-routing behavior already specified (§8).

### 7.12 Concurrent Session Policy

**NFR-720** — Approver, Resolver, Compliance Officer, and Buyer QA accounts permit exactly **one active session at a time**; a new successful login force-terminates any prior active session for that account, with the prior session shown a "you have been signed out because your account was accessed elsewhere" notice on its next action — this prevents undetected credential sharing on roles that carry binding compliance authority. The Reporter role is the deliberate exception: its shared-device, per-report identity-confirmation model (§4.1.1) is designed for exactly this kind of multi-device, sequential use and is not a credential-sharing risk in the same sense, since no standing session-level authority is being shared.

### 7.13 Backup & Disaster Recovery

**NFR-721** — The operational platform database targets a **Recovery Point Objective (RPO) of ≤ 1 hour** (maximum tolerable data loss in a failure) and a **Recovery Time Objective (RTO) of ≤ 4 hours** (maximum tolerable time to restore service) for a full regional infrastructure failure. This is SmartCompli's own operational resilience commitment and is distinct from the factory-facing data-portability guarantee (§9) — the shadow-copy export in §9 protects a factory's data even if SmartCompli itself were to disappear; RPO/RTO here protects against a shorter, more common infrastructure incident where the platform itself needs to recover.

### 7.14 Support & Incident Response

**NFR-722** — Customer-facing support commits to severity-tiered response targets: a Sev-1 event (platform-wide outage, or any suspected Buyer QA cross-tenant exposure) receives an initial response within **1 hour**; a Sev-2 event (a single tenant unable to perform a core CAP-flow action) within **4 hours**; a Sev-3 event (a degraded but workable experience) within **1 business day**. These targets apply from the moment an issue is reported through the support channel, independent of and in addition to the platform uptime target (NFR-703) — an available platform with an unacknowledged incident is not the same as a healthy one.

### 7.15 Rate Limiting & Abuse Prevention

**NFR-723** — Any endpoint reachable without a full authenticated session — the anonymous grievance-submission entry point (§4.6.1), the shared-device PIN confirmation (§4.1.1), and any time-boxed External Auditor link (§4.5.4) — is rate-limited per source (device ID, IP, or link token as applicable) to prevent spam submission, PIN brute-forcing, and link-token enumeration. A rate-limited request receives a clear "too many attempts — try again in [X]" response rather than a silent drop, except on the PIN-confirmation path specifically, where the response is deliberately generic ("incorrect PIN") regardless of whether the failure was a wrong PIN or a rate-limit trip, so as not to reveal account-enumeration information to an attacker probing a shared device.

---

## 8. Reporting & Export Architecture

**FR-801 [BR-11]** — Exportable, audit-ready reports (PDF/CSV) are generated filterable by compliance domain, framework, and date range, via the Control Library's per-framework resolution (§2.3) — one underlying data set, rendered correctly per framework at export time.

**FR-802** — Report generation is **synchronous** for small, narrowly-filtered exports and **asynchronous** (queued job with a completion notification) for large multi-domain/multi-year pulls. A request exceeding a configurable threshold (default: >90-day range or >500 records) automatically routes to async mode rather than risking a blocked UI or a timed-out request.

**FR-803** — A Buyer QA report-pack export applies the visibility-policy engine (FR-474) and withheld-item marker (FR-485) at generation time; where shared outside the live dashboard, it is delivered via the same time-boxed, self-destructing link mechanism as External Auditor packs (FR-484).

**FR-804** — Every export embeds a generation timestamp and the exporting account's identity as metadata — an export is itself an auditable event, consistent with the platform-wide exception-flagging discipline (§5.5).

---

## 9. Trust, Portability & Data Continuity Guarantees

**FR-901 [BR-84]** — Self-serve "Export Everything": a full, structured, non-proprietary export of a factory's complete compliance history, available at any time with no support ticket required, produced in the versioned export schema (§6.5).

**FR-902 [BR-85]** — An automatically-pushed shadow copy to a storage destination the factory owns (e.g., a factory-controlled cloud bucket or SFTP target), default cadence daily incremental plus weekly full, tenant-configurable.

**FR-903 [BR-86]** — An open, versioned, publicly documented export schema, published from Day 1.

**FR-904 [BR-87]** — Every customer agreement includes an explicit data-continuity clause and a distinct change-of-control (acquisition) clause covering export/termination rights.

**FR-905 [BR-88]** — An in-app Trust Dashboard shows the timestamp of the last shadow-copy export and the last integrity check. If a scheduled push fails (e.g., the factory's storage destination is unreachable), the Trust Dashboard surfaces the failure prominently (last-successful timestamp plus a "last attempt failed" flag) rather than retrying silently and invisibly.

**FR-906 [BR-89]** — Private-by-default, simple setup guidance for the factory's own shadow-copy storage destination.

**FR-907 [BR-90]** — A third-party notarized hash/escrow mechanism for the core compliance event log is **not** built or promised in V1; no V1 UI or contract language implies its existence ahead of that milestone.

**FR-908 [BR-91]** — All customer-facing and contractual language describing FR-901–906 is a **data-portability guarantee**, never a **data-safety guarantee**.

---

## 10. Go-to-Market Scope, Pilot Strategy & Release Waves

### 10.1 Release Wave Definition

**V1.0 — Pilot Launch** scope: the six-persona model and five enforced operational roles (§3); the uniform four-step CAP flow (§4.0); Reporter, Approver, Resolver, and Compliance Officer modules (§4.1–4.4); the Control Library with the BSCI flagship mapping (§2.3); the Layered Safety Guarantee (§2.4); Tier-1 Day-1 portability guarantees (§9); core notification/dashboard infrastructure (§5.1); and full RBAC enforcement (§3.3).

Sequencing the CAPA follow-up, asset tagging, drill linkage, and sub-contractor registry (§5.6) into a second wave rather than bundling them into the same release gate as the core flow reduces the number of things that must simultaneously be true for a pilot to start on time — none of the four are required for a factory to replace its paper registers on day one, and asset tagging specifically has a physical-tag printing/mounting dependency that is a pilot-onboarding logistics task, not a pure engineering one. Both waves ship as one V1 product; the sequencing is a release-management decision, not a scope cut.

**V1.0 exit criteria (pilot go-live gate):**
1. RBAC boundary test suite green across every role pair (§3.2) — run in CI, not just once at launch.
2. Offline-sync technical spike completed and validated, covering the Reporter, Resolver, and voice/audio-log flows concurrently on a single shared device.
3. At least one Compliance-Officer-capable account and a second qualified account able to receive delegation are staffed at the pilot factory (§4.4.3) — a staffing precondition, not a software gap.
4. BSCI mapping complete for the pilot factory's applicable checklist scope (§2.3).

**V1.1 — Pre-GA Hardening** scope: the CAPA follow-up, QR/NFC tagging, fire-drill linkage, and sub-contractor registry capabilities in full (§5.6). Buyer QA production activation (§4.5.3) is **independently gated** and not bundled as a V1.1 dependency — it activates whenever its own security review clears, which may land before, during, or after V1.1's feature rollout. Collapsing these two independent gates into a single milestone would recreate the same blocker-stacking risk the wave split exists to avoid.

**V1.1 exit criteria:** each of the four §5.6 capabilities passes its own module-level acceptance criteria; recurrence-matching confidence tiers (FR-563) validated against early operating data before general rollout.

### 10.2 Pilot Factory Selection Criteria

Pilot factory selection is the single dependency gating the largest number of other open items — the buyer-specific checklist mapping (§2.3) and the empirical basis for every default SLA/threshold value in this specification. Selection criteria that unblock those dependencies as soon as a factory is chosen:

- Willingness to staff at least one Compliance-Officer-qualified account plus a delegation-capable second account (V1.0 exit criterion #3).
- An identifiable buyer relationship whose checklist could serve as the confirmed buyer-specific mapping, ideally a BSCI-affiliated buyer to maximize reuse of the already-mapped flagship template.
- Sufficient device/connectivity variability to meaningfully stress-test the offline-sync spike (V1.0 exit criterion #2) rather than a uniformly high-connectivity site that would leave the safety-guarantee architecture unvalidated.

### 10.3 Onboarding & Historical Data Migration

**FR-1001** — At factory onboarding, the Factory Admin cohort may bulk-import existing certificate and license records (issuing body, expiry date, document scan) via a structured CSV template plus attached files, so a factory transitioning from paper does not start with an empty document-expiry dashboard (§5.1). Historical incident/CAP records are **not** bulk-imported in V1 — retroactively constructing a role-separated, event-sourced CAP history for paper-era findings would itself violate the platform's evidentiary integrity model (§2.2); a factory's compliance history in SmartCompli begins from its go-live date forward.

### 10.4 Pilot Success Metrics & GTM Motion

Initial commercial GTM targets small/mid-sized and subcontractor/2nd-tier factories via a near-zero-touch onboarding motion, a free/discounted pilot with a defined 90-day success window, and at least two to three parallel pilot relationships rather than single-pilot dependency. GTM execution leverages the RMG owner network directly; buyers may be pursued as a secondary lever alongside, not instead of, this primary wedge.

---

## 11. Risk Register & Open Dependencies

### 11.1 Product & Delivery Risks

| Risk | Description | Mitigation / Disposition | Residual Status |
|---|---|---|---|
| Offline-sync feasibility | Concurrent multi-flow offline queuing (report, proof-of-fix, voice log) on a single shared device is architecturally specified (§2.4) but not yet field-validated | Technical spike required as V1.0 exit criterion (§10.1) | High until spike completes |
| Buyer-specific checklist licensing | The BSCI flagship mapping (§2.3) satisfies the generic-template requirement; a specific buyer's proprietary checklist mapping remains open pending a confirmed buyer relationship | Resolved once a pilot factory and buyer are selected (§10.2) | Open, gated on pilot selection |
| Pilot factory not yet selected | Gates the buyer-checklist mapping and the empirical validation of every default SLA/threshold value in this specification | Selection criteria proposed (§10.2) | Unresolved — top delivery dependency |
| Trust-destroying single incident | A single well-publicized lost-report or data-sharing incident carries outsized reputational risk for a product whose pitch is safety and verified closure | Mitigated by the Layered Safety Guarantee (§2.4) and the Buyer QA security gate (§4.5.3) | Medium — no architecture fully eliminates single-incident exposure |
| Residual rubber-stamp risk | With a minimum-dwell-time gate and randomized re-review both deliberately excluded (§4.4.2), the remaining safeguards (photo-diff, certification numbering, anonymous flag channel, adoption-health cross-check) have not been field-validated | Full anti-rubber-stamp stack specified (§4.4.2) | Medium — requires field validation |
| "Silent death" disengagement | A factory may neither adopt nor explicitly reject the platform, but gradually stop using it while appearing nominally onboarded | Adoption-health instrumentation specified (§5.4) | Medium — instrumentation specified but itself unvalidated until fielded |
| Approver assignment-stage complacency | Extracting closing accountability to the Compliance Officer could reduce triage-stage diligence if an Approver assumes a domain expert will catch any error downstream | Non-throughput triage-integrity metric specified (§4.2.4) | Medium — metric specified but has no baseline yet |
| Compliance Officer single point of failure | A small factory may realistically staff only one qualified Compliance Officer account | Delegation mechanism (§3.4) plus an explicit staffing precondition as a V1.0 exit criterion (§10.1) | Low, provided the staffing precondition is enforced at pilot onboarding |
| Political instability / connectivity disruption | The operating region carries recurring risk of internet throttling or shutdowns affecting connectivity for days at a time | Program-level schedule slack in implementation and pilot timelines; the offline architecture (§2.4) is a partial technical mitigation designed for individual-device gaps, not sustained regional outages | Unresolved at program-schedule level |
| Uninstall-before-first-ping data loss | A queued-but-unsynced report is lost if the app is uninstalled before its first existence-ping fires (§4.1.2) | No technical mitigation in V1 | Open, low-frequency residual gap |

### 11.2 Non-Engineering Dependencies

The following require action outside this specification's engineering scope before the related capability can ship to a real customer:

| Dependency | Owner | Blocks |
|---|---|---|
| Legal confirmation of amfori BSCI content-redistribution rights before publishing Performance Area references | Legal | BSCI template general availability (§2.3) |
| Data-residency/localization legal review for Bangladesh, particularly for Labor-domain and grievance data | Legal | Final hosting-region selection (§7) |
| Customer-agreement data-continuity and change-of-control clause drafting | Legal | Full Trust & Portability guarantee (§9) |
| Buyer QA incident-response protocol publication | Legal / Trust & Security | Buyer QA production activation (§4.5.3) |
| Confirmed pilot factory and buyer relationship | Go-to-Market | Buyer-specific checklist mapping (§2.3), empirical SLA validation (§4.2.1), Buyer QA pilot pairing (§4.5.3) |

*None of the items in either table above block continued architecture or UX work on the core specification — each is either a tenant-configurable default already shipped with a validated starting value, or a dependency explicitly owned outside engineering.*

---

## 12. Appendices

### 12.1 Glossary

| Term | Definition |
|---|---|
| **BGMEA** | Bangladesh Garment Manufacturers and Exporters Association — industry trade body, statutory reporting formats |
| **BSCI** | amfori Business Social Compliance Initiative — multi-buyer social-compliance audit methodology; SmartCompli's flagship checklist mapping (§2.3) |
| **RPO / RTO** | Recovery Point Objective / Recovery Time Objective — maximum tolerable data loss and downtime targets for platform disaster recovery (§7.13), distinct from the factory-facing data-portability guarantee (§9) |
| **WCAG** | Web Content Accessibility Guidelines — the web-application accessibility standard targeted at Level AA (§7.10), distinct from the mobile Reporter app's icon-first, low-literacy accessibility design (§4.1.1) |
| **CAP** | Corrective Action Plan — the four-step Report→Triage→Resolve→Verify workflow governing every finding (§4.0) |
| **CAPA** | Corrective and Preventive Action — the remediation and prevention steps a Resolver documents (§4.3.2) |
| **Control Library** | SmartCompli's canonical, framework-independent internal control registry — "one standard, many views" (§2.3) |
| **DIFE** | Department of Inspection for Factories and Establishments — Bangladesh statutory regulator |
| **Escrowed replica** | The physically isolated, read-only database serving Buyer QA queries (§4.5.1) |
| **Higg FSLM** | Higg Facility Social & Labor Module — a labor-compliance audit framework referenced for grievance-channel context |
| **Mock Audit Readiness Score** | The live, rules-based composite readiness percentage on the oversight dashboard (§4.4.4) — never predictive |
| **RCA** | Root Cause Analysis — mandatory structured field on every proof-of-fix submission (§4.3.2) |
| **RMG** | Ready-Made Garments — the sector SmartCompli serves |
| **RSC** | RMG Sustainability Council — the Accord successor; maintains a mandatory CAP-tracking database SmartCompli does not compete with |
| **SLCP** | Social & Labor Convergence Program — a shared buyer data-sharing framework, referenced for future consent-model alignment |
| **SMETA** | Sedex Members Ethical Trade Audit — another widely-used audit methodology |
| **System of Record** | The authority claim SmartCompli explicitly disclaims (§1.3) — a term struck from all product/marketing language |

### 12.2 Requirement Trace Index

*Maps every trace tag used in this specification to its implementing requirement(s), for engineering-handoff completeness.*

| Tag | Implementing FR(s) / Section |
|---|---|
| BR-01 | FR-417 |
| BR-02 | FR-417, FR-105 |
| BR-03 | FR-419 |
| BR-04 | FR-418 |
| BR-05 | FR-411 |
| BR-06 | FR-412 |
| BR-07 | FR-413 |
| BR-08 | FR-415 |
| BR-09 | FR-414, FR-432 |
| BR-10 | FR-501 |
| BR-11 | FR-801 |
| BR-12 | FR-420 |
| BR-13 | FR-102, FR-603 |
| BR-14 | FR-101, FR-604 |
| BR-15 | FR-416 |
| BR-16 | FR-462 |
| BR-17 | FR-501 |
| BR-18 | FR-301 |
| BR-19 | FR-302 |
| BR-20 | FR-303 |
| BR-21 | FR-303, FR-305, FR-306 |
| BR-22 | FR-305 |
| BR-23 | §1.7, FR-303 |
| BR-24 | FR-307 |
| BR-25 | FR-303 |
| BR-26 | FR-400, FR-431, FR-441, FR-451 |
| BR-27 | FR-400, FR-421 |
| BR-28 | FR-400, FR-458 |
| BR-29 | FR-304, FR-457 |
| BR-30 | FR-457 |
| BR-31 | FR-457 |
| BR-32 | FR-445 |
| BR-33 | FR-431 |
| BR-34 | FR-308, FR-461 |
| BR-35 | FR-451 |
| BR-36 | FR-444 |
| BR-37 | FR-438 |
| BR-38 | FR-442, FR-452 |
| BR-39 | FR-443 |
| BR-40 | FR-456 |
| BR-41 | FR-446 |
| BR-42 | FR-460 |
| BR-43 | FR-459, §5.2 |
| BR-44 | FR-433 |
| BR-45 | FR-434 |
| BR-46 | FR-453 |
| BR-47 | FR-454 |
| BR-48 | FR-455 |
| BR-49 | FR-551 |
| BR-50 | FR-471 |
| BR-51 | FR-107, FR-472 |
| BR-52 | FR-108, FR-478 |
| BR-53 | FR-474 |
| BR-54 | FR-474 |
| BR-55 | FR-475 |
| BR-56 | FR-476 |
| BR-57 | FR-477 |
| BR-58 | FR-479 |
| BR-59 | FR-480 |
| BR-60 | FR-481 |
| BR-61 | FR-482 |
| BR-62 | FR-483 |
| BR-63 | FR-484 |
| BR-64 | FR-485 |
| BR-65 | FR-001 |
| BR-66 | FR-002 |
| BR-67 | FR-001, §1.3 |
| BR-68 | §1.5, §9 |
| BR-69 | §1.5, §11 |
| BR-70 | §1.6, §10.4 |
| BR-71 | §10.4 |
| BR-72 | §10.4 |
| BR-73 | §10.4 |
| BR-74 | §10.4 |
| BR-75 | §10.4 |
| BR-76 | FR-106 |
| BR-77 | FR-201 |
| BR-78 | FR-202 |
| BR-79 | FR-203 |
| BR-80 | FR-204, FR-437 |
| BR-81 | FR-205 |
| BR-82 | FR-206 |
| BR-83 | FR-201, FR-202, FR-204 |
| BR-84 | FR-901 |
| BR-85 | FR-902 |
| BR-86 | FR-903, FR-605 |
| BR-87 | FR-904 |
| BR-88 | FR-905 |
| BR-89 | FR-906 |
| BR-90 | FR-907 |
| BR-91 | FR-908 |
| BR-92 | FR-103, FR-601, FR-602 |
| BR-93 | FR-104 |
| BR-94 | FR-492, FR-493 |
| BR-95 | FR-541 |
| BR-96 | FR-421 |
| BR-97 | FR-561–564 |
| BR-98 | FR-565–568 |
| BR-99 | FR-569–571 |
| BR-100 | FR-572–574 |

---

*End of specification.*

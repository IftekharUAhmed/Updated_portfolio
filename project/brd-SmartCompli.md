# Business Requirements Document (BRD): SmartCompli

**Status:** Final
**Date:** August 6, 2026

## Table of Contents

1. [Business Context & Purpose](#1-business-context--purpose)
2. [Business Objectives & KPIs](#2-business-objectives--kpis)
3. [Stakeholders & Personas](#3-stakeholders--personas)
4. [Scope](#4-scope)
5. [Business Requirements](#5-business-requirements)
6. [Risk Register & Dependencies](#6-risk-register--dependencies)

---

## Executive Summary

SmartCompli is a multi-tenant Compliance Capture Layer purpose-built for the Ready-Made Garments (RMG) sector. It replaces paper registers and disconnected spreadsheets with a single, structured system for capturing compliance evidence, tracking corrective action to a verified close, and giving every stakeholder — from the factory floor to the buyer's compliance desk — continuous visibility into a factory's real compliance state.

SmartCompli does not compete with, replace, or claim authority over the institutional systems of record that already govern RMG compliance — RSC's CAP-tracking database, BGMEA's statutory reporting, DIFE's regulatory oversight, or a buyer's own audit systems. Instead, it captures each piece of compliance evidence exactly once, against a single canonical control, and resolves it into as many framework-specific views as a given audit or buyer relationship requires. This "one standard, many views" architecture — the Control Library (Section 5.10) — is what allows SmartCompli to sit underneath every existing compliance system without competing with any of them.

The product is built around six user personas and one non-negotiable rule: every incident or audit finding, at every severity and at every factory regardless of size, moves through an identical four-step Corrective Action Plan (CAP) flow with strict, non-blendable separation of duties. A finding is reported, triaged and assigned, resolved with a documented root cause, and — critically — closed only by a Compliance Officer whose sole job is to verify the evidence against the applicable buyer or framework standard. No account may perform more than one role on a given CAP, and no CAP may be closed on the strength of one person's word alone.

This document sets out the complete set of business requirements, personas, scope boundaries, and open risks governing SmartCompli's initial (V1) release.

---

## 1. Business Context & Purpose

### 1.1 The Problem

The Ready-Made Garments (RMG) sector operates under intense, life-and-safety-critical compliance scrutiny — a legacy of tragedies like Rana Plaza and Tazreen Fashions — yet still manages that compliance with paper registers and disconnected spreadsheets. This mismatch between the stakes of non-compliance and the sophistication of the tooling is the core problem the business exists to solve.

Four compounding failure modes define the current state: data fragmentation and loss (paper registers vulnerable to fire, flood, humidity, pest damage, illegible handwriting, staff turnover); Excel's false sense of control (no audit trail, no enforced workflow, version chaos, no automated alerting); overlapping compliance frameworks (Accord/RSC, buyer-specific audits, BSCI/WRAP/SEDEX/SMETA/Higg/ISO, DIFE, BGMEA each demanding a separate write-up of the same underlying fact); and no leadership visibility until a crisis surfaces it.

The single most corrosive failure mode, and the one this BRD is most substantially reshaped around, is this: a Corrective Action Plan (CAP) has historically been markable "closed" without any evidence of remediation, and often by the same person who reported or performed the fix. This is why the same finding reappears audit after audit.

The business consequence is direct and severe: order cancellations and "Business Hold" notices, buyer-mandated SLA breaches, reputational and cross-buyer blacklisting risk, and — most importantly — direct danger to garment workers' lives.

### 1.2 Governing Positioning — "Compliance Capture Layer," Not "System of Record"

RSC (RMG Sustainability Council, the Accord successor) already operates a mandatory CAP-tracking database for structural/fire/electrical/boiler safety across 1,800+ Bangladesh factories. BGMEA — alongside BKMEA and several major buyers — is separately consulting toward a shared "Digital Factory Passport" / single monitoring system aimed at the same audit-fatigue problem. Sedex/SLCP already holds a large existing buyer data-sharing network.

Given this, SmartCompli shall not attempt to become a second, competing system of record. Every feature in this document is checked against this reframing before inclusion: each one deepens what SmartCompli *captures and surfaces*, and none of them claims primary authority over a record an external system of record already owns.

The Control Library Architecture (Section 5.10) is the concrete technical mechanism that makes this positioning real rather than aspirational. SmartCompli does not maintain a separate, parallel record per framework — the very shape a competing system of record would take. Instead it captures a piece of evidence exactly once against a canonical internal control, and resolves that single record into as many framework-specific views (BSCI, RSC, DIFE, a buyer's own checklist) as needed at export time. "One standard, many views" is therefore not a convenience feature; it is the structural reason SmartCompli can sit underneath RSC, DIFE, BGMEA, and buyer systems without ever competing with them for authority over the underlying fact.

### 1.3 Governing Workflow Mandate — Uniform Rigor, Strict Role Separation, No Size Exceptions

Equally foundational: every incident, at every severity, moves through the identical four-step Corrective Action Plan approval flow, and no user account may ever hold more than one of the platform's operational roles. This mandate governs the shape of nearly every requirement in Section 5.

This mandate extends explicitly to factory size as well as to severity: no factory, regardless of headcount, incident volume, or CAP volume, may substitute an external-sourcing arrangement, a role-blended account, or any other accommodation for the six strict personas and the four-step flow (BR-23).

The four-step flow closes at Step 4 with the Compliance Officer: the Approver's historic closing duty is extracted and given exclusively to the Compliance Officer, a non-blendable operational role provisioned within the existing oversight-cohort persona (BR-25). The set of strictly single-role-enforced operational roles (BR-19-BR-21) is five: Reporter, Approver, Resolver, Compliance Officer, and Buyer QA. No account may hold more than one of these five roles, and the Approver may not close or reopen a CAP under any circumstance.

---

## 2. Business Objectives & KPIs

### 2.1 Business Objectives

| ID | Objective |
|---|---|
| O-01 | Eliminate the "audit fire drill" — replace reactive, manually-assembled audit evidence with continuously-captured, structured evidence |
| O-02 | Protect factory export revenue and worker safety by reducing compliance data loss, incident/finding resolution time, and repeat findings |
| O-03 | Establish a durable initial market position that does not require institutional cooperation or mandate power from RSC or BGMEA |
| O-04 | Guarantee that no safety-critical incident report is ever silently lost to a connectivity gap |
| O-05 | Earn factory trust structurally — through portability and contractual guarantees — rather than through reputation alone, given SmartCompli is an unproven, early-stage vendor |
| O-06 | Build the underlying platform for multi-tenant, multi-factory scale from Day 1, without over-building the V1 customer-facing feature set |
| O-07 | Make "closed" mean something identical for every incident, regardless of severity or factory size, by enforcing a uniform, role-separated verification chain rather than a claim resting on any one individual's word — with no factory-size-based exception of any kind |
| O-08 | Extend continuous, verifiable compliance visibility to a factory's buyers without exposing the platform to unreviewed cross-tenant data-sharing risk |
| O-09 | Deepen enterprise-grade rigor at each of the six personas' points of contact — SLA transparency, delegated-authority continuity, audit-readiness visibility, document/license lifecycle alerting, time-boxed evidence access, and root-cause/effectiveness verification — without introducing a new persona or relaxing the Uniform Rigor Mandate (Section 1.3) |
| O-10 | Detect adoption erosion and operating-environment disruption before either becomes an unrecoverable churn event or a safety event — specifically the "Silent Death" pattern of unadvertised disengagement and the region's political-instability/connectivity risk — through continuous instrumentation and deliberate schedule slack, rather than discovering either only at renewal or during a crisis |
| O-11 | Ensure that a CAP is never certified "closed" without a documented root cause and a domain-expert's check against the specific buyer/framework standard that finding falls under — closing the gap between "the Resolver did something" and "the thing that was done actually satisfies what a real audit will check" — by giving that certification exclusively to a Compliance Officer sub-role distinct from the Approver who triaged the finding |

### 2.2 Key Performance Indicators

| # | Objective | KPI | Target (Post-Adoption) |
|---|---|---|---|
| 1 | Eliminate compliance data loss | % of compliance records digitized and centrally stored (vs. paper/local Excel) | ≥ 95% within 90 days of rollout |
| 2 | Accelerate incident resolution | Average Incident/Finding Resolution Time (report → verified closure) | Reduce by ≥ 50% vs. baseline |
| 3 | Improve audit outcomes | Audit Pass Rate (Accord/RSC, buyer, DIFE, BSCI/SMETA) | ≥ 90% first-pass rate |
| 4 | Reduce repeat findings | % of Corrective Actions that reappear in subsequent audits | < 5% recurrence rate |
| 5 | Increase proactive reporting culture | Number of floor-level incident reports submitted per month | Sustained month-over-month increase |
| 6 | Ensure SLA compliance with buyers | % of CAPs closed within buyer-mandated SLA windows | ≥ 98% on-time closure |
| 7 | Reduce time spent preparing for audits | Hours of manual preparation required per audit cycle | Reduce by ≥ 70% |
| 8 | Improve leadership visibility | % of the Factory Admin / Management / Monitor / Compliance Officer cohort actively using the executive dashboard weekly | ≥ 80% weekly active usage |
| 9 | System reliability & adoption | User adoption rate across target personas (Reporter, Approver, Resolver, and the Compliance Officer sub-role) | ≥ 85% active usage within 60 days |
| 10 | Reduce compliance-driven business risk | # of "Business Hold" / order-cancellation events attributable to compliance failure | Zero incidents post full adoption |
| 11 | Guarantee no safety data loss from connectivity gaps | % of offline-queued incident reports successfully synced without data loss | 100% within 24 hours of reconnect |
| 12 | Reduce duplicate compliance documentation effort | Avg. # of separate manual write-ups required per finding across frameworks | 1 (single capture, auto-mapped) vs. baseline of 3-4 |

### 2.3 Additional KPI Signals

| Signal | Description | Status |
|---|---|---|
| Detection-and-escalation window | % of offline-queued reports whose outcome (arrived, or detected-and-escalated) is known within a stated window | Threshold TBD, pending pilot data |
| Pilot success metric for initial GTM segment | Audit-prep-time reduction achieved within a defined pilot window | A 90-day pilot success-metric window |
| Compliance Officer process-integrity rate | % of Compliance Officer closures that are never later found deficient (e.g., via an anonymous flag or a downstream audit finding) | Illustrative target only, no baseline yet; keeps Compliance Officer evaluation on process integrity rather than closure speed (BR-42) |
| Approver triage-integrity rate | % of Approver assignments/validations that are never later found to have been mis-triaged (e.g., misrouted to an unqualified Resolver, or a severity miscall caught at Step 4) | Illustrative target only, no baseline yet; keeps Approver evaluation on assignment accuracy rather than throughput (BR-37); mitigates R-25 |
| Mock Audit Readiness Score accuracy | Correlation between the live Mock Audit Readiness Score shown on the Factory Admin dashboard (BR-16) and the factory's actual next real-audit outcome | Not yet defined; the score's underlying weighting formula is itself pending pilot definition (R-20) |
| Adoption health / "Silent Death" index | Composite signal — days since last login and report/CAP submission-rate trend versus the factory's own rolling baseline — monitored per account and per factory (BR-95) | Threshold TBD; catches disengagement invisible to point-in-time activation metrics like KPI #9; mitigates R-23 |

---

## 3. Stakeholders & Personas

| Stakeholder | Role / Interest |
|---|---|
| **Reporter** *(Primary Data Contributor)* | Frontline floor staff filing incident reports; needs a bilingual, icon-first, offline-tolerant experience on either a shared factory device or a personal (BYOD) smartphone, with lightweight per-report identity confirmation, and the option to attach a short voice/audio log alongside a photo (BR-15). This persona is also where the **Internal Auditor** stakeholder maps: a factory employee who runs scheduled, checklist-based internal audits and logs findings before a buyer arrives uses this same Reporter account and permission set — never a separate account type — but does so through a Dedicated Internal Audit Mode/Section (BR-96) that keeps structured audit findings visually and structurally distinct from ad-hoc floor incidents. Like every other Reporter-sourced finding, an Internal Auditor's findings enter the identical four-step CAP flow (Section 5.3) with no shortcut; the Internal Auditor never triages, assigns, verifies, or closes a CAP — those remain the Approver's and Compliance Officer's exclusive duties. |
| **Approver** *(Operational Gatekeeper — Steps 1→2)* | The sole checkpoint after an incident or audit finding is reported: validates the issue and assigns it to a Resolver. Logs in exclusively as Approver — never blended with any other role. Works from a queue showing a live, per-CAP SLA countdown for the triage/assignment leg (BR-33) and may temporarily delegate approval authority to another qualified Approver when absent (BR-24). The Approver does not verify proof-of-fix or close/reopen a CAP under any circumstance — that duty belongs exclusively to the Compliance Officer (BR-26, BR-29, BR-25). Evaluated on triage/assignment integrity, not throughput (BR-37). Is structurally denied visibility of any Labor grievance case that names them as a party or an accused (BR-94). |
| **Resolver** *(CAP Executor — Step 3)* | Performs the physical (or procedural, for non-physical findings) remediation, conducts and documents a structured Root Cause Analysis and the CAPA taken (BR-36), and submits proof, including a tagged record of materials/items used and their cost (BR-32). Logs in exclusively as Resolver; cannot verify or close their own CAP under any circumstance — that duty belongs exclusively to the Compliance Officer, never the Approver, never the Resolver themselves. |
| **Factory Admin / Management / Monitor / Compliance Officer** *(Executive & Operational Oversight Cohort — includes the Compliance Officer, Step 4 Domain-Expert Closer)* | Monitors the CAP pipeline in aggregate (dashboards, trends, overdue counts, a live Mock Audit Readiness Score, tiered document/license expiry alerts, and adoption/data-freshness health metrics, BR-95). Also the purchasing SaaS customer. Within this one persona, the **Compliance Officer** is an exclusively-provisioned, non-blendable sub-role (BR-25) — not automatically granted to a generic Factory Admin, Management, or Monitor account — that alone verifies Resolver-submitted evidence against the applicable buyer/framework standard and officially Closes or Reopens the CAP (Step 4; BR-26, BR-28). The Compliance Officer works from their own live, per-CAP SLA queue for the verification/closing leg (BR-35) and may temporarily delegate that authority to another qualified Compliance Officer when absent (BR-34), mirroring the Approver's delegation mechanism. Every Compliance Officer closure generates a serialized certification number individually traceable to that account (BR-40). Any cohort member — Compliance Officer included — named as a party or accused in a Labor grievance is structurally denied visibility of that specific case (BR-94); if the entire cohort is implicated in the same grievance, it escalates to the External/Third-Party Auditor. |
| **External / Third-Party Auditor** *(Verification Stakeholder)* | This is the persona the **External Auditor** stakeholder maps onto: an outside person or organization — an Accord/RSC inspector, BSCI/SMETA auditor, buyer compliance team member, certification-body auditor, or DIFE inspector — conducting scheduled or surprise official audits and reporting to the buyer or certification body. Needs scoped read-only access via a time-boxed, auto-expiring evidence link rather than a standing account (BR-63), and a tamper-evident evidence trail. |
| **Buyer QA / Sourcing Representative** *(External Stakeholder — in-scope for V1)* | Brand-side compliance/QA representative monitoring a supplier factory's compliance status remotely, between physical audits, via a scoped, read-only, exclusively-Buyer login. Sees any process exception visibly flagged rather than silently normalized (BR-49), and sees an explicit withheld-item marker rather than a falsely clean report whenever the factory has withheld an item pending review (BR-64). |
| **RSC / DIFE / BGMEA / Buyer compliance systems** *(External Systems of Record — not customers)* | Systems whose records SmartCompli's output must feed evidence into; SmartCompli must never claim to replace or hold primary authority over these. |
| **SmartCompli business/GTM function** | Needs an initial, reachable market segment that does not require RSC/BGMEA institutional cooperation to begin selling. |

---

## 4. Scope

### 4.1 In-Scope for Version 1 (MVP)

**Deployment scope**
- V1 user-facing functionality is scoped to a single factory's day-to-day operations; the underlying platform is architected as multi-tenant SaaS from Day 1.

**Core compliance tracking**
- Digital registers for four domains: Structural, Fire, Electrical, Labor.
- Hybrid configurable checklist templates: generic Accord/RSC and BSCI/SMETA structural templates, statutory DIFE and BGMEA reporting formats, and at least one flagship buyer's exact checklist (buyer TBD, pending pilot factory selection).
- Cross-framework mapping: a single finding or CAP tagged once, surfaced in every relevant framework export.
- Scheduled and ad-hoc inspection logging with timestamp and inspector identity.

**Incident reporting**
- Mobile-first, bilingual (Bangla/English toggle), icon-first incident reporting with photo as primary evidence, for the Reporter role.
- A short in-app voice/audio log (fixed durations: 10, 15, or 30 seconds) that the Reporter may attach alongside the photo, as a supplementary evidence channel (BR-15).
- Works on both factory-issued shared devices and personal (BYOD) smartphones.
- Lightweight PIN/photo-based per-report identity confirmation on shared devices.
- Local capture and queuing when offline, with a persistent "pending sync" indicator and automatic background sync on reconnect.
- Report routing to the Approver for triage.

**Corrective Action Plan (CAP) management — uniform, role-separated, four-step, no exceptions**
- Every incident or audit finding, regardless of severity or factory size, moves through the identical sequence: Reporter reports → Approver validates and assigns → Resolver fixes, conducts Root Cause Analysis, executes CAPA, and submits evidence → Compliance Officer verifies the evidence against the applicable buyer/framework standard and Closes or Reopens the CAP. No incident category, severity level, or factory size may skip, shorten, vary, or externally substitute this sequence (BR-26, BR-27, BR-23).
- Strict, mutually-exclusive role-based logins: Reporter, Approver, Resolver, Compliance Officer, and Buyer QA are separate account/role types; no account or session may act as more than one. The Compliance Officer is provisioned as an exclusive sub-role within the Factory Admin/Management/Monitor/Compliance Officer persona (BR-25) — not automatically held by every account in that persona.
- Anti-rubber-stamp verification requirements, scoped per Section 5.4 (photo-diff, in-app-only camera capture, serialized certification numbers, notarized proof bundle, incentive realignment, visibly-flagged exceptions) — explicitly excluding a minimum-dwell-time gate on the Close action and any randomized re-review by a second Compliance Officer.
- Resolver material-used tagging on every proof-of-fix submission (BR-32); Resolver structured Root Cause Analysis/CAPA capture on every proof-of-fix submission (BR-36); Approver dynamic per-CAP SLA countdown on the operational queue (BR-33); Approver time-boxed delegated authority for planned absence (BR-24); Approver triage-integrity performance metric (BR-37); Compliance Officer dynamic per-CAP SLA countdown on their own verification/closing queue (BR-35); Compliance Officer time-boxed delegated authority for planned absence (BR-34).
- Automated reminders and escalation for overdue CAPs at both the assignment stage and the resolution stage.

**Internal audit workflow — mapped onto the Reporter persona, not a new persona**
- A Dedicated Internal Audit Mode/Section within the Reporter interface for scheduled, checklist-based internal-audit findings, structurally distinct from ad-hoc floor incident reporting, reusing the existing configurable checklist templates (BR-02) and scheduled-inspection logging (BR-04) (BR-96; see Section 5.13).

**Role-based access control**
- Distinct, mutually-exclusive permission levels for Reporter, Approver, Resolver, Factory Admin/Management/Monitor/Compliance Officer, read-only External/Third-Party Auditor, and scoped read-only Buyer QA.

**Reporting & dashboards**
- Approver operational queue with dynamic SLA countdown (BR-33); Resolver task list; Factory Admin/Management/Monitor/Compliance Officer combined operational-and-executive dashboard, including a live Mock Audit Readiness Score (BR-16) and tiered document/license expiry alerting (BR-17); Buyer QA read-only remote dashboard (architecture per Section 5.5); exportable audit-ready reports (PDF/CSV) per domain, framework, and date range (BR-11).

**Document & evidence management**
- Attachment support for photos, voice/audio logs, certificates, inspection documents; append-only, event-sourced audit trail with all process exceptions (e.g., back-dated entries) visibly flagged, never silently normalized (BR-49); notarized (hashed + timestamped) proof-of-fix bundles.

**Notifications**
- Automated alerts for upcoming inspections, certification/document/license renewals (90/60/30-day tiers, BR-17), overdue CAPs (in-app; email/SMS as feasible).

**Strategic/trust requirements**
- Positioning as a Compliance Capture Layer, never a System of Record (Section 1.2, Section 5.6).
- Initial GTM targeting of small/mid-sized and subcontractor factories (Section 5.7).
- The Layered Safety Guarantee mechanisms — existence-ping, periodic manifest, SMS-independent urgent channel, accountable escalation (Section 5.8).
- The Tier-1 Day-1 data-portability guarantees — self-serve export, factory-owned shadow copy, open export schema, contractual continuity clause (Section 5.9).
- The Buyer QA and External Auditor data-sharing/disclosure architecture, launch-gated pending a scoped security/data-sharing review (Section 5.5).
- The Control Library Architecture underlying all cross-framework mapping (Section 5.10); the Labor grievance channel with structural confidentiality/recusal (Section 5.11); adoption/data-freshness health instrumentation (Section 5.12).
- Proposed enhancements pending stakeholder confirmation — CAPA effectiveness follow-up verification, asset/location QR-tagging, fire/evacuation-drill CAP linkage, and a sub-contracted production-unit declaration registry (Section 5.14).

### 4.2 Out-of-Scope for Version 1

- Multi-factory / Group-level rollup dashboards — deferred to V2.
- Multi-occupancy / shared-building compliance responsibility.
- Buyer QA self-service account creation and portal configuration — buyers configuring their own checklist templates, onboarding without factory involvement, or a multi-factory aggregated portfolio view remain V2 considerations.
- Native ERP, HRMS, or payroll integrations. The Resolver's Material Used Tagging (BR-32) captures cost/material data for compliance-record purposes only and is explicitly not an inventory or procurement system; it does not integrate with or replace ERP-side material tracking.
- Advanced analytics / predictive risk scoring. The Mock Audit Readiness Score (BR-16) is a rules-based composite of open items, not a predictive model, and shall not be marketed as one.
- Full offline functionality across all modules — offline capture is scoped specifically to the Reporter's incident flow (including the voice/audio log, BR-15) and the Resolver's proof-submission step; broader offline support elsewhere is V2.
- Automated regulatory filing or direct submission to DIFE/Accord/RSC/BGMEA systems.
- In-app training/e-learning modules beyond basic renewal reminders.
- UI languages beyond Bangla and English.
- Custom audit framework builder.
- Sedex/SLCP export/import compatibility — treated as a fast-follow, not yet confirmed by the stakeholder as final.
- A direct RSC data export/import path — an open, undecided integration question.
- Third-party notarized hash/escrow of the compliance event log (Tier 2 trust mechanism) — roadmap-gated, never a launch-day claim.
- Minimum-Dwell-Time Gate on Compliance Officer closure — considered and explicitly rejected, not merely omitted. The Compliance Officer's Close action shall not be artificially delayed; whoever is logged in as Compliance Officer controls the pace of their own review (BR-46).
- Randomized Spot-Audit re-review of closed CAPs by a second Compliance Officer — considered and explicitly rejected. There is exactly one Compliance Officer level/access per CAP in this system; a closure is not subject to a mandatory second-Compliance-Officer cross-check (BR-47).
- Cold-read verification mode and periodic Compliance-Officer-Resolver pairing rotation — excluded for consistency with the two rejections above (BR-48).

---

## 5. Business Requirements

Requirements are numbered sequentially (BR-01 through BR-100) for reference only; numbering does not imply priority. Each requirement is a "shall" statement.

### 5.1 Foundational Compliance & Platform Requirements

| ID | Requirement |
|---|---|
| BR-01 | SmartCompli shall provide digital compliance registers for four domains: Structural, Fire, Electrical, and Labor. |
| BR-02 | SmartCompli shall provide a hybrid, curated set of configurable inspection checklist templates: generic Accord/RSC and BSCI/SMETA structural templates, statutory DIFE and BGMEA reporting formats, and at least one flagship buyer's exact checklist. |
| BR-03 | SmartCompli shall allow a single inspection finding or CAP to be tagged as satisfying multiple applicable frameworks at once, captured once and surfaced in every relevant export/report. |
| BR-04 | SmartCompli shall support scheduled and ad-hoc inspection logging, recording timestamp and inspector identity for each entry. |
| BR-05 | SmartCompli's Reporter flow shall be mobile-first, bilingual (persistent Bangla/English toggle), and icon-first, with photo capture as the primary evidence method and text as a secondary layer. |
| BR-06 | SmartCompli's mobile reporting experience shall function equally well on factory-issued shared devices and on personal (BYOD) smartphones, without assuming either exclusively. |
| BR-07 | SmartCompli shall require a lightweight, few-second identity confirmation step (PIN entry or photo/roster tap) on every report filed from a shared device, attributing the report to the correct individual without a full login. |
| BR-08 | SmartCompli shall capture and queue an incident report (including photo) locally on-device the instant it is submitted when offline, display a persistent "pending sync" indicator, and sync automatically in the background once connectivity returns. |
| BR-09 | SmartCompli shall route each submitted report to the Approver responsible for triage. |
| BR-10 | SmartCompli shall generate automated reminders and escalation for overdue CAPs at both the assignment stage (Approver has not triaged) and the resolution stage (Resolver has not submitted proof), as well as for upcoming inspections and certification renewals. |
| BR-11 | SmartCompli shall produce exportable, audit-ready reports (PDF/CSV) filterable by compliance domain, framework, and date range. |
| BR-12 | SmartCompli shall support attachment of photos, certificates, and inspection documents to specific compliance records. |
| BR-13 | SmartCompli's data layer shall be append-only and event-sourced: every change to a compliance record shall be captured as an immutable, timestamped event, with current state derived from event history rather than overwritten in place. |
| BR-14 | SmartCompli's underlying platform (data model, tenant isolation, access boundaries) shall be architected for multiple independent factory-group customers (multi-tenant SaaS) from Day 1, even though V1's customer-facing feature set is scoped to a single factory's operations. |
| BR-15 | SmartCompli shall allow the Reporter to attach a voice/audio recording, of a fixed selectable duration (10, 15, or 30 seconds), to an incident report as a supplementary evidence channel alongside the required photo. The recording shall be captured within the SmartCompli application itself, with no upload path from the device's gallery or file system, consistent with the in-app-capture-only principle established in BR-39. |
| BR-16 | SmartCompli's Factory Admin/Management/Monitor/Compliance Officer dashboard shall display a live, continuously-recalculated Mock Audit Readiness Score (e.g., "88% compliant") derived from open/overdue CAPs, expired or soon-to-expire documents and licenses, and outstanding checklist gaps across all in-scope frameworks. The score's underlying weighting formula is a pilot-validated parameter, not fixed at launch (see R-20). |
| BR-17 | SmartCompli shall generate tiered alerts — at 90, 60, and 30 days before expiry — for every tracked certificate, license, or compliance document, with alert urgency and visibility increasing as the expiry date approaches. |

### 5.2 Personas & Strict Role-Based Access Control

*Resolves separation-of-duties concerns at the account-architecture level, without any factory-size-based exception (BR-23). The Compliance Officer is formalized as a fifth strictly-enforced, non-blendable operational role (BR-25), carved out of the existing oversight-cohort persona rather than added as a new persona — the six-persona count from BR-18 is unchanged.*

| ID | Requirement |
|---|---|
| BR-18 | SmartCompli shall define exactly six V1 user-facing personas: Reporter, Approver, Resolver, Factory Admin/Management/Monitor/Compliance Officer, External/Third-Party Auditor, and Buyer QA. The Factory Admin/Management/Monitor/Compliance Officer persona's members include the Factory Admin, Management, Monitor, and Compliance Officer titles; of these, only the Compliance Officer sub-role carries CAP-closing authority (BR-25). This does not change the count of six personas. |
| BR-19 | Every user account shall be provisioned as exactly one of five operational role types (Reporter, Approver, Resolver, Compliance Officer, Buyer QA); no account shall be provisioned with, or capable of switching into, more than one of these roles. |
| BR-20 | No session shall permit a user to act in more than one role at a time, regardless of how many distinct role-accounts that individual may separately hold. |
| BR-21 | The system shall enforce BR-19 and BR-20 at the permission layer, not merely through UI convention or process guidance — an attempt to perform an action outside an account's single assigned role shall be rejected by the system. |
| BR-22 | SmartCompli shall enforce distinct role-based permission levels for Reporter, Approver, Resolver, Factory Admin/Management/Monitor/Compliance Officer, read-only External/Third-Party Auditor, and scoped read-only Buyer QA. |
| BR-23 | SmartCompli's six-persona model, operational-role account structure (BR-19-BR-21; five roles including the Compliance Officer, see BR-25), and four-step CAP flow (Section 5.3) shall apply uniformly to every factory regardless of headcount, incident volume, or CAP volume. No factory-size-based exception, external role-sourcing arrangement, or role-blending accommodation shall be implemented or offered. |
| BR-24 | An Approver shall be able to delegate their approval authority to another qualified Approver account for a defined, time-boxed period (e.g., planned leave). The delegation shall be recorded as an explicit, auditable event capturing the delegating Approver, the receiving Approver, and the effective window; it shall never create a blended-role or shared account (per BR-19-BR-21), and it shall automatically expire and revert to the original Approver at the end of the window without requiring a manual reversal step. |
| BR-25 | Within the Factory Admin/Management/Monitor/Compliance Officer persona, the Compliance Officer capability — verifying Resolver-submitted evidence against the applicable buyer/framework standard and Closing or Reopening a CAP (Section 5.3) — shall be provisioned as an exclusive, separately-flagged permission. It shall never be granted automatically to an account provisioned as Factory Admin, Management, or Monitor within that same persona; only an account explicitly designated Compliance Officer may perform a Step-4 action. This persona remains a single stakeholder category for the purposes of BR-18's six-persona count — this requirement is an internal permission boundary within that one persona, not a new persona — but is enforced at the permission layer per BR-21 exactly as the other four operational roles are. |

### 5.3 The Uniform Corrective Action Plan (CAP) Approval Flow — Domain-Expert Closer Model

*Resolves the risk of a CAP historically closeable on one person's word alone, with no independent verification. The flow's fourth step is extracted from the Approver and given exclusively to the Compliance Officer sub-role (BR-25) — a domain expert checking evidence against the specific buyer/framework standard the finding falls under, not merely confirming a photo was taken.*

| ID | Requirement |
|---|---|
| BR-26 | Every incident or audit finding, regardless of severity classification (Critical, High, Medium, or Low) or factory size, shall follow the identical four-step CAP approval sequence: (1) **Reporter** reports the incident or audit finding; (2) **Approver** (Operational Gatekeeper) validates the issue and assigns it to a Resolver; (3) **Resolver** performs the fix, conducts and documents a Root Cause Analysis, executes the CAPA, and submits evidence (BR-36); (4) **Compliance Officer** (the domain-expert sub-role within the oversight cohort, BR-25) verifies the evidence against the applicable buyer/framework standard and officially Closes or Reopens the CAP. The Approver's role in this sequence ends at Step 2; the Approver has no verification or closing authority at Step 4 under any circumstance. |
| BR-27 | No incident category, severity level, or factory configuration shall be permitted to skip, shorten, auto-approve, or otherwise vary the sequence defined in BR-26. Severity-based tiering of process rigor is explicitly rejected as a design approach for V1. This applies identically to findings created via the Internal Audit Mode (BR-96, Section 5.13): an internal-audit-sourced finding is not permitted to bypass, shorten, or auto-close relative to an ad-hoc floor incident. |
| BR-28 | The CAP shall carry the state machine Open → In Progress → Pending Verification → Closed, with a **Reopened** state re-entering In Progress when Step 4 rejects the submitted evidence. Each transition is owned by the role defined in BR-26: Open on Reporter submission, In Progress on Approver assignment (or on Compliance Officer reopening, per below), Pending Verification on Resolver evidence submission, Closed on Compliance Officer verification, Reopened on Compliance Officer rejection of the submitted evidence — which routes the CAP back to the Resolver with a mandatory rejection-reason note, never back to the Approver, since the finding itself was already correctly triaged. |
| BR-29 | Neither the Resolver who submitted evidence on a given CAP, nor the Approver who triaged/assigned it, shall ever be permitted to also perform the Compliance Officer's Step-4 verification/closing action on that same CAP. Closing authority belongs exclusively to a Compliance Officer account distinct from both. This constraint shall be enforced at the permission layer per BR-21. |
| BR-30 | No algorithmic or automated process shall auto-approve, auto-verify, or auto-close a CAP in place of a human Compliance Officer's Step-4 action, for any severity level. |
| BR-31 | No CAP-closure requirement (e.g., a second-Compliance-Officer check, an authority-level threshold, or an alternate dispatch order) shall vary by incident severity; any such variation identified during design shall be treated as a form of rejected severity-tiering under BR-27. |
| BR-32 | On every proof-of-fix submission, the Resolver shall be able to tag the materials/items used in the fix and their associated cost, either from a factory-configurable catalogue or free-text entry, captured as structured data attached to that CAP's event record. This is a compliance-record feature only and does not constitute an inventory or procurement system (see Section 4.2). |
| BR-33 | The Approver's operational queue shall display a live, per-CAP SLA countdown computed from the deadline mandated by the applicable framework, buyer, or statutory requirement, dynamically recalculated as time elapses, with the queue re-prioritized so the CAP closest to SLA breach surfaces first. This countdown covers the triage/assignment leg only; the verification/closing leg has its own, separate countdown at BR-35. |
| BR-34 | A Compliance Officer shall be able to delegate their Step-4 verification/closing authority to another qualified Compliance Officer account for a defined, time-boxed period (e.g., planned leave), mirroring the Approver's delegation mechanism (BR-24). The delegation shall be recorded as an explicit, auditable event capturing the delegating Compliance Officer, the receiving Compliance Officer, and the effective window; it shall never create a blended-role or shared account (per BR-19-BR-21, BR-25), and it shall automatically expire and revert to the original Compliance Officer at the end of the window without requiring a manual reversal step. Mitigates R-26. |
| BR-35 | The Compliance Officer's operational queue shall display a live, per-CAP SLA countdown for the verification/closing leg specifically — computed from the deadline mandated by the applicable framework, buyer, or statutory requirement minus time already consumed at Steps 1-3 — dynamically recalculated as time elapses, with the queue re-prioritized so the CAP closest to overall SLA breach surfaces first. This is a distinct queue and countdown from the Approver's (BR-33), reflecting that the CAP's total SLA clock now spans two separate custody legs. |
| BR-36 | Every proof-of-fix submission shall include a structured Root Cause Analysis field (at minimum, a free-text root-cause narrative; a guided method such as 5-Whys or a category-tagged root-cause taxonomy is a pilot-validated parameter, not fixed at launch) and a description of the CAPA (Corrective and Preventive Action) executed, distinct from and in addition to the materials/cost tagging of BR-32. This gives the Compliance Officer's Step-4 verification (BR-26) a documented root cause and corrective/preventive action to actually check against the buyer/framework standard, rather than only a before/after photo. |
| BR-37 | Approver performance shall be evaluated on triage/assignment-integrity metrics (e.g., the rate at which an assignment is later found mis-routed or mis-triaged, caught at Step 4 or via BR-43's flag channel) rather than on assignment throughput (e.g., CAPs triaged per unit time); the system shall not surface or promote a "CAPs triaged per week" style metric as an Approver performance indicator. This mirrors the process-integrity discipline BR-42 already applies to the Compliance Officer's closing action, applied to the Approver's now-narrower assignment action, to offset the accountability the split removes from the Approver's step. Mitigates R-25. |

### 5.4 Anti-Rubber-Stamp Verification Requirements

*Resolves the risk that Step 4 of BR-26 collapses into a low-scrutiny formality. Step 4 is the Compliance Officer's action, not the Approver's (Section 5.3, BR-25).*

| ID | Requirement |
|---|---|
| BR-38 | The Resolver shall submit a same-angle "after" photo alongside the original incident photo for every proof-of-fix submission; the system shall render a visual before/after comparison for the Compliance Officer's review. |
| BR-39 | All incident and proof-of-fix photos shall be captured within the SmartCompli application itself, with no gallery-upload path available; each photo shall embed GPS, timestamp, and device-attestation metadata. |
| BR-40 | Every Compliance Officer closure action shall generate a serialized certification number permanently and individually traceable to that Compliance Officer's own account record. |
| BR-41 | Every proof-of-fix submission (including its Root Cause Analysis and CAPA description, BR-36) shall be hashed and timestamped into the append-only event log (BR-13) at the moment of submission, independent of and prior to the Compliance Officer's review of that submission. |
| BR-42 | Compliance Officer performance shall be evaluated on process-integrity metrics (e.g., the rate at which a closure is later found deficient via BR-43's flag channel) rather than on closure throughput (e.g., CAPs closed per unit time); the system shall not surface or promote a "CAPs closed per week" style metric as a Compliance Officer performance indicator. The Approver's own now-narrower action gets its own parallel integrity metric at BR-37, so this split does not simply move the throughput-incentive risk upstream unaddressed. |
| BR-43 | The system shall provide an anonymous flag channel through which a Reporter, a Resolver, an Approver, or a Compliance Officer may flag a specific closed CAP as suspicious without routing through the Compliance Officer who closed it; flags shall route directly to the Factory Admin/Management/Monitor/Compliance Officer cohort or an External Auditor. |
| BR-44 | Where a factory defines incident-category qualifications (e.g., an electrical finding requiring an electrician-qualified Resolver account and a safety-qualified Approver account), the system shall support routing a finding only to accounts holding the matching qualification; this routing varies by incident category and available personnel, not by severity, and does not conflict with BR-27. |
| BR-45 | Where more than one qualified Approver account exists for a given category, the system may route a finding to whichever qualified Approver account is currently available, provided this remains a single-Approver assignment per CAP consistent with BR-46. |
| BR-46 | The system shall not implement a Minimum-Dwell-Time Gate on the Compliance Officer's Close action. The Close action shall be enabled immediately upon the Compliance Officer reaching the verification screen; the Compliance Officer controls the pace of their own review. |
| BR-47 | The system shall not implement a Randomized Spot-Audit mechanism that reopens an already-closed CAP for review by a second Compliance Officer. There is exactly one Compliance Officer level/access per CAP in SmartCompli; a CAP closure by the assigned Compliance Officer is final and is not subject to a mandatory second-Compliance-Officer cross-check (distinct from the ordinary Reopen path of BR-28, which is the same Compliance Officer's own deliberate rejection of insufficient evidence, not an externally-imposed re-review). |
| BR-48 | The system shall not implement cold-read verification (concealing the Resolver's identity from the reviewing Compliance Officer) or periodic Compliance-Officer-Resolver pairing rotation, as both introduce randomized review variation inconsistent with the single, deterministic Compliance-Officer-controls-the-flow model established by BR-46-BR-47. |
| BR-49 | Any exception to standard process timing or sequence — including, at minimum, a back-dated log entry, a retroactively-created record, or a manual override of the normal CAP sequence — shall be visibly and permanently flagged in the record itself, in the Factory Admin's internal view, and in any external-facing export (Buyer QA or Auditor). No such exception shall be rendered indistinguishable from a normally-timed entry in any view of the data. |

### 5.5 External Disclosure Architecture — Buyer QA & External Auditor

*Resolves the risk of Buyer QA moving into V1 scope without the security/data-sharing review that justifies its inclusion; also covers the External Auditor's evidence-access model.*

| ID | Requirement |
|---|---|
| BR-50 | Buyer QA shall be its own strictly-scoped, exclusive role login per BR-19-BR-21 — never a blended account, and never proxied through another role's session. |
| BR-51 | Buyer QA queries shall be served from a purpose-built, read-only "escrowed" replica containing only pre-approved fields for that specific tenant-buyer pairing, physically isolated from the operational multi-tenant database, so that a misconfiguration of the replica cannot expose data belonging to any other tenant or buyer relationship. |
| BR-52 | SmartCompli shall not activate a live Buyer QA account against any real factory-buyer pairing until a scoped security and data-sharing review of the Buyer QA access boundary has been completed and signed off. The Buyer QA account type, escrowed-replica architecture, and field-scoping engine may be built and tested in V1 ahead of this review; only production activation for a real pairing is gated. |
| BR-53 | A configurable, factory-controlled visibility policy shall govern exactly which fields (CAP status, verification chain, root-cause narrative text, photos) are exposed to a given Buyer QA account, following a minimum-necessary disclosure principle. |
| BR-54 | The factory and the buyer shall each be able to set their own side of a bilateral visibility arrangement — the factory sets a ceiling of what is shareable; the buyer sets what it wants surfaced within that ceiling. |
| BR-55 | Buyer QA access grants shall be time-boxed and auto-expiring (illustratively, a 90-day renewable token tied to an active sourcing purchase order) rather than a permanent standing account. |
| BR-56 | SmartCompli shall support a "cooling glass" initial rollout mode in which a Buyer QA account sees aggregated status/trend information only, without finding-level detail, until the factory explicitly unlocks specific findings for that buyer. |
| BR-57 | Buyer QA's permission and consent model shall be based on an existing, already-trusted data-sharing consent framework (e.g., Sedex/SLCP's or the Social & Labor Convergence Program's), rather than an entirely bespoke model, where feasible. |
| BR-58 | The security review required by BR-52 shall be scoped specifically to the Buyer QA access boundary (not the full platform), and shall include, at minimum, an automated cross-tenant isolation test suite run as a CI gate on every deploy, targeting the Buyer QA access path specifically. |
| BR-59 | SmartCompli shall conduct a "chaos audit" — a red-team exercise deliberately misusing a real test Buyer QA account to probe for access beyond its intended scope — prior to activating any real Buyer QA pairing. |
| BR-60 | Buyer QA shall launch first as a single, tightly scoped pilot pairing (one factory, one buyer, SmartCompli) under a bespoke data-sharing agreement, before any broader rollout. |
| BR-61 | SmartCompli shall publish a public, continuously-updated Trust & Security Status disclosure describing which Buyer QA security controls exist today versus are in progress. |
| BR-62 | SmartCompli shall pre-commit, publicly, to an incident-response protocol specifically covering a Buyer QA scoping failure (notification timeline and remediation steps), established prior to BR-52's review being signed off. |
| BR-63 | External Auditor access to an evidence or report pack shall be delivered via a time-boxed, auto-expiring ("self-destructing") link — valid for a defined window or a defined number of views, whichever is reached first — rather than a standing account, consistent with the minimum-necessary-disclosure principle established for Buyer QA. This applies to Buyer QA report-pack sharing as well, wherever a pack is shared outside the live dashboard. |
| BR-64 | Where a factory withholds a specific item or finding from a Buyer QA report pack pending internal review (per BR-53's minimum-necessary-disclosure policy), the Buyer QA view shall display an explicit marker — e.g., "1 item withheld pending review" — rather than presenting a report that appears fully clean and complete. A withheld item shall never simply be omitted without indication. |

### 5.6 Positioning — "Compliance Capture Layer," Never "System of Record"

| ID | Requirement |
|---|---|
| BR-65 | SmartCompli shall be positioned, marketed, and contractually described exclusively as a **Compliance Capture Layer.** No product surface, marketing material, or contract may state or imply that SmartCompli replaces, supersedes, or holds primary authority over any record maintained by RSC, DIFE, BGMEA, or a buyer's own systems. The term "System of Record" shall be struck from all marketing and product language. |
| BR-66 | Where a finding has been submitted to an external system of record (e.g., RSC), SmartCompli shall retain that system's confirmation reference as linked metadata and shall never present its own copy as the authoritative version of that submission. |
| BR-67 | Customer-facing language describing SmartCompli's value shall remain outcome-based; "Compliance Capture Layer" is internal/strategic framing, not a mandated customer-facing phrase, but the underlying positioning behavior is required regardless of the copy used. |
| BR-68 | Where a factory's obligations depend on Sedex/SLCP data-sharing, SmartCompli's roadmap shall treat export/interoperability with that ecosystem as a planned fast-follow rather than a Day-1 launch requirement, and shall never market itself as a Sedex/SLCP replacement. |
| BR-69 | Whether V1 requires a direct RSC data export/import path, versus generating RSC-formatted evidence for human submission only, is an open integration decision and shall be treated as open, not decided by default, going into the PRD phase. |

### 5.7 Target Market — Initial Go-to-Market Segment

| ID | Requirement |
|---|---|
| BR-70 | SmartCompli's initial commercial go-to-market shall explicitly target small and mid-sized RMG factories and subcontractor/2nd-tier factories — the segment BGMEA's institutional tooling structurally underserves. |
| BR-71 | The onboarding and sales motion for this segment shall be near-zero-touch. |
| BR-72 | SmartCompli shall offer a free or discounted pilot with a defined, time-boxed success metric (illustratively, audit-prep-time reduction within a 90-day window). |
| BR-73 | The business shall pursue at least two to three parallel pilot factory relationships rather than depending on a single pilot. |
| BR-74 | GTM execution shall leverage the RMG owner network via peer word-of-mouth and shall not require BGMEA's institutional blessing to begin. |
| BR-75 | Buyers/brands may be pursued as a secondary GTM lever alongside, not instead of, the primary small/mid-factory wedge. |

> Targeting small/mid-sized factories as a GTM segment is independent of factory-level compliance rigor: SmartCompli sells into small factories without ever relaxing their compliance requirements once they are customers (BR-23).

### 5.8 Layered Safety Guarantee (Zero Silently-Lost Incident Reports)

| ID | Requirement |
|---|---|
| BR-76 | SmartCompli's safety claim shall be defined precisely as: every incident report either arrives, or its absence is detected and escalated within a stated, tested window. An absolute, unqualified "zero lost reports" claim shall never be made. |
| BR-77 | As a Day-1, non-negotiable requirement, every locally-created report shall transmit a lightweight existence-ping (report ID, timestamp, device ID) opportunistically on any connectivity, decoupled from full-payload sync. |
| BR-78 | As a Day-1, non-negotiable requirement, devices shall periodically transmit a manifest of all currently-held pending report IDs, on a code path independent of the existence-ping and the main sync pipeline. |
| BR-79 | As a Day-1, non-negotiable requirement, any report the Reporter flags as urgent shall have an escalation path architecturally independent of the app's own sync mechanism (e.g., SMS). |
| BR-80 | Detected sync gaps (BR-77/BR-78) shall escalate primarily to the Approver, since a sync gap concerns an incoming, not-yet-triaged report and is squarely the Approver's Step-1→2 domain; where the Approver does not act within a defined window, escalation shall extend secondarily to the Factory Admin/Management/Monitor/Compliance Officer cohort. |
| BR-81 | Each report shall generate a human-readable confirmation code, independently lookupable once the report has synced. |
| BR-82 | The business process shall include periodic silent-failure spot-check drills in which an accountable role (see BR-80) physically verifies Reporter submissions against system records. |
| BR-83 | Alert thresholds (device-silence budget and related SLA numbers) shall be treated as pilot-validated parameters, not fixed at launch; any specific figure discussed during scoping (e.g., an illustrative 72-hour silence budget) is a placeholder only. |

### 5.9 Tiered Trust & Portability Guarantee (Day-1 vs. Roadmap-Gated)

| ID | Requirement |
|---|---|
| BR-84 | **(Tier 1 — Day 1)** SmartCompli shall provide self-serve "Export Everything": a full, structured, non-proprietary export of a factory's complete compliance history, available at any time, with no support ticket required. |
| BR-85 | **(Tier 1 — Day 1)** SmartCompli shall automatically push a recurring shadow copy of that export to a storage destination the factory itself owns and controls. |
| BR-86 | **(Tier 1 — Day 1)** SmartCompli shall publish an open, versioned, publicly documented export schema from Day 1. |
| BR-87 | **(Tier 1 — Day 1)** Every customer agreement shall include an explicit data-continuity clause and a distinct change-of-control (acquisition) clause covering export/termination rights. |
| BR-88 | **(Tier 1 — Day 1)** SmartCompli shall provide an in-app Trust Dashboard showing the timestamp of the last shadow-copy export and the timestamp of the last integrity check. |
| BR-89 | **(Tier 1 — Day 1)** SmartCompli shall provide private-by-default, simple setup guidance for the factory's own shadow-copy storage destination. |
| BR-90 | **(Tier 2 — Roadmap-Gated, explicitly not a Day-1 claim)** A third-party notarized hash/escrow mechanism for the core compliance event log may be pursued as a future, milestone-gated roadmap item; it shall never be marketed, contracted, or implied as available at launch. |
| BR-91 | All customer-facing and contractual language describing BR-84-BR-90 shall describe a **data-portability guarantee**, never a **data-safety guarantee.** |

### 5.10 Control Library Architecture — "One Standard, Many Views"

*Formalizes BR-03's cross-framework mapping into an explicit architectural principle. This is what makes the "collect once, report many" promise (KPI #12) technically real rather than aspirational, and is the concrete mechanism underwriting the Compliance Capture Layer positioning (Section 1.2): SmartCompli captures a piece of evidence exactly once and resolves it into as many framework-specific views as needed at export time, rather than asking a Reporter, Approver, or Compliance Officer to re-document the same fact separately for BSCI, RSC, DIFE, or a buyer's own audit.*

| ID | Requirement |
|---|---|
| BR-92 | SmartCompli shall maintain a single canonical **Control Library**: one internal control definition per underlying compliance requirement (e.g., "fire extinguishers inspected monthly and tagged"), stored independently of any one framework's document structure. Every framework-specific clause expressing the same underlying requirement — a BSCI Performance Area item, an RSC CAP category, a DIFE inspection-checklist line, a buyer's own audit question — shall be mapped to that one canonical control as a pointer/reference, never as a separate copy of the control definition itself. |
| BR-93 | Every piece of evidence (a photo, document, CAP record, or inspection log entry) shall be stored exactly once in SmartCompli's data layer and linked, via a many-to-many join against the Control Library (BR-92), to every canonical control it satisfies. Where a report or export must present that evidence under more than one framework at once — e.g., a single fire-door inspection photo satisfying a BSCI clause, an RSC CAP item, and a DIFE checklist line simultaneously — the export/reporting layer shall resolve and re-format that one stored evidence record per framework at render time. No evidence file or CAP record shall exist as more than one stored copy solely because it satisfies more than one framework. |

### 5.11 Labor Grievance Channel — Confidentiality & Structural Recusal

*Provides a standing, dedicated Labor-domain grievance/whistleblower channel — anonymized submission, routed to the Factory Admin/Management/Monitor/Compliance Officer cohort, with a tracked resolution SLA — as a distinct extension of the existing anonymous flag channel (BR-43), scoped specifically to worker grievances rather than CAP-closure suspicions. A functioning worker-grievance mechanism is a mandatory or heavily-weighted audit criterion in the Labor domain (BR-01) under BSCI, SMETA, Higg FSLM, and SLCP; capturing it inside SmartCompli turns an existing audit requirement into structured, continuously-captured evidence rather than leaving it as an unaudited paper/suggestion-box process. The confidentiality rule below is enforced entirely within the existing Approver and Factory Admin/Management/Monitor/Compliance Officer personas — no new persona, reviewer role, or ombudsperson account is introduced.*

| ID | Requirement |
|---|---|
| BR-94 | Where a grievance record names, as a party to the grievance or as the individual accused, any user holding an Approver account or a Factory Admin/Management/Monitor/Compliance Officer account, the system shall **structurally exclude that specific grievance record** from that named individual's account — from their queue, dashboard, exports, and search results alike — rather than merely masking its content. This exclusion is dynamic and per-case: it applies only to the specific grievance(s) naming that individual, does not affect that individual's other grievance-channel duties, and is enforced automatically and permanently from the moment the grievance names them, with no manual recusal step required from any other user. A grievance excluded from a named individual's account shall instead route to the remaining, unaffected members of the Factory Admin/Management/Monitor/Compliance Officer cohort; where every cohort member is named as a party in the same grievance, the system shall escalate that grievance to the External/Third-Party Auditor channel as a structural conflict-of-interest fallback, rather than leaving it visible by default to any named party. |

### 5.12 Adoption Health & Macro-Risk Instrumentation

*Tracks adoption/data-freshness health to catch the risk that a factory neither adopts nor explicitly rejects SmartCompli but slowly disengages from it (R-23), and remains resilient to region-level operating-environment disruption (R-24, mitigated at the program-scheduling level via schedule slack in implementation and pilot timelines — see Section 6.1, R-24).*

| ID | Requirement |
|---|---|
| BR-95 | SmartCompli shall track and surface, per account and in aggregate per factory, a set of adoption/data-freshness health metrics distinct from the audit-readiness content of BR-16 — including at minimum: days since last login per account; report/CAP submission rate versus that factory's own rolling baseline; average time-to-first-triage; and the % of registers/checklists with no new entry within a defined staleness window. These metrics shall be visible to the Factory Admin/Management/Monitor/Compliance Officer cohort and to SmartCompli's own business/GTM function (Section 3), because a factory can sustain a high Mock Audit Readiness Score while silently disengaging from the workflow that produces it. A sustained decline in these metrics, even absent any explicit complaint or churn signal, shall be treated as an actionable early-warning signal. |

### 5.13 Internal Audit Mode & Auditor Persona Mapping

*Maps "Internal Auditor" and "External Auditor" — two functionally distinct real-world roles in RMG compliance practice — onto SmartCompli's existing six-persona model (BR-18) without adding a seventh persona.*

**Internal Auditor → Reporter persona (with a dedicated mode), never a new account type.** A factory employee who runs regular internal audits against a checklist, identifies compliance issues, and creates findings before a buyer arrives uses the same Reporter account, permission set, and offline-tolerant mobile experience as any other Reporter (BR-05-BR-09) — not a separate login. What distinguishes their workflow is captured entirely as a UI/workflow feature (BR-96 below), not a new backend role: a scheduled, checklist-based finding is still, structurally, a Reporter-sourced finding that enters the identical four-step CAP flow (BR-26) with no shortcut (BR-27). An Internal Auditor never triages, assigns, verifies, or closes a CAP — those remain, respectively, the Approver's and Compliance Officer's exclusive duties; the Reporter persona is already structurally incapable of those actions (BR-19-BR-21).

**External Auditor → External/Third-Party Auditor persona, unchanged.** An outside person or organization — an Accord/RSC inspector, BSCI/SMETA auditor, buyer compliance team member, certification-body auditor, or DIFE inspector — conducting scheduled official audits, verifying compliance, and reporting to the buyer or certification body maps onto the existing External/Third-Party Auditor persona and its read-only, time-boxed evidence-link design (BR-63, Section 5.5).

| ID | Requirement |
|---|---|
| BR-96 | SmartCompli's Reporter interface shall provide a **Dedicated Internal Audit Mode/Section**, distinct from the default ad-hoc incident-reporting flow, for structured, scheduled, checklist-based internal-audit findings. This mode shall (a) reuse the existing configurable checklist templates (BR-02) and scheduled-inspection logging (BR-04) rather than introduce a separate checklist system; (b) tag every finding created within it as internal-audit-sourced, distinct from an ad-hoc floor incident, so factory dashboards, the Mock Audit Readiness Score (BR-16), and Buyer QA reporting can distinguish "found by our own internal audit program" from "found by a worker on the floor" — the former being itself a criterion BSCI/SMETA/Higg audits weight favorably; and (c) route every such finding through the identical four-step CAP flow (BR-26) with no exemption, shortcut, or reduced rigor. |

### 5.14 Proposed Enhancements (Pending Confirmation)

*The items below are proposed by business/domain analysis of real-world RMG-sector compliance-management practice rather than direct stakeholder instruction. Each maps cleanly onto an existing persona and workflow — no new persona, no new CAP-flow shape — and each reinforces the Compliance Capture Layer positioning. They are candidates for the PRD phase, not locked requirements, until the stakeholder confirms, modifies, or rejects each one (see R-22).*

| ID | Requirement | Rationale |
|---|---|---|
| BR-97 | SmartCompli shall schedule an automatic effectiveness follow-up check on every closed CAP, at a defined interval after closure (illustratively, 30/60/90 days, pending pilot validation), prompting a re-inspection to confirm the original incident has not recurred at the same location/asset. If a matching incident recurs, the system shall automatically link the new report to the original CAP as a recurrence rather than treating it as unrelated. | Grounded in the ISO 45001 / CAPA "effectiveness verification" practice already standard in mature EHS compliance systems; directly targets KPI #4 (repeat findings < 5% recurrence) and O-02 — proof-of-fix confirms the fix happened, not that it held. |
| BR-98 | SmartCompli shall support physical QR/NFC asset tags (e.g., on fire extinguishers, electrical panels, exits, machinery) that the Reporter scans to auto-populate an incident report with the exact asset ID, location, and that asset's prior compliance history, in place of manual location entry. | Digital asset-tagging for scan-to-report is established practice in Accord/RSC-style structural/fire/electrical inspection tooling; it removes location ambiguity from incident reports (improving evidence quality for BR-38's photo-diff and BR-32's material tagging) and enables asset-level recurrence analytics feeding BR-97. |
| BR-99 | SmartCompli shall support scheduling and logging mandatory fire/emergency evacuation drills as a distinct record type within the Fire domain (BR-01), captured by the Reporter or Approver conducting the drill — drill date/time, participating floor/shift, measured evacuation time, and any observed obstruction or failure. Where a logged evacuation time exceeds a factory-configured threshold, or an obstruction/failure is recorded, the system shall automatically generate a CAP through the standard four-step flow (BR-26) rather than leaving the deficiency as an informal note. | Fire/evacuation drills are a mandatory, heavily-audited Accord/RSC and DIFE requirement directly tied to the sector's founding tragedies (Section 1.1). Today, drills are typically logged on paper attendance sheets with no systematic linkage to the CAP process, so a failed drill can go unaddressed until the next audit. |
| BR-100 | SmartCompli shall allow the Factory Admin/Management/Monitor/Compliance Officer cohort to maintain a declared registry of every production unit or sub-contracted facility involved in fulfilling a given buyer order, each entry carrying its registration/license documents and current compliance status. Where a Buyer QA account is scoped to that order or sourcing relationship (BR-50-BR-62), that Buyer QA view shall surface the declared production-unit list and, per BR-49's exceptions-are-always-visible principle, visibly flag any change made to that list after order confirmation. | Undisclosed or unauthorized subcontracting is one of the most heavily-penalized findings in BSCI/SMETA/buyer audits and a direct driver of the "Business Hold" consequence named in Section 1.1; structuring it as a captured, visible declaration is squarely a capture-layer function. |

---

## 6. Risk Register & Dependencies

### 6.1 Risk Register

| ID | Risk / Open Question | Current Status |
|---|---|---|
| R-01 | RSC/BGMEA institutional collision durability | Sharpened, not resolved: a BGMEA/BKMEA/ILO consultation toward a single shared monitoring system, reportedly including major buyers, suggests the industry may prefer one neutral platform over per-vendor tools. |
| R-02 | Go-to-market motion beyond the initial segment | Direct-to-factory sale vs. buyer-mandated/subsidized adoption remains unresolved beyond the initial wedge (BR-70-BR-75). |
| R-03 | Offline-sync engineering feasibility | Still unprototyped. The Resolver's proof-of-fix submission and the Reporter's optional voice/audio log (BR-15) both reuse the same offline capture pattern as the Reporter's report (BR-08, BR-38), so this single unproven mechanism underwrites the safety claim, the verification claim, and a larger offline payload. |
| R-04 | Unit economics / pricing | Not defined anywhere in the source material; a launch blocker, not a soft gap. Whether Buyer QA access becomes a factory-paid feature buyers merely use, or a buyer-driven sales lever, is unmodeled. |
| R-05 | "Why us" — team/domain credibility | No stated founder/team domain expertise or unique insight exists explaining why this team should win against RSC/BGMEA, sharpened by the BGMEA/BKMEA/ILO consultation forming a credible institutional alternative. |
| R-06 | Team/resourcing gaps | Offline-sync engineering depth, buyer-checklist licensing/legal expertise, and RSC/BGMEA-ecosystem relationships remain unconfirmed present. A data-sharing/security-model design capability is needed on a timeline compressed by the Buyer QA scope decision (BR-52). |
| R-07 | Flagship buyer template selection and licensing | Buyer TBD, pending pilot factory selection; legal/commercial clearance not yet obtained. |
| R-08 | Pilot factory selection | Not yet selected; gates flagship-template selection (R-07) and every placeholder SLA threshold (R-10). |
| R-09 | Multi-occupancy / shared-building compliance | Explicitly out of scope for V1; may need dedicated product research before a V2 commitment. |
| R-10 | Exact SLA/threshold numbers | Existence-ping cadence, manifest frequency, and device-silence budget are pending-pilot placeholders, not final specifications. |
| R-11 | Sedex/SLCP export scope | Treated as a fast-follow; not yet confirmed by the stakeholder as final. |
| R-12 | RSC direct data export/import path | Open integration decision, not yet resolved. |
| R-13 | Competitive timing risk | BGMEA's Digital Factory Passport, or the broader BGMEA/BKMEA/ILO consultation, absorbing the floor-capture and buyer-visibility whitespace at once before SmartCompli reaches meaningful adoption. |
| R-14 | Trust-destroying single-incident risk | A single well-publicized "lost incident report" or buyer-data-sharing incident could destroy trust in a product whose entire pitch is safety and verified closure. |
| R-15 | No pilot secured | Sales motion (R-02) unresolved; no pilot factory confirmed. |
| R-16 | Legal/regulatory exposure | Buyer checklist licensing; offline-sync silent-failure liability; and a factory-buyer data-sharing agreement (governing BR-52-BR-62) that does not yet exist. |
| R-17 | Unvalidated customer-pain claims | No direct floor-worker, Approver, Resolver, or Buyer QA sentiment has been gathered; only institutional/NGO/journalistic commentary exists. |
| R-18 | Buyer QA security/data-sharing review not yet performed | Despite Buyer QA moving into active V1 scope, the review gating BR-52 has not been performed. This is the single most concrete, self-inflicted, and avoidable risk in the current plan — recommend resolving before any real factory-buyer pairing activates. Also covers the External Auditor evidence-link mechanism (BR-63), which extends the same disclosure architecture. |
| R-19 | Residual Compliance Officer rubber-stamp risk after BR-46-BR-48 | With the Minimum-Dwell-Time Gate and Randomized Spot-Audit explicitly rejected (BR-46-BR-47), and cold-read/pairing-rotation excluded for consistency (BR-48), the remaining anti-rubber-stamp safeguards are photo-diff, in-app-camera capture, serialized certification numbers, notarized proof bundles, incentive realignment, the anonymous flag channel, visibly-flagged exceptions (BR-49), and a mandatory Root Cause Analysis/CAPA field for the Compliance Officer to check against (BR-36). Whether this residual set is sufficient has not been independently validated and should be tested during pilot. |
| R-20 | Mock Audit Readiness Score formula undefined | BR-16 introduces a live readiness score, but which factors (open CAPs, overdue %, expiring documents, checklist gaps) and what relative weight each carries has not been defined; any illustrative figure is an example only, not a computed or validated value. Should be defined and pilot-tested before launch. |
| R-21 | Voice/audio log adds payload size to an already-unprototyped offline mechanism | BR-15's 10/15/30-second voice/audio log is a bounded-size mitigation, but its interaction with the still-unprototyped offline concurrent-queuing mechanism (R-03) has not been separately validated. |
| R-22 | Proposed enhancements (Section 5.14) not yet stakeholder-confirmed | BR-97 (CAPA effectiveness follow-up), BR-98 (asset/location QR-tagging), BR-99 (fire/evacuation-drill CAP linkage), and BR-100 (sub-contracted production-unit declaration registry) are analyst-proposed, not direct stakeholder instruction. None should be treated as locked scope for the PRD phase until the stakeholder explicitly confirms, modifies, or rejects each one. |
| R-23 | "Silent Death" adoption risk | A factory's users may never explicitly refuse or complain about SmartCompli, yet functionally abandon it — logging in less, submitting fewer reports, letting registers go stale — while appearing nominally onboarded. Because KPI #9 and the objectives it feeds measure activation at a point in time rather than continuously, this failure mode can go undetected until a renewal decision or an audit reveals the underlying data was stale all along. Mitigated by BR-95's adoption/data-freshness instrumentation, itself unbuilt and unvalidated. |
| R-24 | Political instability / internet throttling macro risk | The operating environment carries a recurring risk of politically-driven internet shutdowns or throttling and civil unrest affecting connectivity and factory operations for days at a time — a country-or-region-scale event, distinct from and larger than the single-device offline-sync gap already tracked at R-03. A prolonged connectivity disruption could stall onboarding, pilot data collection, or CAP-cycle SLAs across many factories simultaneously. Mitigated at the program level by building explicit schedule slack/buffer into implementation, pilot, and rollout timelines; the existing offline-first architecture (BR-08, BR-77-BR-79) is a partial technical mitigation but was designed for individual-device gaps, not a sustained regional/national outage. |
| R-25 | Approver assignment-stage complacency risk introduced by the Step-4 split | Extracting closing accountability away from the Approver (BR-26) removes the pressure that today discourages careless triage/assignment — an Approver who knows a domain expert will independently re-check the evidence anyway may become less careful at Step 2, potentially trading a closing-stage rubber-stamp risk for an assignment-stage one. Mitigated by BR-37's non-throughput triage-integrity metric, but that metric is itself unbuilt and has no baseline. |
| R-26 | Compliance Officer single-point-of-failure / bottleneck risk | Narrowing Step-4 closing authority to one specialized, exclusively-provisioned sub-role (BR-25) is a deliberate rigor increase, but a small factory may realistically staff only one qualified Compliance Officer account; without a working delegation path, that one account's absence would stall every CAP in the factory from ever closing. Mitigated by BR-34's time-boxed delegation mechanism, mirroring the Approver's (BR-24), but this is a new dependency that did not exist under the prior model where the Approver — typically a larger pool — closed their own assignments. |

### 6.2 Master Dependency

Pilot factory selection (R-08) remains the single dependency gating the largest number of other open items: the flagship buyer template (R-07) and the empirical basis for every placeholder SLA threshold (R-10), including the Mock Audit Readiness Score formula (R-20). R-23 and R-24 are adoption/macro-environment risks, not empirical-threshold risks, and are therefore not gated by pilot factory selection; they should be tracked independently on their own mitigation paths (BR-95; program-schedule slack).

### 6.3 Recommended Pre-PRD / Pre-Launch Actions

1. Perform the Buyer QA security/data-sharing review (R-18) before any real factory-buyer pairing is activated — the most concrete and most avoidable risk on this register, covering both the Buyer QA access boundary (BR-52) and the External Auditor evidence-link mechanism (BR-63).
2. Hold a direct conversation with someone holding real relationships inside RSC, BGMEA, or a buyer compliance team, to test the Compliance Capture Layer positioning against the wider industry consultation's trajectory (R-01, R-13).
3. Make a go-to-market decision resolving direct-sale vs. buyer-mandated motion beyond the initial segment (R-02) before further feature-level detail is invested in the PRD.
4. Run a technical spike on concurrent multi-user report/proof queuing on a single shared offline device (R-03) — covering the Reporter, Resolver, and voice/audio-log flows together.
5. Obtain explicit stakeholder confirmation or override of the Sedex/SLCP fast-follow treatment (R-11) before PRD scope locks.
6. Define and pilot-validate the Mock Audit Readiness Score's weighting formula (R-20) before publishing any specific score to a real customer.
7. Obtain explicit stakeholder confirmation, modification, or rejection of the four proposed enhancements in Section 5.14 (BR-97, BR-98, BR-99, BR-100; R-22) before they enter PRD scope.
8. Build and validate the adoption/data-freshness instrumentation (BR-95) early enough to catch "Silent Death" disengagement (R-23) before a renewal decision or an audit surfaces it.
9. Bake explicit schedule slack/buffer into the implementation and pilot timeline to absorb political-instability/connectivity macro-disruption risk (R-24), rather than assuming a continuously-available operating environment.
10. During pilot, specifically instrument and monitor Approver triage-integrity (BR-37) from day one, to catch the assignment-stage complacency risk (R-25) the Step-4 split may introduce.
11. Confirm, before launch, that every pilot factory can realistically staff at least one qualified Compliance Officer account with genuine buyer/framework-standard expertise — and stress-test the delegation path (BR-34) — given the single-point-of-failure risk this narrower role introduces (R-26).
12. Validate during pilot that the Dedicated Internal Audit Mode (BR-96) is actually used as an internal-audit tool and not merely as a second ad-hoc reporting channel — its value depends on internal-audit findings being visibly distinguishable from floor incidents in factory and Buyer QA reporting.

---

*This document is the baseline set of business requirements for SmartCompli V1 and is the intended input to the next PRD phase.*

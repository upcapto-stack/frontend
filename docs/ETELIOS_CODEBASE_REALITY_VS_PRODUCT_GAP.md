# Etelios Enterprise V1 — Standalone Guide: Product, Architecture, Gaps & Execution Plan

**Document type:** Product + engineering alignment (readable **without** opening the Etelios frontend codebase).  
**Version:** 3.0  
**Last updated:** 30 April 2026  
**Primary audience:** Product managers, engineering leads, new hires, auditors, partners, and full-stack developers who need **one document** to understand *what Etelios V1 is*, *what already exists*, *what is missing*, and *how work is scheduled*.

**Companion systems (described, not shipped in this repo):** Backend microservices (Node.js, Express, MongoDB, etc.) are a **separate codebase**. This document still describes them because **V1 is only complete when both halves work together**.

---

## Table of contents

1. [Who should read which section](#1-who-should-read-which-section)  
2. [Glossary](#2-glossary-terms-and-acronyms)  
3. [What is Etelios Enterprise V1](#3-what-is-etelios-enterprise-v1-plain-language)  
4. [Commercial model snapshot](#4-commercial-model-snapshot-how-customers-pay)  
5. [V1 “module lock” in business terms](#5-v1-module-lock-in-business-terms)  
6. [How the software is structured technically](#6-how-the-software-is-structured-technically)  
7. [Data and trust boundaries](#7-data-and-trust-boundaries-tenancy-and-roles)  
8. [What this frontend repository is](#8-what-this-frontend-repository-is-etelios-erp-monorepo)  
9. [Gap analysis narrative](#9-gap-analysis-narrative-where-we-are-vs-where-we-must-be)  
10. [Module-by-module detail](#10-module-by-module-detail-23-modules)  
11. [Sprint plan overview](#11-sprint-plan-overview-apr-28--jun-10-2026)  
12. [Day-by-day dual track](#12-day-by-day-dual-track-days-144)  
13. [Definition of done](#13-definition-of-done)  
14. [Risks and dependencies](#14-risks-and-dependencies)  
15. [FAQ](#15-faq-for-external-readers)  
16. [Document control](#16-document-control-and-limitations)

---

## 1. Who should read which section

| Role | Read first | Then |
|------|------------|------|
| **Executive / investor** | §3, §4, §9 (summary bullets), §14 | §5, §13 (“100%” meaning) |
| **Product manager** | §3–§7, §10 | §11–§12, §13 |
| **Designer / UX** | §3, §5, §10 (user journeys implied) | §12 (screen-level outcomes) |
| **Backend engineer** (microservices) | §6–§7, §10 (BE column) | §12 Track A, §13 |
| **Frontend engineer** (this monorepo) | §6, §8, §10 (FE column) | §12 Track B, §2 (glossary for BFF/JWT) |
| **QA** | §13, §12 last sprint | §10 acceptance notes |
| **Security / compliance** | §7, §10 modules 1–2, 19–22 | §14 |

---

## 2. Glossary (terms and acronyms)

| Term | Meaning |
|------|---------|
| **BOS** | Business operating system — integrated software for running the company, not isolated tools. |
| **BFF** | Backend-for-frontend — a small server layer inside the web app that calls internal APIs so the browser talks to **one** controlled origin and keeps secrets off the client. |
| **CL** | Contact lenses. |
| **CRM** | Customer relationship management — profiles, history, communication. |
| **E2E** | End-to-end automated test (e.g. browser test from login to placing an order). |
| **ERP-style** | General enterprise patterns (ledger, departments, generic inventory) not specific to optical workflow. |
| **GST / GSTIN** | India goods & services tax; **GSTIN** is the legal tax registration id per state/entity. |
| **HRMS** | Human resource management system — employees, attendance, leave, payroll. |
| **JTS** | Job / task system (execution engine) — assignments, SLAs, escalations, approvals; the **spine** that connects operational exceptions to accountable work. |
| **MFE** | Micro-frontend — a deployable sub-application (e.g. “Inventory app”) loaded into a **shell** host. |
| **Monorepo** | One git repository containing multiple packages (`shell`, `hrms-mfe`, etc.) versioned together. |
| **Optical OS** | Etelios V1 product shape: prescription-led retail + lab + inventory + finance + compliance in **one** traceable system. |
| **RBAC** | Role-based access control — permissions depend on role and scope (store, department, company). |
| **RX (in this doc)** | Custom lens power / configuration that is **not** satisfied from on-hand stock — triggers vendor purchase workflow. |
| **SaaS** | Software as a service — many customer companies (tenants) on shared infrastructure, isolated by data rules. |
| **Shell** | The **host** web application: login, navigation, layout, and routing into MFEs. |
| **Tenant** | One paying customer company (all stores/users under one subscription boundary). |
| **Udhari** | Informal Hindi term for **credit sale / amount due** from customer; tracked as **dues** in formal models. |
| **UpCapto** | Platform operator concept — staff who manage tenants and billing but must not see customer business data by default. |
| **V1 module lock** | The agreed list of **23** capability areas that must exist for Etelios Enterprise V1; anything outside is explicitly deferred. |

---

## 3. What is Etelios Enterprise V1 (plain language)

**Etelios Enterprise V1** is meant to be a **serious optical retail and chain operating system** for India-first GST context: eyewear stores and small chains can run **sales, prescriptions, stock, lab work, vendor lens procurement, customer complaints, store audits, damage and loss, staff and payroll, cash deposits to bank, customer dues, and tax reporting** in a **connected** way.

The guiding product principle is: **important business events should leave a trace** — financially, in inventory, and in accountability (often as a **task** someone must complete).

**V1 is intentionally “optical vertical”**, not a generic ERP for every industry. Features such as full AI automation, franchise billing, or full accounting replacement are **out of scope** for V1 per architecture decisions.

---

## 4. Commercial model snapshot (how customers pay)

This section is **business policy**; the frontend must **reflect** it once APIs expose subscription state.

| Concept | Rule (simplified) |
|---------|-------------------|
| **Billing unit** | Primarily **per store** (annual). Optional or mandatory **warehouse** unit if the customer uses a **separate warehouse login**. |
| **Plans** | **CORE**, **GROWTH**, **ENTERPRISE** — differ by **depth** (lab, complaints, HRMS, payroll, JTS, full finance, multi-GSTIN, etc.), not by removing “survival” features like basic GST or audit from small stores. |
| **Feature access** | Controlled by **per-tenant feature flags** tied to subscription — screens and APIs must respect the same flags (defence in depth: UI + server). |

If the web app does not read these flags, a customer might **see** modules they did not purchase, or staff might hit **confusing errors** after clicking — so **entitlements** are P0 for product honesty.

---

## 5. V1 “module lock” in business terms

The **23 modules** are grouped below so non-engineers can map them to store reality.

| Group | Modules (count) | What it means on the shop floor / head office |
|-------|-----------------|-----------------------------------------------|
| **Platform** | Tenant management; Admin control | Creating the company on the platform, choosing plan, setting who can do what. |
| **People** | HRMS; Attendance & leave; Payroll | Staff records, time, salary runs, statutory deductions. |
| **Execution** | JTS | “Someone must fix / approve / verify” queue — deposits, mismatches, returns, dues, etc. |
| **Customer & sale** | CRM; Optical orders; Billing | Know the customer; build an order with prescription and products; take money and issue invoice. |
| **Optical supply chain** | Lens & CL masters; Inventory; Stock vs RX; Vendor RX/return/inward; Barcode; Lab & delivery | Can we supply this power from stock? If not, order from vendor; receive and validate; track lab steps until customer delivery. |
| **Control & loss** | Audit; Dead stock; Damage & loss; Breakage | Count stock vs system; find slow movers; record damage with evidence and approvals. |
| **After sales & money** | Complaints; Finance V1; Deposits; Dues; GST; Reports | Handle unhappiness with replacements; record expenses; verify store deposited cash; chase customer credit; correct tax; see dashboards. |

---

## 6. How the software is structured technically

### 6.1 Two coordinated codebases

| Layer | Typical technology | Responsibility |
|-------|-------------------|----------------|
| **Web applications** | Next.js (React), in the **frontend monorepo** | Pages, forms, dashboards, client validation, **BFF** proxies, permission-aware navigation. |
| **Business APIs** | Node.js / Express, MongoDB, etc. | Authoritative rules: stock, tax, payroll, task creation, audit logs, tenant isolation. |
| **Gateway / infra** | API gateway (e.g. Kong), Kubernetes | Routing, TLS, rate limits, deployment — especially relevant near release windows. |

### 6.2 Logical request flow (external reader view)

```mermaid
flowchart TB
  subgraph UserDevice["User device (browser)"]
    UI[Web UI pages]
  end

  subgraph FeRepo["Frontend monorepo (Next.js)"]
    Shell[Shell host: login + nav]
    MFEs[Micro-frontends: HRMS / Sales / Inventory / CRM / Financial / Admin]
    BFF[BFF routes: /api/...]
  end

  subgraph BeStack["Backend (separate repo)"]
    MS[Microservices: auth, sales, inventory, financial, jts, ...]
    DB[(MongoDB etc.)]
  end

  UI --> Shell
  Shell --> MFEs
  MFEs --> BFF
  BFF --> MS
  MS --> DB
```

**Why BFF exists:** Browsers should not hold service-to-service secrets; the BFF runs server-side inside the Next app, attaches **auth token** and **tenant id**, and calls upstream services.

### 6.3 Identity and tenant context (must be consistent)

Every business API call for a tenant user should carry:

- **Who** the user is (token / session).
- **Which company** they act for (**tenant id** — same idea as `company_id` / `organization_id`).

If this is wrong, **data leaks across customers** — the highest severity class of bug in SaaS.

---

## 7. Data and trust boundaries (tenancy and roles)

| Actor | May do (conceptually) | Must not do (V1 policy intent) |
|-------|-------------------------|--------------------------------|
| **Store staff** | Sell, capture prescription basics, see their store’s operational screens allowed by role. | See other stores’ private totals unless permitted. |
| **Tenant (company) admin** | Configure company, stores, roles, approvals, GST; see company-wide operational data. | Access another tenant’s data. |
| **Platform super admin** | Create/suspend tenant, change subscription, platform health. | **By default**, browse tenant sales/inventory/payroll/customer operational records. |
| **Support** | Help fix issues **only** under a **time-bound grant** approved by tenant admin, fully audit logged. | Silent standing access to financial data. |

The **frontend repository** already encodes **some** separation (for example, guarding certain **platform** URLs so a normal company admin does not see super-admin navigation). **Full isolation** still requires **backend enforcement** and explicit **support grant** APIs and UI.

---

## 8. What this frontend repository is (`etelios-erp-monorepo`)

Even without cloning the repo, a reader should understand **what ships inside it**.

### 8.1 Monorepo packages (names and plain-English roles)

| Package name | Plain-English description |
|--------------|---------------------------|
| **shell** | The **main website** users land on after login: menus, dashboards, links into other apps, and many `/api/...` BFF routes. |
| **hrms-mfe** | **People operations** app: employees, attendance, leave, payroll, and the **JTS task** experience (queues, SLA, task detail). |
| **admin-mfe** | **Platform operator** console: companies/tenants, billing-ish screens, security and integration tooling — oriented to **running Etelios as a platform**, not selling a pair of glasses. |
| **crm-mfe** | **Customers and marketing** surfaces: customer lists, campaigns, automation — today more **generic CRM** than “optical customer 360”. |
| **sales-mfe** | **Selling**: POS, retail flows; includes **prescription capture** in billing in places — but not the full optical order + RX + lab chain by itself. |
| **inventory-mfe** | **Stock and logistics** breadth: products, transfers, warehouse pages, analytics — much is **horizontal ERP**, not optical-specific masters (lens powers, RX requirements) wired end-to-end. |
| **financial-mfe** | **Finance** screens: ledgers, budgets, tax configuration, expenses — closer to **accounting suite** UX than “store cash deposit verification queue” unless extended. |
| **shared** | **Common library**: auth helpers, permission helpers, shared UI gates, API client building blocks used by all apps. |

### 8.2 How users experience it

1. User opens **shell** URL (or environment-specific host).  
2. **Login** returns a token and user profile (role, permissions, optional module list).  
3. **Navigation** shows only what the user is allowed to see (ideally also what the **subscription** allows — gap today).  
4. Clicking “Inventory” or “HRMS” may load another Next app (**MFE**) via module federation / separate origin — exact hosting depends on deployment.

---

## 9. Gap analysis narrative (where we are vs where we must be)

### 9.1 Summary in three bullets

1. **Strong people + task foundation:** The codebase already supports **multi-tenant** patterns and has a **deep HRMS + JTS** user experience. That matches a large slice of **ENTERPRISE** plan needs for people and accountability.  
2. **Weak optical vertical integration:** Optical-specific **end-to-end** flows (prescription-led order → stock vs RX → vendor → inward → lab → delivery → finance/GST) are **not** represented as one coherent product surface; some **optical** pages in the shell are **demonstration / mock** data, not connected business records.  
3. **Commercial honesty layer missing:** Plan-based **feature flags** and **CORE/GROWTH/ENTERPRISE** semantics are **not** implemented as a first-class UI layer in this repository today; access is closer to **roles + modules embedded in JWT** than to **subscription entitlements**.

### 9.2 Severity table (for planning)

| Gap theme | Why it matters | Severity |
|-----------|----------------|----------|
| Optical OS not one connected UX | Staff cannot follow one story across departments; errors and rework increase. | **High** |
| No entitlement-driven navigation | Wrong modules visible; support burden; trust issues with billing. | **High** |
| Retail finance flows (deposit verify, dues) not first-class | Cash leakage and reconciliation risk in real stores. | **High** |
| Vendor RX + return + score | Optical margin depends on vendor quality; system cannot coach buyers without this. | **High** |
| GSTIN + interstate logic UI | Compliance risk if only partially implemented. | **High** |
| HRMS / JTS | Already strong for people workflows. | **Low** (extend for new task types) |

---

## 10. Module-by-module detail (23 modules)

Each row answers: **What is it for?** **Who uses it?** **What exists today (frontend repo)?** **What must exist for V1 “complete”?**

| # | Module | Business purpose | Primary users | Current frontend reality (high level) | “Complete” V1 expectation |
|---|--------|------------------|---------------|----------------------------------------|-----------------------------|
| 1 | Platform tenant management | Create company, plan, subscription dates, payment status, store counts. | Platform staff | Admin/shell company flows exist; **not** fully aligned to CORE/GROWTH/ENTERPRISE + warehouse rules | Screens + APIs for full tenant lifecycle and **support grants** |
| 2 | Admin control engine | Roles, permissions, store vs HO vs department scopes; approval matrices. | Tenant admin, HO ops | RBAC routes + permissions exist; **granular store/dept scopes** need productisation | Permission catalog matches operational reality |
| 3 | HRMS | Employees, lifecycle, org structure. | HR, managers | **Strong** coverage in `hrms-mfe` | Align with new scopes; no regression |
| 4 | Attendance & leave | Time presence, leave balances, approvals. | Staff, managers | **Strong** | Polish edge cases as BE evolves |
| 5 | Payroll | Salary runs, payslips, statutory deductions, fines linkage. | HR, finance | **Strong** | Show links when optical damage triggers payroll deduction |
| 6 | JTS execution | Tasks, SLA, escalations for cross-team work. | Everyone with approvals | **Strong** in `hrms-mfe` | Task types/filters for optical/finance triggers |
| 7 | CRM | Customer profile and history. | Sales, CS | **Generic** CRM | **Tabs**: prescriptions, orders, complaints, dues |
| 8 | Optical order management | One structured order: Rx + frame + lens + CL + delivery promise. | Optometrist, sales | POS prescription partial; **no** full optical order model in UI | Full wizard + statuses |
| 9 | Billing / sales | GST vs non-GST, discounts, partial payments, invoice numbering. | Billing desk | POS exists; needs **optical order** integration | Correct invoices + due creation |
| 10 | Lens & CL control | Masters define what powers/brands exist and how tax applies. | Merchandising, HO | **Not** first-class | CRUD + stock check UX |
| 11 | Vendor RX & return | Buy RX lenses; validate inward; return wrong items; score vendors. | Purchase | Not first-class | Full workflow UI |
| 12 | Lab & delivery | Track making and delivering glasses. | Lab tech, store | **Little / demo** | Stage board + SLA + QC |
| 13 | Inventory core (optical) | Frames, lenses, CL, accessories with optical-aware stock. | Store inventory | Generic inventory breadth | Optical categories + reservations visible |
| 14 | Barcode / QR | Fast scanning, printing, audit support. | Store staff | Partial patterns elsewhere | Generate/scan integrated |
| 15 | Audit system | Physical vs system; escalate mismatches. | Auditor, manager | Shell “audit” exists; **JTS linkage** must be real | Session → mismatch → task → correction |
| 16 | Dead stock protection | Capital trapped; suggest moves/discounts. | HO merchandising | Some analytics UI | Scheduled insights + actions |
| 17 | Store damage & loss | Evidence-based loss with approvals and fines. | Store manager, auditor | Not integrated end-to-end | Full flow + finance/payroll hooks |
| 18 | Complaint & after-sales | Controlled replacements and service cost. | CS | Not first-class | Complaint case + replacement order |
| 19 | Finance V1 | Company/store expenses; losses; bridges. | Accounts | Accounting-style pages | Optical-specific postings |
| 20 | Cash / bank deposit verification | Store says what they deposited; HO verifies. | Store, accounts | **Not** store-deposit-first UX | Pending queue + JTS |
| 21 | Customer due / udhari | Track credit sales and recovery. | Store, accounts | Not first-class | Ledger + reminders + aging |
| 22 | GST & taxation | GSTIN per state, HSN inheritance, interstate transfers. | Accounts | GST config pages exist | Full rules per architecture |
| 23 | Reports & monitoring | Decision dashboards. | Owners, HO | Many generic reports | Optical + finance + HR/JTS pack |

---

## 11. Sprint plan overview (Apr 28 → Jun 10, 2026)

**Calendar shape:** Six development weeks plus a short **final push** window (Jun 8–10 in the reference backend plan). **Sundays** are often used as **buffer / integration** days — adjust for your country’s work week if different.

**Two tracks:**

- **Track A — Backend microservices:** Implements authoritative models, APIs, background jobs, JTS auto-creation rules, Kong routes, Kubernetes deploy artefacts.  
- **Track B — Frontend monorepo:** Implements pages, forms, BFF proxies, permission keys, E2E tests, and **entitlements** consumption.

**Important scheduling truth:** If one person does Track A alone until June 10, the UI typically lags; the backend plan itself often assumes **an additional 2–4 weeks** for UI completion unless Track B receives guaranteed capacity **every week**.

| Sprint | Dates | Track A focus (backend reference) | Track B focus (frontend outcomes) |
|--------|-------|-----------------------------------|-------------------------------------|
| 1 | Apr 28 – May 3 | Security isolation, lens/CL masters, optical order + GST stub | Entitlement types + shell BFF stub; lens/CL CRUD screens; optical orders list/detail shell |
| 2 | May 4 – May 10 | Stock vs RX, vendor orders, inward, returns, barcode, damage | Order line badges; RX board; inward/returns; barcode print/scan; damage workflows |
| 3 | May 11 – May 17 | Audit + JTS, dead stock, lab, breakage | Audit session UX; mismatch → JTS deep link; lab Kanban; breakage approvals |
| 4 | May 18 – May 24 | Deposits, dues, GSTIN engine, complaints | Deposit submit + accounts queue; dues + CRM tab; GSTIN/category GST; complaints |
| 5 | May 25 – May 31 | Finance bridges + analytics endpoints | “Posted to finance” UX; report hub pages + CSV export; JTS trigger checklist page |
| 6 | Jun 1 – Jun 7 (+ Jun 8–10) | E2E in staging, gateway, prod deploy, monitoring | Playwright flows, permission audit, build/smoke, Sentry tagging |

---

## 12. Day-by-day dual track (Days 1–44)

**How to read the table:**  
- **Track A** = backend microservices effort (summarised from the engineering sprint brief; service names are indicative).  
- **Track B** = this frontend repository — **deliverable-oriented** wording so an external QA lead can verify outcomes without reading source paths.

### Week 1 — Foundation + optical core

| Day | Calendar (plan) | Track A — Backend | Track B — Frontend (verifiable outcomes) |
|-----|-----------------|-------------------|------------------------------------------|
| 1 | Apr 28 | Super-admin cannot fetch tenant business payloads by default; support grant model; immutable super-admin audit log | A documented **entitlements** contract (types) + shell endpoint that returns `{ plan, flags, warehouse }` shape (can stub); admin page stub “Support access” hidden behind env flag |
| 2 | Apr 29 | Lens master CRUD APIs | Lens master **list + create/edit** screens; data from BFF; empty/error states |
| 3 | Apr 30 | Contact lens master CRUD | CL master screens mirroring lens |
| 4 | May 1 | Optical order database model | Optical order **list** page + routing from shell; detail drawer with placeholder sections |
| 5 | May 2 | Optical order REST APIs | Live list/detail if API ready; status transitions visible; cancel action behind permission |
| 6 | May 3 | GST on order + partial pay stub | Line-level tax display; partial payment UX creates visible **due** preview |

**End of week 1 acceptance (external):** A demo tenant can open **Lens master**, **CL master**, and **Optical orders** without seeing hardcoded “fake dashboard numbers” on those pages.

### Week 2 — Inventory + vendor + barcode + damage

| Day | Calendar | Track A | Track B |
|-----|----------|---------|---------|
| 7 | May 4 | Stock reservation + RX pending model | Order lines show **Reserved / RX pending / Partial** from server fields |
| 8 | May 5 | Vendor RX orders | RX **purchase board**: requirements aggregated; link to parent order |
| 9 | May 6 | Inward validation | Inward screen: per-line validation result; photo upload |
| 10 | May 7 | Vendor return + vendor score | Returns list; vendor scorecard page |
| 11 | May 8 | Barcode/QR APIs | Generate labels; scan lookup page |
| 12 | May 9 | Damage entries + review | Damage create + auditor queue + approve/reject |
| 13 | May 10 | Buffer / tests | Automated smoke: login → open optical orders → open lens master |

### Week 3 — Audit + dead stock + lab + breakage

| Day | Calendar | Track A | Track B |
|-----|----------|---------|---------|
| 14 | May 11 | Audit sessions + scans | Create audit; barcode scan loop; mismatch list |
| 15 | May 12 | Mismatch → JTS + stock correction | Button “Open task” goes to task UI with id; correction proposal read-only until approved |
| 16 | May 13 | Dead stock detection | Dead stock report + “suggest transfer” UI |
| 17 | May 14 | Lab order model | Lab **Kanban** by stage |
| 18 | May 15 | QC/rework/vendor delay JTS | QC reject modal; show linked tasks |
| 19 | May 16 | Breakage entries | Breakage form linked to order/lab/staff |
| 20 | May 17 | Buffer | Notifications strategy (poll vs websocket) documented for lab |

### Week 4 — Finance + GST + deposits + dues + complaints

| Day | Calendar | Track A | Track B |
|-----|----------|---------|---------|
| 21 | May 18 | Store deposit + JTS | Store deposit form; accounts verification queue |
| 22 | May 19 | Deposit verify/reject/discrepancy | Actions + monthly reconciliation view |
| 23 | May 20 | Customer due records | Due ledger; CRM customer **Dues** tab |
| 24 | May 21 | Reminder + overdue JTS | Reminder log; aging chart |
| 25 | May 22 | GSTIN + category GST master | GSTIN CRUD + assign stores |
| 26 | May 23 | GST calculation utilities wired | Order composer shows server-computed tax split; transfer invoice form |
| 27 | May 24 | Complaint engine | Complaint list/detail; decision workflow; link replacement order |

### Week 5 — Bridges + reporting + JTS audit

| Day | Calendar | Track A | Track B |
|-----|----------|---------|---------|
| 28 | May 25 | Damage → finance/payroll | Finance lines visible from approved damage; payroll deduction status |
| 29 | May 26 | Complaint → finance | Service cost visible; replacement badge |
| 30 | May 27 | Sales analytics APIs | Reports hub: daily sales, store comparison, category, payment mode + CSV |
| 31 | May 28 | Inventory/vendor analytics | Power-wise stock; vendor scorecards embedded |
| 32 | May 29 | Lab/finance analytics | Lab delay/QC/breakage; deposit verification report; GST liability; P&L |
| 33 | May 30 | HR/JTS analytics | Attendance vs payroll; JTS productivity |
| 34 | May 31 | Verify 10 JTS triggers | Internal **checklist page** mapping each trigger to an example task id in staging |

### Week 6 — E2E + release

| Day | Calendar | Track A | Track B |
|-----|----------|---------|---------|
| 35 | Jun 1 | E2E staging: full order | Playwright: order → lab stages visible → financial line ids surfaced |
| 36 | Jun 2 | E2E vendor wrong power | Playwright: inward → return → score updates visible |
| 37 | Jun 3 | E2E damage + deposit | Playwright: damage approval + deposit verification |
| 38 | Jun 4 | E2E complaint + due | Playwright: complaint decision + due collection |
| 39 | Jun 5 | Kong/ingress/routes | Permission catalog updated; CI permission check passes |
| 40 | Jun 6 | API docs | Minimal integration README for optical endpoints + example payloads |
| 41 | Jun 7 | Bug buffer | Table performance; fewer duplicate BFF calls |
| 42 | Jun 8 | Prod deploy steps | Production build green; env matrix documented |
| 43 | Jun 9 | Monitoring | Error boundaries; correlated ids in logs/Sentry |
| 44 | Jun 10 | Final smoke | Signed checklist §13; handoff note for any mocked endpoint |

---

## 13. Definition of done

### 13.1 Backend “complete” (microservices)

- All **23** modules have **durable** data models and **authoritative** APIs with **tenant scoping**.  
- **Ten JTS auto-triggers** proven in staging (deposit, audit mismatch, vendor issues, damage fine, complaint, replacement overdue, expense approval, payroll approval, due overdue, RX follow-up).  
- Stock mutations protected against race conditions (transactions / versioning).  
- Gateway routes and production manifests updated.

### 13.2 Frontend “complete” (this monorepo)

- **No production optical screen** relies on hardcoded demo numbers for GA features.  
- **Navigation respects entitlements** (and permissions): deep links fail closed with a clear “not on your plan” message.  
- Each major entity supports **list + detail + create/edit** where the business requires it.  
- **BFF** exists for each public browser call pattern OR there is a written exception (direct call) with CORS justification.  
- **E2E** green for the four critical flows in sprint 6.  
- **Accessibility / i18n / print** may still follow in the +2–4 week polish window — call that out explicitly if timelines slip.

### 13.3 “Zero gap” language (recommended)

Avoid promising **“zero gap”** to non-technical stakeholders without defining scope:

- **Zero product gap vs V1 module lock** = backend + frontend acceptance in §13.1–13.2.  
- **Zero UX gap** = unrealistic by Jun 10 for a single developer; treat as **follow-on hardening**.

---

## 14. Risks and dependencies

| Risk | Impact | Mitigation |
|------|--------|------------|
| Single developer across two repos | Schedule slip on either FE or BE | Time-box tracks; hire/allocate second engineer; cut scope, not quality on tenancy/security |
| API schema drift | UI breaks silently | Weekly OpenAPI diff; contract tests |
| Optical logic split across MFEs | Confusing navigation | Publish an **information architecture** map (URLs + owning team) |
| GST complexity | Compliance incidents | CA review of `gst.utils` equivalent; golden tests |
| Mock data stays too long | False confidence in demos | Enforce “mock max N days per screen” rule |

---

## 15. FAQ (for external readers)

**Q: Is Etelios V1 “just an HRMS”?**  
A: No. HRMS + JTS are strong pillars, but V1’s **differentiator** is the **optical operating chain** (lens masters, RX, vendor, lab, complaints, dues, deposits, GST).

**Q: Can we ship HRMS first and optical later?**  
A: You can **release incrementally**, but that is not “V1 module lock complete”; it is a **phased go-to-market**. Document which modules are GA per release.

**Q: Why are there multiple mini-apps (MFEs)?**  
A: Team scalability and separation of concerns. The trade-off is **integration cost** — you must invest in **shared design**, **routing**, and **entitlements** so the product feels like one system.

**Q: Where do feature flags live?**  
A: **Authoritative** flags should live **server-side** with the subscription service; the UI reads them via API and mirrors for navigation.

**Q: What is NOT in V1?**  
A: Examples: full AI brain, franchise billing engine, full accounting replacement, native mobile apps — per architecture exclusions unless explicitly brought back into scope.

---

## 16. Document control and limitations

| Item | Detail |
|------|--------|
| **Version** | 3.0 — rewritten for external readability + expanded module and sprint narrative |
| **Source of “current reality”** | Prior engineering scan of the **frontend monorepo** application code; not a line-by-line audit of backend microservices in this document |
| **Backend plan alignment** | Day themes align to the internal Apr 28–Jun 10 microservices sprint narrative supplied by the team; service names and paths may differ in your actual repos |
| **Maintenance** | Update §10 and §9 when a module flips from partial → complete; update dates after major releases |

---

*End of document.*

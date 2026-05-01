# Etelios Enterprise V1 — Frontend Gap Analysis & Execution Plan

**Date:** Apr 29, 2026  
**Reference:** Backend sprint plan (Apr 28 → Jun 10, 2026) from `Untitled document (9).pdf`  
**Scope:** Frontend monorepo (`shell`, `hrms-mfe`, `inventory-mfe`, `financial-mfe`, `crm-mfe`, `sales-mfe`)

## 1) Purpose

This document translates the backend V1 sprint plan into a frontend execution plan based on current codebase reality.

Goals:
- Measure how much frontend is already done for V1 modules.
- Identify partial/missing areas for optical vertical workflows.
- Provide a sprint-by-sprint plan that can be executed immediately.

## 2) Current Frontend Status (Codebase-Based)

### Strong / production-like coverage
- Auth, RBAC, tenant shell and admin surfaces are mature.
- HRMS core (attendance, payroll, JTS) is actively wired with API/BFF flows.
- Finance core and GST pages/services are broad and already implemented.

Key evidence:
- `packages/hrms-mfe/lib/api/jts-client.ts`
- `packages/hrms-mfe/app/api/jts/**/route.ts`
- `packages/financial-mfe/lib/api/tax-api.ts`
- `packages/shell/app/tenant-admin/**`

### Partial coverage
- Optical pages exist but many are still mock/state-driven and not fully backend-driven.
- Inventory has wide page/API coverage but optical-specific end-to-end flows are incomplete.
- Generic sales proxy exists, but optical-order-specific UX integration is not fully finished.

Key evidence:
- `packages/shell/app/optical/lens-wizard/page.tsx`
- `packages/shell/app/optical/lims/page.tsx`
- `packages/shell/app/orders/page.tsx` (mock data)
- `packages/shell/app/api/sales/[[...path]]/route.ts`
- `packages/inventory-mfe/app/inventory/**`
- `packages/inventory-mfe/app/api/inventory/**`

### Missing or weakly represented
- Complaint and after-sales operational UI (optical-focused workflow).
- Cash/bank deposit verification workflow UI.
- Customer due/udhari operational lifecycle UI.
- Optical-specific report suite fully wired to backend datasets.

## 3) Completion Estimate (Frontend)

Practical readiness estimate against V1 intent:
- Strong/complete: **~8 modules**
- Partial: **~11 modules**
- Missing: **~4 modules**

Overall frontend V1 readiness: **~55–60%**.

## 4) Domain-by-Domain Readiness

### A. HRMS, Attendance, Payroll, JTS
- **Status:** Strong
- **Notes:** Existing APIs and UI are active; JTS has deep client/proxy support.

### B. Platform Admin / Tenant / Role Governance
- **Status:** Strong
- **Notes:** Tenant-admin and auth role pages are present with broad surfaces.

### C. Optical Order + Lens/CL Business Flows
- **Status:** Partial
- **Notes:** UI exists but needs backend wiring and mock removal.

### D. Inventory Optical Operations (RX stock match, pending, returns, damage)
- **Status:** Partial
- **Notes:** Building blocks are present; integrated optical lifecycle still incomplete.

### E. Finance Optical Operations (deposits, due/udhari, complaint cost bridges)
- **Status:** Partial to Missing
- **Notes:** Finance base is strong, but optical operations workflows are not fully surfaced.

### F. Reports & Monitoring (Optical-specific)
- **Status:** Partial
- **Notes:** Reporting infra exists; optical KPIs and report endpoints need explicit wiring.

## 5) Frontend Execution Plan (Apr 29 → Jun 10)

## Sprint 1 (Week 1) — Optical Foundations
- Replace mock data in optical shell pages with real API calls.
- Implement Lens Master and Contact Lens Master screens against backend contracts.
- Implement Optical Order create/list/detail/status with real validations.
- Exit criteria:
  - No mock arrays in `lens-wizard`, `orders`, `lims` core paths.
  - Optical order lifecycle API-backed end to end.

## Sprint 2 (Week 2) — Inventory + Vendor Operational Flow
- Build stock-vs-RX outcome UI states (`reserved`, `rx-pending`, `partial`).
- Add pending requirement and vendor inward/return pages with actionable states.
- Wire barcode/QR generate/scan to backend APIs.
- Exit criteria:
  - Every optical order line shows real stock resolution status.
  - Vendor follow-up state visible from frontend.

## Sprint 3 (Week 3) — Lab, Audit, Breakage
- Build lab stage progression UI with SLA indicators and task links.
- Build audit scan, mismatch review, stock correction proposal/approval UI.
- Build breakage/loss entry + review path (including evidence attachment UX).
- Exit criteria:
  - Audit mismatch and lab delay can be traced from UI state transitions.

## Sprint 4 (Week 4) — Deposits, Due/Udhari, Complaint Engine
- Implement cash/bank deposit submission and verification states.
- Implement customer due/udhari list, reminder log, collection updates.
- Implement complaint intake, review decision, replacement/charge resolution flow.
- Exit criteria:
  - Store and accounts users can run core daily finance-ops workflows from UI.

## Sprint 5 (Week 5) — Reporting + Hardening
- Add optical report pages (sales, inventory, vendor quality, lab delays, due aging).
- Add role-aware visibility for store/dept/admin personas.
- Strengthen loading/error/empty states and permission guards.
- Exit criteria:
  - Reports are backend-driven and export-ready where endpoint supports it.

## Sprint 6 (Week 6) — E2E + Release Hardening
- Execute and pass four critical frontend E2E journeys:
  - Order → delivery
  - RX pending → inward/return
  - Damage + deposit verification
  - Complaint + due recovery
- Final bug triage, smoke checks, and deployment handoff notes.
- Exit criteria:
  - V1 frontend smoke suite passes on staging.

## 6) Priority Backlog (Immediate)

### P0 (must start now)
- Remove mock implementations in optical shell pages.
- Wire optical orders to real backend API.
- Implement minimal due/udhari + deposit + complaint operations screens.

### P1
- Lab SLA and vendor return follow-up UX.
- Audit mismatch workflows and correction approvals.

### P2
- Optical report expansions and analytics polishing.

## 7) Suggested Ownership Structure (Single-Team Execution)

- **Track A (Core UX wiring):** Optical order + lens/CL + lab.
- **Track B (Ops workflows):** Deposits + due/udhari + complaints + damage.
- **Track C (Observability):** Reports + E2E + release hardening.

Even with one developer, sequence by vertical slice completion:
1) Order creation slice,  
2) Fulfillment/inventory slice,  
3) Finance-ops slice,  
4) Reporting + test slice.

## 8) Risks & Mitigations (Frontend)

- **Risk:** Mock-heavy pages hide API contract gaps.
  - **Mitigation:** Mock removal first; strict "no fallback static data" for V1 screens.

- **Risk:** Backend feature velocity outpaces UI integration.
  - **Mitigation:** Endpoint contract checklist per sprint; block UI done-state without API verification.

- **Risk:** Role/permission mismatch across shell and MFEs.
  - **Mitigation:** Shared permission mapping audit each sprint + QA pass by persona.

- **Risk:** Late integration defects.
  - **Mitigation:** Maintain running E2E smoke journeys from Sprint 3 onward, not only at the end.

## 9) Definition of Done (Frontend V1)

A module is "done" only if:
- No hardcoded/mock business data for production path.
- Uses real API/BFF endpoints with auth and tenant context.
- Error/loading/empty states implemented.
- Role constraints validated for intended personas.
- Included in at least one E2E journey where applicable.

---

**Document version:** 1.0  
**Prepared on:** Apr 29, 2026  
**Next review checkpoint:** Weekly (end of each sprint) + final Jun 10, 2026


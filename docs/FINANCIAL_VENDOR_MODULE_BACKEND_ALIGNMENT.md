# Financial Vendor Module: Backend Alignment Contract

## Purpose
This document defines the backend contract required by the Financial MFE vendor module at:

- `http://localhost:3004/expenses/vendors`

It is based on the current frontend implementation and should be treated as integration truth for backend alignment.

---

## Module Scope
The frontend now supports:

- Vendor listing (real API)
- Vendor creation via step-based form (real API)
- Validation-first UX with domain sections

Current route in frontend:

- `packages/financial-mfe/app/expenses/vendors/page.tsx`
- `packages/financial-mfe/features/vendor/*`

---

## Auth and Tenant Requirements
All endpoints below are called through same-origin proxies and must support:

- `Authorization: Bearer <access_token>`
- `X-Tenant-Id: <tenant-id>`
- optional `X-Company-Id`

Expected behavior:

- Missing/invalid token -> `401`
- Missing/invalid tenant context -> `400` or `403`

---

## Endpoints Used by Frontend

The frontend attempts endpoints in this order for compatibility:

1. `POST /api/v1/vendors` (preferred create)
2. `POST /api/financial/vendors` (fallback create)

And for read:

1. `GET /api/financial/vendors` (preferred list)
2. `GET /api/v1/vendors` (fallback list)

Backend should standardize on **one canonical route** and keep the second compatible until migration completes.

Recommended canonical backend routes:

- `GET /api/v1/vendors`
- `POST /api/v1/vendors`

---

## Create Vendor: Request Contract

## HTTP
- Method: `POST`
- Path: `/vendors` (behind whichever upstream API namespace is finalized)

## Request JSON
```json
{
  "name": "Lens Supply House",
  "vendorType": "distributor",
  "gstNumber": "27ABCDE1234F1Z5",
  "panNumber": "ABCDE1234F",
  "contactPerson": "Ravi Sharma",
  "mobile": "9876543210",
  "email": "ravi@lenssupply.com",
  "address": "Mumbai, Maharashtra",
  "creditDays": 30,
  "paymentType": "credit",
  "creditLimit": 100000,
  "discount": 5,
  "supplyCategories": ["Lenses", "Frames"],
  "brands": ["Essilor", "RayBan"],
  "deliveryDays": 3,
  "minOrderQty": 10,
  "priority": "medium",
  "autoPurchaseAllowed": true,
  "defaultStore": "MUM-001",
  "status": "active"
}
```

## Required Fields (frontend-enforced)
- `name` (from form `vendorName`)
- `vendorType`
- `mobile`
- `creditDays`
- `paymentType` (`advance | partial | credit`)
- `priority` (`high | medium | low`)
- `status` (`active | inactive`)

## Validation Expectations
Backend must re-validate all client validations:

- GST format: `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$`
- PAN format: `^[A-Z]{5}[0-9]{4}[A-Z]$`
- Mobile format: `^[6-9]\\d{9}$`
- `creditDays` range: `0-365`
- `discount` range: `0-100`
- `creditLimit >= 0`
- `deliveryDays >= 0`
- `minOrderQty >= 0`

Duplicate vendor handling:

- If vendor name already exists for same tenant, return `409 Conflict`
- Stable code/message suggested:
  - `code: "VENDOR_NAME_EXISTS"`
  - `message: "Vendor name already exists"`

---

## List Vendors: Response Contract

Frontend can parse multiple shapes today, but backend should standardize to:

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "v_123",
        "name": "Lens Supply House",
        "vendorType": "distributor",
        "contactPerson": "Ravi Sharma",
        "email": "ravi@lenssupply.com",
        "phone": "9876543210",
        "address": "Mumbai, Maharashtra",
        "category": "Optical Supplies",
        "rating": 4.5,
        "totalAmount": 450000,
        "lastTransactionDate": "2026-05-01T10:30:00.000Z",
        "status": "active",
        "taxId": "27ABCDE1234F1Z5",
        "paymentTerms": 30
      }
    ],
    "total": 1,
    "page": 1,
    "limit": 50
  }
}
```

Accepted aliases currently handled by frontend mapper:

- `id | _id | vendorId`
- `name | companyName | vendorName`
- `contactPerson | contactName | ownerName`
- `phone | contactPhone`
- `taxId | gstNumber | gstin`
- `paymentTerms | creditDays`
- `totalAmount | totalTransactionsAmount | totalSpent | total`

To avoid frontend ambiguity, backend should return canonical keys shown above.

---

## Create Vendor: Response Contract

Preferred success response:
```json
{
  "success": true,
  "data": {
    "id": "v_124",
    "name": "New Vendor",
    "status": "active"
  }
}
```

Status codes:

- `201 Created` preferred on create
- `200 OK` acceptable during transition

Error response shape (recommended):
```json
{
  "success": false,
  "code": "VALIDATION_ERROR",
  "message": "Mobile number is invalid",
  "errors": {
    "mobile": "Must be a valid 10-digit number"
  }
}
```

---

## Step-to-Domain Mapping (for Backend Team)

The create payload is produced from a 6-step domain form:

1. Basic Details
   - `vendorName`, `vendorType`, `gstNumber`, `panNumber`
2. Contact Info
   - `contactPerson`, `mobile`, `email`, `address`
3. Business Terms
   - `creditDays`, `paymentType`, `creditLimit`, `discount`
4. Supply Details
   - `supplyCategories[]`, `brands[]`, `deliveryDays`, `minOrderQty`
5. System Config
   - `priority`, `autoPurchaseAllowed`, `defaultStore`, `status`
6. Review & Submit
   - no new fields; final payload confirmation

Backend does not need step-aware endpoints; only final create endpoint is required.

---

## Idempotency and Observability (Recommended)

For production robustness:

- Accept optional `Idempotency-Key` on create
- Return request tracing headers:
  - `X-Request-Id`
  - `X-Correlation-Id`
- Log tenant + vendor name conflicts clearly for support

---

## Current Frontend Files (for quick code cross-check)

- `packages/financial-mfe/features/vendor/types/vendor.types.ts`
- `packages/financial-mfe/features/vendor/services/vendorService.ts`
- `packages/financial-mfe/features/vendor/hooks/useCreateVendor.ts`
- `packages/financial-mfe/features/vendor/components/VendorForm.tsx`
- `packages/financial-mfe/features/vendor/components/steps/*`
- `packages/financial-mfe/app/expenses/vendors/page.tsx`

---

## Backend Acceptance Checklist

- [ ] `GET /vendors` implemented and tenant-scoped
- [ ] `POST /vendors` implemented and tenant-scoped
- [ ] Validates all required fields and formats
- [ ] Duplicate vendor name returns `409` with deterministic code
- [ ] Returns canonical response keys (`id`, `name`, `contactPerson`, `phone`, `paymentTerms`, etc.)
- [ ] Supports `Authorization` + `X-Tenant-Id` contract
- [ ] Returns stable error body (`success`, `code`, `message`, optional `errors`)


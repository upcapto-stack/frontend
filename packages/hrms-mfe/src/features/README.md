# HRMS feature modules (`src/features`)

Each feature represents one business domain (for example: `tasks`, `payroll`, `attendance`).

## Standard structure per feature

```text
src/features/<domain>/
  hooks/        # React hooks for UI + server state composition
  api/          # API calls/adapters (no request/response contract changes)
  types/        # Domain types and DTO typings
  components/   # Domain UI components used by route pages
```

## Rules

1. Keep route files under `app/` thin; move domain logic into `src/features/<domain>/`.
2. Do not change endpoint URLs, payloads, or response shapes while extracting code.
3. Do not import from `app/` inside features.

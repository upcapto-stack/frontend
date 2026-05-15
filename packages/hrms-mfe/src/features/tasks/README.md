# Feature: `tasks` (JTS task list)

Domain slice for the Job/Task System task list (`app/tasks/page.tsx`).

## Structure

- `api/tasksApi.ts` — `jtsClient` list + summary calls, row normalization
- `hooks/useTasksList.ts` — React Query keys, `staleTime`, list filtering, summary merge
- `types/tasks.types.ts` — domain types for this feature
- `components/TaskSummaryCards.tsx` — summary KPI cards

## Rules

- Keep query keys, stale times, and API contracts unchanged while extracting.
- Keep `app/tasks/page.tsx` as a thin composition route.

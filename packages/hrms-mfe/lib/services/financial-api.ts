/**
 * Financial gateway APIs — routed via same-origin `/api/financial/*` (Next BFF → backend).
 * Month-end payroll posting should go through `payroll-workflow-api` (cycle post + reconcile) first;
 * use expenses / by-source here for verification and non-payroll flows.
 */
import type { ApiResponse } from '../api-utils'
import { safeFetch } from '../api-utils'
import { getAuthHeaders } from '../api-auth'

const FIN = '/api/financial'

function jsonHeaders(): Record<string, string> {
  return {
    ...getAuthHeaders(),
    'Content-Type': 'application/json',
  }
}

/** POST /api/financial/payroll/posting — direct financial service (legacy / special cases). Prefer workflow cycle post. */
export async function postPayrollPosting(body: Record<string, unknown>): Promise<ApiResponse<unknown>> {
  return safeFetch(`${FIN}/payroll/posting`, {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify(body),
  })
}

/** POST /api/financial/expenses/salary-reflection */
export async function postSalaryReflectionExpense(
  body: Record<string, unknown>
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${FIN}/expenses/salary-reflection`, {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify(body),
  })
}

/** GET /api/financial/expenses — optional query (employeeId, status, …). */
export async function getFinancialExpenses(
  searchParams?: Record<string, string | undefined>
): Promise<ApiResponse<unknown>> {
  const qs = searchParams
    ? new URLSearchParams(
        Object.entries(searchParams).filter(([, v]) => v != null && v !== '') as [string, string][]
      ).toString()
    : ''
  return safeFetch(`${FIN}/expenses${qs ? `?${qs}` : ''}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })
}

/** GET /api/financial/expenses/:id */
export async function getFinancialExpenseById(id: string): Promise<ApiResponse<unknown>> {
  return safeFetch(`${FIN}/expenses/${encodeURIComponent(id)}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })
}

/** POST /api/financial/expenses */
export async function createFinancialExpense(
  body: Record<string, unknown>
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${FIN}/expenses`, {
    method: 'POST',
    headers: jsonHeaders(),
    body: JSON.stringify(body),
  })
}

/** PATCH /api/financial/expenses/:id */
export async function patchFinancialExpense(
  id: string,
  body: Record<string, unknown>
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${FIN}/expenses/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: jsonHeaders(),
    body: JSON.stringify(body),
  })
}

/** PUT /api/financial/expenses/:id */
export async function putFinancialExpense(
  id: string,
  body: Record<string, unknown>
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${FIN}/expenses/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: jsonHeaders(),
    body: JSON.stringify(body),
  })
}

/** DELETE /api/financial/expenses/:id */
export async function deleteFinancialExpense(id: string): Promise<ApiResponse<unknown>> {
  return safeFetch(`${FIN}/expenses/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })
}

/** GET /api/financial/expenses/by-source/:sourceRefId */
export async function getFinancialExpensesBySource(sourceRefId: string): Promise<ApiResponse<unknown>> {
  return safeFetch(`${FIN}/expenses/by-source/${encodeURIComponent(sourceRefId)}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })
}

/** POST /api/financial/expenses/:id/approve */
export async function approveFinancialExpense(
  id: string,
  body?: Record<string, unknown>
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${FIN}/expenses/${encodeURIComponent(id)}/approve`, {
    method: 'POST',
    headers: body ? jsonHeaders() : getAuthHeaders(),
    body: body ? JSON.stringify(body) : undefined,
  })
}

/** POST /api/financial/expenses/:id/reject */
export async function rejectFinancialExpense(
  id: string,
  body?: Record<string, unknown>
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${FIN}/expenses/${encodeURIComponent(id)}/reject`, {
    method: 'POST',
    headers: body ? jsonHeaders() : getAuthHeaders(),
    body: body ? JSON.stringify(body) : undefined,
  })
}

// Single source of truth for the customers domain.
// Promoted from crm-mfe/core/api/crmCustomers{Reads,Mutations}Api.ts.
// No mock fallback. No silent error swallowing. All failures throw.

import { fetchWithBrowserAuth } from '../lib/fetch-with-browser-auth'

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

/**
 * Base URL for the customers endpoints.
 *
 * Resolution order:
 *   1. NEXT_PUBLIC_CUSTOMERS_API_URL  (explicit override for this domain)
 *   2. NEXT_PUBLIC_API_BASE_URL + "/api/crm"  (default — same convention
 *      as the legacy crm-mfe api-config)
 *
 * Throws at call-time (not module-load) if neither is set, so a missing
 * env var surfaces as a real error instead of a request to "".
 */
function resolveCustomersBaseUrl(): string {
  const override = process.env.NEXT_PUBLIC_CUSTOMERS_API_URL
  if (override && override.trim()) return override.replace(/\/$/, '')

  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL
  if (!apiBase) {
    throw new Error(
      'Customers API URL is not configured. Set NEXT_PUBLIC_CUSTOMERS_API_URL ' +
        'or NEXT_PUBLIC_API_BASE_URL.',
    )
  }

  const trimmed = apiBase.replace(/\/$/, '')
  return trimmed.includes('/api') ? `${trimmed}/crm` : `${trimmed}/api/crm`
}

const customersUrl = (): string => `${resolveCustomersBaseUrl()}/customers`
const customerUrl = (id: string): string =>
  `${resolveCustomersBaseUrl()}/customers/${encodeURIComponent(id)}`

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type CustomerType = 'Individual' | 'Corporate'
export type Gender = 'Male' | 'Female' | 'Other'
export type CustomerActivityStatus = 'active' | 'inactive' | 'vip' | 'new'

export interface CustomerInput {
  fullName: string
  phone: string
  email?: string
  customerType: CustomerType
  streetAddress?: string
  city: string
  state: string
  pinCode: string
  gstin?: string
  preferredStore?: string
  dob?: string
  gender?: Gender
}

export interface Customer extends CustomerInput {
  id: string
  customerId?: string
  company?: string
  status?: CustomerActivityStatus
  location?: string
  lastOrder?: string
  avatar?: string
  totalOrders?: number
  lifetimeValue?: number
  loyaltyPoints?: number
  avgOrderValue?: number
  totalSpent?: number
  returnsCount?: number
  lastPurchaseAmount?: number
  preferences?: {
    communication?: string[]
    language?: string
    timezone?: string
  }
  tags?: string[]
  source?: string
  notes?: string
  lastVisit?: string
  walletBalance?: number
  createdAt?: string
  updatedAt?: string
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

type WriteMethod = 'POST' | 'PUT' | 'PATCH'
type ReadMethod = 'GET' | 'DELETE'
type HttpMethod = WriteMethod | ReadMethod

async function requestJson<T>(
  input: string,
  method: HttpMethod,
  body?: unknown,
): Promise<T> {
  const init: RequestInit = { method }

  // Content-Type only attaches when we're actually sending a JSON body
  // (POST/PUT/PATCH). GET/DELETE go out without a Content-Type header.
  if (body !== undefined && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
    init.headers = { 'Content-Type': 'application/json' }
    init.body = JSON.stringify(body)
  }

  const response = await fetchWithBrowserAuth(input, init)

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(
      `Customers API ${method} ${input} failed: ${response.status} ${response.statusText}` +
        (detail ? ` — ${detail}` : ''),
    )
  }

  if (response.status === 204) return undefined as T

  const json = await response.json() as Record<string, unknown>

  // Handle standard Etelios envelope
  if (json.success === false) {
    throw new Error(
      typeof json.message === 'string'
        ? json.message
        : 'API request failed'
    )
  }

  // Unwrap data field
  return json as T
}

function unwrapList<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[]
  if (payload && typeof payload === 'object') {
    const obj = payload as Record<string, unknown>
    // Standard Etelios envelope: { success: true, data: [...] }
    if (Array.isArray(obj.data)) return obj.data as T[]
    // Legacy shapes
    if (Array.isArray(obj.customers)) return obj.customers as T[]
  }
  throw new Error('Customers API returned unexpected payload shape.')
}

function unwrapItem<T>(payload: unknown): T {
  if (payload && typeof payload === 'object') {
    const obj = payload as Record<string, unknown>
    if (obj.data && typeof obj.data === 'object') return obj.data as T
    if (obj.customer && typeof obj.customer === 'object') return obj.customer as T
  }
  return payload as T
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/** GET the customer list. `query` is forwarded as the `?search=` param. */
export async function fetchCustomers(query?: string): Promise<Customer[]> {
  const url = query && query.trim()
    ? `${customersUrl()}?search=${encodeURIComponent(query.trim())}`
    : customersUrl()
  const payload = await requestJson<unknown>(url, 'GET')
  return unwrapList<Customer>(payload)
}

/** GET a single customer by id. Throws on 404. */
export async function fetchCustomerById(id: string): Promise<Customer> {
  if (!id) throw new Error('fetchCustomerById: id is required')
  const payload = await requestJson<unknown>(customerUrl(id), 'GET')
  return unwrapItem<Customer>(payload)
}

/** POST a new customer. Returns the created record. */
export async function createCustomer(data: CustomerInput): Promise<Customer> {
  const payload = await requestJson<unknown>(customersUrl(), 'POST', data)
  return unwrapItem<Customer>(payload)
}

/** DELETE a customer by id. */
export async function deleteCustomer(id: string): Promise<void> {
  if (!id) throw new Error('deleteCustomer: id is required')
  await requestJson<void>(customerUrl(id), 'DELETE')
}

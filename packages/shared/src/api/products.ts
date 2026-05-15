// Single source of truth for the products domain.
// Calls same-origin /api/products. Each consuming MFE provides its own
// /api/products proxy route handler that forwards to the inventory service.
// No mock fallback. No silent error swallowing. All failures throw.

import { fetchWithBrowserAuth } from '../lib/fetch-with-browser-auth'

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const productsUrl = (): string => `/api/products`
const productUrl = (id: string): string => `/api/products/${encodeURIComponent(id)}`

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type ProductStatus = 'in_stock' | 'low_stock' | 'out_of_stock'

export interface Product {
  id: string
  name: string
  sku?: string
  category?: string
  brand?: string
  price?: number
  stock?: number
  status?: ProductStatus
  image?: string
  description?: string
  barcode?: string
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
      `Products API ${method} ${input} failed: ${response.status} ${response.statusText}` +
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
    if (Array.isArray(obj.products)) return obj.products as T[]
  }
  throw new Error('Products API returned unexpected payload shape.')
}

function unwrapItem<T>(payload: unknown): T {
  if (payload && typeof payload === 'object') {
    const obj = payload as Record<string, unknown>
    if (obj.data && typeof obj.data === 'object') return obj.data as T
    if (obj.product && typeof obj.product === 'object') return obj.product as T
  }
  return payload as T
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/** GET the product list. `query` is forwarded as the `?search=` param. */
export async function fetchProducts(query?: string): Promise<Product[]> {
  const url = query && query.trim()
    ? `${productsUrl()}?search=${encodeURIComponent(query.trim())}`
    : productsUrl()
  const payload = await requestJson<unknown>(url, 'GET')
  return unwrapList<Product>(payload)
}

/** GET a single product by id. Throws on 404. */
export async function fetchProductById(id: string): Promise<Product> {
  if (!id) throw new Error('fetchProductById: id is required')
  const payload = await requestJson<unknown>(productUrl(id), 'GET')
  return unwrapItem<Product>(payload)
}

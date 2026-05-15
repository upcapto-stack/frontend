// Single source of truth for the journal-entries domain.
// Calls same-origin /api/journal-entries. Each consuming MFE provides its own
// /api/journal-entries proxy route handler that forwards to the finance service.
// No mock fallback. No silent error swallowing. All failures throw.

import { fetchWithBrowserAuth } from '../lib/fetch-with-browser-auth'

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const journalEntriesUrl = (): string => `/api/journal-entries`
const journalEntryUrl = (id: string): string => `/api/journal-entries/${encodeURIComponent(id)}`

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type JournalEntryType =
  | 'MANUAL'
  | 'AUTO'
  | 'RECURRING'
  | 'SYSTEM'
  | 'ADJUSTMENT'
  | 'CLOSING'
  | 'REVERSAL'
  | 'TEMPLATE'
  | 'BUSINESS'
  | 'FINANCIAL'

/**
 * Journal-entry status. Includes both uppercase (workflow / approval views)
 * and lowercase (ledger-entry view) variants observed across MFEs.
 */
export type JournalEntryStatus =
  | 'DRAFT'
  | 'PENDING'
  | 'APPROVED'
  | 'POSTED'
  | 'REJECTED'
  | 'REVERSED'
  | 'draft'
  | 'pending'
  | 'posted'

export interface JournalLine {
  id: string
  account: string
  description: string
  debit: number
  credit: number
}

export interface JournalEntry {
  id: string
  entryNumber: string
  date: string
  description: string
  status: JournalEntryStatus

  // Approval-workflow fields (used by tracking pages)
  type?: JournalEntryType
  amount?: number
  department?: string
  requester?: string
  approver?: string

  // Double-entry accounting fields (used by ledger entry page)
  reference?: string
  lines?: JournalLine[]
  totalDebit?: number
  totalCredit?: number
  difference?: number
  approvalRequired?: boolean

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
      `Journal entries API ${method} ${input} failed: ${response.status} ${response.statusText}` +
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
    if (Array.isArray(obj.entries)) return obj.entries as T[]
    if (Array.isArray(obj.journalEntries)) return obj.journalEntries as T[]
  }
  throw new Error('Journal entries API returned unexpected payload shape.')
}

function unwrapItem<T>(payload: unknown): T {
  if (payload && typeof payload === 'object') {
    const obj = payload as Record<string, unknown>
    if (obj.data && typeof obj.data === 'object') return obj.data as T
    if (obj.entry && typeof obj.entry === 'object') return obj.entry as T
    if (obj.journalEntry && typeof obj.journalEntry === 'object') return obj.journalEntry as T
  }
  return payload as T
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/** GET the journal-entry list. `query` is forwarded as the `?search=` param. */
export async function fetchJournalEntries(query?: string): Promise<JournalEntry[]> {
  const url = query && query.trim()
    ? `${journalEntriesUrl()}?search=${encodeURIComponent(query.trim())}`
    : journalEntriesUrl()
  const payload = await requestJson<unknown>(url, 'GET')
  return unwrapList<JournalEntry>(payload)
}

/** GET a single journal entry by id. Throws on 404. */
export async function fetchJournalEntryById(id: string): Promise<JournalEntry> {
  if (!id) throw new Error('fetchJournalEntryById: id is required')
  const payload = await requestJson<unknown>(journalEntryUrl(id), 'GET')
  return unwrapItem<JournalEntry>(payload)
}

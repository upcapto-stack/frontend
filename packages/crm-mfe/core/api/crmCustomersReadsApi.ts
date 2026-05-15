import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { CRM_ENDPOINTS } from '@/lib/api-config'

export type CrmCustomersListResult = {
  customers: unknown[]
  /** Same UX as before: show error banner while still listing mock rows when the API fails. */
  loadError: string | null
}

/**
 * GET CRM customers — same request, parse, fallback, and error message as legacy `loadCustomers`.
 */
export async function fetchCrmCustomersList(): Promise<CrmCustomersListResult> {
  try {
    const response = await fetchWithBrowserAuth(CRM_ENDPOINTS.customers, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to load customers: ${response.statusText}`)
    }

    const data = await response.json()
    const list = data.data || data.customers || data
    const customers = Array.isArray(list) ? list : []
    return { customers, loadError: null }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to load customers.'
    return {
      customers: [],
      loadError: message,
    }
  }
}

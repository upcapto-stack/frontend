import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { CRM_ENDPOINTS } from '@/lib/api-config'

/** POST `/crm/customers` (via `CRM_ENDPOINTS.customers`) — same contract as legacy client. */
export async function postCrmCustomer(body: unknown): Promise<unknown> {
  const response = await fetchWithBrowserAuth(CRM_ENDPOINTS.customers, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw new Error(`Failed to create customer: ${response.statusText}`)
  }
  return response.json()
}

/** DELETE `/crm/customers/:id` — same contract as legacy client. */
export async function deleteCrmCustomer(customerId: string): Promise<void> {
  const response = await fetchWithBrowserAuth(CRM_ENDPOINTS.customer(customerId), {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  if (!response.ok) {
    throw new Error(`Failed to delete customer: ${response.statusText}`)
  }
}

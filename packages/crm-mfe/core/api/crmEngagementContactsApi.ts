import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'

/** Same base as legacy `app/contacts/page.tsx` (not `CRM_ENDPOINTS`). */
export function getEngagementContactsApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005'
}

/** Default stats when API is missing or non-OK — matches previous `useState` initial values. */
export const ENGAGEMENT_CONTACTS_DEFAULT_STATS = {
  totalContacts: 1250,
  activeContacts: 980,
  newThisMonth: 45,
  lastActivity: '2 hours ago',
}

export async function fetchEngagementContactStats(): Promise<unknown> {
  const base = getEngagementContactsApiBase()
  try {
    const response = await fetchWithBrowserAuth(`${base}/api/engagement/contacts/stats`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    if (!response.ok) {
      return ENGAGEMENT_CONTACTS_DEFAULT_STATS
    }
    return await response.json()
  } catch (e) {
    console.error('Error fetching contact stats:', e)
    return ENGAGEMENT_CONTACTS_DEFAULT_STATS
  }
}

export async function fetchEngagementContactsList(): Promise<unknown[]> {
  const base = getEngagementContactsApiBase()
  try {
    const response = await fetchWithBrowserAuth(`${base}/api/engagement/contacts`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    if (!response.ok) {
      return []
    }
    const data = await response.json()
    return Array.isArray(data) ? data : []
  } catch (e) {
    console.error('Error fetching contacts:', e)
    return []
  }
}

export type EngagementContactCreateBody = {
  name: string
  email: string
  phone: string
  company: string
  position: string
}

export async function postEngagementContact(body: EngagementContactCreateBody): Promise<unknown> {
  const base = getEngagementContactsApiBase()
  const response = await fetchWithBrowserAuth(`${base}/api/engagement/contacts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw new Error(`Failed to add contact: ${response.statusText}`)
  }
  return response.json()
}

import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'

async function parseJson(response: Response): Promise<unknown> {
  return response.json() as Promise<unknown>
}

export async function postShellUser(body: Record<string, unknown>): Promise<unknown> {
  const response = await fetch('/api/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    const err = (await parseJson(response).catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `Failed to create user (${response.status})`)
  }
  return parseJson(response)
}

export async function putShellUser(body: Record<string, unknown> & { id: string }): Promise<unknown> {
  const response = await fetch('/api/users', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    const err = (await parseJson(response).catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `Failed to update user (${response.status})`)
  }
  return parseJson(response)
}

export async function deleteShellUser(userId: string): Promise<void> {
  const response = await fetch(`/api/users/${encodeURIComponent(userId)}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
  })
  if (!response.ok) {
    const err = (await parseJson(response).catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `Failed to delete user (${response.status})`)
  }
}

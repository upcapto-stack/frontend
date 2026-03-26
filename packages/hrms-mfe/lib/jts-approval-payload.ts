/**
 * Human-readable rows for typed approval payloads (extension, reassignment, etc.).
 * Unknown shapes still flatten to label/value pairs.
 */

function humanizeKey(k: string): string {
  return k
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .trim()
}

function stringifyVal(v: unknown): string {
  if (v === null || v === undefined) return '—'
  if (typeof v === 'object') {
    try {
      return JSON.stringify(v)
    } catch {
      return String(v)
    }
  }
  return String(v)
}

function orderedExtensionRows(payload: Record<string, unknown>): { label: string; value: string }[] {
  const pick = (...keys: string[]) => {
    for (const k of keys) {
      if (k in payload && payload[k] !== undefined && payload[k] !== null && payload[k] !== '') {
        return { label: humanizeKey(k), value: stringifyVal(payload[k]) }
      }
    }
    return null
  }
  const rows: { label: string; value: string }[] = []
  const a = pick('previousDueAt', 'oldDueAt', 'fromDueAt', 'currentDueAt')
  const b = pick('newDueAt', 'requestedDueAt', 'toDueAt', 'proposedDueAt')
  const c = pick('extensionDays', 'extraDays', 'requestedDays')
  if (a) rows.push(a)
  if (b) rows.push(b)
  if (c) rows.push(c)
  return rows
}

function orderedReassignRows(payload: Record<string, unknown>): { label: string; value: string }[] {
  const rows: { label: string; value: string }[] = []
  const pairs: [string, string[]][] = [
    ['Previous assignee', ['previousAssigneeId', 'fromAssigneeId', 'oldAssigneeId']],
    ['New assignee', ['newAssigneeId', 'toAssigneeId', 'assigneeId']],
  ]
  for (const [label, keys] of pairs) {
    for (const k of keys) {
      if (k in payload && payload[k] !== undefined && payload[k] !== '') {
        rows.push({ label, value: stringifyVal(payload[k]) })
        break
      }
    }
  }
  return rows
}

export function summarizeApprovalPayload(
  approvalTypeKey: string,
  payload: Record<string, unknown> | undefined
): { label: string; value: string }[] {
  if (!payload || Object.keys(payload).length === 0) return []

  const key = approvalTypeKey.toUpperCase()
  if (key.includes('EXTENSION') || 'requestedDueAt' in payload || 'newDueAt' in payload) {
    const ext = orderedExtensionRows(payload)
    if (ext.length > 0) return ext
  }
  if (key.includes('REASSIGN') || 'newAssigneeId' in payload || 'toAssigneeId' in payload) {
    const re = orderedReassignRows(payload)
    if (re.length > 0) return re
  }

  return Object.entries(payload).map(([k, v]) => ({
    label: humanizeKey(k),
    value: stringifyVal(v),
  }))
}

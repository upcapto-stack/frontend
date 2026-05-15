import type { LucideIcon } from 'lucide-react'
import { Package, ShoppingCart, User, Users } from 'lucide-react'

export type ShellUniversalSearchResultType =
  | 'module'
  | 'employee'
  | 'product'
  | 'customer'
  | 'order'
  | 'page'
  | 'report'

/** Serializable remote hit (cached by TanStack Query). */
export interface ShellUniversalSearchRemoteHit {
  id: string
  title: string
  description: string
  route: string
  category: string
  type: 'employee' | 'customer' | 'product' | 'order'
  metadata?: unknown
}

export interface ShellUniversalSearchResult {
  id: string
  title: string
  description: string
  route: string
  icon: LucideIcon
  category: string
  type: ShellUniversalSearchResultType
  metadata?: unknown
}

function iconForRemoteHit(hit: ShellUniversalSearchRemoteHit): LucideIcon {
  switch (hit.type) {
    case 'employee':
      return User
    case 'customer':
      return Users
    case 'product':
      return Package
    case 'order':
      return ShoppingCart
    default:
      return Users
  }
}

/**
 * Merges static nav matches with API-backed hits for the tenant-admin navbar search.
 */
export function mergeShellUniversalSearchResults(
  staticItems: ShellUniversalSearchResult[],
  remoteHits: ShellUniversalSearchRemoteHit[],
  query: string
): ShellUniversalSearchResult[] {
  const searchLower = query.toLowerCase()
  const staticMatches = staticItems.filter(
    (item) =>
      item.title.toLowerCase().includes(searchLower) ||
      item.description.toLowerCase().includes(searchLower) ||
      item.category.toLowerCase().includes(searchLower)
  )

  const remoteAsResults: ShellUniversalSearchResult[] = remoteHits.map((hit) => ({
    id: hit.id,
    title: hit.title,
    description: hit.description,
    route: hit.route,
    icon: iconForRemoteHit(hit),
    category: hit.category,
    type: hit.type,
    metadata: hit.metadata,
  }))

  return [...staticMatches, ...remoteAsResults]
}

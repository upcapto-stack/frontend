import { apiRequest } from '@/lib/config/api-config'

export type InventoryListItemStatus = 'in-stock' | 'low-stock' | 'out-of-stock'

export interface InventoryListItem {
  id: string
  sku: string
  name: string
  category: string
  brand: string
  currentStock: number
  minStock: number
  maxStock: number
  unitPrice: number
  status: InventoryListItemStatus
  location: string
  lastUpdated: string
}

function deriveStockStatus(item: Record<string, unknown>): InventoryListItemStatus {
  const currentStock = Number(item.currentStock ?? item.stock ?? 0)
  const minStock = Number(item.minStock ?? 0)
  if (currentStock === 0) return 'out-of-stock'
  if (currentStock <= minStock) return 'low-stock'
  return 'in-stock'
}

function normalizeStatus(raw: unknown, item: Record<string, unknown>): InventoryListItemStatus {
  if (raw === 'in-stock' || raw === 'low-stock' || raw === 'out-of-stock') {
    return raw
  }
  return deriveStockStatus(item)
}

export function mapRawInventoryItem(item: Record<string, unknown>): InventoryListItem {
  return {
    id: String(item.id ?? item.sku ?? ''),
    sku: String(item.sku ?? ''),
    name: String(item.name ?? ''),
    category: String(item.category ?? 'Uncategorized'),
    brand: String(item.brand ?? ''),
    currentStock: Number(item.currentStock ?? item.stock ?? 0),
    minStock: Number(item.minStock ?? 0),
    maxStock: Number(item.maxStock ?? 0),
    unitPrice: Number(item.unitPrice ?? item.price ?? 0),
    status: normalizeStatus(item.status, item),
    location: String(item.location ?? 'Unknown'),
    lastUpdated:
      typeof item.lastUpdated === 'string'
        ? item.lastUpdated
        : new Date().toISOString().split('T')[0],
  }
}

export async function fetchInventoryItemsList(): Promise<InventoryListItem[]> {
  const data = await apiRequest<unknown[]>('/items')
  return (data ?? []).map((row) => mapRawInventoryItem(row as Record<string, unknown>))
}

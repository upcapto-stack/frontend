'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchInventoryItemsList } from '@/core/api/inventoryItemsReadsApi'
import { inventoryQueryKeys } from '@/core/api/queryKeys'

export function useInventoryItemsList() {
  return useQuery({
    queryKey: inventoryQueryKeys.itemsList(),
    queryFn: fetchInventoryItemsList,
  })
}

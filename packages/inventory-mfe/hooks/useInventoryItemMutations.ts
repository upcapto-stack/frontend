'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteInventoryItem } from '@/core/api/inventoryItemsMutationsApi'
import { inventoryQueryKeys } from '@/core/api/queryKeys'

export function useInventoryItemMutations() {
  const queryClient = useQueryClient()

  const deleteItem = useMutation({
    mutationFn: (id: string) => deleteInventoryItem(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: inventoryQueryKeys.itemsList() })
    },
  })

  return { deleteItem }
}

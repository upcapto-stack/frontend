'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteSalesTerritory } from '@/core/api/salesTerritoriesMutationsApi'

export function useDeleteSalesTerritory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (territoryId: string) => deleteSalesTerritory(territoryId),
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: ['sales', 'territories', 'list'] })
    },
  })
}

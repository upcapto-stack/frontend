'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteCrmCustomer, postCrmCustomer } from '@/core/api/crmCustomersMutationsApi'
import { crmQueryKeys } from '@/core/api/queryKeys'

export function useCreateCrmCustomer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: unknown) => postCrmCustomer(body),
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: crmQueryKeys.customersList() })
    },
  })
}

export function useDeleteCrmCustomer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (customerId: string) => deleteCrmCustomer(customerId),
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: crmQueryKeys.customersList() })
    },
  })
}

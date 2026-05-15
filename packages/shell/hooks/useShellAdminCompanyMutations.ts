'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { createShellAdminTenant } from '@/core/api/shellAdminCompaniesMutationsApi'

export function useShellAdminCompanyMutations() {
  const queryClient = useQueryClient()

  const createCompany = useMutation({
    mutationFn: (payload: Record<string, unknown>) => createShellAdminTenant(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: shellQueryKeys.adminCompaniesList() })
    },
  })

  return { createCompany }
}

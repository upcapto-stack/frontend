// React Query hooks for the customers domain. Thin wrappers over
// `../api/customers` that share a single key-space so list/detail caches
// stay coherent across MFEs.

import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query'

import {
  createCustomer,
  deleteCustomer,
  fetchCustomerById,
  fetchCustomers,
  type Customer,
  type CustomerInput,
} from '../api/customers'

// Re-export the domain types so consumers only need this one entry point.
export type { Customer, CustomerInput } from '../api/customers'

/**
 * Centralized query keys. Use these instead of inline arrays so
 * `invalidateQueries` calls stay in sync across the codebase.
 */
export const customersQueryKeys = {
  all: ['customers'] as const,
  list: (query?: string) => ['customers', 'list', query ?? ''] as const,
  detail: (id: string) => ['customers', 'detail', id] as const,
}

export function useCustomers(query?: string): UseQueryResult<Customer[], Error> {
  return useQuery<Customer[], Error>({
    queryKey: customersQueryKeys.list(query),
    queryFn: () => fetchCustomers(query),
  })
}

export function useCustomer(id: string): UseQueryResult<Customer, Error> {
  return useQuery<Customer, Error>({
    queryKey: customersQueryKeys.detail(id),
    queryFn: () => fetchCustomerById(id),
    enabled: Boolean(id),
  })
}

export function useCreateCustomer(): UseMutationResult<Customer, Error, CustomerInput> {
  const queryClient = useQueryClient()
  return useMutation<Customer, Error, CustomerInput>({
    mutationFn: (data: CustomerInput) => createCustomer(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: customersQueryKeys.all })
    },
  })
}

export function useDeleteCustomer(): UseMutationResult<void, Error, string> {
  const queryClient = useQueryClient()
  return useMutation<void, Error, string>({
    mutationFn: (id: string) => deleteCustomer(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: customersQueryKeys.all })
      queryClient.removeQueries({ queryKey: customersQueryKeys.detail(id) })
    },
  })
}

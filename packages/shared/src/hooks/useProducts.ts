// React Query hooks for the products domain.
// Read-only — no mutations, since the POS catalogue is browse-only.

import {
  useQuery,
  type UseQueryResult,
} from '@tanstack/react-query'

import {
  fetchProductById,
  fetchProducts,
  type Product,
} from '../api/products'

// Re-export the domain type so consumers only need this one entry point.
export type { Product } from '../api/products'

/**
 * Centralized query keys. Use these instead of inline arrays so
 * `invalidateQueries` calls stay in sync across the codebase.
 */
export const productsQueryKeys = {
  all: ['products'] as const,
  list: (query?: string) => ['products', 'list', query ?? ''] as const,
  detail: (id: string) => ['products', 'detail', id] as const,
}

export function useProducts(query?: string): UseQueryResult<Product[], Error> {
  return useQuery<Product[], Error>({
    queryKey: productsQueryKeys.list(query),
    queryFn: () => fetchProducts(query),
  })
}

export function useProduct(id: string): UseQueryResult<Product, Error> {
  return useQuery<Product, Error>({
    queryKey: productsQueryKeys.detail(id),
    queryFn: () => fetchProductById(id),
    enabled: Boolean(id),
  })
}

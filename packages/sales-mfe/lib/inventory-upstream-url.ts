/**
 * Upstream URL builder for the inventory-service /products endpoint.
 * Same-shape sibling of buildSalesUpstreamUrl in sales-upstream-url.ts.
 */

export function buildInventoryProductsUpstreamUrl(
  base: string,
  tail: string,
  search: string,
): string {
  const normalizedBase = base.replace(/\/+$/, '')
  const withApiSuffix =
    normalizedBase.endsWith('/api') || normalizedBase.endsWith('/api/')
      ? normalizedBase.replace(/\/+$/, '')
      : `${normalizedBase}/api`
  const tailPath = tail ? `/${tail}` : ''
  return `${withApiSuffix}/inventory/products${tailPath}${search}`
}

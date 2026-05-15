/**
 * POS-embedded flows. Add more verticals under `/pos/<category>/…`
 * (e.g. jewellery, repairs) without colliding with global `/sales/*` CRM routes.
 */
export const POS_ROUTES = {
  dashboard: '/pos/dashboard',
  billing: '/pos/billing',
  optical: {
    base: '/pos/optical',
    orders: '/pos/optical/orders',
    newOrder: '/pos/optical/orders/new',
    order: (id: string) => `/pos/optical/orders/${encodeURIComponent(id)}`,
  },
} as const

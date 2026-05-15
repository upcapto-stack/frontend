export const salesQueryKeys = {
  territoriesList: (params: {
    search: string
    status: string
    region: string
    page: number
    limit: number
  }) => ['sales', 'territories', 'list', params] as const,
  opticalOrdersList: (filters: Record<string, string | number | undefined>) =>
    ['sales', 'optical-orders', 'list', filters] as const,
  opticalOrderDetail: (id: string) => ['sales', 'optical-orders', 'detail', id] as const,
  opticalCustomerOrders: (customerId: string, page: number, limit: number) =>
    ['sales', 'optical-orders', 'customer', customerId, page, limit] as const,
  financialPl: (month: string) => ['sales', 'financial-reports', 'pl', month] as const,
}

import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import { toDeptValue } from '@/lib/dept-utils'
import type { ShellUniversalSearchRemoteHit } from './shellUniversalSearchModel'

const searchFetchInit = (): RequestInit => ({
  credentials: 'include',
  headers: { ...getBrowserApiHeaders() },
})

export async function fetchShellUniversalSearchRemoteHits(query: string): Promise<ShellUniversalSearchRemoteHit[]> {
  const q = query.trim()
  if (!q) return []

  const init = searchFetchInit()
  const results: ShellUniversalSearchRemoteHit[] = []

  const [employeesRes, customersRes, productsRes, ordersRes] = await Promise.all([
    fetch(`/api/payroll/employees?search=${encodeURIComponent(q)}&limit=5`, init),
    fetch(`/api/customers?search=${encodeURIComponent(q)}&limit=5`, init),
    fetch(`/api/products?search=${encodeURIComponent(q)}&limit=5`, init),
    fetch(`/api/orders?search=${encodeURIComponent(q)}&limit=5`, init),
  ])

  if (employeesRes.ok) {
    try {
      const employeesData = await employeesRes.json()
      if (employeesData.success && employeesData.data?.employees) {
        for (const emp of employeesData.data.employees as Array<Record<string, unknown>>) {
          const id = String(emp.id ?? '')
          const name = String(emp.name ?? '')
          const employeeId = String(emp.employeeId ?? '')
          results.push({
            id: `emp-${id}`,
            title: name,
            description: `${toDeptValue(emp.department)} • ${employeeId}`,
            route: `/hr/employees/${id}`,
            category: 'Employees',
            type: 'employee',
            metadata: emp,
          })
        }
      }
    } catch {
      /* ignore malformed JSON */
    }
  }

  if (customersRes.ok) {
    try {
      const customersData = await customersRes.json()
      if (customersData.success && customersData.data?.customers) {
        for (const cust of customersData.data.customers as Array<Record<string, unknown>>) {
          const id = String(cust.id ?? '')
          const name = String(cust.name ?? '')
          const company = String(cust.company ?? 'Individual')
          const email = String(cust.email ?? '')
          results.push({
            id: `cust-${id}`,
            title: name,
            description: `${company} • ${email}`,
            route: `/crm/customers/${id}`,
            category: 'Customers',
            type: 'customer',
            metadata: cust,
          })
        }
      }
    } catch {
      /* ignore */
    }
  }

  if (productsRes.ok) {
    try {
      const productsData = await productsRes.json()
      if (productsData.success && productsData.data?.products) {
        for (const prod of productsData.data.products as Array<Record<string, unknown>>) {
          const id = String(prod.id ?? '')
          const title = String(prod.name ?? prod.productName ?? '')
          const sku = String(prod.sku ?? prod.productCode ?? 'N/A')
          const stock = prod.stock ?? prod.quantity ?? 0
          results.push({
            id: `prod-${id}`,
            title,
            description: `${sku} • Stock: ${stock}`,
            route: `/inventory/products/${id}`,
            category: 'Products',
            type: 'product',
            metadata: prod,
          })
        }
      }
    } catch {
      /* ignore */
    }
  }

  if (ordersRes.ok) {
    try {
      const ordersData = await ordersRes.json()
      if (ordersData.success && ordersData.data?.orders) {
        for (const order of ordersData.data.orders as Array<Record<string, unknown>>) {
          const id = String(order.id ?? '')
          const orderNumber = String(order.orderNumber ?? `Order #${id}`)
          const customerName = String(order.customerName ?? 'N/A')
          const total = order.totalAmount
          const totalLabel =
            typeof total === 'number' ? `₹${total.toLocaleString()}` : `₹${String(total ?? '0')}`
          results.push({
            id: `order-${id}`,
            title: orderNumber,
            description: `${customerName} • ${totalLabel}`,
            route: `/sales/orders/${id}`,
            category: 'Orders',
            type: 'order',
            metadata: order,
          })
        }
      }
    } catch {
      /* ignore */
    }
  }

  return results
}

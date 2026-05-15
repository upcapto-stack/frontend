/** Store dashboard — normalized shapes + mock fallbacks (shell `/store-dashboard`). */

export interface StoreStats {
  dailySales: number
  monthlySales: number
  monthlyTarget: number
  salesGrowth: number
  inventoryValue: number
  lowStockItems: number
  totalStaff: number
  activeStaff: number
  customerVisits: number
  transactions: number
}

export interface StoreInfo {
  id: string
  name: string
  code: string
  location: string
  address: string
  phone: string
  email: string
  manager: string
  status: 'active' | 'inactive' | 'maintenance'
}

export interface RecentTransaction {
  id: string
  type: 'sale' | 'return' | 'transfer'
  amount: number
  items: number
  customer?: string
  time: string
  status: 'completed' | 'pending' | 'cancelled'
}

export interface LowStockItem {
  id: string
  name: string
  sku: string
  currentStock: number
  minStock: number
  category: string
}

export interface StaffMember {
  id: string
  name: string
  role: string
  status: 'active' | 'on-break' | 'off'
  shift: string
}

export interface StoreDashboardBundle {
  storeInfo: StoreInfo
  stats: StoreStats
  recentTransactions: RecentTransaction[]
  lowStockItems: LowStockItem[]
  staffMembers: StaffMember[]
}

export type StoreDashboardUserLike = {
  id?: string
  sub?: string
  name?: string | null
  storeName?: string | null
}

function mockTransactions(): RecentTransaction[] {
  return [
    {
      id: 'TXN-001',
      type: 'sale',
      amount: 2500,
      items: 3,
      customer: 'Customer A',
      time: '10:30 AM',
      status: 'completed',
    },
    {
      id: 'TXN-002',
      type: 'sale',
      amount: 1500,
      items: 2,
      customer: 'Customer B',
      time: '10:15 AM',
      status: 'completed',
    },
    {
      id: 'TXN-003',
      type: 'return',
      amount: 800,
      items: 1,
      customer: 'Customer C',
      time: '10:00 AM',
      status: 'completed',
    },
    {
      id: 'TXN-004',
      type: 'sale',
      amount: 3200,
      items: 5,
      customer: 'Customer D',
      time: '9:45 AM',
      status: 'completed',
    },
    { id: 'TXN-005', type: 'sale', amount: 1800, items: 2, time: '9:30 AM', status: 'pending' },
  ]
}

function mockLowStock(): LowStockItem[] {
  return [
    { id: '1', name: 'Product A', sku: 'SKU-001', currentStock: 5, minStock: 10, category: 'Electronics' },
    { id: '2', name: 'Product B', sku: 'SKU-002', currentStock: 3, minStock: 15, category: 'Clothing' },
    { id: '3', name: 'Product C', sku: 'SKU-003', currentStock: 8, minStock: 20, category: 'Accessories' },
  ]
}

function mockStaff(): StaffMember[] {
  return [
    { id: '1', name: 'John Doe', role: 'Cashier', status: 'active', shift: 'Morning' },
    { id: '2', name: 'Jane Smith', role: 'Sales Associate', status: 'active', shift: 'Morning' },
    { id: '3', name: 'Bob Wilson', role: 'Store Associate', status: 'on-break', shift: 'Afternoon' },
    { id: '4', name: 'Alice Brown', role: 'Cashier', status: 'active', shift: 'Afternoon' },
  ]
}

function defaultStats(): StoreStats {
  return {
    dailySales: 50000,
    monthlySales: 1200000,
    monthlyTarget: 1500000,
    salesGrowth: 8.5,
    inventoryValue: 200000,
    lowStockItems: 5,
    totalStaff: 12,
    activeStaff: 8,
    customerVisits: 150,
    transactions: 45,
  }
}

export function buildMockStoreDashboardBundle(user: StoreDashboardUserLike | null): StoreDashboardBundle {
  return {
    storeInfo: {
      id: 'ST-001',
      name: user?.storeName || 'Main Store',
      code: 'ST-001',
      location: 'Mumbai',
      address: '123 Main Street, Mumbai, Maharashtra 400001',
      phone: '+91 98765 43210',
      email: 'store@company.com',
      manager: user?.name || 'Store Manager',
      status: 'active',
    },
    stats: defaultStats(),
    recentTransactions: mockTransactions(),
    lowStockItems: mockLowStock(),
    staffMembers: mockStaff(),
  }
}

/** Normalize API JSON into bundle; missing sections fall back to mocks (same behavior as legacy page). */
export function normalizeStoreDashboardApiResponse(
  data: Record<string, unknown>,
  user: StoreDashboardUserLike | null
): StoreDashboardBundle {
  const store = data.store as StoreInfo | undefined
  const stats = data.stats as StoreStats | undefined
  const recentTransactions = data.recentTransactions as RecentTransaction[] | undefined
  const lowStockItems = data.lowStockItems as LowStockItem[] | undefined
  const staff = data.staff as StaffMember[] | undefined
  const mock = buildMockStoreDashboardBundle(user)

  return {
    storeInfo: store ?? mock.storeInfo,
    stats: stats ?? mock.stats,
    recentTransactions:
      recentTransactions && Array.isArray(recentTransactions) && recentTransactions.length > 0
        ? recentTransactions
        : mock.recentTransactions,
    lowStockItems:
      lowStockItems && Array.isArray(lowStockItems) && lowStockItems.length > 0
        ? lowStockItems
        : mock.lowStockItems,
    staffMembers: staff && Array.isArray(staff) && staff.length > 0 ? staff : mock.staffMembers,
  }
}

export interface CompanyStats {
  totalEmployees: number
  activeEmployees: number
  departments: number
  locations: number
  monthlyRevenue: number
  monthlyExpenses: number
  profitMargin: number
  growthRate: number
  totalCustomers: number
  newCustomers: number
  totalStock: number
  deadStock: number
  lowStock: number
  totalSales: number
  topSalesAmount: number
}

export interface TopPerformer {
  id: string
  name: string
  role: string
  department: string
  sales: number
  targets: number
  achievement: number
  avatar?: string
}

export interface TopSale {
  id: string
  product: string
  category: string
  quantity: number
  amount: number
  date: string
  customer: string
}

export interface RecentActivity {
  id: string
  type: 'employee' | 'department' | 'location' | 'financial' | 'system'
  action: string
  user: string
  timestamp: string
  status: 'success' | 'warning' | 'error' | 'info'
}

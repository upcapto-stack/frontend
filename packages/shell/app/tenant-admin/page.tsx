'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import AdminLayout from '@/components/layout/AdminLayout'
import { getHRMSUrl, getCRMUrl, getInventoryUrl, getFinancialUrl, getSalesUrl, getAdminUrl, buildMicroserviceUrl } from '@/lib/microservice-urls'
import {
  apiUtils,
  useAuthClient as useAuth,
  hasAnyPermission,
  TENANT_ADMIN_AREA_PERMISSION_CODES,
} from '@etelios/shared'
import { getNavTierForUser } from '@etelios/shared/lib/hrms-nav-access'
import { Building2,
  Users,
  Settings,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  Globe,
  Shield,
  Activity,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  User,
  Star,
  Check,
  Settings as SettingsIcon,
  Eye as EyeIcon,
  Edit as EditIcon,
  Trash2 as TrashIcon,
  Plus as PlusIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  User as UserIcon,
  Users as UsersIcon,
  Building2 as BuildingIcon,
  DollarSign as DollarIcon,
  BarChart3 as BarChartIcon,
  Activity as ActivityIcon,
  Clock as ClockIcon,
  Shield as ShieldIcon,
  Star as StarIcon,
  Globe as GlobeIcon,
  AlertCircle as AlertCircleIcon,
  Check as CheckIcon,
  FileText,
  Calendar,
  CreditCard,
  Package,
  ShoppingCart,
  TrendingDown,
  ArrowUp,
  ArrowDown,
  Target,
  Award,
  Briefcase,
  Home,
  Phone,
  Mail,
  MapPin,
  Clock as ClockIcon2,
  UserCheck,
  UserX,
  Building,
  Store,
  Warehouse,
  Truck,
  Box,
  ShoppingBag,
  Receipt,
  CreditCard as CreditCardIcon,
  Banknote,
  PieChart,
  LineChart,
  BarChart,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Calculator,
  ArrowRightLeft,
  Zap,
} from 'lucide-react'

interface CompanyStats {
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

interface TopPerformer {
  id: string
  name: string
  role: string
  department: string
  sales: number
  targets: number
  achievement: number
  avatar?: string
}

interface TopSale {
  id: string
  product: string
  category: string
  quantity: number
  amount: number
  date: string
  customer: string
}

interface DeadStockTransfer {
  id: string
  product: string
  sku: string
  category: string
  currentStore: string
  currentQuantity: number
  suggestedStore: string
  suggestedStoreSalesRate: string
  value: number
  daysInStock: number
}

interface DeadStockPriceDrop {
  id: string
  product: string
  sku: string
  category: string
  currentStore: string
  currentQuantity: number
  currentPrice: number
  suggestedPrice: number
  potentialLoss: number
  daysInStock: number
  reason: string
}

interface SalesForecast {
  period: string
  predictedSales: number
  confidence: number
  trend: 'up' | 'down' | 'stable'
  factors: string[]
  previousPeriod: number
  growthRate: number
}

interface SalesTrend {
  month: string
  actual: number | null
  forecast: number
  variance?: number
}

interface RecentActivity {
  id: string
  type: 'employee' | 'department' | 'location' | 'financial' | 'system'
  action: string
  user: string
  timestamp: string
  status: 'success' | 'warning' | 'error' | 'info'
}

interface QuickAction {
  id: string
  title: string
  description: string
  icon: any
  route: string
  color: string
}

const TENANT_ADMIN_QUICK_ACTIONS_BASE: QuickAction[] = [
  {
    id: '1',
    title: 'Employee Management',
    description: 'Manage employees, roles, and permissions',
    icon: Users,
    route: '/employees',
    color: 'blue',
  },
  {
    id: '2',
    title: 'Department Setup',
    description: 'Organize departments and teams',
    icon: Building2,
    route: '/hr/departments',
    color: 'green',
  },
  {
    id: '3',
    title: 'Branch Management',
    description: 'Manage stores, warehouses, and offices',
    icon: Store,
    route: '/tenant/branches',
    color: 'indigo',
  },
  {
    id: '4',
    title: 'Financial Dashboard',
    description: 'View financial dashboard',
    icon: BarChart3,
    route: '/financial',
    color: 'purple',
  },
  {
    id: '5',
    title: 'Inventory Management',
    description: 'Track products and stock levels',
    icon: Package,
    route: '/inventory/dashboard',
    color: 'orange',
  },
  {
    id: '6',
    title: 'Sales Dashboard',
    description: 'Monitor sales performance',
    icon: ShoppingCart,
    route: '/sales',
    color: 'teal',
  },
  {
    id: '7',
    title: 'System Settings',
    description: 'Configure company settings',
    icon: Settings,
    route: '/settings',
    color: 'gray',
  },
  {
    id: '8',
    title: 'Attendance Management',
    description: 'Track employee attendance and location',
    icon: Clock,
    route: '/attendance',
    color: 'teal',
  },
]

export default function TenantAdminDashboard() {
  const readAccessToken = (): string | null => {
    try {
      const { getAccessToken } = require('@etelios/shared/lib/auth/tokenManager')
      return getAccessToken()
    } catch {
      return localStorage.getItem('access_token') || localStorage.getItem('accessToken') || localStorage.getItem('token')
    }
  }
  const readRefreshToken = (): string | null => {
    try {
      const { getRefreshToken } = require('@etelios/shared/lib/auth/tokenManager')
      return getRefreshToken()
    } catch {
      return localStorage.getItem('refresh_token')
    }
  }
  const readUserData = (): string | null => {
    try {
      const { readUserDataJson } = require('@etelios/shared/lib/auth/tokenManager')
      return readUserDataJson()
    } catch {
      return localStorage.getItem('user_data') || localStorage.getItem('userData')
    }
  }

  const router = useRouter()
  const { user: authUser } = useAuth()
  const hrmsNavTierForSdk = authUser ? getNavTierForUser(authUser as { role?: string | null; permissions?: unknown }) : 'employee'
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState('monthly')

  // State for company stats - will be fetched from API (NO MOCK DATA)
  const [companyStats, setCompanyStats] = useState<CompanyStats>({
    totalEmployees: 0,
    activeEmployees: 0,
    departments: 0,
    locations: 0,
    monthlyRevenue: 0,
    monthlyExpenses: 0,
    profitMargin: 0,
    growthRate: 0,
    totalCustomers: 0,
    newCustomers: 0,
    totalStock: 0,
    deadStock: 0,
    lowStock: 0,
    totalSales: 0,
    topSalesAmount: 0
  })

  // NO MOCK DATA - Will be fetched from API
  const [topPerformers, setTopPerformers] = useState<TopPerformer[]>([])

  // NO MOCK DATA - Will be fetched from API
  const [topSales, setTopSales] = useState<TopSale[]>([])

  const [deadStockTransfers] = useState<DeadStockTransfer[]>([
    {
      id: '1',
      product: 'Wireless Headphones Pro',
      sku: 'WH-PRO-001',
      category: 'Electronics',
      currentStore: 'Store A - Downtown',
      currentQuantity: 45,
      suggestedStore: 'Store B - Mall Location',
      suggestedStoreSalesRate: 'High (15 units/week)',
      value: 112500,
      daysInStock: 120
    },
    {
      id: '2',
      product: 'Premium Laptop Stand',
      sku: 'LS-PREM-002',
      category: 'Accessories',
      currentStore: 'Store C - Office Park',
      currentQuantity: 32,
      suggestedStore: 'Store B - Mall Location',
      suggestedStoreSalesRate: 'Very High (20 units/week)',
      value: 64000,
      daysInStock: 95
    },
    {
      id: '3',
      product: 'Ergonomic Office Chair',
      sku: 'CH-ERG-003',
      category: 'Furniture',
      currentStore: 'Store A - Downtown',
      currentQuantity: 18,
      suggestedStore: 'Store D - Corporate Zone',
      suggestedStoreSalesRate: 'High (12 units/week)',
      value: 189000,
      daysInStock: 150
    }
  ])

  const [deadStockPriceDrops] = useState<DeadStockPriceDrop[]>([
    {
      id: '1',
      product: 'Vintage Design Monitor Stand',
      sku: 'MS-VINT-001',
      category: 'Accessories',
      currentStore: 'Store A - Downtown',
      currentQuantity: 28,
      currentPrice: 3500,
      suggestedPrice: 2100,
      potentialLoss: 39200,
      daysInStock: 180,
      reason: 'No fast-moving store available, outdated design'
    },
    {
      id: '2',
      product: 'Classic USB Hub 4-Port',
      sku: 'USB-HUB-004',
      category: 'Electronics',
      currentStore: 'Store C - Office Park',
      currentQuantity: 42,
      currentPrice: 1200,
      suggestedPrice: 720,
      potentialLoss: 20160,
      daysInStock: 160,
      reason: 'Replaced by newer models, all stores have excess stock'
    },
    {
      id: '3',
      product: 'Old Model Wireless Mouse',
      sku: 'WM-OLD-002',
      category: 'Accessories',
      currentStore: 'Store B - Mall Location',
      currentQuantity: 35,
      currentPrice: 850,
      suggestedPrice: 510,
      potentialLoss: 11900,
      daysInStock: 200,
      reason: 'Discontinued product, no transfer options available'
    }
  ])

  const [salesForecast] = useState<SalesForecast[]>([
    {
      period: 'Next Month',
      predictedSales: 2680000,
      confidence: 85,
      trend: 'up',
      factors: ['Seasonal demand increase', 'New product launches', 'Expanding customer base'],
      previousPeriod: 2450000,
      growthRate: 9.4
    },
    {
      period: 'Next Quarter',
      predictedSales: 8120000,
      confidence: 78,
      trend: 'up',
      factors: ['Q2 business expansion', 'Marketing campaigns', 'Partnership growth'],
      previousPeriod: 7350000,
      growthRate: 10.5
    },
    {
      period: 'Next 6 Months',
      predictedSales: 15600000,
      confidence: 72,
      trend: 'up',
      factors: ['Market penetration', 'Product diversification', 'Regional expansion'],
      previousPeriod: 14200000,
      growthRate: 9.9
    }
  ])

  const [salesTrends] = useState<SalesTrend[]>([
    { month: 'Oct 2024', actual: 2100000, forecast: 2150000, variance: -2.3 },
    { month: 'Nov 2024', actual: 2280000, forecast: 2300000, variance: -0.9 },
    { month: 'Dec 2024', actual: 2450000, forecast: 2400000, variance: 2.1 },
    { month: 'Jan 2025', actual: null, forecast: 2680000 },
    { month: 'Feb 2025', actual: null, forecast: 2720000 },
    { month: 'Mar 2025', actual: null, forecast: 2780000 }
  ])

  // NO MOCK DATA - Will be fetched from API
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])

  // Helper function to get microservice URL
  const getMicroserviceUrl = (path: string): string | null => {
    const HRMS_URL = getHRMSUrl()
    const CRM_URL = getCRMUrl()
    const INVENTORY_URL = getInventoryUrl()
    const FINANCE_URL = getFinancialUrl()
    const SALES_URL = getSalesUrl()
    const ADMIN_URL = getAdminUrl()

    // HRMS routes (Port 3002)
    if (path.startsWith('/hr') || path.startsWith('/attendance') || path.startsWith('/leaves') || 
        path.startsWith('/employees') || path.startsWith('/payroll') || path.startsWith('/benefits') ||
        path.startsWith('/tasks') || path.startsWith('/my-workday') || path.startsWith('/workforce') || path.startsWith('/sla') ||
        path.startsWith('/performance') || path.startsWith('/training') || path.startsWith('/recruitment') ||
        path.startsWith('/compliance') || path.startsWith('/roster') || path.startsWith('/stores') ||
        path.startsWith('/transfers') || path.startsWith('/fnf') || path.startsWith('/statutory') ||
        path.startsWith('/letters') || path.startsWith('/audit') || path.startsWith('/reports') ||
        path.startsWith('/settings')) {
      // Special handling: /hr or /hr/dashboard should go to HRMS root
      if (path === '/hr' || path === '/hr/dashboard') {
        return buildMicroserviceUrl(HRMS_URL, '/')
      }
      // Routes like /employees, /attendance, /leaves go directly to HRMS
      return buildMicroserviceUrl(HRMS_URL, path)
    }
    
    // Financial routes (Port 3004)
    if (path.startsWith('/financial') || path.startsWith('/finance') || path.startsWith('/expenses') ||
        path.startsWith('/billing') || path.startsWith('/accounts') || path.startsWith('/tax-management') ||
        path.startsWith('/profit-loss') || path.startsWith('/management-reports') || path.startsWith('/transactions')) {
      return buildMicroserviceUrl(FINANCE_URL, path)
    }
    
    // Inventory routes (Port 3003)
    if (path.startsWith('/inventory') || path.startsWith('/purchase') || path.startsWith('/assets') ||
        path.startsWith('/asset-register') || path.startsWith('/erp') || path.startsWith('/logistics') ||
        path.startsWith('/product-master') || path.startsWith('/products') || path.startsWith('/categories') ||
        path.startsWith('/variants') || path.startsWith('/suppliers') || path.startsWith('/warehouse') ||
        path.startsWith('/stock') || path.startsWith('/low-stock') || path.startsWith('/add-item') ||
        path.startsWith('/search-filter') || path.startsWith('/reports') || path.startsWith('/analytics') ||
        path.startsWith('/mobile') || path.startsWith('/prescriptions') || path.startsWith('/dashboard')) {
      // Special handling: /dashboard should go to inventory dashboard
      if (path === '/dashboard') {
        return buildMicroserviceUrl(INVENTORY_URL, '/dashboard')
      }
      // Special handling: /inventory/dashboard should go to /dashboard
      if (path === '/inventory/dashboard' || path === '/inventory/overview') {
        return buildMicroserviceUrl(INVENTORY_URL, '/dashboard')
      }
      // Remove /inventory prefix if present for direct routes
      if (path.startsWith('/inventory/')) {
        const remainingPath = path.replace('/inventory', '')
        return buildMicroserviceUrl(INVENTORY_URL, remainingPath)
      }
      return buildMicroserviceUrl(INVENTORY_URL, path)
    }
    
    // Sales routes (Port 3005)
    if (path.startsWith('/sales') || path.startsWith('/pos') || path.startsWith('/orders') ||
        path.startsWith('/customers') || path.startsWith('/retail') || path.startsWith('/storefront') ||
        path.startsWith('/returns') || path.startsWith('/promotions') || path.startsWith('/quotations') ||
        path.startsWith('/incentive') || path.startsWith('/discount') || path.startsWith('/analytics') ||
        path.startsWith('/reports') || path === '/') {
      // Special handling: /sales should go to /sales in sales microservice
      if (path === '/sales') {
        return buildMicroserviceUrl(SALES_URL, '/sales')
      }
      // Special handling: / should go to /sales (sales dashboard)
      if (path === '/') {
        return buildMicroserviceUrl(SALES_URL, '/sales')
      }
      // Remove /sales prefix if present for direct routes
      if (path.startsWith('/sales/')) {
        const remainingPath = path.replace('/sales', '')
        return buildMicroserviceUrl(SALES_URL, remainingPath)
      }
      return buildMicroserviceUrl(SALES_URL, path)
    }
    
    // CRM routes (Port 3001)
    if (path.startsWith('/crm') || path.startsWith('/optical') || path.startsWith('/medical') ||
        path.startsWith('/customers') || path.startsWith('/contacts') || path.startsWith('/leads') ||
        path.startsWith('/appointments') || path.startsWith('/campaigns') || path.startsWith('/loyalty') ||
        path.startsWith('/wallet') || path.startsWith('/family') || path.startsWith('/communications') ||
        path.startsWith('/notes') || path.startsWith('/opportunities') ||
        path.startsWith('/pipeline') || path.startsWith('/reports') || path.startsWith('/analytics') ||
        path.startsWith('/automation') || path.startsWith('/calendar') || path.startsWith('/segments') ||
        path.startsWith('/scoring') || path.startsWith('/engagement') || path.startsWith('/conversion') ||
        path.startsWith('/feedback') || path.startsWith('/surveys') || path.startsWith('/meetings')) {
      // Remove /crm prefix if present for direct routes
      if (path.startsWith('/crm/')) {
        const remainingPath = path.replace('/crm', '')
        return buildMicroserviceUrl(CRM_URL, remainingPath)
      }
      if (path === '/crm') {
        return buildMicroserviceUrl(CRM_URL, '/')
      }
      return buildMicroserviceUrl(CRM_URL, path)
    }
    
    // Admin routes (Port 3006)
    if (path.startsWith('/admin') || path.startsWith('/activity-log') || path.startsWith('/analytics') ||
        path.startsWith('/audit') || path.startsWith('/domain-mapping') || path.startsWith('/employees') ||
        path.startsWith('/integration') || path.startsWith('/login-analytics') || path.startsWith('/organizations') ||
        path.startsWith('/reports') || path.startsWith('/roles') || path.startsWith('/security') ||
        path.startsWith('/settings') || path.startsWith('/super-admin') || path.startsWith('/system') ||
        path.startsWith('/tenant') || path.startsWith('/tenant-branding') || path.startsWith('/tenants') ||
        path.startsWith('/theme-customizer') || path.startsWith('/theme-manager') || path.startsWith('/users')) {
      // Remove /admin prefix if present for direct routes
      if (path.startsWith('/admin/')) {
        const remainingPath = path.replace('/admin', '')
        return buildMicroserviceUrl(ADMIN_URL, remainingPath)
      }
      if (path === '/admin') {
        return buildMicroserviceUrl(ADMIN_URL, '/')
      }
      // Routes like /settings, /employees go directly to Admin
      return buildMicroserviceUrl(ADMIN_URL, path)
    }
    
    return null
  }

  const handleRouteClick = async (route: string) => {
    const microserviceUrl = getMicroserviceUrl(route)
    if (microserviceUrl) {
      // Determine target module
      let targetModule: 'hrms' | 'admin' | 'crm' | 'financial' | 'inventory' | 'sales' = 'hrms'
      let targetPath = route
      
      // Check if it's a microservice URL
      if (microserviceUrl.includes('/hr') || microserviceUrl.includes('hrms') || route.startsWith('/hr') || route.startsWith('/attendance') || route.startsWith('/leaves') || route.startsWith('/employees') || route.startsWith('/payroll') || route.startsWith('/tasks') || route.startsWith('/my-workday') || route.startsWith('/workforce') || route.startsWith('/sla')) {
        targetModule = 'hrms'
        targetPath = route.startsWith('/hr') ? route.substring(3) : route
      } else if (microserviceUrl.includes('admin') || route.startsWith('/admin') || route.startsWith('/settings') || route.startsWith('/security') || route.startsWith('/system') || route.startsWith('/tenant') || route.startsWith('/super-admin')) {
        targetModule = 'admin'
        targetPath = route.startsWith('/admin') ? route.substring(6) : route
      } else if (route.startsWith('/crm') || route.startsWith('/optical') || route.startsWith('/medical')) {
        targetModule = 'crm'
        targetPath = route.startsWith('/crm') ? route.substring(4) : route
      } else if (route.startsWith('/financial') || route.startsWith('/finance') || route.startsWith('/expenses')) {
        targetModule = 'financial'
        targetPath = route
      } else if (route.startsWith('/inventory') || route.startsWith('/purchase') || route.startsWith('/assets')) {
        targetModule = 'inventory'
        targetPath = route
      } else if (route.startsWith('/sales') || route.startsWith('/pos') || route.startsWith('/orders')) {
        targetModule = 'sales'
        targetPath = route
      }
      
      // Use Navigation SDK for cross-MFE navigation
      try {
        const { ShellNavigationCoordinator } = await import('@etelios/shared/lib/navigation-sdk')
        
        await ShellNavigationCoordinator.navigateToMFE(
          targetModule,
          targetPath,
          {
            userRole: hrmsNavTierForSdk,
            metadata: {
              source: 'tenant_admin_quick_action',
              route,
            },
          }
        )
        return // Exit early - SDK handles navigation
      } catch (error) {
        console.error('❌ Navigation SDK failed:', error)
        // Fallback to old method below
      }
      
      // CRITICAL: Add token to HRMS URLs dynamically
      let finalUrl = microserviceUrl
      try {
        const urlObj = new URL(microserviceUrl)
        const hrmsUrl = getHRMSUrl()
        if (hrmsUrl) {
          const hrmsUrlObj = new URL(hrmsUrl)
          // If target is HRMS (different origin), add token
          if (urlObj.origin === hrmsUrlObj.origin) {
            const token = readAccessToken()
            
            if (token && token.length > 20 && !token.includes('mock') && !token.startsWith('mock-')) {
              // Token exists - add to URL params if not already present
              if (!urlObj.searchParams.has('token')) {
                urlObj.searchParams.set('token', token)
                
                // Also add user data if available
                const userData = readUserData()
                if (userData && !urlObj.searchParams.has('user')) {
                  try {
                    const user = JSON.parse(userData)
                    const userDataEncoded = btoa(JSON.stringify(user))
                    urlObj.searchParams.set('user', userDataEncoded)
                  } catch (e) {
                    console.warn('[tenant-admin] Failed to encode user data:', e)
                  }
                }
                
                // Also add refresh token if available
                const refreshToken = readRefreshToken()
                if (refreshToken && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-') && !urlObj.searchParams.has('refreshToken')) {
                  urlObj.searchParams.set('refreshToken', refreshToken)
                }
                
                finalUrl = urlObj.toString()
                console.log('✅ [tenant-admin] Token added to HRMS URL dynamically')
              }
            } else {
              console.warn('⚠️ [tenant-admin] No valid token found in localStorage')
            }
          }
        }
      } catch (e) {
        console.warn('[tenant-admin] Failed to add token to URL:', e)
      }
      
      window.location.href = finalUrl
    } else {
      router.push(route)
    }
  }

  // Helper function to get icon color classes for dark mode
  const getIconColorClasses = (color: string): string => {
    const colorMap: Record<string, string> = {
      blue: 'text-blue-600 dark:text-blue-400',
      green: 'text-green-600 dark:text-green-400',
      purple: 'text-purple-600 dark:text-purple-400',
      orange: 'text-orange-600 dark:text-orange-400',
      teal: 'text-teal-600 dark:text-teal-400',
      gray: 'text-gray-600 dark:text-gray-400',
      red: 'text-red-600 dark:text-red-400',
      yellow: 'text-yellow-600 dark:text-yellow-400',
      indigo: 'text-indigo-600 dark:text-indigo-400',
      pink: 'text-pink-600 dark:text-pink-400'
    }
    return colorMap[color] || 'text-gray-600 dark:text-gray-400'
  }

  const dashboardQuickActions = useMemo(() => {
    const u = authUser as { permissions?: string[] | null } | null | undefined
    const canOpenPermissionMatrix =
      !!u &&
      hasAnyPermission(u, [
        'manage_permission_matrix',
        'route:/admin/permissions',
        ...TENANT_ADMIN_AREA_PERMISSION_CODES,
      ])
    if (!canOpenPermissionMatrix) return TENANT_ADMIN_QUICK_ACTIONS_BASE
    return [
      {
        id: 'permission-matrix',
        title: 'Permission matrix',
        description: 'Tenant RBAC: pick user, allow/deny from catalog, save overrides',
        icon: Shield,
        route: '/admin/permissions',
        color: 'red',
      },
      ...TENANT_ADMIN_QUICK_ACTIONS_BASE,
    ]
  }, [authUser])

  // Fetch data from backend API - Optimized with parallel calls and timeout
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

        // Only fetch from API if backend URL is configured
        if (API_BASE_URL && API_BASE_URL.trim() !== '') {
          try {
            // Create a timeout promise (10 seconds for faster failure)
            const timeoutPromise = new Promise<never>((_, reject) => {
              setTimeout(() => reject(new Error('Request timeout')), 10000)
            })

            // Fetch all data in parallel for faster loading
            const fetchWithTimeout = async <T,>(promise: Promise<T>): Promise<T | null> => {
              try {
                return await Promise.race([promise, timeoutPromise])
              } catch (error) {
                if (process.env.NODE_ENV === 'development') {
                  console.debug('Dashboard API call timeout or error (UI will show empty data):', error instanceof Error ? error.message : error)
                }
                return null
              }
            }

            // Execute all API calls in parallel (must use /api prefix to hit Shell API routes)
            const [statsResponse, performersResponse, salesResponse, activitiesResponse] = await Promise.allSettled([
              fetchWithTimeout(apiUtils.get<CompanyStats>('/api/dashboard/stats')),
              fetchWithTimeout(apiUtils.get<TopPerformer[]>('/api/dashboard/top-performers')),
              fetchWithTimeout(apiUtils.get<TopSale[]>('/api/dashboard/top-sales')),
              fetchWithTimeout(apiUtils.get<RecentActivity[]>('/api/dashboard/recent-activities'))
            ])

            // Update state for each successful response (NO MOCK DATA MERGING)
            if (statsResponse.status === 'fulfilled' && statsResponse.value) {
              // Use API response directly - no mock data merging
              const apiStats = statsResponse.value
              setCompanyStats({
                totalEmployees: apiStats.totalEmployees ?? 0,
                activeEmployees: apiStats.activeEmployees ?? 0,
                departments: apiStats.departments ?? 0,
                locations: apiStats.locations ?? 0,
                monthlyRevenue: apiStats.monthlyRevenue ?? 0,
                monthlyExpenses: apiStats.monthlyExpenses ?? 0,
                profitMargin: apiStats.profitMargin ?? 0,
                growthRate: apiStats.growthRate ?? 0,
                totalCustomers: apiStats.totalCustomers ?? 0,
                newCustomers: apiStats.newCustomers ?? 0,
                totalStock: apiStats.totalStock ?? 0,
                deadStock: apiStats.deadStock ?? 0,
                lowStock: apiStats.lowStock ?? 0,
                totalSales: apiStats.totalSales ?? 0,
                topSalesAmount: apiStats.topSalesAmount ?? 0,
              })
              console.log('✅ Dashboard stats fetched from API:', apiStats)
            } else {
              console.warn('⚠️ Dashboard stats API failed, keeping zero values (no mock data)')
            }

            if (performersResponse.status === 'fulfilled' && performersResponse.value && Array.isArray(performersResponse.value)) {
              setTopPerformers(performersResponse.value)
              console.log('✅ Top performers fetched from API:', performersResponse.value.length)
            } else {
              console.warn('⚠️ Top performers API failed, keeping empty array (no mock data)')
            }

            if (salesResponse.status === 'fulfilled' && salesResponse.value && Array.isArray(salesResponse.value)) {
              setTopSales(salesResponse.value)
              console.log('✅ Top sales fetched from API:', salesResponse.value.length)
            } else {
              console.warn('⚠️ Top sales API failed, keeping empty array (no mock data)')
            }

            if (activitiesResponse.status === 'fulfilled' && activitiesResponse.value && Array.isArray(activitiesResponse.value)) {
              setRecentActivities(activitiesResponse.value)
              console.log('✅ Recent activities fetched from API:', activitiesResponse.value.length)
            } else {
              console.warn('⚠️ Recent activities API failed, keeping empty array (no mock data)')
            }

            // Log if any requests failed
            const failures = [
              statsResponse.status === 'rejected' && 'stats',
              performersResponse.status === 'rejected' && 'top-performers',
              salesResponse.status === 'rejected' && 'top-sales',
              activitiesResponse.status === 'rejected' && 'recent-activities'
            ].filter(Boolean)

            if (failures.length > 0) {
              console.warn('⚠️ Some API calls failed, showing empty data (no mock data) for:', failures.join(', '))
            }
          } catch (apiError: any) {
            // If API fails, keep zero/empty values (NO MOCK DATA)
            const errorStatus = apiError?.response?.status
            const errorMessage = apiError?.response?.data?.message || apiError?.message || 'Unknown error'
            
            if (errorStatus === 500) {
              console.warn(
                '⚠️ Backend API returned 500 error. Keeping zero/empty values (no mock data).',
                '\nThis is expected if the backend is not fully configured or the endpoint is not available.',
                '\nError details:', errorMessage
              )
            } else {
              console.warn('⚠️ API fetch failed, keeping zero/empty values (no mock data):', {
                status: errorStatus,
                message: errorMessage,
                endpoint: apiError?.config?.url
              })
            }
          }
        } else {
          // No backend URL configured, keep zero/empty values (NO MOCK DATA)
          console.log('No backend URL configured, keeping zero/empty values (no mock data)')
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
        // Keep mock data on error
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20'
      case 'warning': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/20'
      case 'error': return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20'
      case 'info': return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/20'
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/20'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="h-4 w-4" />
      case 'warning': return <AlertCircle className="h-4 w-4" />
      case 'error': return <AlertCircle className="h-4 w-4" />
      case 'info': return <Activity className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'employee': return <User className="h-4 w-4" />
      case 'department': return <Building2 className="h-4 w-4" />
      case 'location': return <MapPin className="h-4 w-4" />
      case 'financial': return <DollarSign className="h-4 w-4" />
      case 'system': return <Settings className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-300">Loading Tenant Dashboard...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-3 sm:p-4 md:p-6 lg:p-8 min-h-screen w-full">
      {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white truncate">
                Company Dashboard
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-1 sm:mt-2">
                Welcome back! Here's what's happening in your company today.
              </p>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
              <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="px-2 sm:px-3 py-1 sm:py-1.5 bg-transparent text-xs sm:text-sm text-gray-700 dark:text-gray-300 border-0 focus:outline-none min-w-[80px] sm:min-w-[100px]"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
              <Button
                onClick={() => router.push('/admin/settings')}
                className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 text-xs sm:text-sm min-h-[36px] sm:min-h-[40px] px-3 sm:px-4"
              >
                <Settings className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-2" />
                <span className="hidden sm:inline">Settings</span>
              </Button>
                </div>
              </div>
            </div>

        {/* Company Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">Total Employees</div>
              <Users className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
            </div>
            <div className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              {companyStats.totalEmployees ?? 0}
            </div>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              {companyStats.activeEmployees ?? 0} active
            </p>
              </div>
              
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">Total Sales</div>
              <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                </div>
            <div className="mt-2 sm:mt-3 text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
              ₹{((companyStats.totalSales ?? 0) / 100000).toFixed(1)}L
                </div>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              <span className="text-green-600 dark:text-green-400">+{companyStats.growthRate ?? 0}%</span> from last month
            </p>
              </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">Customer Base</div>
              <UserCheck className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
            </div>
            <div className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              {(companyStats.totalCustomers ?? 0).toLocaleString()}
            </div>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              <span className="text-green-600 dark:text-green-400">+{companyStats.newCustomers ?? 0}</span> new this month
            </p>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">Total Stock</div>
              <Package className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600 dark:text-orange-400 flex-shrink-0" />
        </div>
            <div className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              {(companyStats.totalStock ?? 0).toLocaleString()}
            </div>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              {(companyStats.deadStock ?? 0) > 0 && (
                <span className="text-red-600 dark:text-red-400">{(companyStats.deadStock ?? 0).toLocaleString()} dead stock</span>
              )}
              {(companyStats.deadStock ?? 0) === 0 && (
                <span className="text-green-600 dark:text-green-400">All active</span>
              )}
            </p>
          </div>
        </div>

        {/* Secondary Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl">
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">Departments</div>
              <Building2 className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
          </div>
            <div className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              {companyStats.departments ?? 0}
            </div>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              {companyStats.locations ?? 0} locations
            </p>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl">
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">Monthly Profit</div>
              <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                      </div>
            <div className="mt-2 sm:mt-3 text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
              ₹{(((companyStats.monthlyRevenue ?? 0) - (companyStats.monthlyExpenses ?? 0)) / 1000).toFixed(0)}K
                      </div>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Margin: {companyStats.profitMargin ?? 0}%
            </p>
                      </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-red-200 dark:border-red-900/30 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl">
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm font-medium text-red-600 dark:text-red-400">Dead Stock</div>
              <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-red-600 dark:text-red-400 flex-shrink-0" />
            </div>
            <div className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-red-600 dark:text-red-400">
              {(companyStats.deadStock ?? 0).toLocaleString()}
            </div>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              {((companyStats.deadStock ?? 0) / (companyStats.totalStock ?? 1) * 100).toFixed(1)}% of total
            </p>
              </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-yellow-200 dark:border-yellow-900/30 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl">
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm font-medium text-yellow-600 dark:text-yellow-400">Low Stock Alert</div>
              <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
                      </div>
            <div className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-yellow-600 dark:text-yellow-400">
              {companyStats.lowStock ?? 0}
            </div>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Items need restocking
                        </p>
                      </div>
                    </div>

        {/* Etelios Brain - AI-Powered Recommendations */}
        {(deadStockTransfers.length > 0 || deadStockPriceDrops.length > 0) && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl border-2 border-blue-200 dark:border-blue-900/50 mb-4 sm:mb-6 lg:mb-8 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 sm:p-6">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                      </div>
                      <div className="flex-1">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
                    Etelios Brain
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100 mt-1">
                    AI-Powered Inventory Optimization Recommendations
                        </p>
                      </div>
                    </div>
            </div>

            <div className="p-4 sm:p-6 space-y-6">
              {/* Dead Stock Transfer Section */}
              {deadStockTransfers.length > 0 && (
                <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border-2 border-red-200 dark:border-red-900/50 rounded-lg p-4 sm:p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className="flex-shrink-0 w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                        <ArrowRightLeft className="h-5 w-5 text-red-600 dark:text-red-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-base sm:text-lg font-bold text-red-900 dark:text-red-100 mb-1">
                          Transfer to Fast-Moving Stores
                        </h4>
                        <p className="text-xs sm:text-sm text-red-700 dark:text-red-300">
                          {deadStockTransfers.length} product(s) can be transferred to stores where they sell faster
                        </p>
                      </div>
                    </div>
                    <Badge variant="destructive" className="flex-shrink-0 text-xs sm:text-sm px-2 sm:px-3 py-1 dark:bg-red-600 dark:text-white">
                      {deadStockTransfers.length} Items
                    </Badge>
                  </div>

                  <div className="space-y-3 mb-4">
                    {deadStockTransfers.slice(0, 2).map((item) => (
                      <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 border border-red-200 dark:border-red-900/50">
                        <div className="flex items-center space-x-2 mb-2">
                          <Package className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                          <h5 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white truncate">
                            {item.product}
                          </h5>
                          <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline">({item.sku})</span>
                      </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">From:</span>
                            <span className="ml-2 text-red-600 dark:text-red-400 font-medium">
                              {item.currentStore} ({item.currentQuantity} units)
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">To:</span>
                            <span className="ml-2 text-green-600 dark:text-green-400 font-semibold">
                              {item.suggestedStore}
                            </span>
                            <span className="ml-2 text-green-600 dark:text-green-400">
                              • {item.suggestedStoreSalesRate}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => {
                      const inventoryUrl = getInventoryUrl()
                      if (inventoryUrl && inventoryUrl !== window.location.origin) {
                        window.location.href = `${inventoryUrl}/inventory/stock-movement?action=transfer&deadStock=true`
                      } else {
                        console.error('❌ Inventory URL not configured properly')
                      }
                    }}
                    className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800 text-white w-full sm:w-auto min-h-[44px] px-4 sm:px-6"
                  >
                    <ArrowRightLeft className="h-4 w-4 mr-2" />
                    <span className="text-sm sm:text-base font-semibold">Approve Transfer</span>
                  </Button>
                </div>
              )}

              {/* Dead Stock Price Drop Section */}
              {deadStockPriceDrops.length > 0 && (
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-2 border-yellow-200 dark:border-yellow-900/50 rounded-lg p-4 sm:p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
                        <TrendingDown className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-base sm:text-lg font-bold text-yellow-900 dark:text-yellow-100 mb-1">
                          Price Drop to Save Losses
                        </h4>
                        <p className="text-xs sm:text-sm text-yellow-700 dark:text-yellow-300">
                          {deadStockPriceDrops.length} product(s) cannot be transferred. Drop prices to minimize losses.
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-yellow-500 dark:bg-yellow-600 text-yellow-900 dark:text-yellow-100 flex-shrink-0 text-xs sm:text-sm px-2 sm:px-3 py-1">
                      {deadStockPriceDrops.length} Items
                    </Badge>
              </div>

                  <div className="space-y-3 mb-4">
                    {deadStockPriceDrops.slice(0, 2).map((item) => (
                      <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 border border-yellow-200 dark:border-yellow-900/50">
                        <div className="flex items-center space-x-2 mb-2">
                          <Package className="h-4 w-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
                          <h5 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white truncate">
                            {item.product}
                          </h5>
                          <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline">({item.sku})</span>
                          </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm mb-2">
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Current Price:</span>
                            <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                              ₹{item.currentPrice.toLocaleString()}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Suggested:</span>
                            <span className="ml-2 font-bold text-green-600 dark:text-green-400">
                              ₹{item.suggestedPrice.toLocaleString()}
                            </span>
                            <span className="ml-1 text-xs text-gray-500">
                              ({Math.round((1 - item.suggestedPrice/item.currentPrice) * 100)}% off)
                            </span>
                          </div>
                        </div>
                        <div className="text-xs sm:text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Qty:</span>
                          <span className="ml-2 text-gray-900 dark:text-white font-medium">{item.currentQuantity} units</span>
                          <span className="mx-2 text-gray-400">•</span>
                          <span className="text-gray-600 dark:text-gray-400">Potential Loss:</span>
                          <span className="ml-2 text-red-600 dark:text-red-400 font-semibold">₹{item.potentialLoss.toLocaleString()}</span>
                          <span className="mx-2 text-gray-400">•</span>
                          <span className="text-gray-600 dark:text-gray-400">{item.daysInStock} days in stock</span>
                        </div>
                        <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-2 italic">
                          {item.reason}
                            </p>
                          </div>
                    ))}
                        </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-yellow-200 dark:border-yellow-900/50">
                    <div className="text-xs sm:text-sm text-yellow-700 dark:text-yellow-300">
                      <strong>Total Potential Loss:</strong> ₹{deadStockPriceDrops.reduce((sum, item) => sum + item.potentialLoss, 0).toLocaleString()}
                    </div>
                    <Button
                      onClick={() => {
                        const inventoryUrl = getInventoryUrl()
                        if (inventoryUrl && inventoryUrl !== window.location.origin) {
                          window.location.href = `${inventoryUrl}/inventory/stock-movement?action=pricedrop&deadStock=true`
                        } else {
                          console.error('❌ Inventory URL not configured properly')
                        }
                      }}
                      className="bg-yellow-600 hover:bg-yellow-700 dark:bg-yellow-700 dark:hover:bg-yellow-800 text-white w-full sm:w-auto min-h-[44px] px-4 sm:px-6"
                    >
                      <TrendingDown className="h-4 w-4 mr-2" />
                      <span className="text-sm sm:text-base font-semibold">Approve Price Drop</span>
                          </Button>
                        </div>
                      </div>
              )}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 mb-4 sm:mb-6 lg:mb-8 transition-colors p-3 sm:p-4 md:p-6 hover:shadow-xl">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
            {dashboardQuickActions.map((action) => (
              <Button
                key={action.id}
                onClick={() => handleRouteClick(action.route)}
                variant="outline"
                className="flex flex-col items-center p-4 sm:p-6 h-auto border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-all transform hover:scale-105 min-h-[100px] sm:min-h-[120px]"
              >
                <action.icon className={`h-6 w-6 sm:h-8 sm:w-8 mb-2 sm:mb-3 ${getIconColorClasses(action.color)}`} />
                <span className="text-xs sm:text-sm font-medium mb-1 text-center">{action.title}</span>
                <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 text-center line-clamp-2">{action.description}</span>
              </Button>
                    ))}
                  </div>
        </div>

        {/* Sales Forecasting Section */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-2 border-blue-200 dark:border-blue-900/50 rounded-lg shadow-lg mb-4 sm:mb-6 lg:mb-8 p-4 sm:p-6 transition-all hover:shadow-xl">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center flex-shrink-0">
                <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
                  Sales Forecasting
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  AI-Powered future sales predictions based on current trends
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6">
            {salesForecast.map((forecast, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-5 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                    {forecast.period}
                  </h4>
                  {forecast.trend === 'up' ? (
                    <TrendingUp className="h-5 w-5 text-green-500 flex-shrink-0" />
                  ) : forecast.trend === 'down' ? (
                    <TrendingDown className="h-5 w-5 text-red-500 flex-shrink-0" />
                  ) : (
                    <Activity className="h-5 w-5 text-gray-500 flex-shrink-0" />
                  )}
                </div>
                <div className="mb-3">
                  <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    ₹{(forecast.predictedSales / 100000).toFixed(1)}L
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs sm:text-sm font-semibold ${forecast.trend === 'up' ? 'text-green-600 dark:text-green-400' : forecast.trend === 'down' ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'}`}>
                      {forecast.trend === 'up' ? '+' : forecast.trend === 'down' ? '-' : ''}{forecast.growthRate}%
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      vs ₹{(forecast.previousPeriod / 100000).toFixed(1)}L
                    </span>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-600 dark:text-gray-400">Confidence</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{forecast.confidence}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${forecast.confidence >= 80 ? 'bg-green-500' : forecast.confidence >= 60 ? 'bg-yellow-500' : 'bg-orange-500'}`}
                      style={{ width: `${forecast.confidence}%` }}
                    ></div>
                  </div>
                </div>
                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">Key Factors:</p>
                  <ul className="space-y-1">
                    {forecast.factors.slice(0, 2).map((factor, idx) => (
                      <li key={idx} className="text-xs text-gray-700 dark:text-gray-300 flex items-center">
                        <CheckCircle className="h-3 w-3 mr-1.5 text-green-500 flex-shrink-0" />
                        {factor}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Sales Trend Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
            <h4 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Sales Trend Analysis
            </h4>
            <div className="space-y-4">
              {salesTrends.map((trend, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">
                        {trend.month}
                      </span>
                      <div className="flex items-center space-x-4">
                        {trend.actual !== null ? (
                          <>
                            <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                              Actual: <span className="font-semibold text-gray-900 dark:text-white">₹{(trend.actual / 100000).toFixed(1)}L</span>
                            </span>
                            {trend.variance && (
                              <span className={`text-xs font-semibold ${trend.variance > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                {trend.variance > 0 ? '+' : ''}{trend.variance}%
                              </span>
                            )}
                          </>
                        ) : (
                          <span className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 font-semibold">
                            Forecast: ₹{(trend.forecast / 100000).toFixed(1)}L
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 relative">
                      <div
                        className={`h-2 rounded-full ${trend.actual !== null ? 'bg-blue-500' : 'bg-blue-300 dark:bg-blue-700'}`}
                        style={{ width: `${Math.min(((trend.actual || trend.forecast) / 3000000) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-center space-x-4 text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-gray-600 dark:text-gray-400">Actual</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-300 dark:bg-blue-700 rounded"></div>
                  <span className="text-gray-600 dark:text-gray-400">Forecast</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Performers Section */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 mb-4 sm:mb-6 lg:mb-8 transition-colors hover:shadow-xl">
          <div className="p-3 sm:p-4 md:p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <Award className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-yellow-500" />
              Top Performers
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1">Best performing sales team members</p>
                      </div>
          <div className="p-3 sm:p-4 md:p-6">
            {topPerformers.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Award className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No top performers data available</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {topPerformers.map((performer) => (
                <div key={performer.id} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-600">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="h-5 w-5 text-white" />
                      </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{performer.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{performer.role}</p>
                      </div>
                      </div>
                  <div className="mt-3 space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600 dark:text-gray-400">Sales:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{(performer.sales / 1000).toFixed(0)}K</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600 dark:text-gray-400">Target:</span>
                      <span className="text-gray-900 dark:text-white">₹{(performer.targets / 1000).toFixed(0)}K</span>
              </div>
                    <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">Achievement</span>
                        <span className={`text-xs font-bold ${performer.achievement >= 100 ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
                          {performer.achievement.toFixed(1)}%
                        </span>
                      </div>
                      <div className="mt-1 w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${performer.achievement >= 100 ? 'bg-green-500' : 'bg-yellow-500'}`}
                          style={{ width: `${Math.min(performer.achievement, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              </div>
            )}
          </div>
        </div>

        {/* Top Sales Section */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 mb-4 sm:mb-6 lg:mb-8 transition-colors hover:shadow-xl">
          <div className="p-3 sm:p-4 md:p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <Star className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-yellow-500" />
              Top Sales
                        </h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1">Highest value sales this month</p>
                      </div>
          <div className="p-3 sm:p-4 md:p-6">
            {topSales.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Star className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No top sales data available</p>
              </div>
            ) : (
              <div className="space-y-3">
                {topSales.map((sale, index) => (
                <div key={sale.id} className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-md transition-shadow">
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">#{index + 1}</span>
                            </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{sale.product}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                        {sale.customer} • {sale.category}
                              </p>
                            </div>
                          </div>
                  <div className="flex items-center space-x-4 flex-shrink-0">
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900 dark:text-white">₹{sale.amount.toLocaleString()}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Qty: {sale.quantity}</p>
                    </div>
                    <div className="text-xs text-gray-400 dark:text-gray-500">
                      {new Date(sale.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
              </div>
                  </div>
                </div>
              ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {/* Recent Activities */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 transition-colors hover:shadow-xl">
            <div className="p-3 sm:p-4 md:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Recent Activities</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Latest company activities and updates</p>
                          </div>
            <div className="p-3 sm:p-4 md:p-6">
              {recentActivities.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <Activity className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No recent activities data available</p>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-2 sm:space-x-3">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(activity.status)}`}>
                      {getActivityIcon(activity.type)}
                      </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate">{activity.action}</p>
                      <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                        {activity.user} • {activity.timestamp}
                            </p>
                          </div>
                    <div className={`flex-shrink-0 ${getStatusColor(activity.status)} px-2 py-1 rounded-full text-xs`}>
                      {getStatusIcon(activity.status)}
                        </div>
                  </div>
                  ))}
                </div>
              )}
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-xs sm:text-sm min-h-[36px] sm:min-h-[40px]"
                  onClick={() => router.push('/admin/activities')}
                >
                  View All Activities
                </Button>
              </div>
            </div>
          </div>

          {/* Company Performance */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 transition-colors hover:shadow-xl">
            <div className="p-3 sm:p-4 md:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Performance Overview</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Key performance indicators</p>
                  </div>
            <div className="p-3 sm:p-4 md:p-6">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400" />
      </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate">Employee Satisfaction</p>
                      <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">Based on recent surveys</p>
    </div>
                      </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">87%</p>
                    <p className="text-[10px] sm:text-xs text-green-600 dark:text-green-400">+5% from last month</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate">Productivity</p>
                      <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">Tasks completed this month</p>
                    </div>
                      </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">94%</p>
                    <p className="text-[10px] sm:text-xs text-green-600 dark:text-green-400">+3% from last month</p>
                      </div>
                      </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 dark:text-purple-400" />
                      </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate">Goal Achievement</p>
                      <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">Monthly targets met</p>
                    </div>
                            </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">78%</p>
                    <p className="text-[10px] sm:text-xs text-yellow-600 dark:text-yellow-400">-2% from last month</p>
                            </div>
                          </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate">Team Performance</p>
                      <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">Overall team efficiency</p>
              </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">91%</p>
                    <p className="text-[10px] sm:text-xs text-green-600 dark:text-green-400">+4% from last month</p>
                          </div>
                          </div>
                        </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-xs sm:text-sm min-h-[36px] sm:min-h-[40px]"
                  onClick={() => router.push('/admin/analytics')}
                >
                  View Detailed Analytics
                          </Button>
                        </div>
                      </div>
          </div>
        </div>

        {/* Company Modules Overview */}
        <div className="mt-4 sm:mt-6 lg:mt-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 transition-colors hover:shadow-xl">
            <div className="p-3 sm:p-4 md:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Company Modules</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Access all your business modules</p>
                  </div>
            <div className="p-3 sm:p-4 md:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <Button
                  onClick={() => handleRouteClick('/hr')}
                  variant="outline"
                  className="flex flex-col items-center p-3 sm:p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all transform hover:scale-105 min-h-[100px] sm:min-h-[120px]"
                >
                  <Users className="h-5 w-5 sm:h-6 sm:w-6 mb-2 text-blue-600 dark:text-blue-400" />
                  <span className="text-xs sm:text-sm font-medium">HR Management</span>
                  <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 text-center">Employees & Teams</span>
                </Button>

                <Button
                  onClick={() => handleRouteClick('/financial')}
                  variant="outline"
                  className="flex flex-col items-center p-3 sm:p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-300 dark:hover:border-green-600 text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 transition-all transform hover:scale-105 min-h-[100px] sm:min-h-[120px]"
                >
                  <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 mb-2 text-green-600 dark:text-green-400" />
                  <span className="text-xs sm:text-sm font-medium">Financial</span>
                  <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 text-center">Accounting & Reports</span>
                </Button>

                <Button
                  onClick={() => handleRouteClick('/inventory/dashboard')}
                  variant="outline"
                  className="flex flex-col items-center p-3 sm:p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-300 dark:hover:border-orange-600 text-gray-700 dark:text-gray-200 hover:text-orange-600 dark:hover:text-orange-400 transition-all transform hover:scale-105 min-h-[100px] sm:min-h-[120px]"
                >
                  <Package className="h-5 w-5 sm:h-6 sm:w-6 mb-2 text-orange-600 dark:text-orange-400" />
                  <span className="text-xs sm:text-sm font-medium">Inventory</span>
                  <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 text-center">Products & Stock</span>
                </Button>

                <Button
                  onClick={() => handleRouteClick('/sales')}
                  variant="outline"
                  className="flex flex-col items-center p-3 sm:p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:border-teal-300 dark:hover:border-teal-600 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 transition-all transform hover:scale-105 min-h-[100px] sm:min-h-[120px]"
                >
                  <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 mb-2 text-teal-600 dark:text-teal-400" />
                  <span className="text-xs sm:text-sm font-medium">Sales</span>
                  <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 text-center">Orders & Revenue</span>
                </Button>
              </div>
            </div>
          </div>
                  </div>
      </div>
    </AdminLayout>
  )
}

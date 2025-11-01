'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Building2, Users, Shield, BarChart3, Settings, Crown, LogOut, User, Plus, Store, Edit, Trash2, Eye, TrendingUp, Activity, DollarSign, CheckCircle2, XCircle, Clock, Search, Filter, Download, Mail, Phone, MapPin, Calendar, Zap, ArrowUpRight, ArrowDownRight, Package } from 'lucide-react'
import { authService } from '@/lib/auth-service'
import { MockLoginButton } from '@/components/MockLoginButton'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'

interface Company {
  id: string
  name: string
  code: string
  adminName: string
  adminEmail: string
  adminPhone: string
  employees: number
  stores: number
  status: 'active' | 'pending' | 'suspended'
  industry: string
  subscriptionPlan: string
  createdAt: string
  modules: {
    hr: boolean
    crm: boolean
    sales: boolean
    inventory: boolean
    finance: boolean
  }
  address: {
    street: string
    city: string
    state: string
    country: string
  }
}

interface Store {
  id: string
  companyId: string
  name: string
  address: string
  city: string
  state: string
  phone: string
  email: string
  manager: string
  status: 'active' | 'inactive'
  employees: number
  createdAt: string
  locationUrl?: string
}

export default function SuperAdminDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [companies, setCompanies] = useState<Company[]>([])
  const [stores, setStores] = useState<Store[]>([])
  const [showCreateCompany, setShowCreateCompany] = useState(false)
  const [showCreateStore, setShowCreateStore] = useState(false)
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'pending' | 'suspended'>('all')

  // Pricing configuration
  const pricingConfig = {
    base: {
      basic: 5000,      // Base company charge (₹/month)
      premium: 10000,
      enterprise: 25000
    },
    store: {
      basic: 1000,      // Per store charge (₹/month)
      premium: 1500,
      enterprise: 2000
    },
    warehouse: {
      basic: 2000,     // Per warehouse charge (₹/month)
      premium: 3000,
      enterprise: 4000
    }
  }

  // Form states
  const [newCompany, setNewCompany] = useState({
    name: '',
    code: '',
    adminName: '',
    adminEmail: '',
    adminPhone: '',
    industry: '',
    subscriptionPlan: 'enterprise',
    initialStores: 1,
    initialWarehouses: 0,
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India'
    },
    modules: {
      hr: false,
      crm: false,
      sales: false,
      inventory: false,
      finance: false
    }
  })

  const [newStore, setNewStore] = useState({
    companyId: '',
    name: '',
    address: '',
    city: '',
    state: '',
    phone: '',
    email: '',
    manager: '',
    locationUrl: '' // Google Maps or other location URL
  })

  useEffect(() => {
    if (typeof window === 'undefined') {
      setLoading(false)
      return
    }

    const checkAuth = async () => {
      try {
        // Small delay to ensure localStorage is ready after mock login
        await new Promise(resolve => setTimeout(resolve, 100))
        
        if (authService.isAuthenticated()) {
          const currentUser = await authService.getCurrentUser()
          if (currentUser) {
            setUser(currentUser)
            
            // Check both role formats
            const userRole = currentUser.role || ''
            if (userRole !== 'super-admin' && userRole !== 'super_admin') {
              console.log('User role mismatch:', userRole, 'Expected: super-admin')
              router.push('/auth/login')
              return
            }
          } else {
            console.log('No current user found')
            router.push('/auth/login')
            return
          }
        } else {
          console.log('User not authenticated')
          // Don't redirect immediately, show mock login button
          setLoading(false)
          return
        }
      } catch (error) {
        console.error('Auth check error:', error)
        // Don't redirect immediately, show mock login button
        setLoading(false)
        return
      } finally {
        setLoading(false)
      }
    }

    // Listen for mock login events
    const handleMockLogin = () => {
      console.log('Mock login event received')
      checkAuth()
    }

    window.addEventListener('auth:mock-login', handleMockLogin)
    
    checkAuth()
    loadCompanies()
    loadStores()

    return () => {
      window.removeEventListener('auth:mock-login', handleMockLogin)
    }
  }, [router])

  const loadCompanies = () => {
    // Mock data - replace with actual API
    const mockCompanies: Company[] = [
      {
        id: '1',
        name: 'ABC Corp',
        code: 'ABC',
        adminName: 'John Doe',
        adminEmail: 'john@abccorp.com',
        adminPhone: '+91 98765 43210',
        employees: 150,
        stores: 5,
        status: 'active',
        industry: 'Retail',
        subscriptionPlan: 'Enterprise',
        createdAt: '2024-01-15',
        modules: { hr: true, crm: true, sales: true, inventory: true, finance: false },
        address: { street: '123 Business St', city: 'Mumbai', state: 'Maharashtra', country: 'India' }
      },
      {
        id: '2',
        name: 'XYZ Ltd',
        code: 'XYZ',
        adminName: 'Jane Smith',
        adminEmail: 'jane@xyzltd.com',
        adminPhone: '+91 98765 43211',
        employees: 75,
        stores: 3,
        status: 'active',
        industry: 'Manufacturing',
        subscriptionPlan: 'Premium',
        createdAt: '2024-02-20',
        modules: { hr: true, crm: false, sales: true, inventory: false, finance: false },
        address: { street: '456 Industrial Ave', city: 'Delhi', state: 'Delhi', country: 'India' }
      },
      {
        id: '3',
        name: 'Tech Solutions',
        code: 'TECH',
        adminName: 'Raj Kumar',
        adminEmail: 'raj@techsolutions.com',
        adminPhone: '+91 98765 43212',
        employees: 200,
        stores: 8,
        status: 'active',
        industry: 'Technology',
        subscriptionPlan: 'Enterprise',
        createdAt: '2024-03-10',
        modules: { hr: true, crm: true, sales: true, inventory: true, finance: true },
        address: { street: '789 Tech Park', city: 'Bangalore', state: 'Karnataka', country: 'India' }
      },
      {
        id: '4',
        name: 'Retail Mart',
        code: 'RM',
        adminName: 'Priya Sharma',
        adminEmail: 'priya@retailmart.com',
        adminPhone: '+91 98765 43213',
        employees: 120,
        stores: 12,
        status: 'pending',
        industry: 'Retail',
        subscriptionPlan: 'Basic',
        createdAt: '2024-04-05',
        modules: { hr: true, crm: false, sales: false, inventory: true, finance: false },
        address: { street: '321 Market St', city: 'Chennai', state: 'Tamil Nadu', country: 'India' }
      }
    ]
    setCompanies(mockCompanies)
  }

  const loadStores = () => {
    // Mock data - replace with actual API
    const mockStores: Store[] = [
      {
        id: '1',
        companyId: '1',
        name: 'ABC Corp - Mumbai Main',
        address: '123 Business St',
        city: 'Mumbai',
        state: 'Maharashtra',
        phone: '+91 22 1234 5678',
        email: 'mumbai@abccorp.com',
        manager: 'Manager A',
        status: 'active',
        employees: 30,
        createdAt: '2024-01-20'
      },
      {
        id: '2',
        companyId: '1',
        name: 'ABC Corp - Pune Branch',
        address: '456 Commerce Road',
        city: 'Pune',
        state: 'Maharashtra',
        phone: '+91 20 2345 6789',
        email: 'pune@abccorp.com',
        manager: 'Manager B',
        status: 'active',
        employees: 25,
        createdAt: '2024-02-15'
      },
      {
        id: '3',
        companyId: '2',
        name: 'XYZ Ltd - Delhi Factory',
        address: '456 Industrial Ave',
        city: 'Delhi',
        state: 'Delhi',
        phone: '+91 11 3456 7890',
        email: 'delhi@xyzltd.com',
        manager: 'Manager C',
        status: 'active',
        employees: 40,
        createdAt: '2024-03-01'
      }
    ]
    setStores(mockStores)
  }

  const handleLogout = async () => {
    try {
      if (typeof window !== 'undefined') {
        await authService.logout()
      }
      router.push('/auth/login')
    } catch (error) {
      console.error('Logout error:', error)
      router.push('/auth/login')
    }
  }

  const handleCreateCompany = () => {
    const company: Company = {
      id: Date.now().toString(),
      ...newCompany,
      employees: 0,
      stores: newCompany.initialStores, // Set initial stores count
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    }
    setCompanies([...companies, company])
    setShowCreateCompany(false)
      setNewCompany({
        name: '',
        code: '',
        adminName: '',
        adminEmail: '',
        adminPhone: '',
        industry: '',
        subscriptionPlan: 'enterprise',
        initialStores: 1,
        initialWarehouses: 0,
        address: { street: '', city: '', state: '', country: 'India' },
        modules: { hr: false, crm: false, sales: false, inventory: false, finance: false }
      })
  }

  const handleCreateStore = () => {
    const store: Store = {
      id: Date.now().toString(),
      ...newStore,
      status: 'active',
      employees: 0,
      createdAt: new Date().toISOString().split('T')[0]
    }
    setStores([...stores, store])
    
    // Update company store count
    setCompanies(companies.map(c => 
      c.id === newStore.companyId ? { ...c, stores: c.stores + 1 } : c
    ))
    
    setShowCreateStore(false)
    setNewStore({
      companyId: '',
      name: '',
      address: '',
      city: '',
      state: '',
      phone: '',
      email: '',
      manager: '',
      locationUrl: ''
    })
    setSelectedCompany(null)
  }

  const handleToggleModule = (module: keyof Company['modules']) => {
    setNewCompany({
      ...newCompany,
      modules: {
        ...newCompany.modules,
        [module]: !newCompany.modules[module]
      }
    })
  }

  // Calculate subscription price based on plan, stores, and warehouses
  const calculatePrice = (plan: string, stores: number, warehouses: number) => {
    const basePrice = pricingConfig.base[plan as keyof typeof pricingConfig.base] || 0
    const storePrice = (pricingConfig.store[plan as keyof typeof pricingConfig.store] || 0) * stores
    const warehousePrice = (pricingConfig.warehouse[plan as keyof typeof pricingConfig.warehouse] || 0) * warehouses
    return basePrice + storePrice + warehousePrice
  }

  const currentPrice = calculatePrice(
    newCompany.subscriptionPlan,
    newCompany.initialStores,
    newCompany.initialWarehouses
  )

  // Analytics data
  const companyStats = {
    total: companies.length,
    active: companies.filter(c => c.status === 'active').length,
    pending: companies.filter(c => c.status === 'pending').length,
    suspended: companies.filter(c => c.status === 'suspended').length,
    totalEmployees: companies.reduce((sum, c) => sum + c.employees, 0),
    totalStores: stores.length,
    moduleUsage: {
      hr: companies.filter(c => c.modules.hr).length,
      crm: companies.filter(c => c.modules.crm).length,
      sales: companies.filter(c => c.modules.sales).length,
      inventory: companies.filter(c => c.modules.inventory).length,
      finance: companies.filter(c => c.modules.finance).length
    }
  }

  const revenueData = [
    { month: 'Jan', revenue: 45000, companies: 12 },
    { month: 'Feb', revenue: 52000, companies: 15 },
    { month: 'Mar', revenue: 48000, companies: 14 },
    { month: 'Apr', revenue: 61000, companies: 18 },
    { month: 'May', revenue: 55000, companies: 16 },
    { month: 'Jun', revenue: 67000, companies: 20 }
  ]

  const moduleUsageData = [
    { name: 'HR', value: companyStats.moduleUsage.hr, color: '#3B82F6' },
    { name: 'CRM', value: companyStats.moduleUsage.crm, color: '#10B981' },
    { name: 'Sales', value: companyStats.moduleUsage.sales, color: '#F59E0B' },
    { name: 'Inventory', value: companyStats.moduleUsage.inventory, color: '#8B5CF6' },
    { name: 'Finance', value: companyStats.moduleUsage.finance, color: '#EF4444' }
  ]

  const companyGrowthData = companies.map(c => ({
    name: c.name.substring(0, 8),
    employees: c.employees,
    stores: c.stores
  }))

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.adminName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || company.status === filterStatus
    return matchesSearch && matchesStatus
  })

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col space-y-4">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        <MockLoginButton role="super-admin" variant="default" size="default" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Crown className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Super Admin Dashboard
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400">System Administration Portal</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-500" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{user.name}</span>
                <Badge variant="secondary" className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200">
                  {user.role}
                </Badge>
              </div>
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user.name}! 👑
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Manage your SaaS platform, tenants, and access controls
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Companies</CardTitle>
              <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{companyStats.total}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span className="text-green-600 dark:text-green-400">{companyStats.active} active</span>
                {' • '}
                <span className="text-orange-600 dark:text-orange-400">{companyStats.pending} pending</span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200 dark:border-green-800 bg-gradient-to-br from-green-50 to-white dark:from-gray-800 dark:to-gray-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-green-600 dark:text-green-400">Total Users</CardTitle>
              <Users className="h-5 w-5 text-green-600 dark:text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">{companyStats.totalEmployees}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Across all companies
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-white dark:from-gray-800 dark:to-gray-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-purple-600 dark:text-purple-400">Total Stores</CardTitle>
              <Store className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{companyStats.totalStores}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                <TrendingUp className="h-3 w-3 inline mr-1" />
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-orange-50 to-white dark:from-gray-800 dark:to-gray-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-orange-600 dark:text-orange-400">System Health</CardTitle>
              <Activity className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">99.9%</div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                <CheckCircle2 className="h-3 w-3 inline mr-1 text-green-500" />
                All systems operational
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
              <CardDescription>Monthly revenue and company growth</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex flex-col justify-between">
                <div className="flex-1 relative">
                  {/* Y-axis labels */}
                  <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400 pr-2">
                    <span>70k</span>
                    <span>50k</span>
                    <span>30k</span>
                    <span>10k</span>
                    <span>0</span>
                  </div>
                  
                  {/* Chart area */}
                  <div className="ml-8 h-full relative">
                    {/* Grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                      {[0, 1, 2, 3, 4].map(i => (
                        <div key={i} className="border-t border-dashed border-gray-200 dark:border-gray-700"></div>
                      ))}
                    </div>
                    
                    {/* Line chart */}
                    <div className="h-full flex items-end justify-between pb-8 px-2">
                      {revenueData.map((item, index) => {
                        const maxRevenue = Math.max(...revenueData.map(d => d.revenue))
                        const maxCompanies = Math.max(...revenueData.map(d => d.companies))
                        const revenueHeight = (item.revenue / maxRevenue) * 100
                        const companiesHeight = (item.companies / maxCompanies) * 100
                        
                        return (
                          <div key={item.month} className="flex-1 flex flex-col items-center justify-end gap-1 px-1">
                            <div className="relative w-full" style={{ height: '200px' }}>
                              {/* Companies bar */}
                              <div 
                                className="absolute bottom-0 left-0 right-0 bg-green-500 rounded-t opacity-60 hover:opacity-80 transition-opacity"
                                style={{ height: `${companiesHeight}%` }}
                                title={`Companies: ${item.companies}`}
                              />
                              {/* Revenue bar */}
                              <div 
                                className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-t hover:opacity-90 transition-opacity"
                                style={{ height: `${revenueHeight}%`, width: '45%', marginLeft: '55%' }}
                                title={`Revenue: ₹${item.revenue.toLocaleString()}`}
                              />
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400 mt-2">{item.month}</div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
                
                {/* Legend */}
                <div className="flex items-center justify-center gap-4 mt-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span className="text-gray-600 dark:text-gray-400">Revenue (₹)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span className="text-gray-600 dark:text-gray-400">Companies</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Module Usage Distribution</CardTitle>
              <CardDescription>Feature adoption across companies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center">
                <div className="w-full max-w-xs">
                  {/* Pie Chart using SVG */}
                  <svg viewBox="0 0 200 200" className="w-full">
                    {(() => {
                      const total = moduleUsageData.reduce((sum, item) => sum + item.value, 0)
                      let currentAngle = -90
                      const radius = 80
                      const cx = 100
                      const cy = 100
                      
                      return moduleUsageData.map((item, index) => {
                        const percentage = (item.value / total) * 100
                        const angle = (percentage / 100) * 360
                        const startAngle = currentAngle
                        const endAngle = currentAngle + angle
                        
                        const x1 = cx + radius * Math.cos((startAngle * Math.PI) / 180)
                        const y1 = cy + radius * Math.sin((startAngle * Math.PI) / 180)
                        const x2 = cx + radius * Math.cos((endAngle * Math.PI) / 180)
                        const y2 = cy + radius * Math.sin((endAngle * Math.PI) / 180)
                        
                        const largeArc = angle > 180 ? 1 : 0
                        const path = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`
                        
                        currentAngle += angle
                        
                        return (
                          <g key={index}>
                            <path
                              d={path}
                              fill={item.color}
                              stroke="white"
                              strokeWidth="2"
                              className="hover:opacity-80 transition-opacity cursor-pointer"
                            />
                            {/* Label */}
                            {percentage > 5 && (
                              <text
                                x={cx + (radius * 0.6) * Math.cos(((startAngle + endAngle) / 2 * Math.PI) / 180)}
                                y={cy + (radius * 0.6) * Math.sin(((startAngle + endAngle) / 2 * Math.PI) / 180)}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                className="text-xs font-semibold fill-white"
                              >
                                {Math.round(percentage)}%
                              </text>
                            )}
                          </g>
                        )
                      })
                    })()}
                  </svg>
                  
                  {/* Legend */}
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    {moduleUsageData.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }}></div>
                        <span className="text-gray-600 dark:text-gray-400">{item.name}</span>
                        <span className="text-gray-500 dark:text-gray-500">({item.value})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Company Size Comparison</CardTitle>
              <CardDescription>Employees and stores per company</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex flex-col">
                {/* Y-axis labels */}
                <div className="flex-1 relative mb-4">
                  <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400 pr-2">
                    <span>{Math.max(...companyGrowthData.map(d => Math.max(d.employees, d.stores)))}</span>
                    <span>{Math.max(...companyGrowthData.map(d => Math.max(d.employees, d.stores))) * 0.75}</span>
                    <span>{Math.max(...companyGrowthData.map(d => Math.max(d.employees, d.stores))) * 0.5}</span>
                    <span>{Math.max(...companyGrowthData.map(d => Math.max(d.employees, d.stores))) * 0.25}</span>
                    <span>0</span>
                  </div>
                  
                  {/* Chart area */}
                  <div className="ml-8 h-full relative">
                    {/* Grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                      {[0, 1, 2, 3, 4].map(i => (
                        <div key={i} className="border-t border-dashed border-gray-200 dark:border-gray-700"></div>
                      ))}
                    </div>
                    
                    {/* Bar chart */}
                    <div className="h-full flex items-end justify-between pb-8 px-2 gap-2">
                      {companyGrowthData.map((item) => {
                        const maxValue = Math.max(...companyGrowthData.map(d => Math.max(d.employees, d.stores)))
                        const employeesHeight = (item.employees / maxValue) * 100
                        const storesHeight = (item.stores / maxValue) * 100
                        
                        return (
                          <div key={item.name} className="flex-1 flex flex-col items-center justify-end gap-1">
                            <div className="relative w-full" style={{ height: '200px' }}>
                              {/* Stores bar */}
                              <div 
                                className="absolute bottom-0 left-0 bg-green-500 rounded-t hover:opacity-80 transition-opacity"
                                style={{ height: `${storesHeight}%`, width: '45%' }}
                                title={`Stores: ${item.stores}`}
                              />
                              {/* Employees bar */}
                              <div 
                                className="absolute bottom-0 right-0 bg-blue-500 rounded-t hover:opacity-80 transition-opacity"
                                style={{ height: `${employeesHeight}%`, width: '45%' }}
                                title={`Employees: ${item.employees}`}
                              />
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400 mt-2 text-center">{item.name}</div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
                
                {/* Legend */}
                <div className="flex items-center justify-center gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span className="text-gray-600 dark:text-gray-400">Employees</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span className="text-gray-600 dark:text-gray-400">Stores</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common administrative tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                onClick={() => setShowCreateCompany(true)}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create New Company
              </Button>
              <Button 
                onClick={() => setShowCreateStore(true)}
                variant="outline"
                className="w-full"
              >
                <Store className="h-4 w-4 mr-2" />
                Add New Store
              </Button>
              <Button 
                variant="outline"
                className="w-full"
                onClick={() => router.push('/admin/permissions')}
              >
                <Shield className="h-4 w-4 mr-2" />
                Manage Permissions
              </Button>
              <Button 
                variant="outline"
                className="w-full"
                onClick={() => router.push('/settings')}
              >
                <Settings className="h-4 w-4 mr-2" />
                System Settings
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Companies Table */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Company Management</CardTitle>
                <CardDescription>Manage tenant companies and their access</CardDescription>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search companies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full sm:w-64"
                  />
                </div>
                <Select value={filterStatus} onValueChange={(val: any) => setFilterStatus(val)}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-semibold text-sm">Company</th>
                    <th className="text-left p-3 font-semibold text-sm">Admin</th>
                    <th className="text-left p-3 font-semibold text-sm">Modules</th>
                    <th className="text-left p-3 font-semibold text-sm">Stats</th>
                    <th className="text-left p-3 font-semibold text-sm">Status</th>
                    <th className="text-left p-3 font-semibold text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCompanies.map((company) => (
                    <tr key={company.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="p-3">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{company.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{company.code}</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{company.adminName}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{company.adminEmail}</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-1">
                          {company.modules.hr && <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs">HR</Badge>}
                          {company.modules.crm && <Badge variant="secondary" className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs">CRM</Badge>}
                          {company.modules.sales && <Badge variant="secondary" className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 text-xs">Sales</Badge>}
                          {company.modules.inventory && <Badge variant="secondary" className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs">Inventory</Badge>}
                          {company.modules.finance && <Badge variant="secondary" className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-xs">Finance</Badge>}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="text-sm">
                          <div className="text-gray-900 dark:text-white">{company.employees} employees</div>
                          <div className="text-gray-500 dark:text-gray-400">{company.stores} stores</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <Badge 
                          variant={company.status === 'active' ? 'default' : company.status === 'pending' ? 'secondary' : 'destructive'}
                          className={
                            company.status === 'active' 
                              ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                              : company.status === 'pending'
                              ? 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200'
                              : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                          }
                        >
                          {company.status.charAt(0).toUpperCase() + company.status.slice(1)}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => setSelectedCompany(company)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredCompanies.length === 0 && (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No companies found
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stores Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Store Management</CardTitle>
                <CardDescription>Manage stores across all companies</CardDescription>
              </div>
              <Button onClick={() => setShowCreateStore(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Store
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {stores.map((store) => {
                const company = companies.find(c => c.id === store.companyId)
                return (
                  <Card key={store.id} className="border-2">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{store.name}</CardTitle>
                        <Badge className={store.status === 'active' ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' : 'bg-gray-100 dark:bg-gray-700'}>
                          {store.status}
                        </Badge>
                      </div>
                      <CardDescription>{company?.name}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <MapPin className="h-4 w-4 mr-2" />
                        {store.city}, {store.state}
                      </div>
                      {store.locationUrl && (
                        <div className="flex items-center text-sm">
                          <a 
                            href={store.locationUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center text-blue-600 dark:text-blue-400 hover:underline"
                          >
                            <MapPin className="h-4 w-4 mr-2" />
                            View Location
                          </a>
                        </div>
                      )}
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Phone className="h-4 w-4 mr-2" />
                        {store.phone}
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Users className="h-4 w-4 mr-2" />
                        {store.employees} employees
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Create Company Dialog */}
      <Dialog open={showCreateCompany} onOpenChange={setShowCreateCompany}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto z-[100]">
          <DialogHeader>
            <DialogTitle>Create New Company / Tenant</DialogTitle>
            <DialogDescription>
              Add a new company tenant and configure their module access (HR, CRM, Sales, etc.)
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="companyName">Company Name *</Label>
                <Input
                  id="companyName"
                  value={newCompany.name}
                  onChange={(e) => setNewCompany({ ...newCompany, name: e.target.value })}
                  placeholder="Enter company name"
                />
              </div>
              <div>
                <Label htmlFor="companyCode">Company Code *</Label>
                <Input
                  id="companyCode"
                  value={newCompany.code}
                  onChange={(e) => setNewCompany({ ...newCompany, code: e.target.value.toUpperCase() })}
                  placeholder="ABC"
                  maxLength={10}
                />
              </div>
            </div>

            <div>
              <Label className="text-lg font-semibold mb-4 block">Module Access Configuration</Label>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                Select which modules this company should have access to (e.g., only HR, only CRM, or multiple)
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                      <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <Label className="font-semibold">HR Management</Label>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Employee, Payroll, Attendance</p>
                    </div>
                  </div>
                  <Switch
                    checked={newCompany.modules.hr}
                    onCheckedChange={() => handleToggleModule('hr')}
                    className="flex-shrink-0"
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                      <Users className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <Label className="font-semibold">CRM</Label>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Customer Relations</p>
                    </div>
                  </div>
                  <Switch
                    checked={newCompany.modules.crm}
                    onCheckedChange={() => handleToggleModule('crm')}
                    className="flex-shrink-0"
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div>
                      <Label className="font-semibold">Sales</Label>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Sales & Orders</p>
                    </div>
                  </div>
                  <Switch
                    checked={newCompany.modules.sales}
                    onCheckedChange={() => handleToggleModule('sales')}
                    className="flex-shrink-0"
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                      <Building2 className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <Label className="font-semibold">Inventory</Label>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Stock Management</p>
                    </div>
                  </div>
                  <Switch
                    checked={newCompany.modules.inventory}
                    onCheckedChange={() => handleToggleModule('inventory')}
                    className="flex-shrink-0"
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
                      <DollarSign className="h-5 w-5 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <Label className="font-semibold">Finance</Label>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Accounting & Billing</p>
                    </div>
                  </div>
                  <Switch
                    checked={newCompany.modules.finance}
                    onCheckedChange={() => handleToggleModule('finance')}
                    className="flex-shrink-0"
                  />
                </div>
              </div>
            </div>

            <div>
              <Label className="text-lg font-semibold mb-4 block">Admin Details</Label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="adminName">Admin Name *</Label>
                  <Input
                    id="adminName"
                    value={newCompany.adminName}
                    onChange={(e) => setNewCompany({ ...newCompany, adminName: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <Label htmlFor="adminEmail">Admin Email *</Label>
                  <Input
                    id="adminEmail"
                    type="email"
                    value={newCompany.adminEmail}
                    onChange={(e) => setNewCompany({ ...newCompany, adminEmail: e.target.value })}
                    placeholder="admin@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="adminPhone">Admin Phone *</Label>
                  <Input
                    id="adminPhone"
                    value={newCompany.adminPhone}
                    onChange={(e) => setNewCompany({ ...newCompany, adminPhone: e.target.value })}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <Label htmlFor="industry">Industry</Label>
                  <Select
                    value={newCompany.industry}
                    onValueChange={(val) => setNewCompany({ ...newCompany, industry: val })}
                  >
                    <SelectTrigger className="w-full bg-white dark:bg-gray-800">
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent className="z-[100] bg-white dark:bg-gray-800">
                      <SelectItem value="Retail" className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700">Retail</SelectItem>
                      <SelectItem value="Manufacturing" className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700">Manufacturing</SelectItem>
                      <SelectItem value="Technology" className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700">Technology</SelectItem>
                      <SelectItem value="Healthcare" className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700">Healthcare</SelectItem>
                      <SelectItem value="Finance" className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700">Finance</SelectItem>
                      <SelectItem value="Other" className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="subscriptionPlan">Subscription Plan</Label>
                  <Select
                    value={newCompany.subscriptionPlan}
                    onValueChange={(val) => setNewCompany({ ...newCompany, subscriptionPlan: val })}
                  >
                    <SelectTrigger className="w-full bg-white dark:bg-gray-800">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="z-[100] bg-white dark:bg-gray-800">
                      <SelectItem value="basic" className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700">Basic</SelectItem>
                      <SelectItem value="premium" className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700">Premium</SelectItem>
                      <SelectItem value="enterprise" className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Subscription Pricing Configuration */}
            <div>
              <Label className="text-lg font-semibold mb-4 block">Subscription Pricing Configuration</Label>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                Configure initial stores and warehouses. Pricing will update automatically as you add more.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="initialStores">Initial Stores *</Label>
                  <Input
                    id="initialStores"
                    type="number"
                    min="0"
                    value={newCompany.initialStores}
                    onChange={(e) => setNewCompany({ ...newCompany, initialStores: parseInt(e.target.value) || 0 })}
                    placeholder="1"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    ₹{pricingConfig.store[newCompany.subscriptionPlan as keyof typeof pricingConfig.store]?.toLocaleString()}/store/month
                  </p>
                </div>
                <div>
                  <Label htmlFor="initialWarehouses">Initial Warehouses *</Label>
                  <Input
                    id="initialWarehouses"
                    type="number"
                    min="0"
                    value={newCompany.initialWarehouses}
                    onChange={(e) => setNewCompany({ ...newCompany, initialWarehouses: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    ₹{pricingConfig.warehouse[newCompany.subscriptionPlan as keyof typeof pricingConfig.warehouse]?.toLocaleString()}/warehouse/month
                  </p>
                </div>
              </div>

              {/* Pricing Breakdown */}
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 border-2 border-blue-200 dark:border-blue-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center justify-between">
                    <span>Monthly Pricing Breakdown</span>
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      ₹{currentPrice.toLocaleString()}/month
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-gray-500" />
                      <span className="text-sm font-medium">Base Company Charge</span>
                    </div>
                    <span className="text-sm font-semibold">
                      ₹{pricingConfig.base[newCompany.subscriptionPlan as keyof typeof pricingConfig.base].toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b">
                    <div className="flex items-center gap-2">
                      <Store className="h-4 w-4 text-gray-500" />
                      <span className="text-sm font-medium">
                        Stores ({newCompany.initialStores} × ₹{pricingConfig.store[newCompany.subscriptionPlan as keyof typeof pricingConfig.store]})
                      </span>
                    </div>
                    <span className="text-sm font-semibold">
                      ₹{((pricingConfig.store[newCompany.subscriptionPlan as keyof typeof pricingConfig.store] || 0) * newCompany.initialStores).toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-gray-500" />
                      <span className="text-sm font-medium">
                        Warehouses ({newCompany.initialWarehouses} × ₹{pricingConfig.warehouse[newCompany.subscriptionPlan as keyof typeof pricingConfig.warehouse]})
                      </span>
                    </div>
                    <span className="text-sm font-semibold">
                      ₹{((pricingConfig.warehouse[newCompany.subscriptionPlan as keyof typeof pricingConfig.warehouse] || 0) * newCompany.initialWarehouses).toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 pt-3 border-t-2 border-blue-300 dark:border-blue-600">
                    <span className="text-base font-bold">Total Monthly Charge</span>
                    <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      ₹{currentPrice.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="mt-4 p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <p className="text-xs text-blue-800 dark:text-blue-200">
                      <strong>Note:</strong> Price will automatically update when stores or warehouses are added/removed. 
                      Billing is based on actual usage each month.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Label className="text-lg font-semibold mb-4 block">Address</Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label htmlFor="street">Street Address</Label>
                  <Input
                    id="street"
                    value={newCompany.address.street}
                    onChange={(e) => setNewCompany({ ...newCompany, address: { ...newCompany.address, street: e.target.value } })}
                    placeholder="123 Business Street"
                  />
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={newCompany.address.city}
                    onChange={(e) => setNewCompany({ ...newCompany, address: { ...newCompany.address, city: e.target.value } })}
                    placeholder="Mumbai"
                  />
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={newCompany.address.state}
                    onChange={(e) => setNewCompany({ ...newCompany, address: { ...newCompany.address, state: e.target.value } })}
                    placeholder="Maharashtra"
                  />
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={newCompany.address.country}
                    onChange={(e) => setNewCompany({ ...newCompany, address: { ...newCompany.address, country: e.target.value } })}
                    placeholder="India"
                  />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateCompany(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateCompany} className="bg-gradient-to-r from-blue-600 to-purple-600">
              Create Company
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Store Dialog */}
      <Dialog open={showCreateStore} onOpenChange={setShowCreateStore}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Store</DialogTitle>
            <DialogDescription>
              Create a new store for a company
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="storeCompany">Company *</Label>
              <Select
                value={newStore.companyId}
                onValueChange={(val) => setNewStore({ ...newStore, companyId: val })}
              >
                <SelectTrigger className="w-full bg-white dark:bg-gray-800">
                  <SelectValue placeholder="Select company" />
                </SelectTrigger>
                <SelectContent className="z-[100] bg-white dark:bg-gray-800">
                  {companies.map((company) => (
                    <SelectItem key={company.id} value={company.id} className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700">
                      {company.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="storeName">Store Name *</Label>
              <Input
                id="storeName"
                value={newStore.name}
                onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
                placeholder="Store Name"
                className="bg-white dark:bg-gray-800"
              />
            </div>
            <div>
              <Label htmlFor="storeAddress">Address *</Label>
              <Input
                id="storeAddress"
                value={newStore.address}
                onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
                placeholder="Street Address"
                className="bg-white dark:bg-gray-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="storeCity">City *</Label>
                <Input
                  id="storeCity"
                  value={newStore.city}
                  onChange={(e) => setNewStore({ ...newStore, city: e.target.value })}
                  placeholder="City"
                  className="bg-white dark:bg-gray-800"
                />
              </div>
              <div>
                <Label htmlFor="storeState">State *</Label>
                <Input
                  id="storeState"
                  value={newStore.state}
                  onChange={(e) => setNewStore({ ...newStore, state: e.target.value })}
                  placeholder="State"
                  className="bg-white dark:bg-gray-800"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="storeLocationUrl">Location URL (Google Maps / Link) *</Label>
              <Input
                id="storeLocationUrl"
                type="url"
                value={newStore.locationUrl}
                onChange={(e) => setNewStore({ ...newStore, locationUrl: e.target.value })}
                placeholder="https://maps.google.com/?q=... or any location link"
                className="bg-white dark:bg-gray-800"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Paste Google Maps link or any location URL to fetch/store location
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="storePhone">Phone *</Label>
                <Input
                  id="storePhone"
                  value={newStore.phone}
                  onChange={(e) => setNewStore({ ...newStore, phone: e.target.value })}
                  placeholder="+91 12345 67890"
                  className="bg-white dark:bg-gray-800"
                />
              </div>
              <div>
                <Label htmlFor="storeEmail">Email *</Label>
                <Input
                  id="storeEmail"
                  type="email"
                  value={newStore.email}
                  onChange={(e) => setNewStore({ ...newStore, email: e.target.value })}
                  placeholder="store@company.com"
                  className="bg-white dark:bg-gray-800"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="storeManager">Store Manager *</Label>
              <Input
                id="storeManager"
                value={newStore.manager}
                onChange={(e) => setNewStore({ ...newStore, manager: e.target.value })}
                placeholder="Manager Name"
                className="bg-white dark:bg-gray-800"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateStore(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateStore} disabled={!newStore.companyId}>
              Create Store
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

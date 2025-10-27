'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import AdminLayout from '@/components/layout/AdminLayout'
import { Building2, Users, Settings, Plus, Search, Filter, MoreVertical, Edit, Trash2, Eye, BarChart3, Globe, Shield, Activity, TrendingUp, AlertCircle, CheckCircle, Clock, DollarSign, User, Star, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Shield as ShieldIcon, Star as StarIcon, Globe as GlobeIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

interface Tenant {
  id: string
  name: string
  domain: string
  status: 'active' | 'inactive' | 'suspended'
  plan: 'basic' | 'premium' | 'enterprise'
  users: number
  createdAt: string
  lastActive: string
  revenue: number
  logo?: string
  primaryColor: string
  secondaryColor: string
}

export default function SuperAdminDashboard() {
  const router = useRouter()
  const [tenants, setTenants] = useState<Tenant[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [showAddTenant, setShowAddTenant] = useState(false)
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  // Demo data
  useEffect(() => {
    const demoTenants: Tenant[] = [
      {
        id: '1',
        name: 'Acme Corporation',
        domain: 'acme.etelios.com',
        status: 'active',
        plan: 'enterprise',
        users: 150,
        createdAt: '2024-01-15',
        lastActive: '2024-12-19',
        revenue: 25000,
        primaryColor: '#3B82F6',
        secondaryColor: '#1E40AF'
      },
      {
        id: '2',
        name: 'TechStart Inc',
        domain: 'techstart.etelios.com',
        status: 'active',
        plan: 'premium',
        users: 45,
        createdAt: '2024-03-20',
        lastActive: '2024-12-19',
        revenue: 8500,
        primaryColor: '#10B981',
        secondaryColor: '#059669'
      },
      {
        id: '3',
        name: 'Global Solutions Ltd',
        domain: 'global.etelios.com',
        status: 'inactive',
        plan: 'basic',
        users: 12,
        createdAt: '2024-06-10',
        lastActive: '2024-12-15',
        revenue: 1200,
        primaryColor: '#F59E0B',
        secondaryColor: '#D97706'
      },
      {
        id: '4',
        name: 'Innovation Hub',
        domain: 'innovation.etelios.com',
        status: 'suspended',
        plan: 'premium',
        users: 28,
        createdAt: '2024-08-05',
        lastActive: '2024-12-10',
        revenue: 0,
        primaryColor: '#EF4444',
        secondaryColor: '#DC2626'
      },
      {
        id: '5',
        name: 'Future Dynamics',
        domain: 'future.etelios.com',
        status: 'active',
        plan: 'enterprise',
        users: 200,
        createdAt: '2024-02-28',
        lastActive: '2024-12-19',
        revenue: 45000,
        primaryColor: '#8B5CF6',
        secondaryColor: '#7C3AED'
      }
    ]

    setTimeout(() => {
      setTenants(demoTenants)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredTenants = tenants.filter(tenant => {
    const matchesSearch = tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tenant.domain.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || tenant.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-100 dark:bg-green-900/20 dark:text-green-400'
      case 'inactive': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'suspended': return 'text-red-400 bg-red-100 dark:bg-red-900/20 dark:text-red-400'
      default: return 'text-gray-200 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />
      case 'inactive': return <Clock className="h-4 w-4" />
      case 'suspended': return <AlertCircle className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'basic': return 'text-blue-400 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400'
      case 'premium': return 'text-purple-400 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400'
      case 'enterprise': return 'text-orange-400 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400'
      default: return 'text-gray-200 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-200'
    }
  }

  const handleViewTenant = (tenant: Tenant) => {
    router.push(`/admin/tenants/${tenant.id}`)
  }

  const handleEditTenant = (tenant: Tenant) => {
    router.push(`/admin/tenants/${tenant.id}/edit`)
  }

  const handleDeleteTenant = (tenant: Tenant) => {
    setSelectedTenant(tenant)
    setShowDeleteModal(true)
  }

  const confirmDeleteTenant = () => {
    if (selectedTenant) {
      setTenants(prev => prev.filter(t => t.id !== selectedTenant.id))
      setShowDeleteModal(false)
      setSelectedTenant(null)
    }
  }

  const handleAddTenant = () => {
    setShowAddTenant(true)
  }

  const totalRevenue = tenants.reduce((sum, tenant) => sum + tenant.revenue, 0)
  const totalUsers = tenants.reduce((sum, tenant) => sum + tenant.users, 0)
  const activeTenants = tenants.filter(t => t.status === 'active').length

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-200">Loading Super Admin Dashboard...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-3 sm:p-4 lg:p-6 xl:p-8 min-h-screen w-full">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Super Admin Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1 sm:mt-2">
                Manage all tenant companies and system settings
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                onClick={handleAddTenant}
                className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white w-full sm:w-auto shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Plus className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Add Tenant</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Access Navigation */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 mb-4 sm:mb-6 transition-colors p-4 sm:p-6 hover:shadow-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Access Navigation</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <Button
              onClick={() => router.push('/auth/users')}
              variant="outline"
              className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all transform hover:scale-105"
            >
              <Users className="h-6 w-6 mb-2" />
              <span className="text-sm">User Management</span>
            </Button>
            <Button
              onClick={() => router.push('/auth/roles')}
              variant="outline"
              className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-300 dark:hover:border-green-600 text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 transition-all transform hover:scale-105"
            >
              <Shield className="h-6 w-6 mb-2" />
              <span className="text-sm">Role Permissions</span>
            </Button>
            <Button
              onClick={() => router.push('/auth/activity')}
              variant="outline"
              className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-300 dark:hover:border-purple-600 text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 transition-all transform hover:scale-105"
            >
              <Activity className="h-6 w-6 mb-2" />
              <span className="text-sm">Activity Log</span>
            </Button>
            <Button
              onClick={() => router.push('/auth/analytics')}
              variant="outline"
              className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-300 dark:hover:border-orange-600 text-gray-700 dark:text-gray-200 hover:text-orange-600 dark:hover:text-orange-400 transition-all transform hover:scale-105"
            >
              <BarChart3 className="h-6 w-6 mb-2" />
              <span className="text-sm">Analytics</span>
            </Button>
          </div>
        </div>

        {/* Security Features */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 mb-4 sm:mb-6 transition-colors p-4 sm:p-6 hover:shadow-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Security Features</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <Button
              onClick={() => router.push('/auth/security')}
              variant="outline"
              className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all transform hover:scale-105"
            >
              <Shield className="h-6 w-6 mb-2" />
              <span className="text-sm">SSL Encrypted</span>
            </Button>
            <Button
              onClick={() => router.push('/auth/2fa')}
              variant="outline"
              className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-300 dark:hover:border-green-600 text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 transition-all transform hover:scale-105"
            >
              <Shield className="h-6 w-6 mb-2" />
              <span className="text-sm">2FA Enabled</span>
            </Button>
            <Button
              onClick={() => router.push('/auth/security')}
              variant="outline"
              className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-300 dark:hover:border-purple-600 text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 transition-all transform hover:scale-105"
            >
              <Shield className="h-6 w-6 mb-2" />
              <span className="text-sm">JWT Tokens</span>
            </Button>
            <Button
              onClick={() => router.push('/auth/2fa')}
              variant="outline"
              className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-300 dark:hover:border-orange-600 text-gray-700 dark:text-gray-200 hover:text-orange-600 dark:hover:text-orange-400 transition-all transform hover:scale-105"
            >
              <Globe className="h-6 w-6 mb-2" />
              <span className="text-sm">Mobile Ready</span>
            </Button>
          </div>
        </div>

        {/* Admin Tools */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 mb-4 sm:mb-6 transition-colors p-4 sm:p-6 hover:shadow-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Admin Tools</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            <Button
              onClick={() => router.push('/auth/register')}
              variant="outline"
              className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all transform hover:scale-105"
            >
              <User className="h-6 w-6 mb-2" />
              <span className="text-sm">Register New User</span>
            </Button>
            <Button
              onClick={() => router.push('/auth/profile')}
              variant="outline"
              className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-300 dark:hover:border-green-600 text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 transition-all transform hover:scale-105"
            >
              <User className="h-6 w-6 mb-2" />
              <span className="text-sm">User Profile</span>
            </Button>
            <Button
              onClick={() => router.push('/auth/forgot-password')}
              variant="outline"
              className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-300 dark:hover:border-purple-600 text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 transition-all transform hover:scale-105"
            >
              <Shield className="h-6 w-6 mb-2" />
              <span className="text-sm">Password Reset</span>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Tenants</div>
              <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">{tenants.length}</div>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">All registered companies</p>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Active Tenants</div>
              <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">{activeTenants}</div>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Currently operational</p>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Users</div>
              <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">{totalUsers.toLocaleString()}</div>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Across all tenants</p>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Revenue</div>
              <DollarSign className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">${totalRevenue.toLocaleString()}</div>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Annualized revenue</p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 mb-4 sm:mb-6 transition-colors p-3 sm:p-4 lg:p-5 flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 hover:shadow-xl">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400" />
            <Input
              type="text"
              placeholder="Search tenants by name, domain, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full bg-white/50 dark:bg-gray-700/50 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="w-full sm:w-auto">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="block w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>

        {/* Tenants Table */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-all hover:shadow-xl">
          <div className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Tenant Companies</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Manage and monitor all tenant companies</p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="hidden sm:table-cell px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Plan
                  </th>
                  <th className="hidden md:table-cell px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Users
                  </th>
                  <th className="hidden lg:table-cell px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Revenue
                  </th>
                  <th className="hidden lg:table-cell px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Last Active
                  </th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm divide-y divide-gray-200 dark:divide-gray-700">
                {filteredTenants.map((tenant) => (
                  <tr key={tenant.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div 
                          className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg"
                          style={{ backgroundColor: tenant.primaryColor }}
                        >
                          {tenant.name.charAt(0)}
                        </div>
                        <div className="ml-3 sm:ml-4 min-w-0">
                          <div className="text-sm font-medium text-gray-900 dark:text-white truncate">{tenant.name}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 truncate">{tenant.domain}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(tenant.status)}`}>
                        {getStatusIcon(tenant.status)}
                        <span className="ml-1 capitalize">{tenant.status}</span>
                      </span>
                    </td>
                    <td className="hidden sm:table-cell px-4 lg:px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPlanColor(tenant.plan)}`}>
                        {tenant.plan.charAt(0).toUpperCase() + tenant.plan.slice(1)}
                      </span>
                    </td>
                    <td className="hidden md:table-cell px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {tenant.users.toLocaleString()}
                    </td>
                    <td className="hidden lg:table-cell px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      ${tenant.revenue.toLocaleString()}
                    </td>
                    <td className="hidden lg:table-cell px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {new Date(tenant.lastActive).toLocaleDateString()}
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-1 sm:space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewTenant(tenant)}
                          className="p-1 sm:p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
                          title="View Details"
                        >
                          <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditTenant(tenant)}
                          className="p-1 sm:p-2 hover:bg-green-50 dark:hover:bg-green-900/20 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-all"
                          title="Edit Tenant"
                        >
                          <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteTenant(tenant)}
                          className="p-1 sm:p-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 border-red-300 dark:border-red-600 hover:border-red-400 dark:hover:border-red-500 transition-all"
                          title="Delete Tenant"
                        >
                          <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Empty State */}
        {filteredTenants.length === 0 && (
          <div className="text-center py-8 sm:py-12">
            <Building2 className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No tenants found</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filter criteria.'
                : 'Get started by adding your first tenant company.'
              }
            </p>
            {!searchTerm && filterStatus === 'all' && (
              <div className="mt-6">
                <Button
                  onClick={handleAddTenant}
                  className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add First Tenant
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Add Tenant Modal */}
        {showAddTenant && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg shadow-xl max-w-md w-full border border-gray-200 dark:border-gray-700">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Add New Tenant
                </h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="tenantName" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Company Name
                    </Label>
                    <Input
                      id="tenantName"
                      placeholder="Enter company name"
                      className="mt-1 bg-white/50 dark:bg-gray-700/50 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <Label htmlFor="tenantDomain" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Domain
                    </Label>
                    <Input
                      id="tenantDomain"
                      placeholder="company.etelios.com"
                      className="mt-1 bg-white/50 dark:bg-gray-700/50 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <Button
                    variant="outline"
                    onClick={() => setShowAddTenant(false)}
                    className="text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      // Add tenant logic here
                      setShowAddTenant(false)
                    }}
                    className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Add Tenant
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && selectedTenant && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg shadow-xl max-w-md w-full border border-gray-200 dark:border-gray-700">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Delete Tenant
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
                  Are you sure you want to delete <strong className="text-gray-900 dark:text-white">{selectedTenant.name}</strong>? 
                  This action cannot be undone and will remove all associated data.
                </p>
                <div className="flex justify-end space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowDeleteModal(false)
                      setSelectedTenant(null)
                    }}
                    className="text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={confirmDeleteTenant}
                    className="bg-red-600 dark:bg-red-500 hover:bg-red-700 dark:hover:bg-red-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
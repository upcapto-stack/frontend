'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Users, Settings, Shield, Palette, Globe, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, CheckCircle, AlertTriangle, User, Key, Info, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Shield as ShieldIcon, Key as KeyIcon, Globe as GlobeIcon, RefreshCw as RefreshIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface TenantData {
  currentTenant: {
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    storage: number
    branding: {
      logo: string
      primaryColor: string
      secondaryColor: string
    }
  }
  allTenants: Array<{
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    createdAt: string
  }>
  tenantStats: {
    totalTenants: number
    activeTenants: number
    totalUsers: number
    totalStorage: number
  }
  recentActivities: Array<{
    id: string
    tenant: string
    action: string
    timestamp: string
    status: 'success' | 'warning' | 'error'
  }>
}

export default function TenantDashboard() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchTenantData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: TenantData = {
          currentTenant: {
            id: 'tenant-1',
            name: 'Optical Store A',
            domain: 'storea.etelios.com',
            status: 'active',
            users: 25,
            storage: 2.5,
            branding: {
              logo: '/logo-store-a.png',
              primaryColor: '#3B82F6',
              secondaryColor: '#1E40AF'
            }
          },
          allTenants: [
            { id: 'tenant-1', name: 'Optical Store A', domain: 'storea.etelios.com', status: 'active', users: 25, createdAt: '2024-01-01' },
            { id: 'tenant-2', name: 'Optical Store B', domain: 'storeb.etelios.com', status: 'active', users: 18, createdAt: '2024-01-15' },
            { id: 'tenant-3', name: 'Optical Store C', domain: 'storec.etelios.com', status: 'inactive', users: 12, createdAt: '2024-02-01' }
          ],
          tenantStats: {
            totalTenants: 3,
            activeTenants: 2,
            totalUsers: 55,
            totalStorage: 7.5
          },
          recentActivities: [
            { id: '1', tenant: 'Optical Store A', action: 'User created', timestamp: '2024-01-15 10:30', status: 'success' },
            { id: '2', tenant: 'Optical Store B', action: 'Branding updated', timestamp: '2024-01-15 09:45', status: 'success' },
            { id: '3', tenant: 'Optical Store C', action: 'Tenant suspended', timestamp: '2024-01-15 08:30', status: 'warning' }
          ]
        }
        setTenantData(mockData)
      } catch (error) {
        console.error('Error fetching tenant data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenantData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Multi-Tenant Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage tenants, branding, and multi-company configurations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Users, Settings, Shield, Palette, Globe, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, CheckCircle, AlertTriangle, User, Key, Info, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Shield as ShieldIcon, Key as KeyIcon, Globe as GlobeIcon, RefreshCw as RefreshIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface TenantData {
  currentTenant: {
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    storage: number
    branding: {
      logo: string
      primaryColor: string
      secondaryColor: string
    }
  }
  allTenants: Array<{
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    createdAt: string
  }>
  tenantStats: {
    totalTenants: number
    activeTenants: number
    totalUsers: number
    totalStorage: number
  }
  recentActivities: Array<{
    id: string
    tenant: string
    action: string
    timestamp: string
    status: 'success' | 'warning' | 'error'
  }>
}

export default function TenantDashboard() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchTenantData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: TenantData = {
          currentTenant: {
            id: 'tenant-1',
            name: 'Optical Store A',
            domain: 'storea.etelios.com',
            status: 'active',
            users: 25,
            storage: 2.5,
            branding: {
              logo: '/logo-store-a.png',
              primaryColor: '#3B82F6',
              secondaryColor: '#1E40AF'
            }
          },
          allTenants: [
            { id: 'tenant-1', name: 'Optical Store A', domain: 'storea.etelios.com', status: 'active', users: 25, createdAt: '2024-01-01' },
            { id: 'tenant-2', name: 'Optical Store B', domain: 'storeb.etelios.com', status: 'active', users: 18, createdAt: '2024-01-15' },
            { id: 'tenant-3', name: 'Optical Store C', domain: 'storec.etelios.com', status: 'inactive', users: 12, createdAt: '2024-02-01' }
          ],
          tenantStats: {
            totalTenants: 3,
            activeTenants: 2,
            totalUsers: 55,
            totalStorage: 7.5
          },
          recentActivities: [
            { id: '1', tenant: 'Optical Store A', action: 'User created', timestamp: '2024-01-15 10:30', status: 'success' },
            { id: '2', tenant: 'Optical Store B', action: 'Branding updated', timestamp: '2024-01-15 09:45', status: 'success' },
            { id: '3', tenant: 'Optical Store C', action: 'Tenant suspended', timestamp: '2024-01-15 08:30', status: 'warning' }
          ]
        }
        setTenantData(mockData)
      } catch (error) {
        console.error('Error fetching tenant data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (loading) {
    
  const handleDownloadclassNamew4h4mr2ExportData = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export Data clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export Data functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenantData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Multi-Tenant Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage tenants, branding, and multi-company configurations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" onClick={handleDownloadclassNamew4h4mr2ExportData}>
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Add New Tenant
              </Button>
            </div>
          </div>
        </div>
        {/* Current Tenant Info */}
        <Card className="mb-8 bg-gradient-to-r from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-900/20 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle className="text-xl font-bold text-white">Current Tenant</CardTitle>
            <CardDescription className="text-gray-200">Active tenant configuration and branding</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{tenantData.currentTenant.name}</h3>
                  <p className="text-gray-200 text-lg">{tenantData.currentTenant.domain}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <Badge 
                      variant={tenantData.currentTenant.status === 'active' ? 'default' : 'secondary'}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    >
                      {tenantData.currentTenant.status}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Users className="w-4 h-4" />
                      <span>{tenantData.currentTenant.users} users</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Shield className="w-4 h-4" />
                      <span>{tenantData.currentTenant.storage}GB storage</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Branding
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Tenants</CardTitle>
              <Building2 className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{tenantData.tenantStats.totalTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                Multi-company setup
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Active Tenants</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{tenantData.tenantStats.activeTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                {((tenantData.tenantStats.activeTenants / tenantData.tenantStats.totalTenants) * 100).toFixed(1)}% active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Users</CardTitle>
              <Users className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{tenantData.tenantStats.totalUsers}</div>
              <p className="text-xs text-gray-200 mt-1">
                Across all tenants
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Storage</CardTitle>
              <Shield className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{tenantData.tenantStats.totalStorage}GB</div>
              <p className="text-xs text-gray-200 mt-1">
                Data storage used
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* All Tenants */}
          <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-xl font-bold text-white">All Tenants</CardTitle>
              <CardDescription className="text-gray-200">Complete list of all tenants in the system</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.allTenants.map((tenant) => (
                  <div key={tenant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-lg transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-white">{tenant.name}</p>
                        <p className="text-sm text-gray-200">{tenant.domain}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Created: {tenant.createdAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          tenant.status === 'active' ? 'default' : 
                          tenant.status === 'inactive' ? 'secondary' : 'destructive'
                        }
                        className={`${
                          tenant.status === 'active' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                          tenant.status === 'inactive' ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white' : 
                          'bg-gradient-to-r from-red-500 to-red-600 text-white'
                        } shadow-md`}
                      >
                        {tenant.status}
                      </Badge>
                      <span className="text-sm text-gray-200 font-medium">{tenant.users} users</span>
                      <Button 
                        variant="outline" 
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                        size="sm"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-xl font-bold text-white">Recent Tenant Activities</CardTitle>
              <CardDescription className="text-gray-200">Latest multi-tenant system events</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full shadow-md ${
                        activity.status === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        activity.status === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' : 
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}></div>
                      <div>
                        <p className="font-bold text-sm text-white">{activity.tenant}</p>
                        <p className="text-xs text-gray-200">{activity.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Multi-Tenant Features */}
        <Card className="mb-8 bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
            <CardTitle className="text-xl font-bold text-white">Multi-Tenant Features</CardTitle>
            <CardDescription className="text-gray-200">Advanced multi-tenant system capabilities</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <h4 className="font-bold text-white flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-blue-400" />
                  Data Isolation
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Complete tenant separation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Secure data boundaries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Role-based access per tenant</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-700">
                <h4 className="font-bold text-white flex items-center">
                  <Palette className="w-6 h-6 mr-3 text-purple-400" />
                  White-Label Branding
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom logos and themes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Brand color customization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom domain support</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700">
                <h4 className="font-bold text-white flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-green-400" />
                  Scalability
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Unlimited tenant support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Auto-scaling infrastructure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Performance optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-white to-cyan-50/30 dark:from-gray-800 dark:to-cyan-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20">
            <CardTitle className="text-xl font-bold text-white">Tenant Management Tools</CardTitle>
            <CardDescription className="text-gray-200">Multi-tenant administration and configuration</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700"
              >
                <Plus className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-medium text-blue-700 dark:text-blue-300">New Tenant</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 shadow-md hover:shadow-lg border-purple-200 dark:border-purple-700"
              >
                <Building2 className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-medium text-purple-700 dark:text-purple-300">Manage Tenants</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 hover:from-pink-100 hover:to-pink-200 dark:hover:from-pink-800/30 dark:hover:to-pink-700/30 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-200 shadow-md hover:shadow-lg border-pink-200 dark:border-pink-700"
              >
                <Palette className="w-8 h-8 mb-2 text-pink-600" />
                <span className="font-medium text-pink-700 dark:text-pink-300">Branding</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700"
              >
                <Settings className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-medium text-green-700 dark:text-green-300">Configuration</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
              'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Users, Settings, Shield, Palette, Globe, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, CheckCircle, AlertTriangle, User, Key, Info, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Shield as ShieldIcon, Key as KeyIcon, Globe as GlobeIcon, RefreshCw as RefreshIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface TenantData {
  currentTenant: {
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    storage: number
    branding: {
      logo: string
      primaryColor: string
      secondaryColor: string
    }
  }
  allTenants: Array<{
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    createdAt: string
  }>
  tenantStats: {
    totalTenants: number
    activeTenants: number
    totalUsers: number
    totalStorage: number
  }
  recentActivities: Array<{
    id: string
    tenant: string
    action: string
    timestamp: string
    status: 'success' | 'warning' | 'error'
  }>
}

export default function TenantDashboard() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchTenantData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: TenantData = {
          currentTenant: {
            id: 'tenant-1',
            name: 'Optical Store A',
            domain: 'storea.etelios.com',
            status: 'active',
            users: 25,
            storage: 2.5,
            branding: {
              logo: '/logo-store-a.png',
              primaryColor: '#3B82F6',
              secondaryColor: '#1E40AF'
            }
          },
          allTenants: [
            { id: 'tenant-1', name: 'Optical Store A', domain: 'storea.etelios.com', status: 'active', users: 25, createdAt: '2024-01-01' },
            { id: 'tenant-2', name: 'Optical Store B', domain: 'storeb.etelios.com', status: 'active', users: 18, createdAt: '2024-01-15' },
            { id: 'tenant-3', name: 'Optical Store C', domain: 'storec.etelios.com', status: 'inactive', users: 12, createdAt: '2024-02-01' }
          ],
          tenantStats: {
            totalTenants: 3,
            activeTenants: 2,
            totalUsers: 55,
            totalStorage: 7.5
          },
          recentActivities: [
            { id: '1', tenant: 'Optical Store A', action: 'User created', timestamp: '2024-01-15 10:30', status: 'success' },
            { id: '2', tenant: 'Optical Store B', action: 'Branding updated', timestamp: '2024-01-15 09:45', status: 'success' },
            { id: '3', tenant: 'Optical Store C', action: 'Tenant suspended', timestamp: '2024-01-15 08:30', status: 'warning' }
          ]
        }
        setTenantData(mockData)
      } catch (error) {
        console.error('Error fetching tenant data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (loading) {
    
  const handlePlusclassNamew4h4mr2AddNewTenant = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                Add New Tenant clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                Add New Tenant functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenantData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Multi-Tenant Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage tenants, branding, and multi-company configurations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl" onClick={handlePlusclassNamew4h4mr2AddNewTenant}>
                <Plus className="w-4 h-4 mr-2" />
                Add New Tenant
              </Button>
            </div>
          </div>
        </div>
        {/* Current Tenant Info */}
        <Card className="mb-8 bg-gradient-to-r from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-900/20 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle className="text-xl font-bold text-white">Current Tenant</CardTitle>
            <CardDescription className="text-gray-200">Active tenant configuration and branding</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{tenantData.currentTenant.name}</h3>
                  <p className="text-gray-200 text-lg">{tenantData.currentTenant.domain}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <Badge 
                      variant={tenantData.currentTenant.status === 'active' ? 'default' : 'secondary'}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    >
                      {tenantData.currentTenant.status}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Users className="w-4 h-4" />
                      <span>{tenantData.currentTenant.users} users</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Shield className="w-4 h-4" />
                      <span>{tenantData.currentTenant.storage}GB storage</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Branding
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Tenants</CardTitle>
              <Building2 className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{tenantData.tenantStats.totalTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                Multi-company setup
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Active Tenants</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{tenantData.tenantStats.activeTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                {((tenantData.tenantStats.activeTenants / tenantData.tenantStats.totalTenants) * 100).toFixed(1)}% active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Users</CardTitle>
              <Users className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{tenantData.tenantStats.totalUsers}</div>
              <p className="text-xs text-gray-200 mt-1">
                Across all tenants
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Storage</CardTitle>
              <Shield className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{tenantData.tenantStats.totalStorage}GB</div>
              <p className="text-xs text-gray-200 mt-1">
                Data storage used
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* All Tenants */}
          <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-xl font-bold text-white">All Tenants</CardTitle>
              <CardDescription className="text-gray-200">Complete list of all tenants in the system</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.allTenants.map((tenant) => (
                  <div key={tenant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-lg transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-white">{tenant.name}</p>
                        <p className="text-sm text-gray-200">{tenant.domain}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Created: {tenant.createdAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          tenant.status === 'active' ? 'default' : 
                          tenant.status === 'inactive' ? 'secondary' : 'destructive'
                        }
                        className={`${
                          tenant.status === 'active' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                          tenant.status === 'inactive' ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white' : 
                          'bg-gradient-to-r from-red-500 to-red-600 text-white'
                        } shadow-md`}
                      >
                        {tenant.status}
                      </Badge>
                      <span className="text-sm text-gray-200 font-medium">{tenant.users} users</span>
                      <Button 
                        variant="outline" 
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                        size="sm"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-xl font-bold text-white">Recent Tenant Activities</CardTitle>
              <CardDescription className="text-gray-200">Latest multi-tenant system events</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full shadow-md ${
                        activity.status === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        activity.status === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' : 
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}></div>
                      <div>
                        <p className="font-bold text-sm text-white">{activity.tenant}</p>
                        <p className="text-xs text-gray-200">{activity.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Multi-Tenant Features */}
        <Card className="mb-8 bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
            <CardTitle className="text-xl font-bold text-white">Multi-Tenant Features</CardTitle>
            <CardDescription className="text-gray-200">Advanced multi-tenant system capabilities</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <h4 className="font-bold text-white flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-blue-400" />
                  Data Isolation
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Complete tenant separation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Secure data boundaries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Role-based access per tenant</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-700">
                <h4 className="font-bold text-white flex items-center">
                  <Palette className="w-6 h-6 mr-3 text-purple-400" />
                  White-Label Branding
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom logos and themes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Brand color customization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom domain support</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700">
                <h4 className="font-bold text-white flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-green-400" />
                  Scalability
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Unlimited tenant support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Auto-scaling infrastructure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Performance optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-white to-cyan-50/30 dark:from-gray-800 dark:to-cyan-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20">
            <CardTitle className="text-xl font-bold text-white">Tenant Management Tools</CardTitle>
            <CardDescription className="text-gray-200">Multi-tenant administration and configuration</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700"
              >
                <Plus className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-medium text-blue-700 dark:text-blue-300">New Tenant</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 shadow-md hover:shadow-lg border-purple-200 dark:border-purple-700"
              >
                <Building2 className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-medium text-purple-700 dark:text-purple-300">Manage Tenants</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 hover:from-pink-100 hover:to-pink-200 dark:hover:from-pink-800/30 dark:hover:to-pink-700/30 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-200 shadow-md hover:shadow-lg border-pink-200 dark:border-pink-700"
              >
                <Palette className="w-8 h-8 mb-2 text-pink-600" />
                <span className="font-medium text-pink-700 dark:text-pink-300">Branding</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700"
              >
                <Settings className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-medium text-green-700 dark:text-green-300">Configuration</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
            </div>
          </div>
        </div>
        {/* Current Tenant Info */}
        <Card className="mb-8 bg-gradient-to-r from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-900/20 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle className="text-xl font-bold text-white">Current Tenant</CardTitle>
            <CardDescription className="text-gray-200">Active tenant configuration and branding</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{tenantData.currentTenant.name}</h3>
                  <p className="text-gray-200 text-lg">{tenantData.currentTenant.domain}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <Badge 
                      variant={tenantData.currentTenant.status === 'active' ? 'default' : 'secondary'}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    >
                      {tenantData.currentTenant.status}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Users className="w-4 h-4" />
                      <span>{tenantData.currentTenant.users} users</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Shield className="w-4 h-4" />
                      <span>{tenantData.currentTenant.storage}GB storage</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Users, Settings, Shield, Palette, Globe, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, CheckCircle, AlertTriangle, User, Key, Info, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Shield as ShieldIcon, Key as KeyIcon, Globe as GlobeIcon, RefreshCw as RefreshIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface TenantData {
  currentTenant: {
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    storage: number
    branding: {
      logo: string
      primaryColor: string
      secondaryColor: string
    }
  }
  allTenants: Array<{
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    createdAt: string
  }>
  tenantStats: {
    totalTenants: number
    activeTenants: number
    totalUsers: number
    totalStorage: number
  }
  recentActivities: Array<{
    id: string
    tenant: string
    action: string
    timestamp: string
    status: 'success' | 'warning' | 'error'
  }>
}

export default function TenantDashboard() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchTenantData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: TenantData = {
          currentTenant: {
            id: 'tenant-1',
            name: 'Optical Store A',
            domain: 'storea.etelios.com',
            status: 'active',
            users: 25,
            storage: 2.5,
            branding: {
              logo: '/logo-store-a.png',
              primaryColor: '#3B82F6',
              secondaryColor: '#1E40AF'
            }
          },
          allTenants: [
            { id: 'tenant-1', name: 'Optical Store A', domain: 'storea.etelios.com', status: 'active', users: 25, createdAt: '2024-01-01' },
            { id: 'tenant-2', name: 'Optical Store B', domain: 'storeb.etelios.com', status: 'active', users: 18, createdAt: '2024-01-15' },
            { id: 'tenant-3', name: 'Optical Store C', domain: 'storec.etelios.com', status: 'inactive', users: 12, createdAt: '2024-02-01' }
          ],
          tenantStats: {
            totalTenants: 3,
            activeTenants: 2,
            totalUsers: 55,
            totalStorage: 7.5
          },
          recentActivities: [
            { id: '1', tenant: 'Optical Store A', action: 'User created', timestamp: '2024-01-15 10:30', status: 'success' },
            { id: '2', tenant: 'Optical Store B', action: 'Branding updated', timestamp: '2024-01-15 09:45', status: 'success' },
            { id: '3', tenant: 'Optical Store C', action: 'Tenant suspended', timestamp: '2024-01-15 08:30', status: 'warning' }
          ]
        }
        setTenantData(mockData)
      } catch (error) {
        console.error('Error fetching tenant data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (loading) {
    
  const handleSettingsclassNamew4h4mr2Settings = () => {
    console.log('<Settings className="w-4 h-4 mr-2" />
                  Settings clicked');
    // TODO: Implement <Settings className="w-4 h-4 mr-2" />
                  Settings functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenantData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Multi-Tenant Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage tenants, branding, and multi-company configurations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Add New Tenant
              </Button>
            </div>
          </div>
        </div>
        {/* Current Tenant Info */}
        <Card className="mb-8 bg-gradient-to-r from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-900/20 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle className="text-xl font-bold text-white">Current Tenant</CardTitle>
            <CardDescription className="text-gray-200">Active tenant configuration and branding</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{tenantData.currentTenant.name}</h3>
                  <p className="text-gray-200 text-lg">{tenantData.currentTenant.domain}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <Badge 
                      variant={tenantData.currentTenant.status === 'active' ? 'default' : 'secondary'}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    >
                      {tenantData.currentTenant.status}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Users className="w-4 h-4" />
                      <span>{tenantData.currentTenant.users} users</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Shield className="w-4 h-4" />
                      <span>{tenantData.currentTenant.storage}GB storage</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Buttonvariant="outline" 
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                  size="sm" onClick={handleSettingsclassNamew4h4mr2Settings}>
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Branding
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Tenants</CardTitle>
              <Building2 className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{tenantData.tenantStats.totalTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                Multi-company setup
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Active Tenants</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{tenantData.tenantStats.activeTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                {((tenantData.tenantStats.activeTenants / tenantData.tenantStats.totalTenants) * 100).toFixed(1)}% active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Users</CardTitle>
              <Users className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{tenantData.tenantStats.totalUsers}</div>
              <p className="text-xs text-gray-200 mt-1">
                Across all tenants
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Storage</CardTitle>
              <Shield className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{tenantData.tenantStats.totalStorage}GB</div>
              <p className="text-xs text-gray-200 mt-1">
                Data storage used
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* All Tenants */}
          <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-xl font-bold text-white">All Tenants</CardTitle>
              <CardDescription className="text-gray-200">Complete list of all tenants in the system</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.allTenants.map((tenant) => (
                  <div key={tenant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-lg transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-white">{tenant.name}</p>
                        <p className="text-sm text-gray-200">{tenant.domain}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Created: {tenant.createdAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          tenant.status === 'active' ? 'default' : 
                          tenant.status === 'inactive' ? 'secondary' : 'destructive'
                        }
                        className={`${
                          tenant.status === 'active' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                          tenant.status === 'inactive' ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white' : 
                          'bg-gradient-to-r from-red-500 to-red-600 text-white'
                        } shadow-md`}
                      >
                        {tenant.status}
                      </Badge>
                      <span className="text-sm text-gray-200 font-medium">{tenant.users} users</span>
                      <Button 
                        variant="outline" 
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                        size="sm"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-xl font-bold text-white">Recent Tenant Activities</CardTitle>
              <CardDescription className="text-gray-200">Latest multi-tenant system events</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full shadow-md ${
                        activity.status === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        activity.status === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' : 
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}></div>
                      <div>
                        <p className="font-bold text-sm text-white">{activity.tenant}</p>
                        <p className="text-xs text-gray-200">{activity.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Multi-Tenant Features */}
        <Card className="mb-8 bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
            <CardTitle className="text-xl font-bold text-white">Multi-Tenant Features</CardTitle>
            <CardDescription className="text-gray-200">Advanced multi-tenant system capabilities</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <h4 className="font-bold text-white flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-blue-400" />
                  Data Isolation
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Complete tenant separation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Secure data boundaries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Role-based access per tenant</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-700">
                <h4 className="font-bold text-white flex items-center">
                  <Palette className="w-6 h-6 mr-3 text-purple-400" />
                  White-Label Branding
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom logos and themes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Brand color customization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom domain support</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700">
                <h4 className="font-bold text-white flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-green-400" />
                  Scalability
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Unlimited tenant support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Auto-scaling infrastructure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Performance optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-white to-cyan-50/30 dark:from-gray-800 dark:to-cyan-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20">
            <CardTitle className="text-xl font-bold text-white">Tenant Management Tools</CardTitle>
            <CardDescription className="text-gray-200">Multi-tenant administration and configuration</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700"
              >
                <Plus className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-medium text-blue-700 dark:text-blue-300">New Tenant</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 shadow-md hover:shadow-lg border-purple-200 dark:border-purple-700"
              >
                <Building2 className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-medium text-purple-700 dark:text-purple-300">Manage Tenants</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 hover:from-pink-100 hover:to-pink-200 dark:hover:from-pink-800/30 dark:hover:to-pink-700/30 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-200 shadow-md hover:shadow-lg border-pink-200 dark:border-pink-700"
              >
                <Palette className="w-8 h-8 mb-2 text-pink-600" />
                <span className="font-medium text-pink-700 dark:text-pink-300">Branding</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700"
              >
                <Settings className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-medium text-green-700 dark:text-green-300">Configuration</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
                'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Users, Settings, Shield, Palette, Globe, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, CheckCircle, AlertTriangle, User, Key, Info, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Shield as ShieldIcon, Key as KeyIcon, Globe as GlobeIcon, RefreshCw as RefreshIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface TenantData {
  currentTenant: {
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    storage: number
    branding: {
      logo: string
      primaryColor: string
      secondaryColor: string
    }
  }
  allTenants: Array<{
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    createdAt: string
  }>
  tenantStats: {
    totalTenants: number
    activeTenants: number
    totalUsers: number
    totalStorage: number
  }
  recentActivities: Array<{
    id: string
    tenant: string
    action: string
    timestamp: string
    status: 'success' | 'warning' | 'error'
  }>
}

export default function TenantDashboard() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchTenantData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: TenantData = {
          currentTenant: {
            id: 'tenant-1',
            name: 'Optical Store A',
            domain: 'storea.etelios.com',
            status: 'active',
            users: 25,
            storage: 2.5,
            branding: {
              logo: '/logo-store-a.png',
              primaryColor: '#3B82F6',
              secondaryColor: '#1E40AF'
            }
          },
          allTenants: [
            { id: 'tenant-1', name: 'Optical Store A', domain: 'storea.etelios.com', status: 'active', users: 25, createdAt: '2024-01-01' },
            { id: 'tenant-2', name: 'Optical Store B', domain: 'storeb.etelios.com', status: 'active', users: 18, createdAt: '2024-01-15' },
            { id: 'tenant-3', name: 'Optical Store C', domain: 'storec.etelios.com', status: 'inactive', users: 12, createdAt: '2024-02-01' }
          ],
          tenantStats: {
            totalTenants: 3,
            activeTenants: 2,
            totalUsers: 55,
            totalStorage: 7.5
          },
          recentActivities: [
            { id: '1', tenant: 'Optical Store A', action: 'User created', timestamp: '2024-01-15 10:30', status: 'success' },
            { id: '2', tenant: 'Optical Store B', action: 'Branding updated', timestamp: '2024-01-15 09:45', status: 'success' },
            { id: '3', tenant: 'Optical Store C', action: 'Tenant suspended', timestamp: '2024-01-15 08:30', status: 'warning' }
          ]
        }
        setTenantData(mockData)
      } catch (error) {
        console.error('Error fetching tenant data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (loading) {
    
  const handlePaletteclassNamew4h4mr2Branding = () => {
    console.log('<Palette className="w-4 h-4 mr-2" />
                  Branding clicked');
    // TODO: Implement <Palette className="w-4 h-4 mr-2" />
                  Branding functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenantData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Multi-Tenant Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage tenants, branding, and multi-company configurations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Add New Tenant
              </Button>
            </div>
          </div>
        </div>
        {/* Current Tenant Info */}
        <Card className="mb-8 bg-gradient-to-r from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-900/20 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle className="text-xl font-bold text-white">Current Tenant</CardTitle>
            <CardDescription className="text-gray-200">Active tenant configuration and branding</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{tenantData.currentTenant.name}</h3>
                  <p className="text-gray-200 text-lg">{tenantData.currentTenant.domain}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <Badge 
                      variant={tenantData.currentTenant.status === 'active' ? 'default' : 'secondary'}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    >
                      {tenantData.currentTenant.status}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Users className="w-4 h-4" />
                      <span>{tenantData.currentTenant.users} users</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Shield className="w-4 h-4" />
                      <span>{tenantData.currentTenant.storage}GB storage</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Buttonvariant="outline" 
                  className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200 shadow-md" 
                  size="sm" onClick={handlePaletteclassNamew4h4mr2Branding}>
                  <Palette className="w-4 h-4 mr-2" />
                  Branding
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Tenants</CardTitle>
              <Building2 className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{tenantData.tenantStats.totalTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                Multi-company setup
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Active Tenants</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{tenantData.tenantStats.activeTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                {((tenantData.tenantStats.activeTenants / tenantData.tenantStats.totalTenants) * 100).toFixed(1)}% active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Users</CardTitle>
              <Users className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{tenantData.tenantStats.totalUsers}</div>
              <p className="text-xs text-gray-200 mt-1">
                Across all tenants
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Storage</CardTitle>
              <Shield className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{tenantData.tenantStats.totalStorage}GB</div>
              <p className="text-xs text-gray-200 mt-1">
                Data storage used
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* All Tenants */}
          <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-xl font-bold text-white">All Tenants</CardTitle>
              <CardDescription className="text-gray-200">Complete list of all tenants in the system</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.allTenants.map((tenant) => (
                  <div key={tenant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-lg transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-white">{tenant.name}</p>
                        <p className="text-sm text-gray-200">{tenant.domain}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Created: {tenant.createdAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          tenant.status === 'active' ? 'default' : 
                          tenant.status === 'inactive' ? 'secondary' : 'destructive'
                        }
                        className={`${
                          tenant.status === 'active' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                          tenant.status === 'inactive' ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white' : 
                          'bg-gradient-to-r from-red-500 to-red-600 text-white'
                        } shadow-md`}
                      >
                        {tenant.status}
                      </Badge>
                      <span className="text-sm text-gray-200 font-medium">{tenant.users} users</span>
                      <Button 
                        variant="outline" 
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                        size="sm"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-xl font-bold text-white">Recent Tenant Activities</CardTitle>
              <CardDescription className="text-gray-200">Latest multi-tenant system events</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full shadow-md ${
                        activity.status === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        activity.status === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' : 
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}></div>
                      <div>
                        <p className="font-bold text-sm text-white">{activity.tenant}</p>
                        <p className="text-xs text-gray-200">{activity.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Multi-Tenant Features */}
        <Card className="mb-8 bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
            <CardTitle className="text-xl font-bold text-white">Multi-Tenant Features</CardTitle>
            <CardDescription className="text-gray-200">Advanced multi-tenant system capabilities</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <h4 className="font-bold text-white flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-blue-400" />
                  Data Isolation
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Complete tenant separation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Secure data boundaries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Role-based access per tenant</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-700">
                <h4 className="font-bold text-white flex items-center">
                  <Palette className="w-6 h-6 mr-3 text-purple-400" />
                  White-Label Branding
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom logos and themes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Brand color customization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom domain support</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700">
                <h4 className="font-bold text-white flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-green-400" />
                  Scalability
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Unlimited tenant support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Auto-scaling infrastructure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Performance optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-white to-cyan-50/30 dark:from-gray-800 dark:to-cyan-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20">
            <CardTitle className="text-xl font-bold text-white">Tenant Management Tools</CardTitle>
            <CardDescription className="text-gray-200">Multi-tenant administration and configuration</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700"
              >
                <Plus className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-medium text-blue-700 dark:text-blue-300">New Tenant</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 shadow-md hover:shadow-lg border-purple-200 dark:border-purple-700"
              >
                <Building2 className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-medium text-purple-700 dark:text-purple-300">Manage Tenants</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 hover:from-pink-100 hover:to-pink-200 dark:hover:from-pink-800/30 dark:hover:to-pink-700/30 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-200 shadow-md hover:shadow-lg border-pink-200 dark:border-pink-700"
              >
                <Palette className="w-8 h-8 mb-2 text-pink-600" />
                <span className="font-medium text-pink-700 dark:text-pink-300">Branding</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700"
              >
                <Settings className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-medium text-green-700 dark:text-green-300">Configuration</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Tenants</CardTitle>
              <Building2 className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{tenantData.tenantStats.totalTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                Multi-company setup
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Active Tenants</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{tenantData.tenantStats.activeTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                {((tenantData.tenantStats.activeTenants / tenantData.tenantStats.totalTenants) * 100).toFixed(1)}% active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Users</CardTitle>
              <Users className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{tenantData.tenantStats.totalUsers}</div>
              <p className="text-xs text-gray-200 mt-1">
                Across all tenants
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Storage</CardTitle>
              <Shield className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{tenantData.tenantStats.totalStorage}GB</div>
              <p className="text-xs text-gray-200 mt-1">
                Data storage used
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* All Tenants */}
          <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-xl font-bold text-white">All Tenants</CardTitle>
              <CardDescription className="text-gray-200">Complete list of all tenants in the system</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.allTenants.map((tenant) => (
                  <div key={tenant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-lg transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-white">{tenant.name}</p>
                        <p className="text-sm text-gray-200">{tenant.domain}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Created: {tenant.createdAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          tenant.status === 'active' ? 'default' : 
                          tenant.status === 'inactive' ? 'secondary' : 'destructive'
                        }
                        className={`${
                          tenant.status === 'active' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                          tenant.status === 'inactive' ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white' : 
                          'bg-gradient-to-r from-red-500 to-red-600 text-white'
                        } shadow-md`}
                      >
                        {tenant.status}
                      </Badge>
                      <span className="text-sm text-gray-200 font-medium">{tenant.users} users</span>
                      'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Users, Settings, Shield, Palette, Globe, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, CheckCircle, AlertTriangle, User, Key, Info, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Shield as ShieldIcon, Key as KeyIcon, Globe as GlobeIcon, RefreshCw as RefreshIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface TenantData {
  currentTenant: {
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    storage: number
    branding: {
      logo: string
      primaryColor: string
      secondaryColor: string
    }
  }
  allTenants: Array<{
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    createdAt: string
  }>
  tenantStats: {
    totalTenants: number
    activeTenants: number
    totalUsers: number
    totalStorage: number
  }
  recentActivities: Array<{
    id: string
    tenant: string
    action: string
    timestamp: string
    status: 'success' | 'warning' | 'error'
  }>
}

export default function TenantDashboard() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchTenantData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: TenantData = {
          currentTenant: {
            id: 'tenant-1',
            name: 'Optical Store A',
            domain: 'storea.etelios.com',
            status: 'active',
            users: 25,
            storage: 2.5,
            branding: {
              logo: '/logo-store-a.png',
              primaryColor: '#3B82F6',
              secondaryColor: '#1E40AF'
            }
          },
          allTenants: [
            { id: 'tenant-1', name: 'Optical Store A', domain: 'storea.etelios.com', status: 'active', users: 25, createdAt: '2024-01-01' },
            { id: 'tenant-2', name: 'Optical Store B', domain: 'storeb.etelios.com', status: 'active', users: 18, createdAt: '2024-01-15' },
            { id: 'tenant-3', name: 'Optical Store C', domain: 'storec.etelios.com', status: 'inactive', users: 12, createdAt: '2024-02-01' }
          ],
          tenantStats: {
            totalTenants: 3,
            activeTenants: 2,
            totalUsers: 55,
            totalStorage: 7.5
          },
          recentActivities: [
            { id: '1', tenant: 'Optical Store A', action: 'User created', timestamp: '2024-01-15 10:30', status: 'success' },
            { id: '2', tenant: 'Optical Store B', action: 'Branding updated', timestamp: '2024-01-15 09:45', status: 'success' },
            { id: '3', tenant: 'Optical Store C', action: 'Tenant suspended', timestamp: '2024-01-15 08:30', status: 'warning' }
          ]
        }
        setTenantData(mockData)
      } catch (error) {
        console.error('Error fetching tenant data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (loading) {
    
  const handleEyeclassNamew4h4 = () => {
    console.log('<Eye className="w-4 h-4" /> clicked');
    // TODO: Implement <Eye className="w-4 h-4" /> functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenantData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Multi-Tenant Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage tenants, branding, and multi-company configurations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Add New Tenant
              </Button>
            </div>
          </div>
        </div>
        {/* Current Tenant Info */}
        <Card className="mb-8 bg-gradient-to-r from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-900/20 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle className="text-xl font-bold text-white">Current Tenant</CardTitle>
            <CardDescription className="text-gray-200">Active tenant configuration and branding</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{tenantData.currentTenant.name}</h3>
                  <p className="text-gray-200 text-lg">{tenantData.currentTenant.domain}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <Badge 
                      variant={tenantData.currentTenant.status === 'active' ? 'default' : 'secondary'}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    >
                      {tenantData.currentTenant.status}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Users className="w-4 h-4" />
                      <span>{tenantData.currentTenant.users} users</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Shield className="w-4 h-4" />
                      <span>{tenantData.currentTenant.storage}GB storage</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Branding
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Tenants</CardTitle>
              <Building2 className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{tenantData.tenantStats.totalTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                Multi-company setup
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Active Tenants</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{tenantData.tenantStats.activeTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                {((tenantData.tenantStats.activeTenants / tenantData.tenantStats.totalTenants) * 100).toFixed(1)}% active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Users</CardTitle>
              <Users className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{tenantData.tenantStats.totalUsers}</div>
              <p className="text-xs text-gray-200 mt-1">
                Across all tenants
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Storage</CardTitle>
              <Shield className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{tenantData.tenantStats.totalStorage}GB</div>
              <p className="text-xs text-gray-200 mt-1">
                Data storage used
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* All Tenants */}
          <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-xl font-bold text-white">All Tenants</CardTitle>
              <CardDescription className="text-gray-200">Complete list of all tenants in the system</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.allTenants.map((tenant) => (
                  <div key={tenant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-lg transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-white">{tenant.name}</p>
                        <p className="text-sm text-gray-200">{tenant.domain}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Created: {tenant.createdAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          tenant.status === 'active' ? 'default' : 
                          tenant.status === 'inactive' ? 'secondary' : 'destructive'
                        }
                        className={`${
                          tenant.status === 'active' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                          tenant.status === 'inactive' ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white' : 
                          'bg-gradient-to-r from-red-500 to-red-600 text-white'
                        } shadow-md`}
                      >
                        {tenant.status}
                      </Badge>
                      <span className="text-sm text-gray-200 font-medium">{tenant.users} users</span>
                      <Buttonvariant="outline" 
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                        size="sm" onClick={handleEyeclassNamew4h4}>
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-xl font-bold text-white">Recent Tenant Activities</CardTitle>
              <CardDescription className="text-gray-200">Latest multi-tenant system events</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full shadow-md ${
                        activity.status === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        activity.status === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' : 
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}></div>
                      <div>
                        <p className="font-bold text-sm text-white">{activity.tenant}</p>
                        <p className="text-xs text-gray-200">{activity.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Multi-Tenant Features */}
        <Card className="mb-8 bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
            <CardTitle className="text-xl font-bold text-white">Multi-Tenant Features</CardTitle>
            <CardDescription className="text-gray-200">Advanced multi-tenant system capabilities</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <h4 className="font-bold text-white flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-blue-400" />
                  Data Isolation
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Complete tenant separation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Secure data boundaries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Role-based access per tenant</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-700">
                <h4 className="font-bold text-white flex items-center">
                  <Palette className="w-6 h-6 mr-3 text-purple-400" />
                  White-Label Branding
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom logos and themes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Brand color customization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom domain support</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700">
                <h4 className="font-bold text-white flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-green-400" />
                  Scalability
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Unlimited tenant support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Auto-scaling infrastructure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Performance optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-white to-cyan-50/30 dark:from-gray-800 dark:to-cyan-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20">
            <CardTitle className="text-xl font-bold text-white">Tenant Management Tools</CardTitle>
            <CardDescription className="text-gray-200">Multi-tenant administration and configuration</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700"
              >
                <Plus className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-medium text-blue-700 dark:text-blue-300">New Tenant</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 shadow-md hover:shadow-lg border-purple-200 dark:border-purple-700"
              >
                <Building2 className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-medium text-purple-700 dark:text-purple-300">Manage Tenants</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 hover:from-pink-100 hover:to-pink-200 dark:hover:from-pink-800/30 dark:hover:to-pink-700/30 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-200 shadow-md hover:shadow-lg border-pink-200 dark:border-pink-700"
              >
                <Palette className="w-8 h-8 mb-2 text-pink-600" />
                <span className="font-medium text-pink-700 dark:text-pink-300">Branding</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700"
              >
                <Settings className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-medium text-green-700 dark:text-green-300">Configuration</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-xl font-bold text-white">Recent Tenant Activities</CardTitle>
              <CardDescription className="text-gray-200">Latest multi-tenant system events</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full shadow-md ${
                        activity.status === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        activity.status === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' : 
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}></div>
                      <div>
                        <p className="font-bold text-sm text-white">{activity.tenant}</p>
                        <p className="text-xs text-gray-200">{activity.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Multi-Tenant Features */}
        <Card className="mb-8 bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
            <CardTitle className="text-xl font-bold text-white">Multi-Tenant Features</CardTitle>
            <CardDescription className="text-gray-200">Advanced multi-tenant system capabilities</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <h4 className="font-bold text-white flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-blue-400" />
                  Data Isolation
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Complete tenant separation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Secure data boundaries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Role-based access per tenant</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-700">
                <h4 className="font-bold text-white flex items-center">
                  <Palette className="w-6 h-6 mr-3 text-purple-400" />
                  White-Label Branding
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom logos and themes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Brand color customization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom domain support</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700">
                <h4 className="font-bold text-white flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-green-400" />
                  Scalability
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Unlimited tenant support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Auto-scaling infrastructure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Performance optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-white to-cyan-50/30 dark:from-gray-800 dark:to-cyan-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20">
            <CardTitle className="text-xl font-bold text-white">Tenant Management Tools</CardTitle>
            <CardDescription className="text-gray-200">Multi-tenant administration and configuration</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Users, Settings, Shield, Palette, Globe, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, CheckCircle, AlertTriangle, User, Key, Info, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Shield as ShieldIcon, Key as KeyIcon, Globe as GlobeIcon, RefreshCw as RefreshIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface TenantData {
  currentTenant: {
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    storage: number
    branding: {
      logo: string
      primaryColor: string
      secondaryColor: string
    }
  }
  allTenants: Array<{
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    createdAt: string
  }>
  tenantStats: {
    totalTenants: number
    activeTenants: number
    totalUsers: number
    totalStorage: number
  }
  recentActivities: Array<{
    id: string
    tenant: string
    action: string
    timestamp: string
    status: 'success' | 'warning' | 'error'
  }>
}

export default function TenantDashboard() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchTenantData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: TenantData = {
          currentTenant: {
            id: 'tenant-1',
            name: 'Optical Store A',
            domain: 'storea.etelios.com',
            status: 'active',
            users: 25,
            storage: 2.5,
            branding: {
              logo: '/logo-store-a.png',
              primaryColor: '#3B82F6',
              secondaryColor: '#1E40AF'
            }
          },
          allTenants: [
            { id: 'tenant-1', name: 'Optical Store A', domain: 'storea.etelios.com', status: 'active', users: 25, createdAt: '2024-01-01' },
            { id: 'tenant-2', name: 'Optical Store B', domain: 'storeb.etelios.com', status: 'active', users: 18, createdAt: '2024-01-15' },
            { id: 'tenant-3', name: 'Optical Store C', domain: 'storec.etelios.com', status: 'inactive', users: 12, createdAt: '2024-02-01' }
          ],
          tenantStats: {
            totalTenants: 3,
            activeTenants: 2,
            totalUsers: 55,
            totalStorage: 7.5
          },
          recentActivities: [
            { id: '1', tenant: 'Optical Store A', action: 'User created', timestamp: '2024-01-15 10:30', status: 'success' },
            { id: '2', tenant: 'Optical Store B', action: 'Branding updated', timestamp: '2024-01-15 09:45', status: 'success' },
            { id: '3', tenant: 'Optical Store C', action: 'Tenant suspended', timestamp: '2024-01-15 08:30', status: 'warning' }
          ]
        }
        setTenantData(mockData)
      } catch (error) {
        console.error('Error fetching tenant data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (loading) {
    
  const handlePlusclassNamew8h8mb2textblue400spanclassNamefontmediumtextblue700darktextblue300NewTenantspan = () => {
    console.log('<Plus className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-medium text-blue-700 dark:text-blue-300">New Tenant</span> clicked');
    // TODO: Implement <Plus className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-medium text-blue-700 dark:text-blue-300">New Tenant</span> functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenantData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Multi-Tenant Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage tenants, branding, and multi-company configurations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Add New Tenant
              </Button>
            </div>
          </div>
        </div>
        {/* Current Tenant Info */}
        <Card className="mb-8 bg-gradient-to-r from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-900/20 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle className="text-xl font-bold text-white">Current Tenant</CardTitle>
            <CardDescription className="text-gray-200">Active tenant configuration and branding</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{tenantData.currentTenant.name}</h3>
                  <p className="text-gray-200 text-lg">{tenantData.currentTenant.domain}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <Badge 
                      variant={tenantData.currentTenant.status === 'active' ? 'default' : 'secondary'}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    >
                      {tenantData.currentTenant.status}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Users className="w-4 h-4" />
                      <span>{tenantData.currentTenant.users} users</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Shield className="w-4 h-4" />
                      <span>{tenantData.currentTenant.storage}GB storage</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Branding
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Tenants</CardTitle>
              <Building2 className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{tenantData.tenantStats.totalTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                Multi-company setup
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Active Tenants</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{tenantData.tenantStats.activeTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                {((tenantData.tenantStats.activeTenants / tenantData.tenantStats.totalTenants) * 100).toFixed(1)}% active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Users</CardTitle>
              <Users className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{tenantData.tenantStats.totalUsers}</div>
              <p className="text-xs text-gray-200 mt-1">
                Across all tenants
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Storage</CardTitle>
              <Shield className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{tenantData.tenantStats.totalStorage}GB</div>
              <p className="text-xs text-gray-200 mt-1">
                Data storage used
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* All Tenants */}
          <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-xl font-bold text-white">All Tenants</CardTitle>
              <CardDescription className="text-gray-200">Complete list of all tenants in the system</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.allTenants.map((tenant) => (
                  <div key={tenant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-lg transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-white">{tenant.name}</p>
                        <p className="text-sm text-gray-200">{tenant.domain}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Created: {tenant.createdAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          tenant.status === 'active' ? 'default' : 
                          tenant.status === 'inactive' ? 'secondary' : 'destructive'
                        }
                        className={`${
                          tenant.status === 'active' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                          tenant.status === 'inactive' ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white' : 
                          'bg-gradient-to-r from-red-500 to-red-600 text-white'
                        } shadow-md`}
                      >
                        {tenant.status}
                      </Badge>
                      <span className="text-sm text-gray-200 font-medium">{tenant.users} users</span>
                      <Button 
                        variant="outline" 
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                        size="sm"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-xl font-bold text-white">Recent Tenant Activities</CardTitle>
              <CardDescription className="text-gray-200">Latest multi-tenant system events</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full shadow-md ${
                        activity.status === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        activity.status === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' : 
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}></div>
                      <div>
                        <p className="font-bold text-sm text-white">{activity.tenant}</p>
                        <p className="text-xs text-gray-200">{activity.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Multi-Tenant Features */}
        <Card className="mb-8 bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
            <CardTitle className="text-xl font-bold text-white">Multi-Tenant Features</CardTitle>
            <CardDescription className="text-gray-200">Advanced multi-tenant system capabilities</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <h4 className="font-bold text-white flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-blue-400" />
                  Data Isolation
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Complete tenant separation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Secure data boundaries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Role-based access per tenant</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-700">
                <h4 className="font-bold text-white flex items-center">
                  <Palette className="w-6 h-6 mr-3 text-purple-400" />
                  White-Label Branding
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom logos and themes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Brand color customization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom domain support</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700">
                <h4 className="font-bold text-white flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-green-400" />
                  Scalability
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Unlimited tenant support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Auto-scaling infrastructure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Performance optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-white to-cyan-50/30 dark:from-gray-800 dark:to-cyan-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20">
            <CardTitle className="text-xl font-bold text-white">Tenant Management Tools</CardTitle>
            <CardDescription className="text-gray-200">Multi-tenant administration and configuration</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Buttonvariant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700" onClick={handlePlusclassNamew8h8mb2textblue400spanclassNamefontmediumtextblue700darktextblue300NewTenantspan}>
                <Plus className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-medium text-blue-700 dark:text-blue-300">New Tenant</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 shadow-md hover:shadow-lg border-purple-200 dark:border-purple-700"
              >
                <Building2 className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-medium text-purple-700 dark:text-purple-300">Manage Tenants</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 hover:from-pink-100 hover:to-pink-200 dark:hover:from-pink-800/30 dark:hover:to-pink-700/30 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-200 shadow-md hover:shadow-lg border-pink-200 dark:border-pink-700"
              >
                <Palette className="w-8 h-8 mb-2 text-pink-600" />
                <span className="font-medium text-pink-700 dark:text-pink-300">Branding</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700"
              >
                <Settings className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-medium text-green-700 dark:text-green-300">Configuration</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
              'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Users, Settings, Shield, Palette, Globe, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, CheckCircle, AlertTriangle, User, Key, Info, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Shield as ShieldIcon, Key as KeyIcon, Globe as GlobeIcon, RefreshCw as RefreshIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface TenantData {
  currentTenant: {
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    storage: number
    branding: {
      logo: string
      primaryColor: string
      secondaryColor: string
    }
  }
  allTenants: Array<{
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    createdAt: string
  }>
  tenantStats: {
    totalTenants: number
    activeTenants: number
    totalUsers: number
    totalStorage: number
  }
  recentActivities: Array<{
    id: string
    tenant: string
    action: string
    timestamp: string
    status: 'success' | 'warning' | 'error'
  }>
}

export default function TenantDashboard() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchTenantData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: TenantData = {
          currentTenant: {
            id: 'tenant-1',
            name: 'Optical Store A',
            domain: 'storea.etelios.com',
            status: 'active',
            users: 25,
            storage: 2.5,
            branding: {
              logo: '/logo-store-a.png',
              primaryColor: '#3B82F6',
              secondaryColor: '#1E40AF'
            }
          },
          allTenants: [
            { id: 'tenant-1', name: 'Optical Store A', domain: 'storea.etelios.com', status: 'active', users: 25, createdAt: '2024-01-01' },
            { id: 'tenant-2', name: 'Optical Store B', domain: 'storeb.etelios.com', status: 'active', users: 18, createdAt: '2024-01-15' },
            { id: 'tenant-3', name: 'Optical Store C', domain: 'storec.etelios.com', status: 'inactive', users: 12, createdAt: '2024-02-01' }
          ],
          tenantStats: {
            totalTenants: 3,
            activeTenants: 2,
            totalUsers: 55,
            totalStorage: 7.5
          },
          recentActivities: [
            { id: '1', tenant: 'Optical Store A', action: 'User created', timestamp: '2024-01-15 10:30', status: 'success' },
            { id: '2', tenant: 'Optical Store B', action: 'Branding updated', timestamp: '2024-01-15 09:45', status: 'success' },
            { id: '3', tenant: 'Optical Store C', action: 'Tenant suspended', timestamp: '2024-01-15 08:30', status: 'warning' }
          ]
        }
        setTenantData(mockData)
      } catch (error) {
        console.error('Error fetching tenant data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (loading) {
    
  const handleBuilding2classNamew8h8mb2textpurple400spanclassNamefontmediumtextpurple700darktextpurple300ManageTenantsspan = () => {
    console.log('<Building2 className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-medium text-purple-700 dark:text-purple-300">Manage Tenants</span> clicked');
    // TODO: Implement <Building2 className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-medium text-purple-700 dark:text-purple-300">Manage Tenants</span> functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenantData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Multi-Tenant Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage tenants, branding, and multi-company configurations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Add New Tenant
              </Button>
            </div>
          </div>
        </div>
        {/* Current Tenant Info */}
        <Card className="mb-8 bg-gradient-to-r from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-900/20 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle className="text-xl font-bold text-white">Current Tenant</CardTitle>
            <CardDescription className="text-gray-200">Active tenant configuration and branding</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{tenantData.currentTenant.name}</h3>
                  <p className="text-gray-200 text-lg">{tenantData.currentTenant.domain}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <Badge 
                      variant={tenantData.currentTenant.status === 'active' ? 'default' : 'secondary'}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    >
                      {tenantData.currentTenant.status}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Users className="w-4 h-4" />
                      <span>{tenantData.currentTenant.users} users</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Shield className="w-4 h-4" />
                      <span>{tenantData.currentTenant.storage}GB storage</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Branding
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Tenants</CardTitle>
              <Building2 className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{tenantData.tenantStats.totalTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                Multi-company setup
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Active Tenants</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{tenantData.tenantStats.activeTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                {((tenantData.tenantStats.activeTenants / tenantData.tenantStats.totalTenants) * 100).toFixed(1)}% active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Users</CardTitle>
              <Users className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{tenantData.tenantStats.totalUsers}</div>
              <p className="text-xs text-gray-200 mt-1">
                Across all tenants
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Storage</CardTitle>
              <Shield className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{tenantData.tenantStats.totalStorage}GB</div>
              <p className="text-xs text-gray-200 mt-1">
                Data storage used
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* All Tenants */}
          <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-xl font-bold text-white">All Tenants</CardTitle>
              <CardDescription className="text-gray-200">Complete list of all tenants in the system</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.allTenants.map((tenant) => (
                  <div key={tenant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-lg transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-white">{tenant.name}</p>
                        <p className="text-sm text-gray-200">{tenant.domain}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Created: {tenant.createdAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          tenant.status === 'active' ? 'default' : 
                          tenant.status === 'inactive' ? 'secondary' : 'destructive'
                        }
                        className={`${
                          tenant.status === 'active' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                          tenant.status === 'inactive' ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white' : 
                          'bg-gradient-to-r from-red-500 to-red-600 text-white'
                        } shadow-md`}
                      >
                        {tenant.status}
                      </Badge>
                      <span className="text-sm text-gray-200 font-medium">{tenant.users} users</span>
                      <Button 
                        variant="outline" 
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                        size="sm"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-xl font-bold text-white">Recent Tenant Activities</CardTitle>
              <CardDescription className="text-gray-200">Latest multi-tenant system events</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full shadow-md ${
                        activity.status === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        activity.status === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' : 
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}></div>
                      <div>
                        <p className="font-bold text-sm text-white">{activity.tenant}</p>
                        <p className="text-xs text-gray-200">{activity.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Multi-Tenant Features */}
        <Card className="mb-8 bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
            <CardTitle className="text-xl font-bold text-white">Multi-Tenant Features</CardTitle>
            <CardDescription className="text-gray-200">Advanced multi-tenant system capabilities</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <h4 className="font-bold text-white flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-blue-400" />
                  Data Isolation
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Complete tenant separation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Secure data boundaries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Role-based access per tenant</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-700">
                <h4 className="font-bold text-white flex items-center">
                  <Palette className="w-6 h-6 mr-3 text-purple-400" />
                  White-Label Branding
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom logos and themes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Brand color customization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom domain support</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700">
                <h4 className="font-bold text-white flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-green-400" />
                  Scalability
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Unlimited tenant support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Auto-scaling infrastructure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Performance optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-white to-cyan-50/30 dark:from-gray-800 dark:to-cyan-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20">
            <CardTitle className="text-xl font-bold text-white">Tenant Management Tools</CardTitle>
            <CardDescription className="text-gray-200">Multi-tenant administration and configuration</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700"
              >
                <Plus className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-medium text-blue-700 dark:text-blue-300">New Tenant</span>
              </Button>
              <Buttonvariant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 shadow-md hover:shadow-lg border-purple-200 dark:border-purple-700" onClick={handleBuilding2classNamew8h8mb2textpurple400spanclassNamefontmediumtextpurple700darktextpurple300ManageTenantsspan}>
                <Building2 className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-medium text-purple-700 dark:text-purple-300">Manage Tenants</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 hover:from-pink-100 hover:to-pink-200 dark:hover:from-pink-800/30 dark:hover:to-pink-700/30 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-200 shadow-md hover:shadow-lg border-pink-200 dark:border-pink-700"
              >
                <Palette className="w-8 h-8 mb-2 text-pink-600" />
                <span className="font-medium text-pink-700 dark:text-pink-300">Branding</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700"
              >
                <Settings className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-medium text-green-700 dark:text-green-300">Configuration</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
              'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Users, Settings, Shield, Palette, Globe, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, CheckCircle, AlertTriangle, User, Key, Info, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Shield as ShieldIcon, Key as KeyIcon, Globe as GlobeIcon, RefreshCw as RefreshIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface TenantData {
  currentTenant: {
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    storage: number
    branding: {
      logo: string
      primaryColor: string
      secondaryColor: string
    }
  }
  allTenants: Array<{
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    createdAt: string
  }>
  tenantStats: {
    totalTenants: number
    activeTenants: number
    totalUsers: number
    totalStorage: number
  }
  recentActivities: Array<{
    id: string
    tenant: string
    action: string
    timestamp: string
    status: 'success' | 'warning' | 'error'
  }>
}

export default function TenantDashboard() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchTenantData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: TenantData = {
          currentTenant: {
            id: 'tenant-1',
            name: 'Optical Store A',
            domain: 'storea.etelios.com',
            status: 'active',
            users: 25,
            storage: 2.5,
            branding: {
              logo: '/logo-store-a.png',
              primaryColor: '#3B82F6',
              secondaryColor: '#1E40AF'
            }
          },
          allTenants: [
            { id: 'tenant-1', name: 'Optical Store A', domain: 'storea.etelios.com', status: 'active', users: 25, createdAt: '2024-01-01' },
            { id: 'tenant-2', name: 'Optical Store B', domain: 'storeb.etelios.com', status: 'active', users: 18, createdAt: '2024-01-15' },
            { id: 'tenant-3', name: 'Optical Store C', domain: 'storec.etelios.com', status: 'inactive', users: 12, createdAt: '2024-02-01' }
          ],
          tenantStats: {
            totalTenants: 3,
            activeTenants: 2,
            totalUsers: 55,
            totalStorage: 7.5
          },
          recentActivities: [
            { id: '1', tenant: 'Optical Store A', action: 'User created', timestamp: '2024-01-15 10:30', status: 'success' },
            { id: '2', tenant: 'Optical Store B', action: 'Branding updated', timestamp: '2024-01-15 09:45', status: 'success' },
            { id: '3', tenant: 'Optical Store C', action: 'Tenant suspended', timestamp: '2024-01-15 08:30', status: 'warning' }
          ]
        }
        setTenantData(mockData)
      } catch (error) {
        console.error('Error fetching tenant data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (loading) {
    
  const handlePaletteclassNamew8h8mb2textpink600spanclassNamefontmediumtextpink700darktextpink300Brandingspan = () => {
    console.log('<Palette className="w-8 h-8 mb-2 text-pink-600" />
                <span className="font-medium text-pink-700 dark:text-pink-300">Branding</span> clicked');
    // TODO: Implement <Palette className="w-8 h-8 mb-2 text-pink-600" />
                <span className="font-medium text-pink-700 dark:text-pink-300">Branding</span> functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenantData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Multi-Tenant Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage tenants, branding, and multi-company configurations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Add New Tenant
              </Button>
            </div>
          </div>
        </div>
        {/* Current Tenant Info */}
        <Card className="mb-8 bg-gradient-to-r from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-900/20 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle className="text-xl font-bold text-white">Current Tenant</CardTitle>
            <CardDescription className="text-gray-200">Active tenant configuration and branding</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{tenantData.currentTenant.name}</h3>
                  <p className="text-gray-200 text-lg">{tenantData.currentTenant.domain}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <Badge 
                      variant={tenantData.currentTenant.status === 'active' ? 'default' : 'secondary'}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    >
                      {tenantData.currentTenant.status}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Users className="w-4 h-4" />
                      <span>{tenantData.currentTenant.users} users</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Shield className="w-4 h-4" />
                      <span>{tenantData.currentTenant.storage}GB storage</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Branding
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Tenants</CardTitle>
              <Building2 className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{tenantData.tenantStats.totalTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                Multi-company setup
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Active Tenants</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{tenantData.tenantStats.activeTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                {((tenantData.tenantStats.activeTenants / tenantData.tenantStats.totalTenants) * 100).toFixed(1)}% active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Users</CardTitle>
              <Users className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{tenantData.tenantStats.totalUsers}</div>
              <p className="text-xs text-gray-200 mt-1">
                Across all tenants
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Storage</CardTitle>
              <Shield className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{tenantData.tenantStats.totalStorage}GB</div>
              <p className="text-xs text-gray-200 mt-1">
                Data storage used
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* All Tenants */}
          <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-xl font-bold text-white">All Tenants</CardTitle>
              <CardDescription className="text-gray-200">Complete list of all tenants in the system</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.allTenants.map((tenant) => (
                  <div key={tenant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-lg transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-white">{tenant.name}</p>
                        <p className="text-sm text-gray-200">{tenant.domain}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Created: {tenant.createdAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          tenant.status === 'active' ? 'default' : 
                          tenant.status === 'inactive' ? 'secondary' : 'destructive'
                        }
                        className={`${
                          tenant.status === 'active' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                          tenant.status === 'inactive' ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white' : 
                          'bg-gradient-to-r from-red-500 to-red-600 text-white'
                        } shadow-md`}
                      >
                        {tenant.status}
                      </Badge>
                      <span className="text-sm text-gray-200 font-medium">{tenant.users} users</span>
                      <Button 
                        variant="outline" 
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                        size="sm"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-xl font-bold text-white">Recent Tenant Activities</CardTitle>
              <CardDescription className="text-gray-200">Latest multi-tenant system events</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full shadow-md ${
                        activity.status === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        activity.status === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' : 
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}></div>
                      <div>
                        <p className="font-bold text-sm text-white">{activity.tenant}</p>
                        <p className="text-xs text-gray-200">{activity.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Multi-Tenant Features */}
        <Card className="mb-8 bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
            <CardTitle className="text-xl font-bold text-white">Multi-Tenant Features</CardTitle>
            <CardDescription className="text-gray-200">Advanced multi-tenant system capabilities</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <h4 className="font-bold text-white flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-blue-400" />
                  Data Isolation
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Complete tenant separation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Secure data boundaries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Role-based access per tenant</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-700">
                <h4 className="font-bold text-white flex items-center">
                  <Palette className="w-6 h-6 mr-3 text-purple-400" />
                  White-Label Branding
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom logos and themes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Brand color customization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom domain support</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700">
                <h4 className="font-bold text-white flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-green-400" />
                  Scalability
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Unlimited tenant support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Auto-scaling infrastructure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Performance optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-white to-cyan-50/30 dark:from-gray-800 dark:to-cyan-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20">
            <CardTitle className="text-xl font-bold text-white">Tenant Management Tools</CardTitle>
            <CardDescription className="text-gray-200">Multi-tenant administration and configuration</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700"
              >
                <Plus className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-medium text-blue-700 dark:text-blue-300">New Tenant</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 shadow-md hover:shadow-lg border-purple-200 dark:border-purple-700"
              >
                <Building2 className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-medium text-purple-700 dark:text-purple-300">Manage Tenants</span>
              </Button>
              <Buttonvariant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 hover:from-pink-100 hover:to-pink-200 dark:hover:from-pink-800/30 dark:hover:to-pink-700/30 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-200 shadow-md hover:shadow-lg border-pink-200 dark:border-pink-700" onClick={handlePaletteclassNamew8h8mb2textpink600spanclassNamefontmediumtextpink700darktextpink300Brandingspan}>
                <Palette className="w-8 h-8 mb-2 text-pink-600" />
                <span className="font-medium text-pink-700 dark:text-pink-300">Branding</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700"
              >
                <Settings className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-medium text-green-700 dark:text-green-300">Configuration</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
              'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Users, Settings, Shield, Palette, Globe, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, CheckCircle, AlertTriangle, User, Key, Info, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Shield as ShieldIcon, Key as KeyIcon, Globe as GlobeIcon, RefreshCw as RefreshIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface TenantData {
  currentTenant: {
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    storage: number
    branding: {
      logo: string
      primaryColor: string
      secondaryColor: string
    }
  }
  allTenants: Array<{
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    createdAt: string
  }>
  tenantStats: {
    totalTenants: number
    activeTenants: number
    totalUsers: number
    totalStorage: number
  }
  recentActivities: Array<{
    id: string
    tenant: string
    action: string
    timestamp: string
    status: 'success' | 'warning' | 'error'
  }>
}

export default function TenantDashboard() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchTenantData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: TenantData = {
          currentTenant: {
            id: 'tenant-1',
            name: 'Optical Store A',
            domain: 'storea.etelios.com',
            status: 'active',
            users: 25,
            storage: 2.5,
            branding: {
              logo: '/logo-store-a.png',
              primaryColor: '#3B82F6',
              secondaryColor: '#1E40AF'
            }
          },
          allTenants: [
            { id: 'tenant-1', name: 'Optical Store A', domain: 'storea.etelios.com', status: 'active', users: 25, createdAt: '2024-01-01' },
            { id: 'tenant-2', name: 'Optical Store B', domain: 'storeb.etelios.com', status: 'active', users: 18, createdAt: '2024-01-15' },
            { id: 'tenant-3', name: 'Optical Store C', domain: 'storec.etelios.com', status: 'inactive', users: 12, createdAt: '2024-02-01' }
          ],
          tenantStats: {
            totalTenants: 3,
            activeTenants: 2,
            totalUsers: 55,
            totalStorage: 7.5
          },
          recentActivities: [
            { id: '1', tenant: 'Optical Store A', action: 'User created', timestamp: '2024-01-15 10:30', status: 'success' },
            { id: '2', tenant: 'Optical Store B', action: 'Branding updated', timestamp: '2024-01-15 09:45', status: 'success' },
            { id: '3', tenant: 'Optical Store C', action: 'Tenant suspended', timestamp: '2024-01-15 08:30', status: 'warning' }
          ]
        }
        setTenantData(mockData)
      } catch (error) {
        console.error('Error fetching tenant data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (loading) {
    
  const handleSettingsclassNamew8h8mb2textgreen400spanclassNamefontmediumtextgreen700darktextgreen300Configurationspan = () => {
    console.log('<Settings className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-medium text-green-700 dark:text-green-300">Configuration</span> clicked');
    // TODO: Implement <Settings className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-medium text-green-700 dark:text-green-300">Configuration</span> functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenantData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Multi-Tenant Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage tenants, branding, and multi-company configurations
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Add New Tenant
              </Button>
            </div>
          </div>
        </div>
        {/* Current Tenant Info */}
        <Card className="mb-8 bg-gradient-to-r from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-900/20 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle className="text-xl font-bold text-white">Current Tenant</CardTitle>
            <CardDescription className="text-gray-200">Active tenant configuration and branding</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{tenantData.currentTenant.name}</h3>
                  <p className="text-gray-200 text-lg">{tenantData.currentTenant.domain}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <Badge 
                      variant={tenantData.currentTenant.status === 'active' ? 'default' : 'secondary'}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    >
                      {tenantData.currentTenant.status}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Users className="w-4 h-4" />
                      <span>{tenantData.currentTenant.users} users</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-200">
                      <Shield className="w-4 h-4" />
                      <span>{tenantData.currentTenant.storage}GB storage</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button 
                  variant="outline" 
                  className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200 shadow-md" 
                  size="sm"
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Branding
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Tenants</CardTitle>
              <Building2 className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{tenantData.tenantStats.totalTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                Multi-company setup
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Active Tenants</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{tenantData.tenantStats.activeTenants}</div>
              <p className="text-xs text-gray-200 mt-1">
                {((tenantData.tenantStats.activeTenants / tenantData.tenantStats.totalTenants) * 100).toFixed(1)}% active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Users</CardTitle>
              <Users className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{tenantData.tenantStats.totalUsers}</div>
              <p className="text-xs text-gray-200 mt-1">
                Across all tenants
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Storage</CardTitle>
              <Shield className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{tenantData.tenantStats.totalStorage}GB</div>
              <p className="text-xs text-gray-200 mt-1">
                Data storage used
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* All Tenants */}
          <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-xl font-bold text-white">All Tenants</CardTitle>
              <CardDescription className="text-gray-200">Complete list of all tenants in the system</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.allTenants.map((tenant) => (
                  <div key={tenant.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-lg transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-white">{tenant.name}</p>
                        <p className="text-sm text-gray-200">{tenant.domain}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Created: {tenant.createdAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          tenant.status === 'active' ? 'default' : 
                          tenant.status === 'inactive' ? 'secondary' : 'destructive'
                        }
                        className={`${
                          tenant.status === 'active' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                          tenant.status === 'inactive' ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white' : 
                          'bg-gradient-to-r from-red-500 to-red-600 text-white'
                        } shadow-md`}
                      >
                        {tenant.status}
                      </Badge>
                      <span className="text-sm text-gray-200 font-medium">{tenant.users} users</span>
                      <Button 
                        variant="outline" 
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md" 
                        size="sm"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-xl font-bold text-white">Recent Tenant Activities</CardTitle>
              <CardDescription className="text-gray-200">Latest multi-tenant system events</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tenantData.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full shadow-md ${
                        activity.status === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        activity.status === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' : 
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}></div>
                      <div>
                        <p className="font-bold text-sm text-white">{activity.tenant}</p>
                        <p className="text-xs text-gray-200">{activity.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Multi-Tenant Features */}
        <Card className="mb-8 bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
            <CardTitle className="text-xl font-bold text-white">Multi-Tenant Features</CardTitle>
            <CardDescription className="text-gray-200">Advanced multi-tenant system capabilities</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <h4 className="font-bold text-white flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-blue-400" />
                  Data Isolation
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Complete tenant separation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Secure data boundaries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Role-based access per tenant</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-700">
                <h4 className="font-bold text-white flex items-center">
                  <Palette className="w-6 h-6 mr-3 text-purple-400" />
                  White-Label Branding
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom logos and themes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Brand color customization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Custom domain support</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700">
                <h4 className="font-bold text-white flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-green-400" />
                  Scalability
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Unlimited tenant support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Auto-scaling infrastructure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-gray-200">Performance optimization</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-white to-cyan-50/30 dark:from-gray-800 dark:to-cyan-900/10 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20">
            <CardTitle className="text-xl font-bold text-white">Tenant Management Tools</CardTitle>
            <CardDescription className="text-gray-200">Multi-tenant administration and configuration</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700"
              >
                <Plus className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-medium text-blue-700 dark:text-blue-300">New Tenant</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 shadow-md hover:shadow-lg border-purple-200 dark:border-purple-700"
              >
                <Building2 className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-medium text-purple-700 dark:text-purple-300">Manage Tenants</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 hover:from-pink-100 hover:to-pink-200 dark:hover:from-pink-800/30 dark:hover:to-pink-700/30 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-200 shadow-md hover:shadow-lg border-pink-200 dark:border-pink-700"
              >
                <Palette className="w-8 h-8 mb-2 text-pink-600" />
                <span className="font-medium text-pink-700 dark:text-pink-300">Branding</span>
              </Button>
              <Buttonvariant="outline" 
                className="h-24 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700" onClick={handleSettingsclassNamew8h8mb2textgreen400spanclassNamefontmediumtextgreen700darktextgreen300Configurationspan}>
                <Settings className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-medium text-green-700 dark:text-green-300">Configuration</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
'use client'

import { useState, useEffect } from 'react'
import TenantDashboardSidebar from '@/components/layout/TenantDashboardSidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Building2, Users, Globe, Search, Filter, Plus, Eye, Edit, Download, RefreshCw, CheckCircle, AlertTriangle, Menu } from 'lucide-react'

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
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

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
          <p className="text-gray-600 dark:text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen transition-colors ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Sidebar */}
      <TenantDashboardSidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        isDarkMode={isDarkMode}
      />

      {/* Main Content */}
      <div className="lg:ml-80">
        {/* Header */}
        <header className={`${isDarkMode ? 'bg-gray-800 border-b border-gray-700' : 'bg-white border-b border-gray-200'} shadow-sm sticky top-0 z-40`}>
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="lg:hidden"
                >
                  <Menu className="h-5 w-5" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Multi-Tenant Dashboard
                  </h1>
                  <p className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage tenants, branding, and multi-company configurations
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setIsDarkMode(!isDarkMode)}
                >
                  {isDarkMode ? '☀️' : '🌙'}
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Tenant
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <div className="bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 rounded-lg p-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card className={isDarkMode ? 'bg-gray-800 border-gray-700' : ''}>
                <CardHeader className="pb-2">
                  <CardDescription>Total Tenants</CardDescription>
                  <CardTitle className="text-3xl">{tenantData.tenantStats.totalTenants}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-green-600">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    {tenantData.tenantStats.activeTenants} active
                  </div>
                </CardContent>
              </Card>

              <Card className={isDarkMode ? 'bg-gray-800 border-gray-700' : ''}>
                <CardHeader className="pb-2">
                  <CardDescription>Total Users</CardDescription>
                  <CardTitle className="text-3xl">{tenantData.tenantStats.totalUsers}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-blue-600">
                    <Users className="h-4 w-4 mr-1" />
                    Across all tenants
                  </div>
                </CardContent>
              </Card>

              <Card className={isDarkMode ? 'bg-gray-800 border-gray-700' : ''}>
                <CardHeader className="pb-2">
                  <CardDescription>Storage Used</CardDescription>
                  <CardTitle className="text-3xl">{tenantData.tenantStats.totalStorage} GB</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-purple-600">
                    <Globe className="h-4 w-4 mr-1" />
                    Total storage
                  </div>
                </CardContent>
              </Card>

              <Card className={isDarkMode ? 'bg-gray-800 border-gray-700' : ''}>
                <CardHeader className="pb-2">
                  <CardDescription>Current Tenant</CardDescription>
                  <CardTitle className="text-lg truncate">{tenantData.currentTenant.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant={tenantData.currentTenant.status === 'active' ? 'default' : 'secondary'}>
                    {tenantData.currentTenant.status}
                  </Badge>
                </CardContent>
              </Card>
            </div>

            {/* Tenants List */}
            <Card className={isDarkMode ? 'bg-gray-800 border-gray-700' : ''}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>All Tenants</CardTitle>
                    <CardDescription>Manage and monitor all tenant accounts</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search tenants..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={`pl-10 pr-4 py-2 rounded-lg text-sm border ${
                          isDarkMode 
                            ? 'bg-gray-700 border-gray-600 text-white' 
                            : 'bg-white border-gray-200'
                        }`}
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tenantData.allTenants
                    .filter(tenant => 
                      tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      tenant.domain.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((tenant) => (
                      <div
                        key={tenant.id}
                        className={`flex items-center justify-between p-4 rounded-lg border ${
                          isDarkMode 
                            ? 'bg-gray-700 border-gray-600' 
                            : 'bg-white border-gray-200'
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                            <Building2 className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{tenant.name}</h3>
                            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              {tenant.domain}
                            </p>
                            <div className="flex items-center gap-4 mt-1">
                              <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                {tenant.users} users
                              </span>
                              <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                Created: {new Date(tenant.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant={
                              tenant.status === 'active' 
                                ? 'default' 
                                : tenant.status === 'suspended' 
                                ? 'destructive' 
                                : 'secondary'
                            }
                          >
                            {tenant.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card className={`mt-6 ${isDarkMode ? 'bg-gray-800 border-gray-700' : ''}`}>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>Latest tenant management activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tenantData.recentActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        {activity.status === 'success' && (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        )}
                        {activity.status === 'warning' && (
                          <AlertTriangle className="h-5 w-5 text-yellow-500" />
                        )}
                        {activity.status === 'error' && (
                          <AlertTriangle className="h-5 w-5 text-red-500" />
                        )}
                        <div>
                          <p className="font-medium">{activity.action}</p>
                          <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {activity.tenant} • {activity.timestamp}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
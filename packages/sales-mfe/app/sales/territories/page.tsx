'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  MapPin,
  Users,
  DollarSign,
  TrendingUp,
  CheckCircle,
  Clock,
  Target,
  Loader2,
  Map
} from 'lucide-react'

interface Territory {
  id: string
  name: string
  code: string
  region: string
  status: 'Active' | 'Pending' | 'Inactive' | 'Draft'
  manager: string
  assignedSalesReps: string[]
  totalCustomers: number
  totalRevenue: number
  targetRevenue: number
  description: string
  states: string[]
  createdAt: string
  updatedAt: string
}

export default function SalesTerritoriesPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [regionFilter, setRegionFilter] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [territories, setTerritories] = useState<Territory[]>([])
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    pending: 0,
    totalCustomers: 0,
    totalRevenue: 0,
    targetRevenue: 0
  })
  const itemsPerPage = 20

  // Fetch territories from API
  const fetchTerritories = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchTerm) params.append('search', searchTerm)
      if (statusFilter !== 'all') params.append('status', statusFilter)
      if (regionFilter !== 'all') params.append('region', regionFilter)
      params.append('page', currentPage.toString())
      params.append('limit', itemsPerPage.toString())

      const response = await fetchWithBrowserAuth(`/api/territories?${params.toString()}`)
      const result = await response.json()
      
      if (result.success) {
        setTerritories(result.data.territories || [])
        // Calculate stats
        const allTerritories = result.data.territories || []
        setStats({
          total: result.data.pagination?.total || allTerritories.length,
          active: allTerritories.filter((t: Territory) => t.status === 'Active').length,
          pending: allTerritories.filter((t: Territory) => t.status === 'Pending').length,
          totalCustomers: allTerritories.reduce((sum: number, t: Territory) => sum + t.totalCustomers, 0),
          totalRevenue: allTerritories.reduce((sum: number, t: Territory) => sum + t.totalRevenue, 0),
          targetRevenue: allTerritories.reduce((sum: number, t: Territory) => sum + t.targetRevenue, 0)
        })
      }
    } catch (error) {
      console.error('Error fetching territories:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTerritories()
  }, [currentPage, statusFilter, regionFilter])

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentPage === 1) {
        fetchTerritories()
      } else {
        setCurrentPage(1)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const filteredTerritories = territories.filter(territory => {
    const matchesSearch = 
      territory.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      territory.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      territory.manager.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesSearch
  })

  const totalPages = Math.ceil(stats.total / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedTerritories = filteredTerritories.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [statusFilter, regionFilter])

  const getStatusBadge = (status: Territory['status']) => {
    const styles = {
      Active: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
      Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
      Inactive: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300',
      Draft: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
    }
    
    const icons = {
      Active: '✓',
      Pending: '⏳',
      Inactive: '✗',
      Draft: '📝'
    }

    return (
      <Badge className={`${styles[status]} px-3 py-1 rounded-full text-xs font-medium`}>
        {icons[status]} {status}
      </Badge>
    )
  }

  const handleDeleteTerritory = async (territoryId: string) => {
    if (!confirm('Are you sure you want to delete this territory?')) return
    
    try {
      const response = await fetchWithBrowserAuth(`/api/territories/${territoryId}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        fetchTerritories()
      }
    } catch (error) {
      console.error('Error deleting territory:', error)
    }
  }

  const handleView = (id: string) => {
    router.push(`/sales/territories/${id}`)
  }

  const handleEdit = (id: string) => {
    router.push(`/sales/territories/${id}/edit`)
  }

  const handleAdd = () => {
    router.push('/sales/territories/create')
  }

  const achievementRate = stats.targetRevenue > 0 
    ? Math.round((stats.totalRevenue / stats.targetRevenue) * 100) 
    : 0

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-[#111827]">Sales Territories</h1>
          </div>
          <Button 
            onClick={handleAdd}
            className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white h-10 px-4 rounded-lg"
          >
            <Plus className="h-4 w-4 mr-2" />
            ➕ New Territory
          </Button>
        </div>

        <div className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Total Territories</p>
                    <p className="text-2xl font-bold text-[#111827]">{stats.total}</p>
                  </div>
                  <Map className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Active</p>
                    <p className="text-2xl font-bold text-green-600">{stats.active}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Pending</p>
                    <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Total Customers</p>
                    <p className="text-2xl font-bold text-purple-600">{stats.totalCustomers}</p>
                  </div>
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Total Revenue</p>
                    <p className="text-2xl font-bold text-green-600">₹{(stats.totalRevenue / 1000000).toFixed(1)}M</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Achievement</p>
                    <p className="text-2xl font-bold text-blue-600">{achievementRate}%</p>
                  </div>
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters & Search Bar */}
          <Card className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
            <CardContent className="p-5">
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                  <Input
                    type="text"
                    placeholder="🔍 Search by name, code, manager..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-11 border-2 border-[#E5E7EB] rounded-lg"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-11 px-4 border-2 border-[#E5E7EB] rounded-lg bg-white"
                >
                  <option value="all">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Draft">Draft</option>
                </select>
                <select
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value)}
                  className="h-11 px-4 border-2 border-[#E5E7EB] rounded-lg bg-white"
                >
                  <option value="all">All Regions</option>
                  <option value="North">North</option>
                  <option value="South">South</option>
                  <option value="East">East</option>
                  <option value="West">West</option>
                  <option value="Central">Central</option>
                </select>
              </div>
              
              {/* Status Pills */}
              <div className="flex items-center space-x-2 flex-wrap">
                <Button
                  variant={statusFilter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('all')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'all'
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  All
                </Button>
                <Button
                  variant={statusFilter === 'Active' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Active')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Active'
                      ? 'bg-green-600 text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  ✓ Active
                </Button>
                <Button
                  variant={statusFilter === 'Pending' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Pending')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Pending'
                      ? 'bg-yellow-600 text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  ⏳ Pending
                </Button>
                <Button
                  variant={statusFilter === 'Inactive' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Inactive')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Inactive'
                      ? 'bg-gray-600 text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  ✗ Inactive
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Territories Table */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
            {loading ? (
              <div className="p-12 text-center">
                <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-[#6B7280]" />
                <p className="text-[#6B7280]">Loading territories...</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#F9FAFB] border-b-2 border-[#E5E7EB]">
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Territory</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Code</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Region</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Manager</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Sales Reps</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Customers</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Revenue</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Status</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedTerritories.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="px-4 py-12 text-center text-[#6B7280]">
                            No territories found. Create your first territory to get started!
                          </td>
                        </tr>
                      ) : (
                        paginatedTerritories.map((territory) => {
                          const revenueAchievement = territory.targetRevenue > 0
                            ? Math.round((territory.totalRevenue / territory.targetRevenue) * 100)
                            : 0
                          
                          return (
                            <tr 
                              key={territory.id} 
                              className="h-20 border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors"
                            >
                              <td className="px-4">
                                <div>
                                  <p className="text-sm font-medium text-[#111827]">{territory.name}</p>
                                  <p className="text-xs text-[#6B7280]">{territory.description.substring(0, 40)}...</p>
                                </div>
                              </td>
                              <td className="px-4 text-sm text-[#111827]">{territory.code}</td>
                              <td className="px-4 text-sm text-[#111827]">{territory.region}</td>
                              <td className="px-4 text-sm text-[#111827]">{territory.manager}</td>
                              <td className="px-4">
                                <div className="flex items-center space-x-1">
                                  <Users className="h-4 w-4 text-[#6B7280]" />
                                  <span className="text-sm text-[#111827]">{territory.assignedSalesReps.length}</span>
                                </div>
                                <p className="text-xs text-[#6B7280] mt-1">
                                  {territory.assignedSalesReps.slice(0, 2).join(', ')}
                                  {territory.assignedSalesReps.length > 2 && '...'}
                                </p>
                              </td>
                              <td className="px-4 text-sm text-[#111827]">{territory.totalCustomers}</td>
                              <td className="px-4">
                                <div className="text-sm text-[#111827]">
                                  <p className="font-semibold">₹{(territory.totalRevenue / 1000000).toFixed(1)}M</p>
                                  <p className="text-xs text-[#6B7280]">
                                    Target: ₹{(territory.targetRevenue / 1000000).toFixed(1)}M
                                  </p>
                                  <div className="w-full bg-[#E5E7EB] rounded-full h-1.5 mt-1">
                                    <div 
                                      className={`h-1.5 rounded-full ${
                                        revenueAchievement >= 100 ? 'bg-green-600' :
                                        revenueAchievement >= 80 ? 'bg-yellow-600' : 'bg-red-600'
                                      }`}
                                      style={{ width: `${Math.min(revenueAchievement, 100)}%` }}
                                    ></div>
                                  </div>
                                  <p className="text-xs text-[#6B7280]">{revenueAchievement}% achieved</p>
                                </div>
                              </td>
                              <td className="px-4">
                                {getStatusBadge(territory.status)}
                              </td>
                              <td className="px-4">
                                <div className="flex items-center space-x-2">
                                  <Button 
                                    variant="ghost" 
                                    size="icon"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleView(territory.id)
                                    }}
                                    className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]"
                                    title="View Territory"
                                  >
                                    <Eye className="h-4 w-4 text-[#6B7280]" />
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="icon"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleEdit(territory.id)
                                    }}
                                    className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]"
                                    title="Edit Territory"
                                  >
                                    <Edit className="h-4 w-4 text-[#6B7280]" />
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="icon"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleDeleteTerritory(territory.id)
                                    }}
                                    className="h-8 w-8 rounded-md hover:bg-red-50"
                                    title="Delete Territory"
                                  >
                                    <Trash2 className="h-4 w-4 text-red-600" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          )
                        })
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between h-12 px-4 border-t border-[#E5E7EB] bg-[#F9FAFB]">
                  <p className="text-sm text-[#6B7280]">
                    Showing {paginatedTerritories.length > 0 ? startIndex + 1 : 0}-{Math.min(endIndex, filteredTerritories.length)} of {filteredTerritories.length} territories
                  </p>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="h-10 px-4 rounded-md border border-[#E5E7EB] disabled:opacity-50"
                    >
                      ← Previous
                    </Button>
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const page = i + 1
                      return (
                        <Button 
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`h-10 w-10 rounded-md ${
                            currentPage === page
                              ? 'bg-[#2563EB] text-white'
                              : 'border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB]'
                          }`}
                        >
                          {page}
                        </Button>
                      )
                    })}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="h-10 px-4 rounded-md border border-[#E5E7EB] disabled:opacity-50"
                    >
                      Next →
                    </Button>
                  </div>
                </div>
              </>
            )}
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

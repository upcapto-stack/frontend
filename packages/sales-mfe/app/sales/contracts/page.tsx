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
  FileText,
  Calendar,
  DollarSign,
  Users,
  TrendingUp,
  CheckCircle,
  Clock,
  XCircle,
  Loader2
} from 'lucide-react'

interface Contract {
  id: string
  contractNumber: string
  customerName: string
  customerCompany: string
  contractType: string
  status: 'Active' | 'Pending' | 'Completed' | 'Cancelled' | 'Draft'
  startDate: string
  endDate: string
  totalValue: number
  amountReceived: number
  amountPending: number
  createdAt: string
  updatedAt: string
  description: string
}

export default function SalesContractsPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [contracts, setContracts] = useState<Contract[]>([])
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    pending: 0,
    completed: 0,
    totalValue: 0
  })
  const itemsPerPage = 20

  // Fetch contracts from API
  const fetchContracts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchTerm) params.append('search', searchTerm)
      if (statusFilter !== 'all') params.append('status', statusFilter)
      if (typeFilter !== 'all') params.append('type', typeFilter)
      params.append('page', currentPage.toString())
      params.append('limit', itemsPerPage.toString())

      const response = await fetchWithBrowserAuth(`/api/contracts?${params.toString()}`)
      const result = await response.json()
      
      if (result.success) {
        setContracts(result.data.contracts || [])
        // Calculate stats
        const allContracts = result.data.contracts || []
        setStats({
          total: result.data.pagination?.total || allContracts.length,
          active: allContracts.filter((c: Contract) => c.status === 'Active').length,
          pending: allContracts.filter((c: Contract) => c.status === 'Pending').length,
          completed: allContracts.filter((c: Contract) => c.status === 'Completed').length,
          totalValue: allContracts.reduce((sum: number, c: Contract) => sum + c.totalValue, 0)
        })
      }
    } catch (error) {
      console.error('Error fetching contracts:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchContracts()
  }, [currentPage, statusFilter, typeFilter])

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentPage === 1) {
        fetchContracts()
      } else {
        setCurrentPage(1)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const filteredContracts = contracts.filter(contract => {
    const matchesSearch = 
      contract.contractNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.customerCompany.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesSearch
  })

  const totalPages = Math.ceil(stats.total / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedContracts = filteredContracts.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [statusFilter, typeFilter])

  const getStatusBadge = (status: Contract['status']) => {
    const styles = {
      Active: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
      Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
      Completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
      Cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
      Draft: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
    
    const icons = {
      Active: '✓',
      Pending: '⏳',
      Completed: '✓',
      Cancelled: '✗',
      Draft: '📝'
    }

    return (
      <Badge className={`${styles[status]} px-3 py-1 rounded-full text-xs font-medium`}>
        {icons[status]} {status}
      </Badge>
    )
  }

  const handleDeleteContract = async (contractId: string) => {
    if (!confirm('Are you sure you want to delete this contract?')) return
    
    try {
      const response = await fetchWithBrowserAuth(`/api/contracts/${contractId}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        fetchContracts()
      }
    } catch (error) {
      console.error('Error deleting contract:', error)
    }
  }

  const handleView = (id: string) => {
    router.push(`/sales/contracts/${id}`)
  }

  const handleEdit = (id: string) => {
    router.push(`/sales/contracts/${id}/edit`)
  }

  const handleAdd = () => {
    router.push('/sales/contracts/create')
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-[#111827]">Sales Contracts</h1>
          </div>
          <Button 
            onClick={handleAdd}
            className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white h-10 px-4 rounded-lg"
          >
            <Plus className="h-4 w-4 mr-2" />
            ➕ New Contract
          </Button>
        </div>

        <div className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Total Contracts</p>
                    <p className="text-2xl font-bold text-[#111827]">{stats.total}</p>
                  </div>
                  <FileText className="h-8 w-8 text-blue-600" />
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
                    <p className="text-sm text-[#6B7280] mb-1">Completed</p>
                    <p className="text-2xl font-bold text-blue-600">{stats.completed}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Total Value</p>
                    <p className="text-2xl font-bold text-green-600">₹{(stats.totalValue / 100000).toFixed(1)}M</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-600" />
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
                    placeholder="🔍 Search by contract number, customer name..."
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
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="Draft">Draft</option>
                </select>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="h-11 px-4 border-2 border-[#E5E7EB] rounded-lg bg-white"
                >
                  <option value="all">All Types</option>
                  <option value="Sales">Sales</option>
                  <option value="Service">Service</option>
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
                  variant={statusFilter === 'Completed' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Completed')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Completed'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  ✓ Completed
                </Button>
                <Button
                  variant={statusFilter === 'Draft' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Draft')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Draft'
                      ? 'bg-gray-600 text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  📝 Draft
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Contracts Table */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
            {loading ? (
              <div className="p-12 text-center">
                <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-[#6B7280]" />
                <p className="text-[#6B7280]">Loading contracts...</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#F9FAFB] border-b-2 border-[#E5E7EB]">
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Contract #</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Customer</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Type</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Period</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Value</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Status</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedContracts.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-4 py-12 text-center text-[#6B7280]">
                            No contracts found. Create your first contract to get started!
                          </td>
                        </tr>
                      ) : (
                        paginatedContracts.map((contract) => (
                          <tr 
                            key={contract.id} 
                            className="h-20 border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors"
                          >
                            <td className="px-4 text-sm font-medium text-[#111827]">{contract.contractNumber}</td>
                            <td className="px-4">
                              <div>
                                <p className="text-sm font-medium text-[#111827]">{contract.customerName}</p>
                                <p className="text-xs text-[#6B7280]">{contract.customerCompany}</p>
                              </div>
                            </td>
                            <td className="px-4 text-sm text-[#111827]">{contract.contractType}</td>
                            <td className="px-4">
                              <div className="text-sm text-[#111827]">
                                <p>{new Date(contract.startDate).toLocaleDateString()}</p>
                                <p className="text-xs text-[#6B7280]">to {new Date(contract.endDate).toLocaleDateString()}</p>
                              </div>
                            </td>
                            <td className="px-4">
                              <div className="text-sm text-[#111827]">
                                <p className="font-semibold">₹{contract.totalValue.toLocaleString()}</p>
                                <p className="text-xs text-[#6B7280]">
                                  Paid: ₹{contract.amountReceived.toLocaleString()} / 
                                  Pending: ₹{contract.amountPending.toLocaleString()}
                                </p>
                              </div>
                            </td>
                            <td className="px-4">
                              {getStatusBadge(contract.status)}
                            </td>
                            <td className="px-4">
                              <div className="flex items-center space-x-2">
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleView(contract.id)
                                  }}
                                  className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]"
                                  title="View Contract"
                                >
                                  <Eye className="h-4 w-4 text-[#6B7280]" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleEdit(contract.id)
                                  }}
                                  className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]"
                                  title="Edit Contract"
                                >
                                  <Edit className="h-4 w-4 text-[#6B7280]" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleDeleteContract(contract.id)
                                  }}
                                  className="h-8 w-8 rounded-md hover:bg-red-50"
                                  title="Delete Contract"
                                >
                                  <Trash2 className="h-4 w-4 text-red-600" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between h-12 px-4 border-t border-[#E5E7EB] bg-[#F9FAFB]">
                  <p className="text-sm text-[#6B7280]">
                    Showing {paginatedContracts.length > 0 ? startIndex + 1 : 0}-{Math.min(endIndex, filteredContracts.length)} of {filteredContracts.length} contracts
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

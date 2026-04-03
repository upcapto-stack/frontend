'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Gift, Search, Download, Plus, Edit, Eye, Trash2, DollarSign, Users, Building, Calendar, Clock, ChevronLeft, ChevronRight, Filter, Settings } from 'lucide-react'

export default function BenefitsManagementPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedCost, setSelectedCost] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [benefits, setBenefits] = useState<Record<string, unknown>[]>([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState<{
    page: number
    limit: number
    totalRecords: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }>({
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false
  })

  // Fetch benefits data from backend
  useEffect(() => {
    const fetchBenefits = async () => {
      try {
        setLoading(true)
        
        // Reset to page 1 if filters changed (check if this is a filter change, not page change)
        const currentPage = pagination.page
        
        const params = new URLSearchParams({
          page: currentPage.toString(),
          limit: pagination.limit.toString()
        })
        
        if (searchTerm) params.append('search', searchTerm)
        if (selectedCategory && selectedCategory !== 'All') params.append('category', selectedCategory)
        if (selectedStatus && selectedStatus !== 'All') params.append('status', selectedStatus)
        if (selectedCost && selectedCost !== 'All') params.append('cost', selectedCost)
        if (selectedType && selectedType !== 'All') params.append('type', selectedType)

        const { apiClient } = await import('@etelios/shared/lib/api-client')
        const response = await apiClient.get('/api/benefits', {
          params: Object.fromEntries(params)
        })
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        
        if (result.success && result.data) {
          setBenefits(Array.isArray(result.data) ? result.data : [])
          if (result.pagination && typeof result.pagination === 'object') {
            const p = result.pagination as {
              page?: number
              limit?: number
              totalRecords?: number
              totalPages?: number
              hasNext?: boolean
              hasPrev?: boolean
            }
            setPagination((prev) => ({
              page: p.page ?? prev.page,
              limit: p.limit ?? prev.limit,
              totalRecords: p.totalRecords ?? 0,
              totalPages: p.totalPages ?? 0,
              hasNext: p.hasNext ?? false,
              hasPrev: p.hasPrev ?? false
            }))
          }
        }
      } catch (error) {
        console.error('Error fetching benefits:', error)
        setBenefits([])
      } finally {
        setLoading(false)
      }
    }

    fetchBenefits()
  }, [pagination.page, pagination.limit, searchTerm, selectedCategory, selectedStatus, selectedCost, selectedType])

  const [categories, setCategories] = useState<string[]>(['All']) // Will be populated from benefits data
  const [statuses] = useState<string[]>(['All', 'Active', 'Inactive', 'Pending', 'Expired']) // Status enum - fixed
  const [costs] = useState<string[]>(['All', 'Under ₹500', '₹500-₹1000', '₹1000-₹2000', 'Above ₹2000']) // Cost ranges - fixed
  const [types] = useState<string[]>(['All', 'Mandatory', 'Optional']) // Type enum - fixed

  const handleSelectRecord = (recordId: string) => {
    if (selectedRecords.includes(recordId)) {
      setSelectedRecords(selectedRecords.filter(id => id !== recordId))
    } else {
      setSelectedRecords([...selectedRecords, recordId])
    }
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRecords([])
      setSelectAll(false)
    } else {
      setSelectedRecords(benefits.map((benefit: any) => benefit.id))
      setSelectAll(true)
    }
  }

  const handleBulkEdit = () => {
    if (selectedRecords.length === 0) {
      alert('Please select benefits first')
      return
    }
    alert(`Bulk editing ${selectedRecords.length} benefits`)
  }

  const handleBulkExport = () => {
    alert('Exporting selected benefits data...')
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Expired':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Expired</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'Mandatory':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Mandatory</Badge>
      case 'Optional':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Optional</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{type}</Badge>
    }
  }

  const handlePageChange = (newPage: number) => {
    setPagination(prev => ({ ...prev, page: newPage }))
  }

  // Reset page when filters change
  useEffect(() => {
    if (pagination.page !== 1) {
      setPagination(prev => ({ ...prev, page: 1 }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, selectedCategory, selectedStatus, selectedCost, selectedType])

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <div className="flex items-center gap-3">
              <Link href="/benefits">
                <Button variant="ghost" size="sm" className="p-2">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Gift className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  Benefits List
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {selectedRecords.length > 0 && (
                <>
                  <Button 
                    variant="outline" 
                    onClick={handleBulkEdit}
                    className="border-gray-300 dark:border-gray-600"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Bulk Edit ({selectedRecords.length})
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleBulkExport}
                    className="border-gray-300 dark:border-gray-600"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </>
              )}
              <Link href="/benefits/enroll">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Benefit
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Filters Card */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Filter className="h-5 w-5 text-blue-600" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Search */}
              <div>
                <Label htmlFor="search" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Search Benefits
                </Label>
                <div className="relative mt-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name, description..."
                    className="pl-10 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>
              </div>

              {/* Filter Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Category</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</Label>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                      <SelectValue placeholder="All Statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Cost Range</Label>
                  <Select value={selectedCost} onValueChange={setSelectedCost}>
                    <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                      <SelectValue placeholder="All Costs" />
                    </SelectTrigger>
                    <SelectContent>
                      {costs.map((cost) => (
                        <SelectItem key={cost} value={cost}>
                          {cost}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Type</Label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      {types.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Benefits Table */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Benefits ({pagination.totalRecords})
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              {loading ? 'Loading...' : `Showing ${benefits.length} of ${pagination.totalRecords} benefits`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-3 text-gray-600 dark:text-gray-300">Loading benefits...</span>
              </div>
            ) : benefits.length === 0 ? (
              <div className="text-center py-12">
                <Gift className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-300">No benefits found</p>
              </div>
            ) : (
              <>
                {/* Desktop Table View */}
                <div className="hidden lg:block overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4">
                          <Checkbox
                            checked={selectAll}
                            onCheckedChange={handleSelectAll}
                          />
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Category</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Type</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Cost</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Provider</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Enrollment</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Utilization</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {benefits.map((benefit: any) => (
                        <tr key={benefit.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/50">
                          <td className="py-3 px-4">
                            <Checkbox
                              checked={selectedRecords.includes(benefit.id)}
                              onCheckedChange={() => handleSelectRecord(benefit.id)}
                            />
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{benefit.name}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{benefit.description}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant="outline" className="border-gray-300 dark:border-gray-600">
                              {benefit.category}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            {getTypeBadge(benefit.type)}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4 text-gray-400" />
                              <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            {getStatusBadge(benefit.status)}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                            {benefit.provider || 'N/A'}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4 text-gray-400" />
                              <span className="text-sm text-gray-900 dark:text-white">{benefit.enrollment || 0}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div 
                                  className="bg-blue-600 h-2 rounded-full"
                                  style={{ width: `${Math.min(benefit.utilization || 0, 100)}%` }}
                                ></div>
                              </div>
                              <span className="text-xs text-gray-600 dark:text-gray-400">{benefit.utilization || 0}%</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-600 hover:text-red-700">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Card View */}
                <div className="lg:hidden space-y-4">
                  {benefits.map((benefit: any) => (
                    <Card key={benefit.id} className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start gap-3 flex-1">
                            <Checkbox
                              checked={selectedRecords.includes(benefit.id)}
                              onCheckedChange={() => handleSelectRecord(benefit.id)}
                              className="mt-1"
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <h3 className="font-semibold text-gray-900 dark:text-white">{benefit.name}</h3>
                                {getStatusBadge(benefit.status)}
                              </div>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{benefit.description}</p>
                              <div className="flex flex-wrap gap-2 mb-2">
                                <Badge variant="outline" className="border-gray-300 dark:border-gray-600">
                                  {benefit.category}
                                </Badge>
                                {getTypeBadge(benefit.type)}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
                          <div>
                            <div className="text-gray-500 dark:text-gray-400">Cost</div>
                            <div className="font-medium text-gray-900 dark:text-white flex items-center gap-1">
                              <DollarSign className="h-3 w-3" />
                              {formatCurrency(benefit.cost)}
                            </div>
                          </div>
                          <div>
                            <div className="text-gray-500 dark:text-gray-400">Provider</div>
                            <div className="font-medium text-gray-900 dark:text-white">{benefit.provider || 'N/A'}</div>
                          </div>
                          <div>
                            <div className="text-gray-500 dark:text-gray-400">Enrollment</div>
                            <div className="font-medium text-gray-900 dark:text-white flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {benefit.enrollment || 0}
                            </div>
                          </div>
                          <div>
                            <div className="text-gray-500 dark:text-gray-400">Utilization</div>
                            <div className="flex items-center gap-2">
                              <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div 
                                  className="bg-blue-600 h-2 rounded-full"
                                  style={{ width: `${Math.min(benefit.utilization || 0, 100)}%` }}
                                ></div>
                              </div>
                              <span className="text-xs">{benefit.utilization || 0}%</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                          <Button variant="ghost" size="sm" className="flex-1">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button variant="ghost" size="sm" className="flex-1">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm" className="flex-1 text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.totalRecords)} of {pagination.totalRecords} benefits
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(pagination.page - 1)}
                        disabled={!pagination.hasPrev}
                        className="border-gray-300 dark:border-gray-600"
                      >
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Previous
                      </Button>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                          let pageNum;
                          if (pagination.totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (pagination.page <= 3) {
                            pageNum = i + 1;
                          } else if (pagination.page >= pagination.totalPages - 2) {
                            pageNum = pagination.totalPages - 4 + i;
                          } else {
                            pageNum = pagination.page - 2 + i;
                          }
                          return (
                            <Button
                              key={pageNum}
                              variant={pagination.page === pageNum ? "default" : "outline"}
                              size="sm"
                              onClick={() => handlePageChange(pageNum)}
                              className={pagination.page === pageNum ? "bg-blue-600 text-white" : "border-gray-300 dark:border-gray-600"}
                            >
                              {pageNum}
                            </Button>
                          );
                        })}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(pagination.page + 1)}
                        disabled={!pagination.hasNext}
                        className="border-gray-300 dark:border-gray-600"
                      >
                        Next
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}

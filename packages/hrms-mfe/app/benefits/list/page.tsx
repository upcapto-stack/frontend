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
  const [benefits, setBenefits] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({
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
        
        const params = new URLSearchParams({
          page: pagination.page.toString(),
          limit: pagination.limit.toString()
        })
        
        if (searchTerm) params.append('search', searchTerm)
        if (selectedCategory && selectedCategory !== 'All') params.append('category', selectedCategory)
        if (selectedStatus && selectedStatus !== 'All') params.append('status', selectedStatus)
        if (selectedCost && selectedCost !== 'All') params.append('cost', selectedCost)
        if (selectedType && selectedType !== 'All') params.append('type', selectedType)

        const response = await fetch(`/api/benefits?${params}`)
        const data = await response.json()
        
        if (data.success) {
          setBenefits(data.data)
          setPagination(data.pagination)
        }
      } catch (error) {
        console.error('Error fetching benefits:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBenefits()
  }, [pagination.page, searchTerm, selectedCategory, selectedStatus, selectedCost, selectedType])

  const categories = ['All', 'Medical', 'Insurance', 'Retirement', 'Wellness', 'Food', 'Transport', 'Telecom']
  const statuses = ['All', 'Active', 'Inactive', 'Pending', 'Expired']
  const costs = ['All', 'Under ₹500', '₹500-₹1000', '₹1000-₹2000', 'Above ₹2000']
  const types = ['All', 'Mandatory', 'Optional']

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

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Gift className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">🎁 Benefits Management</span>
                <span className="sm:hidden">🎁 Benefits</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Link href="/benefits/add">
                <Button className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Add Benefit</span>
                  <span className="sm:hidden">Add</span>
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Manage employee benefits and compensation packages
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Search & Filters */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔍 Search & Filters
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Filter benefits by various criteria
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search benefits..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Category</Label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</Label>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Status" />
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
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Cost</Label>
                    <Select value={selectedCost} onValueChange={setSelectedCost}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Cost" />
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
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Type" />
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

                <div className="flex justify-center">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                    <Filter className="w-4 h-4 mr-2" />
                    Apply Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Benefits List */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Benefits List
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                {benefits.length} benefits found
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Bulk Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={selectAll}
                    onCheckedChange={handleSelectAll}
                    className="w-4 h-4"
                  />
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select All</Label>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button 
                    onClick={handleBulkEdit}
                    className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Bulk Edit
                  </Button>
                  <Button 
                    onClick={handleBulkExport}
                    variant="outline"
                    className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </Button>
                  <Button 
                    variant="outline"
                    className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <Settings className="h-4 w-4 mr-1" />
                    Settings
                  </Button>
                </div>
              </div>

              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">
                        <Checkbox
                          checked={selectAll}
                          onCheckedChange={handleSelectAll}
                          className="w-4 h-4"
                        />
                      </th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Benefit Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Category</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Type</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Cost/Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: '1', name: 'Health Insurance', category: 'Medical', type: 'Mandatory', cost: 500, status: 'Active' },
                      { id: '2', name: 'Life Insurance', category: 'Insurance', type: 'Mandatory', cost: 200, status: 'Active' },
                      { id: '3', name: 'Provident Fund', category: 'Retirement', type: 'Mandatory', cost: 1800, status: 'Active' },
                      { id: '4', name: 'ESIC', category: 'Medical', type: 'Mandatory', cost: 394, status: 'Active' },
                      { id: '5', name: 'Gym Membership', category: 'Wellness', type: 'Optional', cost: 1000, status: 'Active' },
                      { id: '6', name: 'Meal Vouchers', category: 'Food', type: 'Optional', cost: 800, status: 'Active' },
                      { id: '7', name: 'Transport Allowance', category: 'Transport', type: 'Optional', cost: 2000, status: 'Active' },
                      { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', type: 'Optional', cost: 500, status: 'Active' }
                    ].map((benefit) => (
                      <tr key={benefit.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Checkbox
                            checked={selectedRecords.includes(benefit.id)}
                            onCheckedChange={() => handleSelectRecord(benefit.id)}
                            className="w-4 h-4"
                          />
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                              <Gift className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </div>
                            <div>
                              <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{benefit.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{benefit.category}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          {getTypeBadge(benefit.type)}
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(benefit.cost)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          {getStatusBadge(benefit.status)}
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Link href={`/benefits/${benefit.id}`}>
                              <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </Link>
                            <Link href={`/benefits/${benefit.id}/edit`}>
                              <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </Link>
                            <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 text-red-600 hover:text-red-700 border-red-300 hover:border-red-400">
                              <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', type: 'Mandatory', cost: 500, status: 'Active' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', type: 'Mandatory', cost: 200, status: 'Active' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', type: 'Mandatory', cost: 1800, status: 'Active' },
                  { id: '4', name: 'ESIC', category: 'Medical', type: 'Mandatory', cost: 394, status: 'Active' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', type: 'Optional', cost: 1000, status: 'Active' }
                ].map((benefit) => (
                  <Card key={benefit.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Checkbox
                            checked={selectedRecords.includes(benefit.id)}
                            onCheckedChange={() => handleSelectRecord(benefit.id)}
                            className="w-4 h-4"
                          />
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end space-y-1">
                          {getStatusBadge(benefit.status)}
                          {getTypeBadge(benefit.type)}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Cost/Month:</span>
                          <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</p>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Type:</span>
                          <p className="font-medium text-gray-900 dark:text-white">{benefit.type}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Link href={`/benefits/${benefit.id}`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Eye className="h-3 w-3" />
                            </Button>
                          </Link>
                          <Link href={`/benefits/${benefit.id}/edit`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Edit className="h-3 w-3" />
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 text-red-600 hover:text-red-700 border-red-300 hover:border-red-400">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <div className="text-sm text-gray-600 dark:text-gray-300">
              Showing 1-8 of 8 benefits
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              <div className="flex space-x-1">
                {[1].map((page) => (
                  <Button
                    key={page}
                    variant="default"
                    size="sm"
                    className="w-8 h-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    {page}
                  </Button>
                ))}
              </div>
              <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

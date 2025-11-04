'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Building2, Plus, Users, Store, TrendingUp, MoreHorizontal, Edit, Trash2, Eye, AlertCircle, FileText } from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

interface Company {
  id: string
  name: string
  code: string
  admin: string
  adminEmail: string
  employees: number
  stores: number
  status: 'active' | 'pending' | 'suspended'
  industry: string
  subscriptionPlan: string
  createdAt: string
  address: {
    street: string
    city: string
    state: string
    country: string
  }
}

export default function CompanyManagement() {
  const router = useRouter()
  const [companies, setCompanies] = useState<Company[]>([])
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Form state for creating new company
  const [newCompany, setNewCompany] = useState({
    name: '',
    code: '',
    adminName: '',
    adminEmail: '',
    adminPhone: '',
    industry: '',
    subscriptionPlan: 'enterprise',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India'
    }
  })

  useEffect(() => {
    // Load companies data
    loadCompanies()
  }, [])

  const loadCompanies = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API call
      const mockCompanies: Company[] = [
        {
          id: '1',
          name: 'ABC Corp',
          code: 'ABC',
          admin: 'John Doe',
          adminEmail: 'john@abccorp.com',
          employees: 150,
          stores: 5,
          status: 'active',
          industry: 'Retail',
          subscriptionPlan: 'Enterprise',
          createdAt: '2024-01-15',
          address: {
            street: '123 Business St',
            city: 'Mumbai',
            state: 'Maharashtra',
            country: 'India'
          }
        },
        {
          id: '2',
          name: 'XYZ Ltd',
          code: 'XYZ',
          admin: 'Jane Smith',
          adminEmail: 'jane@xyzltd.com',
          employees: 75,
          stores: 3,
          status: 'active',
          industry: 'Manufacturing',
          subscriptionPlan: 'Professional',
          createdAt: '2024-02-20',
          address: {
            street: '456 Industrial Ave',
            city: 'Delhi',
            state: 'Delhi',
            country: 'India'
          }
        }
      ]
      
      setCompanies(mockCompanies)
      setError(null)
    } catch (error) {
      console.error('Error loading companies:', error)
      setError('Failed to load companies. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    const errors = {}
    
    if (!newCompany.name) {
      errors.name = 'Company name is required'
    } else if (newCompany.name.length < 2) {
      errors.name = 'Company name must be at least 2 characters'
    }
    
    if (!newCompany.code) {
      errors.code = 'Company code is required'
    } else if (newCompany.code.length < 2) {
      errors.code = 'Company code must be at least 2 characters'
    }
    
    if (!newCompany.adminName) {
      errors.adminName = 'Admin name is required'
    } else if (newCompany.adminName.length < 2) {
      errors.adminName = 'Admin name must be at least 2 characters'
    }
    
    if (!newCompany.adminEmail) {
      errors.adminEmail = 'Admin email is required'
    } else if (!/\S+@\S+\.\S+/.test(newCompany.adminEmail)) {
      errors.adminEmail = 'Admin email is invalid'
    }
    
    if (!newCompany.industry) {
      errors.industry = 'Industry is required'
    }
    
    setErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleCreateCompany = async () => {
    if (!validateForm()) return
    
    setLoading(true)
    try {
      // Mock API call - replace with actual implementation
      const newCompanyData: Company = {
        id: Date.now().toString(),
        name: newCompany.name,
        code: newCompany.code,
        admin: newCompany.adminName,
        adminEmail: newCompany.adminEmail,
        employees: 0,
        stores: 0,
        status: 'pending',
        industry: newCompany.industry,
        subscriptionPlan: newCompany.subscriptionPlan,
        createdAt: new Date().toISOString().split('T')[0],
        address: newCompany.address
      }
      
      setCompanies(prev => [...prev, newCompanyData])
      setShowCreateDialog(false)
      setNewCompany({
        name: '',
        code: '',
        adminName: '',
        adminEmail: '',
        adminPhone: '',
        industry: '',
        subscriptionPlan: 'enterprise',
        address: {
          street: '',
          city: '',
          state: '',
          country: 'India'
        }
      })
      setErrors({})
      setError(null)
    } catch (error) {
      console.error('Error creating company:', error)
      setError('Failed to create company. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleEditCompany = (company: Company) => {
    console.log('Edit company clicked:', company.name)
    setSelectedCompany(company)
    // TODO: Implement edit functionality
  }

  const handleDeleteCompany = (company: Company) => {
    console.log('Delete company clicked:', company.name)
    // TODO: Implement delete functionality with confirmation
  }

  const handleViewCompany = (company: Company) => {
    console.log('View company clicked:', company.name)
    router.push(`/admin/companies/${company.id}`)
  }

  const handleRefresh = () => {
    console.log('Refresh clicked')
    loadCompanies()
  }

  const handleExport = () => {
    console.log('Export clicked')
    // TODO: Implement export functionality
  }

  const handleFilter = () => {
    console.log('Filter clicked')
    // TODO: Implement filter functionality
  }

  const handleSearch = () => {
    console.log('Search clicked')
    // TODO: Implement search functionality
  }

  const handleBulkAction = () => {
    console.log('Bulk action clicked')
    // TODO: Implement bulk action functionality
  }

  const handleSettings = () => {
    console.log('Settings clicked')
    router.push('/admin/settings')
  }

  return (
    <ProtectedComponent allowedRoles={['super-admin', 'admin']}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                  <Building2 className="h-8 w-8 mr-3 text-blue-600" />
                  Company Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Manage all companies and their configurations
                </p>
              </div>
              <div className="flex space-x-3">
                <Button
                  onClick={handleRefresh}
                  variant="outline"
                  disabled={loading}
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  {loading ? 'Refreshing...' : 'Refresh'}
                </Button>
                <Button
                  onClick={handleExport}
                  variant="outline"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button
                  onClick={() => setShowCreateDialog(true)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Company
                </Button>
              </div>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </div>
            </div>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Building2 className="h-8 w-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Companies</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{companies.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Employees</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {companies.reduce((sum, company) => sum + company.employees, 0)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Store className="h-8 w-8 text-purple-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Stores</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {companies.reduce((sum, company) => sum + company.stores, 0)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <TrendingUp className="h-8 w-8 text-orange-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Companies</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {companies.filter(company => company.status === 'active').length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Companies Table */}
          <Card>
            <CardHeader>
              <CardTitle>Companies</CardTitle>
              <CardDescription>
                Manage all companies in the system
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">Loading companies...</span>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Company</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Admin</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Employees</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Stores</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Plan</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {companies.map((company) => (
                        <tr key={company.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{company.name}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{company.code}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="text-gray-900 dark:text-white">{company.admin}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{company.adminEmail}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-gray-900 dark:text-white">{company.employees}</td>
                          <td className="py-3 px-4 text-gray-900 dark:text-white">{company.stores}</td>
                          <td className="py-3 px-4">
                            <Badge 
                              variant={company.status === 'active' ? 'default' : 'secondary'}
                              className={company.status === 'active' ? 'bg-green-100 text-green-800' : ''}
                            >
                              {company.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-gray-900 dark:text-white">{company.subscriptionPlan}</td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              <Button
                                onClick={() => handleViewCompany(company)}
                                variant="outline"
                                size="sm"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                onClick={() => handleEditCompany(company)}
                                variant="outline"
                                size="sm"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                onClick={() => handleDeleteCompany(company)}
                                variant="outline"
                                size="sm"
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Create Company Dialog */}
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Company</DialogTitle>
                <DialogDescription>
                  Add a new company to the system
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Company Name</Label>
                    <Input
                      id="name"
                      value={newCompany.name}
                      onChange={(e) => setNewCompany(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter company name"
                    />
                    {errors.name && (
                      <p className="text-sm text-red-600 dark:text-red-400 flex items-center font-medium">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.name}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="code">Company Code</Label>
                    <Input
                      id="code"
                      value={newCompany.code}
                      onChange={(e) => setNewCompany(prev => ({ ...prev, code: e.target.value }))}
                      placeholder="Enter company code"
                    />
                    {errors.code && (
                      <p className="text-sm text-red-600 dark:text-red-400 flex items-center font-medium">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.code}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="adminName">Admin Name</Label>
                    <Input
                      id="adminName"
                      value={newCompany.adminName}
                      onChange={(e) => setNewCompany(prev => ({ ...prev, adminName: e.target.value }))}
                      placeholder="Enter admin name"
                    />
                    {errors.adminName && (
                      <p className="text-sm text-red-600 dark:text-red-400 flex items-center font-medium">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.adminName}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="adminEmail">Admin Email</Label>
                    <Input
                      id="adminEmail"
                      type="email"
                      value={newCompany.adminEmail}
                      onChange={(e) => setNewCompany(prev => ({ ...prev, adminEmail: e.target.value }))}
                      placeholder="Enter admin email"
                    />
                    {errors.adminEmail && (
                      <p className="text-sm text-red-600 dark:text-red-400 flex items-center font-medium">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.adminEmail}
                      </p>
                    )}
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="industry">Industry</Label>
                  <Select
                    value={newCompany.industry}
                    onValueChange={(value) => setNewCompany(prev => ({ ...prev, industry: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.industry && (
                    <p className="text-sm text-red-600 dark:text-red-400 flex items-center font-medium">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.industry}
                    </p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="subscriptionPlan">Subscription Plan</Label>
                  <Select
                    value={newCompany.subscriptionPlan}
                    onValueChange={(value) => setNewCompany(prev => ({ ...prev, subscriptionPlan: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select plan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">Basic</SelectItem>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  onClick={() => setShowCreateDialog(false)}
                  variant="outline"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateCompany}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating...
                    </div>
                  ) : (
                    'Create Company'
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </ProtectedComponent>
  )
}
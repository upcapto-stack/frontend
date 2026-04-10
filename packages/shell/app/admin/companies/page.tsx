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
import { legacyResourceActionPermissionAliases } from '@etelios/shared'
import { PermissionWrapper } from '@etelios/shared/components/auth/PermissionWrapper'
import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'

const COMPANY_ADMIN_PAGE_CODES = [
  ...legacyResourceActionPermissionAliases('settings', 'admin'),
  'manage_permission_matrix',
  'manage_companies',
]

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
    setError(null)
    try {
      // Fetch companies from backend API
      const response = await fetch('/api/admin/tenants', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...getBrowserApiHeaders(),
        },
        credentials: 'include',
      })

      if (response.ok) {
        const result = await response.json()
        const tenants = result.data || result || []
        
        // Transform backend tenant data to Company format
        const companies: Company[] = tenants.map((tenant: any) => ({
          id: tenant.id || tenant.tenantId || '',
          name: tenant.name || '',
          code: tenant.subdomain || tenant.code || '',
          admin: tenant.contact?.primaryContact || tenant.adminName || '',
          adminEmail: tenant.email || tenant.contact?.primaryEmail || '',
          employees: tenant.usage?.users || 0,
          stores: tenant.stores || 0,
          status: tenant.status?.toLowerCase() || 'active',
          industry: tenant.industry || '',
          subscriptionPlan: tenant.plan || 'Basic',
          createdAt: tenant.createdAt?.split('T')[0] || new Date().toISOString().split('T')[0],
          address: {
            street: tenant.address?.split(',')[0] || '',
            city: tenant.city || '',
            state: tenant.state || '',
            country: tenant.country || 'India'
          }
        }))
        
        setCompanies(companies)
        return
      } else {
        throw new Error(`Failed to load companies: ${response.statusText}`)
      }
    } catch (error: any) {
      console.error('Error loading companies:', error)
      setError(error.message || 'Failed to load companies from backend API.')
      // Don't use fallback data - show error to user
      setCompanies([])
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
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
    setError(null)
    try {
      // Transform to match API documentation format
      const subdomain = newCompany.code.toLowerCase().replace(/[^a-z0-9]/g, '')
      
      // Build address object (per documentation)
      const addressObj: any = {}
      if (newCompany.address.street) addressObj.street = newCompany.address.street
      if (newCompany.address.city) addressObj.city = newCompany.address.city
      if (newCompany.address.state) addressObj.state = newCompany.address.state
      if (newCompany.address.country) addressObj.country = newCompany.address.country
      
      // Normalize plan value
      let plan = 'Basic'
      if (newCompany.subscriptionPlan === 'enterprise') plan = 'Enterprise'
      else if (newCompany.subscriptionPlan === 'professional') plan = 'Professional'
      else if (newCompany.subscriptionPlan === 'trial') plan = 'Trial'
      
      // Call backend API to create tenant/company (per documentation: POST /api/tenants)
      const payload: any = {
        name: newCompany.name.trim(),
        email: newCompany.adminEmail.trim().toLowerCase(),
        subdomain: subdomain,
        phone: newCompany.adminPhone || undefined,
        plan: plan,
        primaryContact: newCompany.adminName || undefined,
        primaryEmail: newCompany.adminEmail || undefined,
        primaryPhone: newCompany.adminPhone || undefined,
        timezone: 'Asia/Kolkata',
        currency: 'INR',
        language: 'en',
        dateFormat: 'DD/MM/YYYY'
      }
      
      // Add address if any fields exist
      if (Object.keys(addressObj).length > 0) {
        payload.address = addressObj
      }
      
      // Remove undefined fields
      Object.keys(payload).forEach(key => {
        if (payload[key] === undefined) {
          delete payload[key]
        }
      })
      
      console.log('📤 Creating tenant with payload:', payload)
      
      const response = await fetch('/api/admin/tenants', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getBrowserApiHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || `Failed to create company: ${response.statusText}`)
      }

      const result = await response.json()
      const createdCompany = result.data || result

      // Update local state with created company
      const newCompanyData: Company = {
        id: createdCompany.id || Date.now().toString(),
        name: createdCompany.name || newCompany.name,
        code: newCompany.code,
        admin: newCompany.adminName,
        adminEmail: newCompany.adminEmail,
        employees: 0,
        stores: 0,
        status: createdCompany.status || 'pending',
        industry: createdCompany.industry || newCompany.industry,
        subscriptionPlan: createdCompany.plan || newCompany.subscriptionPlan,
        createdAt: createdCompany.createdAt || new Date().toISOString().split('T')[0],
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
      
      // Reload companies to get latest data from backend
      await loadCompanies()
    } catch (error: any) {
      console.error('Error creating company:', error)
      setError(error.message || 'Failed to create company. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleEditCompany = (company: Company) => {
    setSelectedCompany(company)
    // TODO: Implement edit functionality
  }

  const handleDeleteCompany = (company: Company) => {
    // TODO: Implement delete functionality with confirmation
  }

  const handleViewCompany = (company: Company) => {
    router.push(`/admin/companies/${company.id}`)
  }

  const handleRefresh = () => {
    loadCompanies()
  }

  const handleExport = () => {
    // TODO: Implement export functionality
  }

  const handleFilter = () => {
    // TODO: Implement filter functionality
  }

  const handleSearch = () => {
    // TODO: Implement search functionality
  }

  const handleBulkAction = () => {
    // TODO: Implement bulk action functionality
  }

  const handleSettings = () => {
    router.push('/admin/settings')
  }

  return (
    <PermissionWrapper codes={COMPANY_ADMIN_PAGE_CODES}>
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
    </PermissionWrapper>
  )
}
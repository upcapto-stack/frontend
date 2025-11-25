'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import AdminLayout from '@/components/layout/AdminLayout'
import { ArrowLeft, Building2, Globe, Mail, Phone, MapPin, CreditCard, Package, Save, X } from 'lucide-react'
import { apiClient } from '@/lib/api'

interface TenantFormData {
  name: string
  domain: string
  email: string
  phone: string
  address: string
  city: string
  country: string
  plan: 'basic' | 'premium' | 'enterprise'
  modules: string[]
  storageLimit: number
  primaryColor: string
  secondaryColor: string
}

export default function NewTenantPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<TenantFormData>({
    name: '',
    domain: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    plan: 'basic',
    modules: [],
    storageLimit: 25,
    primaryColor: '#3B82F6',
    secondaryColor: '#1E40AF'
  })

  const availableModules = [
    { id: 'hrms', name: 'HRMS', description: 'Human Resource Management' },
    { id: 'crm', name: 'CRM', description: 'Customer Relationship Management' },
    { id: 'financial', name: 'Financial', description: 'Financial Management' },
    { id: 'inventory', name: 'Inventory', description: 'Inventory Management' },
    { id: 'sales', name: 'Sales', description: 'Sales Management' }
  ]

  const plans = [
    { id: 'basic', name: 'Basic', price: '$29/month', storage: '25GB', users: '10 users' },
    { id: 'premium', name: 'Premium', price: '$99/month', storage: '100GB', users: '50 users' },
    { id: 'enterprise', name: 'Enterprise', price: '$299/month', storage: '500GB', users: 'Unlimited' }
  ]

  const handleInputChange = (field: keyof TenantFormData, value: Record<string, unknown>) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleModuleToggle = (moduleId: string) => {
    setFormData(prev => ({
      ...prev,
      modules: prev.modules.includes(moduleId)
        ? prev.modules.filter(m => m !== moduleId)
        : [...prev.modules, moduleId]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await apiClient.createTenant(formData)
      router.push('/super-admin?tab=tenants')
    } catch (error) {
      console.error('Error creating tenant:', error)
      alert('Error creating tenant. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className="mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Create New Tenant
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Set up a new tenant organization with modules and configuration
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2 text-blue-500" />
                  Basic Information
                </CardTitle>
                <CardDescription>
                  Enter the basic details for the new tenant
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Organization Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter organization name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="domain">Domain *</Label>
                    <div className="flex">
                      <Input
                        id="domain"
                        value={formData.domain}
                        onChange={(e) => handleInputChange('domain', e.target.value)}
                        placeholder="company-name"
                        required
                      />
                      <span className="flex items-center px-3 bg-gray-100 dark:bg-gray-700 border border-l-0 rounded-r-md text-sm text-gray-600 dark:text-gray-400">
                        .etelios.com
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mail className="h-5 w-5 mr-2 text-green-500" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="admin@company.com"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+1-555-0123"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="123 Business St"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      placeholder="USA"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Plan Selection */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="h-5 w-5 mr-2 text-purple-500" />
                  Subscription Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {plans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.plan === plan.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                      }`}
                      onClick={() => handleInputChange('plan', plan.id)}
                    >
                      <h3 className="font-semibold text-lg">{plan.name}</h3>
                      <p className="text-2xl font-bold text-blue-600 my-2">{plan.price}</p>
                      <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <li>• {plan.storage} storage</li>
                        <li>• {plan.users}</li>
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Module Selection */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="h-5 w-5 mr-2 text-orange-500" />
                  Modules
                </CardTitle>
                <CardDescription>
                  Select the modules to enable for this tenant
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {availableModules.map((module) => (
                    <div
                      key={module.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.modules.includes(module.id)
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                      }`}
                      onClick={() => handleModuleToggle(module.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{module.name}</h3>
                        {formData.modules.includes(module.id) && (
                          <Badge className="bg-green-500 text-white">Enabled</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {module.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-4 pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading || !formData.name || !formData.domain || !formData.email}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Save className="h-4 w-4 mr-2" />
                {loading ? 'Creating...' : 'Create Tenant'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}
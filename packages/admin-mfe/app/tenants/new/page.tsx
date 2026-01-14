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
  subdomain: string // Optional - will auto-generate if empty
  email: string
  phone: string
  address: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  plan: 'Trial' | 'Basic' | 'Professional' | 'Enterprise' | 'Enterprise Plus'
  modules: string[]
  timezone: string
  currency: string
  language: string
  dateFormat: string
  primaryContact: string
}

export default function NewTenantPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<TenantFormData>({
    name: '',
    subdomain: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      pincode: ''
    },
    plan: 'Basic',
    modules: [],
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    language: 'en',
    dateFormat: 'DD/MM/YYYY',
    primaryContact: ''
  })

  const availableModules = [
    { id: 'hr', name: 'HR', description: 'Human Resource Management' },
    { id: 'crm', name: 'CRM', description: 'Customer Relationship Management' },
    { id: 'financial', name: 'Financial', description: 'Financial Management' },
    { id: 'inventory', name: 'Inventory', description: 'Inventory Management' },
    { id: 'sales', name: 'Sales', description: 'Sales Management' },
    { id: 'purchase', name: 'Purchase', description: 'Purchase Management' },
    { id: 'analytics', name: 'Analytics', description: 'Analytics & Reporting' },
    { id: 'reports', name: 'Reports', description: 'Advanced Reports' }
  ]

  const plans = [
    { id: 'Trial', name: 'Trial', price: 'Free', storage: '5GB', users: '10 users', trialDays: 30 },
    { id: 'Basic', name: 'Basic', price: '₹10,000/month', storage: '25GB', users: '25 users' },
    { id: 'Professional', name: 'Professional', price: '₹25,000/month', storage: '50GB', users: '100 users' },
    { id: 'Enterprise', name: 'Enterprise', price: '₹50,000/month', storage: '100GB', users: 'Unlimited' },
    { id: 'Enterprise Plus', name: 'Enterprise Plus', price: '₹1,00,000/year', storage: '500GB', users: 'Unlimited' }
  ]

  const handleInputChange = (field: keyof TenantFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAddressChange = (field: keyof TenantFormData['address'], value: string) => {
    setFormData(prev => ({
      ...prev,
      address: {
        ...prev.address,
        [field]: value
      }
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
      // Transform form data to match API documentation format
      const payload: any = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone || undefined,
        plan: formData.plan,
        modules: formData.modules,
        timezone: formData.timezone,
        currency: formData.currency,
        language: formData.language,
        dateFormat: formData.dateFormat,
        primaryContact: formData.primaryContact || undefined
      }

      // Add subdomain if provided
      if (formData.subdomain.trim()) {
        payload.subdomain = formData.subdomain.trim().toLowerCase()
      }

      // Add address (object format if any address fields filled, otherwise string)
      const hasAddressFields = formData.address.street || formData.address.city || 
                               formData.address.state || formData.address.country
      
      if (hasAddressFields) {
        payload.address = {
          street: formData.address.street || undefined,
          city: formData.address.city || undefined,
          state: formData.address.state || undefined,
          country: formData.address.country || undefined,
          pincode: formData.address.pincode || undefined
        }
        // Remove undefined fields
        Object.keys(payload.address).forEach(key => {
          if (payload.address[key] === undefined) {
            delete payload.address[key]
          }
        })
        // If address object is empty, don't send it
        if (Object.keys(payload.address).length === 0) {
          delete payload.address
        }
      }

      // Remove undefined fields
      Object.keys(payload).forEach(key => {
        if (payload[key] === undefined) {
          delete payload[key]
        }
      })

      console.log('📤 Sending tenant creation payload:', payload)
      await apiClient.createTenant(payload)
      alert('✅ Tenant created successfully!')
      router.push('/super-admin?tab=tenants')
    } catch (error: any) {
      console.error('❌ Error creating tenant:', error)
      const errorMessage = error?.response?.data?.message || 
                          error?.message || 
                          'Error creating tenant. Please try again.'
      alert(`❌ ${errorMessage}`)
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
                      minLength={2}
                      maxLength={200}
                    />
                  </div>
                  <div>
                    <Label htmlFor="subdomain">Subdomain (Optional)</Label>
                    <div className="flex">
                      <Input
                        id="subdomain"
                        value={formData.subdomain}
                        onChange={(e) => handleInputChange('subdomain', e.target.value)}
                        placeholder="company-name"
                        pattern="[a-z0-9]+"
                        title="Only lowercase letters and numbers"
                      />
                      <span className="flex items-center px-3 bg-gray-100 dark:bg-gray-700 border border-l-0 rounded-r-md text-sm text-gray-600 dark:text-gray-400">
                        .etelios.com
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Leave empty to auto-generate from name</p>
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
                      placeholder="+91-9876543210"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="primaryContact">Primary Contact Name</Label>
                  <Input
                    id="primaryContact"
                    value={formData.primaryContact}
                    onChange={(e) => handleInputChange('primaryContact', e.target.value)}
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Address (Optional)</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Input
                        placeholder="Street Address"
                        value={formData.address.street}
                        onChange={(e) => handleAddressChange('street', e.target.value)}
                      />
                    </div>
                    <div>
                      <Input
                        placeholder="City"
                        value={formData.address.city}
                        onChange={(e) => handleAddressChange('city', e.target.value)}
                      />
                    </div>
                    <div>
                      <Input
                        placeholder="State/Province"
                        value={formData.address.state}
                        onChange={(e) => handleAddressChange('state', e.target.value)}
                      />
                    </div>
                    <div>
                      <Input
                        placeholder="Country"
                        value={formData.address.country}
                        onChange={(e) => handleAddressChange('country', e.target.value)}
                      />
                    </div>
                    <div>
                      <Input
                        placeholder="Pincode/ZIP"
                        value={formData.address.pincode}
                        onChange={(e) => handleAddressChange('pincode', e.target.value)}
                      />
                    </div>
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                        {plan.trialDays && <li>• {plan.trialDays} days trial</li>}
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

            {/* Settings */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2 text-indigo-500" />
                  Settings
                </CardTitle>
                <CardDescription>
                  Configure default settings for this tenant
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="timezone">Timezone</Label>
                    <Input
                      id="timezone"
                      value={formData.timezone}
                      onChange={(e) => handleInputChange('timezone', e.target.value)}
                      placeholder="Asia/Kolkata"
                    />
                  </div>
                  <div>
                    <Label htmlFor="currency">Currency</Label>
                    <Input
                      id="currency"
                      value={formData.currency}
                      onChange={(e) => handleInputChange('currency', e.target.value)}
                      placeholder="INR"
                      maxLength={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="language">Language</Label>
                    <Input
                      id="language"
                      value={formData.language}
                      onChange={(e) => handleInputChange('language', e.target.value)}
                      placeholder="en"
                      maxLength={2}
                    />
                  </div>
                  <div>
                    <Label htmlFor="dateFormat">Date Format</Label>
                    <Input
                      id="dateFormat"
                      value={formData.dateFormat}
                      onChange={(e) => handleInputChange('dateFormat', e.target.value)}
                      placeholder="DD/MM/YYYY"
                    />
                  </div>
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
                disabled={loading || !formData.name || !formData.email}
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
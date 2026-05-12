'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import AdminLayout from '@/components/layout/AdminLayout'
import { ArrowLeft, Building2, Globe, Mail, Phone, MapPin, CreditCard, Package, Save, X, Copy, Check, AlertCircle, CheckCircle2 } from 'lucide-react'

interface TenantFormData {
  name: string
  subdomain: string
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

interface CreatedTenantData {
  tenantName: string
  adminEmail: string
  adminPassword: string
  superAdminEmail?: string
  superAdminPassword?: string
}

export default function NewCompanyPage() {
  const router = useRouter()
  const token = useAuthStore((state) => state.token)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitSuccess, setSubmitSuccess] = useState('')
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [createdTenantData, setCreatedTenantData] = useState<CreatedTenantData | null>(null)
  const [copiedField, setCopiedField] = useState<string>('')
  const [confirmSaved, setConfirmSaved] = useState(false)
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

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      setTimeout(() => setCopiedField(''), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
      alert('Failed to copy to clipboard')
    }
  }

  const handleCloseModal = () => {
    if (!confirmSaved) {
      const confirmed = window.confirm(
        '⚠️ WARNING: Have you saved the temporary passwords?\n\n' +
        'Once you close this modal, you will NOT be able to retrieve these passwords again!\n\n' +
        'Click OK only if you have saved the passwords.'
      )
      if (!confirmed) return
    }
    setShowPasswordModal(false)
    setCreatedTenantData(null)
    setConfirmSaved(false)
    router.push('/super-admin?tab=tenants')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')
    setSubmitSuccess('')

    if (!token) {
      setSubmitError('Session expired. Please log in again.')
      return
    }

    setLoading(true)

    try {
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

      if (formData.subdomain.trim()) {
        payload.subdomain = formData.subdomain.trim().toLowerCase()
      }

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
        Object.keys(payload.address).forEach(key => {
          if (payload.address[key] === undefined) {
            delete payload.address[key]
          }
        })
        if (Object.keys(payload.address).length === 0) {
          delete payload.address
        }
      }

      Object.keys(payload).forEach(key => {
        if (payload[key] === undefined) {
          delete payload[key]
        }
      })

      const res = await fetch('/api/admin/companies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })

      const result = await res.json().catch(() => null)

      if (!res.ok || (result && result.success === false)) {
        setSubmitError(result?.message || result?.error || 'Failed to create company. Please try again.')
        return
      }

      // Temporary-password flow (existing UI) — backend may return adminUser + temporaryPassword
      const data = result?.data ?? result
      const adminUser = data?.adminUser ?? result?.adminUser
      const superAdminUser = data?.superAdminUser ?? result?.superAdminUser
      const tenant = data?.tenant ?? data ?? result

      if (adminUser?.temporaryPassword) {
        setCreatedTenantData({
          tenantName: tenant?.name ?? formData.name,
          adminEmail: adminUser.email ?? formData.email,
          adminPassword: adminUser.temporaryPassword,
          superAdminEmail: superAdminUser?.email,
          superAdminPassword: superAdminUser?.temporaryPassword,
        })
        setShowPasswordModal(true)
        return
      }

      setSubmitSuccess('Company created')
      setTimeout(() => router.push('/super-admin?tab=tenants'), 800)
    } catch (error: any) {
      setSubmitError(error?.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        <div className="max-w-4xl mx-auto">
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
              Create New Company
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Set up a new company (tenant) with modules and configuration
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {submitError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800 dark:border-red-700 dark:bg-red-900/20 dark:text-red-200"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
                <p className="text-sm">{submitError}</p>
              </div>
            )}
            {submitSuccess && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-lg border border-green-300 bg-green-50 p-4 text-green-800 dark:border-green-700 dark:bg-green-900/20 dark:text-green-200"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0" />
                <p className="text-sm">{submitSuccess}</p>
              </div>
            )}

            {/* Basic Information */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2 text-blue-500" />
                  Basic Information
                </CardTitle>
                <CardDescription>
                  Enter the basic details for the new company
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
                  Select the modules to enable for this company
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
                  Configure default settings for this company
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
                {loading ? 'Creating...' : 'Create Company'}
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Password Display Modal */}
      {showPasswordModal && createdTenantData && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl bg-white dark:bg-gray-800 border-2 border-yellow-500 dark:border-yellow-600 shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
              <CardTitle className="flex items-center text-2xl">
                <AlertCircle className="h-6 w-6 mr-3" />
                🔐 Temporary Passwords - SAVE IMMEDIATELY!
              </CardTitle>
              <CardDescription className="text-yellow-100">
                ⚠️ These passwords will NOT be shown again! Copy and save them securely.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              {/* Tenant Name */}
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                  Company Created: {createdTenantData.tenantName}
                </h3>
              </div>

              {/* Admin User Credentials */}
              <div className="space-y-3">
                <h4 className="text-md font-semibold text-gray-900 dark:text-white flex items-center">
                  <Mail className="h-4 w-4 mr-2 text-green-600" />
                  Admin User Credentials
                </h4>
                
                <div className="space-y-2">
                  <Label>Email</Label>
                  <div className="flex gap-2">
                    <Input
                      value={createdTenantData.adminEmail}
                      readOnly
                      className="flex-1 font-mono bg-gray-50 dark:bg-gray-900"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(createdTenantData.adminEmail, 'adminEmail')}
                    >
                      {copiedField === 'adminEmail' ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Temporary Password</Label>
                  <div className="flex gap-2">
                    <Input
                      value={createdTenantData.adminPassword}
                      readOnly
                      className="flex-1 font-mono text-lg font-bold bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500 dark:border-yellow-600"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(createdTenantData.adminPassword, 'adminPassword')}
                      className="border-yellow-500 dark:border-yellow-600"
                    >
                      {copiedField === 'adminPassword' ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Super Admin Credentials (if exists) */}
              {createdTenantData.superAdminEmail && createdTenantData.superAdminPassword && (
                <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="text-md font-semibold text-gray-900 dark:text-white flex items-center">
                    <Mail className="h-4 w-4 mr-2 text-purple-600" />
                    Super Admin Credentials
                  </h4>
                  
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <div className="flex gap-2">
                      <Input
                        value={createdTenantData.superAdminEmail}
                        readOnly
                        className="flex-1 font-mono bg-gray-50 dark:bg-gray-900"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(createdTenantData.superAdminEmail!, 'superAdminEmail')}
                      >
                        {copiedField === 'superAdminEmail' ? (
                          <Check className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Temporary Password</Label>
                    <div className="flex gap-2">
                      <Input
                        value={createdTenantData.superAdminPassword}
                        readOnly
                        className="flex-1 font-mono text-lg font-bold bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500 dark:border-yellow-600"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(createdTenantData.superAdminPassword!, 'superAdminPassword')}
                        className="border-yellow-500 dark:border-yellow-600"
                      >
                        {copiedField === 'superAdminPassword' ? (
                          <Check className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Warning Message */}
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-700 rounded-lg p-4">
                <h5 className="font-semibold text-red-900 dark:text-red-100 mb-2 flex items-center">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  Important Security Notice
                </h5>
                <ul className="text-sm text-red-800 dark:text-red-200 space-y-1 list-disc list-inside">
                  <li>These temporary passwords must be changed on first login</li>
                  <li>Copy and save them securely before closing this dialog</li>
                  <li>You will NOT be able to retrieve these passwords again</li>
                  <li>Share credentials securely with the respective users</li>
                </ul>
              </div>

              {/* Confirmation Checkbox */}
              <div className="flex items-start space-x-3 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                <input
                  type="checkbox"
                  id="confirmSaved"
                  checked={confirmSaved}
                  onChange={(e) => setConfirmSaved(e.target.checked)}
                  className="mt-1 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="confirmSaved" className="text-sm text-gray-900 dark:text-gray-100 cursor-pointer">
                  <span className="font-semibold">I confirm that I have saved these temporary passwords securely.</span>
                  <br />
                  <span className="text-gray-600 dark:text-gray-400">
                    I understand they cannot be recovered after closing this dialog.
                  </span>
                </label>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  onClick={handleCloseModal}
                  disabled={!confirmSaved}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  I Have Saved - Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </AdminLayout>
  )
}

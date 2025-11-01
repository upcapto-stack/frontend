'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import AdminLayout from '@/components/layout/AdminLayout'
import { Building2, ArrowLeft, Save, X, Info, X as XIcon, Info as InfoIcon } from 'lucide-react'

export default function AddTenantPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    domain: '',
    email: '',
    plan: 'basic',
    status: 'active'
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Handle form submission
    console.log('Adding tenant:', formData)
    
    setLoading(false)
    router.push('/admin/super-admin')
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Add New Tenant
          </h1>
          <p className="text-gray-200 mt-2">
            Create a new tenant company in the system
          </p>
        </div>

        {/* Form */}
        <div className="max-w-2xl">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Company Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  Company Information
                </h3>
                
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-gray-200">
                    Company Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter company name"
                    className="mt-1 bg-white/20 border-white/30 text-white"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="domain" className="text-sm font-medium text-gray-200">
                    Domain *
                  </Label>
                  <Input
                    id="domain"
                    type="text"
                    value={formData.domain}
                    onChange={(e) => handleInputChange('domain', e.target.value)}
                    placeholder="company.etelios.com"
                    className="mt-1 bg-white/20 border-white/30 text-white"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-gray-200">
                    Contact Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="admin@company.com"
                    className="mt-1 bg-white/20 border-white/30 text-white"
                    required
                  />
                </div>
              </div>

              {/* Plan Selection */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  Subscription Plan
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { id: 'basic', name: 'Basic', price: '$29/month', features: ['Up to 10 users', 'Basic features'] },
                    { id: 'premium', name: 'Premium', price: '$99/month', features: ['Up to 50 users', 'Advanced features'] },
                    { id: 'enterprise', name: 'Enterprise', price: '$299/month', features: ['Unlimited users', 'All features'] }
                  ].map((plan) => (
                    <div
                      key={plan.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        formData.plan === plan.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-white/30 hover:border-gray-400 dark:hover:border-gray-500'
                      }`}
                      onClick={() => handleInputChange('plan', plan.id)}
                    >
                      <div className="text-center">
                        <h4 className="font-semibold text-white">{plan.name}</h4>
                        <p className="text-sm text-gray-200">{plan.price}</p>
                        <ul className="mt-2 text-xs text-gray-200">
                          {plan.features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div>
                <Label htmlFor="status" className="text-sm font-medium text-gray-200">
                  Initial Status
                </Label>
                <select
                  id="status"
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-white/20">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="text-gray-200"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import AdminLayout from '@/components/layout/AdminLayout'
import { Building2, ArrowLeft, Save, X, Info, X as XIcon, Info as InfoIcon } from 'lucide-react'

export default function AddTenantPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    domain: '',
    email: '',
    plan: 'basic',
    status: 'active'
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Handle form submission
    console.log('Adding tenant:', formData)
    
    setLoading(false)
    router.push('/admin/super-admin')
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  
  const handleLoadingdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divCreatingSaveclassNameh4w4mr2CreateTenant = () => {
    console.log('{loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Create Tenant
                    </>
                  )} clicked');
    // TODO: Implement {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Create Tenant
                    </>
                  )} functionality
  };
return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Add New Tenant
          </h1>
          <p className="text-gray-200 mt-2">
            Create a new tenant company in the system
          </p>
        </div>

        {/* Form */}
        <div className="max-w-2xl">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Company Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  Company Information
                </h3>
                
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-gray-200">
                    Company Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter company name"
                    className="mt-1 bg-white/20 border-white/30 text-white"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="domain" className="text-sm font-medium text-gray-200">
                    Domain *
                  </Label>
                  <Input
                    id="domain"
                    type="text"
                    value={formData.domain}
                    onChange={(e) => handleInputChange('domain', e.target.value)}
                    placeholder="company.etelios.com"
                    className="mt-1 bg-white/20 border-white/30 text-white"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-gray-200">
                    Contact Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="admin@company.com"
                    className="mt-1 bg-white/20 border-white/30 text-white"
                    required
                  />
                </div>
              </div>

              {/* Plan Selection */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  Subscription Plan
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { id: 'basic', name: 'Basic', price: '$29/month', features: ['Up to 10 users', 'Basic features'] },
                    { id: 'premium', name: 'Premium', price: '$99/month', features: ['Up to 50 users', 'Advanced features'] },
                    { id: 'enterprise', name: 'Enterprise', price: '$299/month', features: ['Unlimited users', 'All features'] }
                  ].map((plan) => (
                    <div
                      key={plan.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        formData.plan === plan.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-white/30 hover:border-gray-400 dark:hover:border-gray-500'
                      }`}
                      onClick={() => handleInputChange('plan', plan.id)}
                    >
                      <div className="text-center">
                        <h4 className="font-semibold text-white">{plan.name}</h4>
                        <p className="text-sm text-gray-200">{plan.price}</p>
                        <ul className="mt-2 text-xs text-gray-200">
                          {plan.features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div>
                <Label htmlFor="status" className="text-sm font-medium text-gray-200">
                  Initial Status
                </Label>
                <select
                  id="status"
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-white/20">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="text-gray-200"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Buttontype="submit"
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleLoadingdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divCreatingSaveclassNameh4w4mr2CreateTenant}>
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Create Tenant
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}


              </div>
            </form>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}


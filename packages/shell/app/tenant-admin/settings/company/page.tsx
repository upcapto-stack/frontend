'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Building2, Save, Mail, Phone, MapPin, Globe } from 'lucide-react'
import { apiUtils } from '@/lib/api-client'

interface CompanyData {
  name: string
  domain: string
  email: string
  phone: string
  address: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  timezone: string
  currency: string
  language: string
}

export default function TenantCompanyPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [company, setCompany] = useState<CompanyData>({
    name: '',
    domain: '',
    email: '',
    phone: '',
    address: { street: '', city: '', state: '', country: '', pincode: '' },
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    language: 'en'
  })

  useEffect(() => {
    fetchCompany()
  }, [])

  const fetchCompany = async () => {
    try {
      setLoading(true)
      const response = await apiUtils.get<{ data: CompanyData }>('/api/tenants/company')
      if (response.data) {
        setCompany(response.data)
      }
    } catch (error) {
      console.error('Error fetching company:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await apiUtils.put('/api/tenants/company', company)
      alert('Company details updated successfully!')
    } catch (error: any) {
      console.error('Error saving company:', error)
      alert(error?.response?.data?.message || 'Failed to save company details.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading company details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
        <div className="mb-6 flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={() => router.push('/tenant-admin/settings')} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Company Details</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your company information</p>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Company Name *</Label>
                <Input id="name" value={company.name} onChange={(e) => setCompany({...company, name: e.target.value})} required />
              </div>
              <div>
                <Label htmlFor="domain">Domain</Label>
                <Input id="domain" value={company.domain} onChange={(e) => setCompany({...company, domain: e.target.value})} />
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" value={company.email} onChange={(e) => setCompany({...company, email: e.target.value})} required />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={company.phone} onChange={(e) => setCompany({...company, phone: e.target.value})} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="street">Street Address</Label>
              <Input id="street" value={company.address.street} onChange={(e) => setCompany({...company, address: {...company.address, street: e.target.value}})} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city">City</Label>
                <Input id="city" value={company.address.city} onChange={(e) => setCompany({...company, address: {...company.address, city: e.target.value}})} />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input id="state" value={company.address.state} onChange={(e) => setCompany({...company, address: {...company.address, state: e.target.value}})} />
              </div>
              <div>
                <Label htmlFor="country">Country</Label>
                <Input id="country" value={company.address.country} onChange={(e) => setCompany({...company, address: {...company.address, country: e.target.value}})} />
              </div>
              <div>
                <Label htmlFor="pincode">Pincode</Label>
                <Input id="pincode" value={company.address.pincode} onChange={(e) => setCompany({...company, address: {...company.address, pincode: e.target.value}})} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="timezone">Timezone</Label>
                <Input id="timezone" value={company.timezone} onChange={(e) => setCompany({...company, timezone: e.target.value})} />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Input id="currency" value={company.currency} onChange={(e) => setCompany({...company, currency: e.target.value})} maxLength={3} />
              </div>
              <div>
                <Label htmlFor="language">Language</Label>
                <Input id="language" value={company.language} onChange={(e) => setCompany({...company, language: e.target.value})} maxLength={2} />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end space-x-4">
          <Button variant="outline" onClick={() => router.push('/tenant-admin/settings')}>Cancel</Button>
          <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Save className="h-4 w-4 mr-2" />{saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </AdminLayout>
  )
}

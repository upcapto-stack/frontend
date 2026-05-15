'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Heart, Save, Upload, X } from 'lucide-react'
import { apiUtils } from '@/lib/api-client'

interface BrandingData {
  primaryColor: string
  secondaryColor: string
  logo?: string
  favicon?: string
  companyName: string
  customCSS?: string
}

export default function TenantBrandingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [branding, setBranding] = useState<BrandingData>({
    primaryColor: '#3B82F6',
    secondaryColor: '#1E40AF',
    companyName: '',
    customCSS: ''
  })

  useEffect(() => {
    fetchBranding()
  }, [])

  const fetchBranding = async () => {
    try {
      setLoading(true)
      const response = await apiUtils.get<{ data: BrandingData }>('/api/tenant/branding')
      if (response.data) {
        setBranding(response.data)
      }
    } catch (error) {
      console.error('Error fetching branding:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await apiUtils.put('/api/tenant/branding', branding)
      alert('Branding updated successfully!')
    } catch (error: any) {
      console.error('Error saving branding:', error)
      alert(error?.response?.data?.message || 'Failed to save branding. Please try again.')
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
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading branding settings...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
        <div className="mb-6 flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/tenant-admin/settings')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Branding & Theme
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Customize your company&apos;s branding and appearance
            </p>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Company Branding</CardTitle>
            <CardDescription>Configure your company&apos;s visual identity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="companyName">Company Name</Label>
              <Input
                id="companyName"
                value={branding.companyName}
                onChange={(e) => setBranding({ ...branding, companyName: e.target.value })}
                placeholder="Your Company Name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="primaryColor">Primary Color</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="primaryColor"
                    type="color"
                    value={branding.primaryColor}
                    onChange={(e) => setBranding({ ...branding, primaryColor: e.target.value })}
                    className="h-10 w-20"
                  />
                  <Input
                    type="text"
                    value={branding.primaryColor}
                    onChange={(e) => setBranding({ ...branding, primaryColor: e.target.value })}
                    placeholder="#3B82F6"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="secondaryColor">Secondary Color</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="secondaryColor"
                    type="color"
                    value={branding.secondaryColor}
                    onChange={(e) => setBranding({ ...branding, secondaryColor: e.target.value })}
                    className="h-10 w-20"
                  />
                  <Input
                    type="text"
                    value={branding.secondaryColor}
                    onChange={(e) => setBranding({ ...branding, secondaryColor: e.target.value })}
                    placeholder="#1E40AF"
                  />
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="logo">Company Logo</Label>
              <div className="mt-2 flex items-center space-x-4">
                {branding.logo && (
                  <img src={branding.logo} alt="Logo" className="h-20 w-20 object-contain" />
                )}
                <Button variant="outline" type="button">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Logo
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="favicon">Favicon</Label>
              <div className="mt-2 flex items-center space-x-4">
                {branding.favicon && (
                  <img src={branding.favicon} alt="Favicon" className="h-8 w-8 object-contain" />
                )}
                <Button variant="outline" type="button">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Favicon
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="customCSS">Custom CSS</Label>
              <textarea
                id="customCSS"
                value={branding.customCSS || ''}
                onChange={(e) => setBranding({ ...branding, customCSS: e.target.value })}
                placeholder="Enter custom CSS code..."
                rows={6}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-mono text-sm"
              />
            </div>

            <div className="flex items-center justify-end space-x-4 pt-4">
              <Button
                variant="outline"
                onClick={() => router.push('/tenant-admin/settings')}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

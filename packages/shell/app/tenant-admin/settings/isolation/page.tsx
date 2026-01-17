'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Lock, CheckCircle, AlertCircle } from 'lucide-react'
import { apiUtils } from '@/lib/api-client'

interface IsolationSettings {
  dataIsolation: boolean
  networkIsolation: boolean
  databaseIsolation: boolean
  complianceLevel: 'standard' | 'enhanced' | 'maximum'
}

export default function TenantIsolationPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [settings, setSettings] = useState<IsolationSettings>({
    dataIsolation: true,
    networkIsolation: false,
    databaseIsolation: false,
    complianceLevel: 'standard'
  })

  useEffect(() => {
    fetchIsolation()
  }, [])

  const fetchIsolation = async () => {
    try {
      setLoading(true)
      const response = await apiUtils.get<{ data: IsolationSettings }>('/api/tenant/isolation')
      if (response.data) {
        setSettings(response.data)
      }
    } catch (error) {
      console.error('Error fetching isolation settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      await apiUtils.put('/api/tenant/isolation', settings)
      alert('Isolation settings updated successfully!')
    } catch (error: any) {
      console.error('Error saving isolation settings:', error)
      alert(error?.response?.data?.message || 'Failed to save settings.')
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading isolation settings...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto">
        <div className="mb-6 flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={() => router.push('/tenant-admin/settings')} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Data Isolation</h1>
            <p className="text-gray-600 dark:text-gray-400">Configure data isolation and security settings</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Isolation Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Data Isolation</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Isolate tenant data from other tenants</p>
              </div>
              <input type="checkbox" checked={settings.dataIsolation} onChange={(e) => setSettings({...settings, dataIsolation: e.target.checked})} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Network Isolation</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Isolate network traffic</p>
              </div>
              <input type="checkbox" checked={settings.networkIsolation} onChange={(e) => setSettings({...settings, networkIsolation: e.target.checked})} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Database Isolation</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Use separate database instance</p>
              </div>
              <input type="checkbox" checked={settings.databaseIsolation} onChange={(e) => setSettings({...settings, databaseIsolation: e.target.checked})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Compliance Level</label>
              <select value={settings.complianceLevel} onChange={(e) => setSettings({...settings, complianceLevel: e.target.value as any})} className="w-full px-3 py-2 border rounded-lg">
                <option value="standard">Standard</option>
                <option value="enhanced">Enhanced</option>
                <option value="maximum">Maximum</option>
              </select>
            </div>
            <div className="flex justify-end space-x-4 pt-4">
              <Button variant="outline" onClick={() => router.push('/tenant-admin/settings')}>Cancel</Button>
              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white">Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

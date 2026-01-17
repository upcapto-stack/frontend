'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, TrendingUp, Server, Database, Users } from 'lucide-react'
import { apiUtils } from '@/lib/api-client'

interface ScalingOptions {
  currentPlan: string
  availablePlans: Array<{
    id: string
    name: string
    price: number
    features: string[]
  }>
  currentResources: {
    users: number
    storage: number
    apiCalls: number
  }
}

export default function TenantScalingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [scaling, setScaling] = useState<ScalingOptions | null>(null)

  useEffect(() => {
    fetchScaling()
  }, [])

  const fetchScaling = async () => {
    try {
      setLoading(true)
      const response = await apiUtils.get<{ data: ScalingOptions }>('/api/tenant/scaling')
      if (response.data) {
        setScaling(response.data)
      }
    } catch (error) {
      console.error('Error fetching scaling options:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading scaling options...</p>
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
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Scaling & Resources</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your resource scaling and plan upgrades</p>
          </div>
        </div>

        {scaling && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Plan: {scaling.currentPlan}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Users className="h-5 w-5 text-blue-600 mb-2" />
                    <p className="text-2xl font-bold">{scaling.currentResources.users}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Users</p>
                  </div>
                  <div>
                    <Database className="h-5 w-5 text-green-600 mb-2" />
                    <p className="text-2xl font-bold">{scaling.currentResources.storage}GB</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Storage</p>
                  </div>
                  <div>
                    <Server className="h-5 w-5 text-purple-600 mb-2" />
                    <p className="text-2xl font-bold">{scaling.currentResources.apiCalls.toLocaleString()}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">API Calls</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Available Plans</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {scaling.availablePlans.map((plan) => (
                    <div key={plan.id} className="p-4 border rounded-lg">
                      <h3 className="font-semibold text-lg mb-2">{plan.name}</h3>
                      <p className="text-2xl font-bold text-blue-600 mb-4">₹{plan.price.toLocaleString()}/month</p>
                      <ul className="space-y-2 mb-4">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="text-sm text-gray-600 dark:text-gray-400">• {feature}</li>
                        ))}
                      </ul>
                      <Button className="w-full">Upgrade to {plan.name}</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

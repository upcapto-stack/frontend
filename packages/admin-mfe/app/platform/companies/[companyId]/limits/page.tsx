'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import AdminLayout from '@/components/layout/AdminLayout'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, ArrowLeft, TrendingUp, Database, Users, FileText, Activity, Shield, Eye, BarChart3 } from 'lucide-react'
import Link from 'next/link'

interface ResourceLimits {
  storage: {
    limit: number
    unit: 'GB'
    plan: string
  }
  users: {
    limit: number
    plan: string
  }
  apiCalls: {
    limit: number
    period: 'month'
    plan: string
  }
  documents: {
    limit: number
    plan: string
  }
  modules: string[]
  features: {
    customBranding: boolean
    apiAccess: boolean
    advancedReports: boolean
    prioritySupport: boolean
  }
}

interface CompanyLimitsPageProps {
  params: Promise<{ companyId: string }>
}

export default function CompanyLimitsPage({ params }: CompanyLimitsPageProps) {
  const router = useRouter()
  const resolvedParams = use(params)
  const [limits, setLimits] = useState<ResourceLimits | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLimits = async () => {
      setLoading(true)
      try {
        // TODO: Replace with actual API call using service layer
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const demoLimits: ResourceLimits = {
          storage: {
            limit: 100,
            unit: 'GB',
            plan: 'Enterprise'
          },
          users: {
            limit: 150,
            plan: 'Enterprise'
          },
          apiCalls: {
            limit: 200000,
            period: 'month',
            plan: 'Enterprise'
          },
          documents: {
            limit: 10000,
            plan: 'Enterprise'
          },
          modules: ['hr', 'crm', 'financial', 'inventory', 'sales', 'analytics'],
          features: {
            customBranding: true,
            apiAccess: true,
            advancedReports: true,
            prioritySupport: true
          }
        }
        
        setLimits(demoLimits)
      } catch (error) {
        console.error('Error fetching limits:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchLimits()
  }, [resolvedParams.companyId])

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-200">Loading resource limits...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!limits) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <TrendingUp className="mx-auto h-12 w-12 text-gray-200" />
            <h3 className="mt-2 text-sm font-medium text-white">Resource limits not found</h3>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Button
              variant="outline"
              onClick={() => router.push(`/platform/companies/${resolvedParams.companyId}/overview`)}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Overview</span>
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Resource Limits
              </h1>
              <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/50">
                READ-ONLY
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Link href={`/platform/companies/${resolvedParams.companyId}/overview`}>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Overview
                </Button>
              </Link>
              <Link href={`/platform/companies/${resolvedParams.companyId}/usage`}>
                <Button variant="outline" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Usage
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-gray-200 mt-2">
            Platform Admin - READ-ONLY Resource Limits. Limit management is tenant-operational.
          </p>
        </div>

        {/* Resource Limits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center text-white">
                <Database className="h-5 w-5 mr-2 text-blue-400" />
                Storage Limit
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-white">
                  {limits.storage.limit} {limits.storage.unit}
                </p>
                <p className="text-sm text-gray-300">Plan: {limits.storage.plan}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center text-white">
                <Users className="h-5 w-5 mr-2 text-purple-400" />
                User Limit
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-white">
                  {limits.users.limit}
                </p>
                <p className="text-sm text-gray-300">Plan: {limits.users.plan}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center text-white">
                <Activity className="h-5 w-5 mr-2 text-green-400" />
                API Calls Limit ({limits.apiCalls.period})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-white">
                  {limits.apiCalls.limit.toLocaleString()}
                </p>
                <p className="text-sm text-gray-300">Plan: {limits.apiCalls.plan}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center text-white">
                <FileText className="h-5 w-5 mr-2 text-orange-400" />
                Document Limit
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-white">
                  {limits.documents.limit.toLocaleString()}
                </p>
                <p className="text-sm text-gray-300">Plan: {limits.documents.plan}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modules */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 mb-6">
          <CardHeader>
            <CardTitle className="flex items-center text-white">
              <Shield className="h-5 w-5 mr-2 text-indigo-400" />
              Enabled Modules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {limits.modules.map((module) => (
                <Badge key={module} className="bg-green-500/20 text-green-300 border-green-500/50">
                  {module.toUpperCase()}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Plan Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                {limits.features.customBranding ? (
                  <span className="text-green-400">✓</span>
                ) : (
                  <span className="text-gray-500">✗</span>
                )}
                <span className="text-white">Custom Branding</span>
              </div>
              <div className="flex items-center space-x-2">
                {limits.features.apiAccess ? (
                  <span className="text-green-400">✓</span>
                ) : (
                  <span className="text-gray-500">✗</span>
                )}
                <span className="text-white">API Access</span>
              </div>
              <div className="flex items-center space-x-2">
                {limits.features.advancedReports ? (
                  <span className="text-green-400">✓</span>
                ) : (
                  <span className="text-gray-500">✗</span>
                )}
                <span className="text-white">Advanced Reports</span>
              </div>
              <div className="flex items-center space-x-2">
                {limits.features.prioritySupport ? (
                  <span className="text-green-400">✓</span>
                ) : (
                  <span className="text-gray-500">✗</span>
                )}
                <span className="text-white">Priority Support</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

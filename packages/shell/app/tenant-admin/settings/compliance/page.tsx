'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, FileCheck, CheckCircle, AlertCircle, Clock } from 'lucide-react'
import { apiUtils } from '@/lib/api-client'

interface ComplianceItem {
  id: string
  name: string
  status: 'compliant' | 'non-compliant' | 'pending'
  description: string
  lastChecked: string
}

export default function TenantCompliancePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [complianceItems, setComplianceItems] = useState<ComplianceItem[]>([])

  useEffect(() => {
    fetchCompliance()
  }, [])

  const fetchCompliance = async () => {
    try {
      setLoading(true)
      const response = await apiUtils.get<{ data: ComplianceItem[] }>('/api/tenant/compliance')
      if (response.data) {
        setComplianceItems(response.data)
      }
    } catch (error) {
      console.error('Error fetching compliance:', error)
      setComplianceItems([])
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'compliant':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
          <CheckCircle className="h-3 w-3 mr-1" />
          Compliant
        </Badge>
      case 'non-compliant':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
          <AlertCircle className="h-3 w-3 mr-1" />
          Non-Compliant
        </Badge>
      default:
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">
          <Clock className="h-3 w-3 mr-1" />
          Pending
        </Badge>
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading compliance data...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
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
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Compliance Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Monitor and manage compliance requirements
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {complianceItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {item.description}
                    </p>
                  </div>
                  {getStatusBadge(item.status)}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Last checked: {new Date(item.lastChecked).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {complianceItems.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <FileCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No compliance items found</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Compliance data will appear here once configured
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}

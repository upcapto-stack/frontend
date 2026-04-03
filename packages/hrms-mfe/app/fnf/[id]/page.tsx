'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { ArrowLeft, Loader2, DollarSign, Download } from 'lucide-react'

export default function FnFDetailPage() {
  const router = useRouter()
  const params = useParams()
  const caseId = (params?.id ?? '') as string
  const [loading, setLoading] = useState(true)
  const [fnfCase, setFnFCase] = useState<any>(null)

  useEffect(() => {
    if (caseId) {
      fetchCase()
    }
  }, [caseId])

  const fetchCase = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get(`/api/hr/fnf/${caseId}`)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success && result.data) {
        setFnFCase(result.data)
      }
    } catch (error) {
      console.error('Error fetching F&F case:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        </div>
      </AppLayout>
    )
  }

  if (!fnfCase) {
    return (
      <AppLayout>
        <div className="text-center py-12">
          <p className="text-gray-500">F&F case not found</p>
          <Button onClick={() => router.push('/fnf')} className="mt-4">
            Back to F&F Cases
          </Button>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold">F&F Case Details</h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Full & Final settlement breakdown
              </p>
            </div>
          </div>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download Statement
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Employee Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Employee</label>
                <p className="text-lg">{fnfCase.employeeName || fnfCase.employeeId}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Separation Date</label>
                <p className="text-lg">{new Date(fnfCase.separationDate).toLocaleDateString()}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Status</label>
                <div className="mt-1">
                  <Badge>{fnfCase.status}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Settlement Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Unpaid Salary:</span>
                <span className="font-semibold">₹{fnfCase.unpaidSalary?.toLocaleString() || '0'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">EL Encashment:</span>
                <span className="font-semibold">₹{fnfCase.elEncashment?.toLocaleString() || '0'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Incentives:</span>
                <span className="font-semibold">₹{fnfCase.incentives?.toLocaleString() || '0'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Recoveries:</span>
                <span className="font-semibold text-red-600">-₹{fnfCase.recoveries?.toLocaleString() || '0'}</span>
              </div>
              <div className="border-t pt-4 flex justify-between">
                <span className="text-lg font-bold">Net Amount:</span>
                <span className="text-lg font-bold text-green-600">₹{fnfCase.netAmount?.toLocaleString() || '0'}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}







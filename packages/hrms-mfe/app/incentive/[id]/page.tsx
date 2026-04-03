'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { ArrowLeft, Loader2, CheckCircle, XCircle } from 'lucide-react'

export default function IncentiveClaimDetailPage() {
  const router = useRouter()
  const params = useParams()
  const claimId = (params?.id ?? '') as string
  const [loading, setLoading] = useState(true)
  const [claim, setClaim] = useState<any>(null)

  useEffect(() => {
    if (claimId) {
      fetchClaim()
    }
  }, [claimId])

  const fetchClaim = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get(`/api/hr/incentive/claims/${claimId}`)
      const result = response.data
      
      if (result) {
        setClaim(result)
      }
    } catch (error) {
      console.error('Error fetching claim:', error)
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

  if (!claim) {
    return (
      <AppLayout>
        <div className="text-center py-12">
          <p className="text-gray-500">Claim not found</p>
          <Button onClick={() => router.push('/incentive')} className="mt-4">
            Back to Incentive Claims
          </Button>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Incentive Claim Details</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              View and manage incentive claim
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Claim Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Employee</label>
                <p className="text-lg">{claim.employeeName || claim.employeeId}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Store</label>
                <p className="text-lg">{claim.storeName || claim.storeId}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Period</label>
                <p className="text-lg">{claim.period}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Status</label>
                <div className="mt-1">
                  <Badge>{claim.status}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Financial Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Sales Amount</label>
                <p className="text-lg font-semibold">₹{claim.salesAmount?.toLocaleString() || '0'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Incentive Amount</label>
                <p className="text-lg font-semibold text-green-600">₹{claim.incentiveAmount?.toLocaleString() || '0'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Incentive Rate</label>
                <p className="text-lg">{claim.incentiveRate || 'N/A'}%</p>
              </div>
            </CardContent>
          </Card>

          {claim.remarks && (
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Remarks</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300">{claim.remarks}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppLayout>
  )
}






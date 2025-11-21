'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { safeFetch } from '@/lib/api-utils'
import { ArrowLeft, Loader2 } from 'lucide-react'

export default function CreateIncentiveClaimPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    employeeId: '',
    storeId: '',
    period: '',
    salesAmount: '',
    incentiveRate: '',
    remarks: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)
      
      const incentiveAmount = (parseFloat(formData.salesAmount) * parseFloat(formData.incentiveRate)) / 100
      
      const result = await safeFetch('/api/hr/incentive/claims', {
        method: 'POST',
        body: JSON.stringify({
          employeeId: formData.employeeId,
          storeId: formData.storeId,
          period: formData.period,
          salesAmount: parseFloat(formData.salesAmount),
          incentiveAmount: incentiveAmount,
          incentiveRate: parseFloat(formData.incentiveRate),
          remarks: formData.remarks
        })
      })

      if (result.success) {
        router.push('/incentive')
      }
    } catch (error) {
      console.error('Error creating incentive claim:', error)
    } finally {
      setLoading(false)
    }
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
            <h1 className="text-3xl font-bold">Create Incentive Claim</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Submit a new incentive claim for approval
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Incentive Claim Details</CardTitle>
            <CardDescription>
              Fill in the details to create an incentive claim
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Employee ID</label>
                <input
                  type="text"
                  required
                  value={formData.employeeId}
                  onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Store ID</label>
                <input
                  type="text"
                  required
                  value={formData.storeId}
                  onChange={(e) => setFormData({ ...formData, storeId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Period (YYYY-MM)</label>
                <input
                  type="text"
                  required
                  placeholder="2024-01"
                  value={formData.period}
                  onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Sales Amount (₹)</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  value={formData.salesAmount}
                  onChange={(e) => setFormData({ ...formData, salesAmount: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Incentive Rate (%)</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  value={formData.incentiveRate}
                  onChange={(e) => setFormData({ ...formData, incentiveRate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Remarks</label>
                <textarea
                  value={formData.remarks}
                  onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div className="flex justify-end space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    'Create Claim'
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}






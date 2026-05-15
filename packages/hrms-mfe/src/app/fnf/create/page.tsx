'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { safeFetch } from '@/lib/api-utils'
import { apiClient } from '@etelios/shared'
import { ArrowLeft, Loader2 } from 'lucide-react'

export default function CreateFnFPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    employeeId: '',
    separationDate: '',
    separationType: 'resignation', // resignation, termination, retirement
    remarks: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)
      
      const response = await apiClient.post('/api/hr/fnf', {
        employeeId: formData.employeeId,
        separationDate: formData.separationDate,
        separationType: formData.separationType,
        remarks: formData.remarks
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        router.push('/fnf')
      }
    } catch (error) {
      console.error('Error creating F&F case:', error)
      alert('Error creating F&F case')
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
            <h1 className="text-3xl font-bold">Initiate F&F Case</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Create a new Full & Final settlement case
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>F&F Case Details</CardTitle>
            <CardDescription>
              Fill in the details to initiate a Full & Final settlement case. 
              The system will auto-calculate all components.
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
                <label className="block text-sm font-medium mb-2">Separation Date</label>
                <input
                  type="date"
                  required
                  value={formData.separationDate}
                  onChange={(e) => setFormData({ ...formData, separationDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Separation Type</label>
                <select
                  required
                  value={formData.separationType}
                  onChange={(e) => setFormData({ ...formData, separationType: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                >
                  <option value="resignation">Resignation</option>
                  <option value="termination">Termination</option>
                  <option value="retirement">Retirement</option>
                </select>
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

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>Note:</strong> The system will automatically calculate:
                </p>
                <ul className="list-disc list-inside text-sm text-blue-800 dark:text-blue-200 mt-2 space-y-1">
                  <li>Unpaid Salary</li>
                  <li>EL (Earned Leave) Encashment</li>
                  <li>Pending Incentives</li>
                  <li>Recoveries (Loans, Advances, etc.)</li>
                  <li>Net Settlement Amount</li>
                </ul>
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
                    'Initiate F&F Case'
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







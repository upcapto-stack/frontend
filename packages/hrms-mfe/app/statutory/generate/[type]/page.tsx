'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { safeFetch } from '@/lib/api-utils'
import { ArrowLeft, Loader2 } from 'lucide-react'

export default function GenerateStatutoryExportPage() {
  const router = useRouter()
  const params = useParams()
  const exportType = params.type as string
  const [loading, setLoading] = useState(false)
  const [period, setPeriod] = useState('')

  const getTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      epf: 'EPF ECR File',
      esic: 'ESIC Contribution File',
      form24q: 'Form-24Q (TDS)',
      form16: 'Form-16/16A',
      lwf: 'Labour Welfare Fund (LWF)'
    }
    return typeMap[type] || type
  }

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)
      
      let endpoint = ''
      switch(exportType) {
        case 'epf':
          endpoint = '/api/hr/statutory/pf'
          break
        case 'esic':
          endpoint = '/api/hr/statutory/esi'
          break
        case 'form24q':
          endpoint = '/api/hr/statutory/tds'
          break
        case 'form16':
          endpoint = '/api/hr/statutory/form16'
          break
        case 'lwf':
          endpoint = '/api/hr/statutory/lwf'
          break
        default:
          alert('Invalid export type')
          return
      }

      const result = await safeFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify({ period })
      })

      if (result.success) {
        alert('Export generated successfully!')
        router.push('/statutory')
      }
    } catch (error) {
      console.error('Error generating export:', error)
      alert('Error generating export')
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
            <h1 className="text-3xl font-bold">Generate {getTypeLabel(exportType)}</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Generate statutory export file
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Export Details</CardTitle>
            <CardDescription>
              Enter the period for which you want to generate the export
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Period (YYYY-MM or YYYY)
                </label>
                <input
                  type="text"
                  required
                  placeholder={exportType === 'form16' ? '2024' : '2024-01'}
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
                <p className="text-sm text-gray-500 mt-1">
                  {exportType === 'form16' 
                    ? 'Enter the financial year (e.g., 2024)' 
                    : exportType === 'lwf'
                    ? 'Enter the month in YYYY-MM format (e.g., 2024-01)'
                    : 'Enter the month in YYYY-MM format (e.g., 2024-01)'}
                </p>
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
                      Generating...
                    </>
                  ) : (
                    'Generate Export'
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






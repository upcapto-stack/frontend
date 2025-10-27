'use client'

import { useState } from 'react'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react'

export default function TestAPIPage() {
  const [testResults, setTestResults] = useState<Array<{
    endpoint: string
    success: boolean
    message: string
    data?: any
  }>>([])
  const [isLoading, setIsLoading] = useState(false)

  const testEndpoints = [
    { name: 'Training Stats', url: '/api/training/progress/stats' },
    { name: 'Attendance Stats', url: '/api/attendance/stats' },
    { name: 'Training Programs', url: '/api/training/programs' },
    { name: 'Attendance List', url: '/api/attendance' },
    { name: 'External API (should fail)', url: 'http://localhost:5000/api/payroll/summary/1/2024' }
  ]

  const runTests = async () => {
    setIsLoading(true)
    setTestResults([])
    
    for (const endpoint of testEndpoints) {
      try {
        const result = await safeFetch(endpoint.url)
        
        setTestResults(prev => [...prev, {
          endpoint: endpoint.name,
          success: result.success,
          message: result.success ? 'Success' : (result.error || result.message || 'Failed'),
          data: result.data
        }])
      } catch (error) {
        setTestResults(prev => [...prev, {
          endpoint: endpoint.name,
          success: false,
          message: getErrorMessage(error)
        }])
      }
    }
    
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">API Test Page</h1>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Test API Endpoints</CardTitle>
            <CardDescription>
              This page tests various API endpoints to ensure they handle JSON parsing errors gracefully.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={runTests} disabled={isLoading} className="mb-4">
              {isLoading ? 'Testing...' : 'Run API Tests'}
            </Button>
            
            {testResults.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Test Results:</h3>
                {testResults.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg shadow">
                    <div className="flex items-center space-x-3">
                      {result.success ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                      <div>
                        <p className="font-medium">{result.endpoint}</p>
                        <p className="text-sm text-gray-600">{result.message}</p>
                      </div>
                    </div>
                    <Badge variant={result.success ? 'default' : 'destructive'}>
                      {result.success ? 'Success' : 'Failed'}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>What This Tests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>JSON parsing error handling</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>HTML error page detection</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Network error handling</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Graceful fallback to mock data</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

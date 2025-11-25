'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { safeFetch } from '@/lib/api-utils'
import { Loader2 } from 'lucide-react'
import type { Environment, Unit, PerformanceData } from '../types'
import { getEmployeePerformance } from '../utils/efficiencyCalculator'

interface PerformanceTabProps {
  environment: Environment['id']
  units: Unit[]
}

// Mock performance data - in production, this would come from backend
const MOCK_PERFORMANCE: PerformanceData[] = [
  { env: 'retail', name: 'Lav', unit: 'Marine Drive Store', score: 86, kpi1: 'Sales vs Target 88%', kpi2: 'Conversion 62%' },
  { env: 'office', name: 'Rohit', unit: 'Accounts Department', score: 90, kpi1: 'Tasks Done 92%', kpi2: 'SLA On-time 89%' },
  { env: 'warehouse', name: 'Ramesh', unit: 'Outbound & Packing', score: 92, kpi1: 'Orders 110%', kpi2: 'SLA 93%' },
  { env: 'lab', name: 'Amit Sharma', unit: 'Lab – Processing / Manufacturing', score: 91, kpi1: 'Batches 95%', kpi2: 'Rejection 2.1%' },
]

export function PerformanceTab({ environment, units }: PerformanceTabProps) {
  const [performanceData, setPerformanceData] = useState<PerformanceData[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchPerformanceData()
    
    // Auto-refresh every 60 seconds
    const interval = setInterval(() => {
      fetchPerformanceData()
    }, 60000)
    
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [environment, units]) // fetchPerformanceData is stable

  const fetchPerformanceData = async () => {
    setLoading(true)
    try {
      // Try to fetch from backend
      // For now, use mock data filtered by environment
      const mockData = MOCK_PERFORMANCE.filter((p) => p.env === environment)
      
      // In production, you would fetch real performance data:
      // const result = await safeFetch(`/api/performance?environment=${environment}`)
      // if (result.success && result.data) {
      //   setPerformanceData(result.data)
      // } else {
      //   setPerformanceData(mockData)
      // }

      // Generate performance data from units
      const unitPerformance: PerformanceData[] = []
      units.forEach((unit) => {
        unit.employees.slice(0, 2).forEach((emp) => {
          const score = getEmployeePerformance(emp.name, unit.type)
          let kpi1 = ''
          let kpi2 = ''

          if (environment === 'retail') {
            kpi1 = `Sales vs Target ${score}%`
            kpi2 = `Conversion ${Math.round(score * 0.7)}%`
          } else if (environment === 'office') {
            kpi1 = `Tasks Done ${score}%`
            kpi2 = `SLA On-time ${Math.round(score * 0.95)}%`
          } else if (environment === 'warehouse') {
            kpi1 = `Orders ${Math.round(score * 1.1)}%`
            kpi2 = `SLA ${Math.round(score * 0.95)}%`
          } else if (environment === 'lab') {
            kpi1 = `Batches ${score}%`
            kpi2 = `Rejection ${(100 - score) / 30}%`
          }

          unitPerformance.push({
            env: environment,
            name: emp.name,
            unit: unit.unitName,
            score,
            kpi1,
            kpi2,
          })
        })
      })

      setPerformanceData(unitPerformance.length > 0 ? unitPerformance : mockData)
    } catch (error) {
      console.error('Error fetching performance data:', error)
      setPerformanceData(MOCK_PERFORMANCE.filter((p) => p.env === environment))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-2">
        <Card className="bg-white dark:bg-gray-800 rounded-xl shadow">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-gray-900 dark:text-white">
              Performance & AI – {environment.charAt(0).toUpperCase() + environment.slice(1)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">Loading performance data...</span>
              </div>
            ) : performanceData.length === 0 ? (
              <p className="text-xs text-gray-500 dark:text-gray-400">No performance data yet.</p>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {performanceData.map((p, idx) => (
                  <div
                    key={p.name + idx}
                    className="border border-gray-200 dark:border-gray-700 rounded-xl p-3 bg-gray-50 dark:bg-gray-900/50 text-xs"
                  >
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{p.name}</p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-1">{p.unit}</p>
                    <p className="text-gray-700 dark:text-gray-300">{p.kpi1}</p>
                    <p className="text-gray-700 dark:text-gray-300">{p.kpi2}</p>
                    <div className="mt-2">
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-1">Score</p>
                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-2 bg-green-500 dark:bg-green-600 rounded-full transition-all"
                          style={{ width: `${p.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-700 dark:text-gray-300 mt-1">{p.score}/100</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="col-span-1">
        <Card className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 text-xs">
          <h3 className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">AI Engine</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
            {environment === 'retail' && (
              <>
                <li>Staffing + replacement vs store sales targets.</li>
                <li>Push high-performers to peak days & hours.</li>
              </>
            )}
            {environment === 'office' && (
              <>
                <li>Predict task overload and redistribute work.</li>
                <li>Identify consistently delayed SLAs.</li>
              </>
            )}
            {environment === 'warehouse' && (
              <>
                <li>Predict order volume and zone load.</li>
                <li>Recommend extra staff for key waves.</li>
              </>
            )}
            {environment === 'lab' && (
              <>
                <li>Map skills to machines & critical lines.</li>
                <li>Optimize batch allocation to reduce rejections.</li>
              </>
            )}
          </ul>
        </Card>
      </div>
    </div>
  )
}


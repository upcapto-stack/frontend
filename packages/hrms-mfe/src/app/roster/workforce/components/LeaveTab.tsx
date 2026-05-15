'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { Loader2 } from 'lucide-react'
import type { Environment, LeaveData } from '../types'
import { fetchAttendanceLeaveList } from '@/core/api'


interface LeaveTabProps {
  environment: Environment['id']
}

export function LeaveTab({ environment }: LeaveTabProps) {
  const [leaves, setLeaves] = useState<LeaveData[]>([])
  const [loading, setLoading] = useState(false)
  const [staffingScore, setStaffingScore] = useState(100)

  useEffect(() => {
    fetchLeaves()
    
    // Auto-refresh every 60 seconds
    const interval = setInterval(() => {
      fetchLeaves()
    }, 60000)
    
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [environment]) // fetchLeaves is stable

  const fetchLeaves = async () => {
    setLoading(true)
    try {
      const today = new Date()
      const dateFrom = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0]
      const dateTo = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0]

      const response = ({ data: await fetchAttendanceLeaveList({ dateFrom, dateTo, status: 'APPROVED' } as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success && result.data) {
        const leaveData = Array.isArray(result.data) ? result.data : result.data.leaves || []
        
        // Transform backend leave data to our format
        const transformedLeaves: LeaveData[] = leaveData
          .map((leave: any) => {
            // Determine environment based on employee/store
            // This is a simplified mapping - in production, you'd have better data
            const env = determineEnvironment(leave.department || leave.store || '')
            
            if (env !== environment) return null

            // Calculate risk based on leave duration and store requirements
            const from = new Date(leave.fromDate || leave.from)
            const to = new Date(leave.toDate || leave.to)
            const days = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24)) + 1
            
            let risk: 'High' | 'Medium' | 'Low' = 'Low'
            if (days > 3) risk = 'High'
            else if (days > 1) risk = 'Medium'

            return {
              env: environment,
              name: leave.employeeName || leave.employee?.name || 'Unknown',
              unit: leave.store || leave.department || 'Unknown',
              from: leave.fromDate || leave.from,
              to: leave.toDate || leave.to,
              risk,
            }
          })
          .filter((l: LeaveData | null): l is LeaveData => l !== null)

        setLeaves(transformedLeaves)

        // Calculate staffing score (simplified)
        const totalEmployees = 100 // This should come from actual employee count
        const onLeave = transformedLeaves.length
        const score = totalEmployees > 0 
          ? Math.round(((totalEmployees - onLeave) / totalEmployees) * 100)
          : 100
        setStaffingScore(score)
      }
    } catch (error) {
      console.error('Error fetching leaves:', error)
    } finally {
      setLoading(false)
    }
  }

  const determineEnvironment = (deptOrStore: string): Environment['id'] => {
    const lower = deptOrStore.toLowerCase()
    if (lower.includes('warehouse') || lower.includes('wh')) return 'warehouse'
    if (lower.includes('lab') || lower.includes('plant')) return 'lab'
    if (lower.includes('office') || lower.includes('dept') || lower.includes('account') || lower.includes('crm')) return 'office'
    return 'retail'
  }

  const getRiskBadge = (risk: LeaveData['risk']) => {
    const classes = {
      High: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
      Medium: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
      Low: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    }
    return (
      <Badge className={classes[risk]}>{risk}</Badge>
    )
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-2">
        <Card className="bg-white dark:bg-gray-800 rounded-xl shadow">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-gray-900 dark:text-white">
              Leave & Availability – {environment.charAt(0).toUpperCase() + environment.slice(1)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">Loading leaves...</span>
              </div>
            ) : leaves.length === 0 ? (
              <p className="text-xs text-gray-500 dark:text-gray-400">No leave requests for this environment.</p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400">
                    <th className="py-2">Employee</th>
                    <th>Unit</th>
                    <th>From</th>
                    <th>To</th>
                    <th>Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {leaves.map((l, idx) => (
                    <tr key={l.name + idx} className="border-b border-gray-100 dark:border-gray-700">
                      <td className="py-1 font-medium text-gray-800 dark:text-gray-200">{l.name}</td>
                      <td className="text-gray-600 dark:text-gray-300">{l.unit}</td>
                      <td className="text-gray-600 dark:text-gray-300">{l.from}</td>
                      <td className="text-gray-600 dark:text-gray-300">{l.to}</td>
                      <td>{getRiskBadge(l.risk)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="col-span-1">
        <Card className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 text-xs">
          <h3 className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            AI Leave Impact
          </h3>
          <p className="mb-1 text-gray-700 dark:text-gray-300">Staffing Score: {staffingScore}%</p>
          <p className="mb-2 text-gray-600 dark:text-gray-400">
            Higher risk when critical roles are on leave during peak workload.
          </p>
          <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
            <li>Retail: store targets & weekend peaks.</li>
            <li>Office: month-end closing, GST, audits.</li>
            <li>Warehouse: order waves & courier cut-offs.</li>
            <li>Lab: machine coverage, QC & dispatch timelines.</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}


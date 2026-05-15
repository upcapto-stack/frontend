'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { apiClient } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Zap, 
  TrendingUp, 
  AlertTriangle,
  Loader2,
  Edit,
  ArrowLeft,
  RefreshCw
} from 'lucide-react'
import Link from 'next/link'
import { EnvironmentSwitcher } from './components/EnvironmentSwitcher'
import { RosterTab } from './components/RosterTab'
import { LeaveTab } from './components/LeaveTab'
import { JobsTab } from './components/JobsTab'
import { PerformanceTab } from './components/PerformanceTab'
import { calculateTeamEfficiency, calculateUnitEfficiency, getEmployeePerformance } from './utils/efficiencyCalculator'
import { transformBackendDataToRoster } from './utils/dataTransformers'
import type { Environment, Unit, Employee, RosterData, TeamSummary } from './types'
import { fetchBranches, fetchHrEmployeesResponse, fetchHrStoresWithParams, fetchRoster } from '@/core/api'


const ENVIRONMENTS: Environment[] = [
  { id: 'retail', label: 'Retail Stores' },
  { id: 'office', label: 'Office / Backend' },
  { id: 'warehouse', label: 'Warehouse' },
  { id: 'lab', label: 'Lab / Plant' },
]

const TABS = [
  { id: 'roster', label: 'Roster' },
  { id: 'leave', label: 'Leave & Availability' },
  { id: 'jobs', label: 'Jobs & Workload' },
  { id: 'performance', label: 'Performance & AI' },
]

export default function UnifiedWorkforcePage() {
  const [environment, setEnvironment] = useState<Environment['id']>('retail')
  const [activeTab, setActiveTab] = useState('roster')
  const [roster, setRoster] = useState<RosterData>({
    retail: [],
    office: [],
    warehouse: [],
    lab: [],
  })
  const [loading, setLoading] = useState(false)
  const [aiMessages, setAiMessages] = useState<string[]>([])
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  // Fetch roster data from backend
  const fetchRosterData = useCallback(async () => {
    setLoading(true)
    try {
      // Fetch employees
      // Optimized: Use pagination - fetch first 200 employees
      const employeesResponse = ({ data: await fetchHrEmployeesResponse({ limit: 200, page: 1 } as any) } as any)
      const employeesResult = { success: true, data: employeesResponse.data } as import('@/lib/api-utils').ApiResponse
      if (!employeesResult.success) {
        throw new Error('Failed to fetch employees')
      }

      // OPTIMIZED: Fetch stores/branches with reasonable limit for dropdown
      let storesResult: any = { success: false, data: null }
      try {
        const storesResponse = ({ data: await fetchHrStoresWithParams({ limit: 200, page: 1 } as any) } as any)
        storesResult = { success: true, data: storesResponse.data } as import('@/lib/api-utils').ApiResponse
      } catch (error) {
        // Try branches endpoint
        try {
          const branchesResponse = ({ data: await fetchBranches({ limit: 200, page: 1 } as any) } as any)
          storesResult = { success: true, data: branchesResponse.data } as import('@/lib/api-utils').ApiResponse
        } catch (err) {
          throw new Error('Failed to fetch stores/branches')
        }
      }

      // Fetch roster entries for today
      const today = new Date().toISOString().split('T')[0]
      let rosterResult: any = { success: false, data: null }
      try {
        const rosterResponse = ({ data: await fetchRoster({ startDate: today, endDate: today } as any) } as any)
        rosterResult = { success: true, data: rosterResponse.data } as import('@/lib/api-utils').ApiResponse
      } catch (error) {
        console.warn('Failed to fetch roster entries:', error)
      }

      // Transform backend data to our roster format
      // Handle both array and object responses from backend
      const employees = Array.isArray(employeesResult.data) 
        ? employeesResult.data 
        : employeesResult.data?.employees || employeesResult.data?.data || []
      
      const stores = Array.isArray(storesResult.data)
        ? storesResult.data
        : storesResult.data?.stores || storesResult.data?.branches || storesResult.data?.data || []
      
      const rosterEntries = Array.isArray(rosterResult.data)
        ? rosterResult.data
        : rosterResult.data?.roster || rosterResult.data?.data || []

      const transformedRoster = transformBackendDataToRoster(
        employees,
        stores,
        rosterEntries
      )

      setRoster(transformedRoster)
    } catch (error) {
      console.error('Error fetching roster data:', error)
      setMessage({ 
        type: 'error', 
        text: getErrorMessage(error) || 'Failed to load roster data' 
      })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchRosterData()
  }, [fetchRosterData])

  // Auto-refresh when page becomes visible (e.g., coming back from another tab)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchRosterData()
      }
    }

    const handleFocus = () => {
      fetchRosterData()
    }

    // Auto-refresh every 30 seconds when page is visible
    const refreshInterval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchRosterData()
      }
    }, 30000) // 30 seconds

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('focus', handleFocus)

    return () => {
      clearInterval(refreshInterval)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('focus', handleFocus)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // Only run once on mount

  const units = roster[environment] || []
  const teamSummary = useMemo(() => calculateTeamEfficiency(units), [units])

  // Calculate staffing metrics
  const staffingMetrics = useMemo(() => {
    let totalPresent = 0
    let totalAbsent = 0
    let totalRequired = 0

    units.forEach((u) => {
      totalRequired += u.required || 0
      u.employees.forEach((e) => {
        if (e.status === 'Present') {
          totalPresent++
        } else {
          totalAbsent++
        }
      })
    })

    const staffingScore = totalPresent + totalAbsent === 0
      ? 100
      : Math.round((totalPresent / (totalPresent + totalAbsent)) * 100)

    const riskUnitsCount = units.filter((u) => {
      const present = u.employees.filter((e) => e.status === 'Present').length
      return present < (u.required || 0)
    }).length

    return { totalPresent, totalAbsent, totalRequired, staffingScore, riskUnitsCount }
  }, [units])

  // Handle employee drag & drop
  const handleEmployeeMove = useCallback(async (
    sourceEnv: Environment['id'],
    sourceUnitIndex: number,
    targetUnitIndex: number,
    employeeIndex: number
  ) => {
    if (sourceUnitIndex === targetUnitIndex || sourceEnv !== environment) return

    const sourceUnit = roster[sourceEnv][sourceUnitIndex]
    const targetUnit = roster[sourceEnv][targetUnitIndex]
    const employee = sourceUnit.employees[employeeIndex]

    if (!employee) return

    // Optimistic update
    setRoster((prev) => {
      const envUnits = [...prev[sourceEnv]]
      const source = { ...envUnits[sourceUnitIndex] }
      const target = { ...envUnits[targetUnitIndex] }

      source.employees = source.employees.filter((_, i) => i !== employeeIndex)
      target.employees = [...target.employees, { ...employee, storeId: targetUnit.id }]

      envUnits[sourceUnitIndex] = source
      envUnits[targetUnitIndex] = target

      return { ...prev, [sourceEnv]: envUnits }
    })

    // Update backend
    try {
      const employeeId = employee.employeeId || employee.id
      const targetStoreId = targetUnit.id

      // Find existing roster entry for this employee
      const today = new Date().toISOString().split('T')[0]
      const rosterResponse = ({ data: await fetchRoster({ employeeId, startDate: today, endDate: today } as any) } as any)
      const rosterResult = { success: true, data: rosterResponse.data } as import('@/lib/api-utils').ApiResponse

      // Handle both array and object responses
      const rosterEntries = Array.isArray(rosterResult.data)
        ? rosterResult.data
        : rosterResult.data?.roster || rosterResult.data?.data || []

      if (rosterResult.success && rosterEntries.length > 0) {
        // Update existing roster entry
        const rosterEntry = rosterEntries[0]
        await apiClient.put('/api/roster', {
          id: rosterEntry.id,
          storeId: targetStoreId,
          employeeId: employeeId,
          date: today,
          shift: rosterEntry.shift || 'MORNING',
          shiftStart: rosterEntry.shiftStart || '09:00',
          shiftEnd: rosterEntry.shiftEnd || '18:00',
        })
      } else {
        // Create new roster entry
        await apiClient.post('/api/roster', {
          employeeId: employeeId,
          storeId: targetStoreId,
          date: today,
          shift: 'MORNING',
          shiftStart: '09:00',
          shiftEnd: '18:00',
        })
      }

      const sourcePerf = calculateUnitEfficiency(sourceUnit)
      const targetPerf = calculateUnitEfficiency(targetUnit)
      const empPerf = getEmployeePerformance(employee.name, targetUnit.type)

      const message = `Moved ${employee.name} (Efficiency: ${empPerf}%) from ${sourceUnit.unitName} to ${targetUnit.unitName}. Unit ${targetUnit.unitName} efficiency changed from ${targetPerf.efficiency}% to ${calculateUnitEfficiency({ ...targetUnit, employees: [...targetUnit.employees, employee] }).efficiency}%. Source unit now at ${calculateUnitEfficiency({ ...sourceUnit, employees: sourceUnit.employees.filter((_, i) => i !== employeeIndex) }).efficiency}%.`

      setAiMessages((old) => [message, ...old])
      setMessage({ type: 'success', text: `Successfully moved ${employee.name} to ${targetUnit.unitName}` })
      setTimeout(() => setMessage(null), 3000)
      
      // Refresh data after successful move
      await fetchRosterData()
    } catch (error) {
      // Revert optimistic update
      await fetchRosterData()
      setMessage({ type: 'error', text: getErrorMessage(error) || 'Failed to move employee' })
      setTimeout(() => setMessage(null), 5000)
    }
  }, [roster, environment, fetchRosterData])

  // Handle shift edit
  const handleShiftEdit = useCallback(async (
    unitIndex: number,
    employeeIndex: number,
    newShift: string
  ) => {
    const unit = roster[environment][unitIndex]
    const employee = unit.employees[employeeIndex]

    if (!employee) return

    try {
      const employeeId = employee.employeeId || employee.id
      const today = new Date().toISOString().split('T')[0]

      // Parse shift (e.g., "Shift 10:00–19:00" or "10:00–19:00")
      const shiftMatch = newShift.match(/(\d{2}):(\d{2})[–-](\d{2}):(\d{2})/)
      if (!shiftMatch) {
        throw new Error('Invalid shift format. Use format: 10:00–19:00')
      }

      const shiftStart = `${shiftMatch[1]}:${shiftMatch[2]}`
      const shiftEnd = `${shiftMatch[3]}:${shiftMatch[4]}`

      // Determine shift type based on start time
      let shift: 'MORNING' | 'EVENING' | 'NIGHT' = 'MORNING'
      const startHour = parseInt(shiftMatch[1])
      if (startHour >= 14) shift = 'EVENING'
      if (startHour >= 22 || startHour < 6) shift = 'NIGHT'

      // Find or create roster entry
      const rosterResponse = ({ data: await fetchRoster({ employeeId, startDate: today, endDate: today } as any) } as any)
      const rosterResult = { success: true, data: rosterResponse.data } as import('@/lib/api-utils').ApiResponse

      // Handle both array and object responses
      const rosterEntries = Array.isArray(rosterResult.data)
        ? rosterResult.data
        : rosterResult.data?.roster || rosterResult.data?.data || []

      if (rosterResult.success && rosterEntries.length > 0) {
        // Update existing
        const rosterEntry = rosterEntries[0]
        await apiClient.put('/api/roster', {
          id: rosterEntry.id,
          employeeId: employeeId,
          storeId: unit.id,
          date: today,
          shift: shift,
          shiftStart: shiftStart,
          shiftEnd: shiftEnd,
        })
      } else {
        // Create new
        await apiClient.post('/api/roster', {
          employeeId: employeeId,
          storeId: unit.id,
          date: today,
          shift: shift,
          shiftStart: shiftStart,
          shiftEnd: shiftEnd,
        })
      }

      // Update local state
      setRoster((prev) => {
        const envUnits = [...prev[environment]]
        const unit = { ...envUnits[unitIndex] }
        unit.employees = unit.employees.map((e, i) =>
          i === employeeIndex ? { ...e, info: newShift } : e
        )
        envUnits[unitIndex] = unit
        return { ...prev, [environment]: envUnits }
      })

      setAiMessages((old) => [`Shift updated for ${employee.name} → ${newShift}`, ...old])
      setMessage({ type: 'success', text: `Shift updated for ${employee.name}` })
      setTimeout(() => setMessage(null), 3000)
      
      // Refresh data after successful shift update
      await fetchRosterData()
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) || 'Failed to update shift' })
      setTimeout(() => setMessage(null), 5000)
      
      // Refresh data on error to revert any changes
      await fetchRosterData()
    }
  }, [roster, environment, fetchRosterData])

  // Handle AI auto-adjust
  const handleAiAutoAdjust = useCallback(async () => {
    setLoading(true)
    setMessage(null)
    try {
      const envUnits = [...roster[environment]]
      const messages: string[] = []
      let iterations = 0
      let movesMade = 0

      while (iterations < 20) {
        iterations++
        let understaffedIndex = -1
        let overstaffedIndex = -1

        // Find understaffed unit
        for (let i = 0; i < envUnits.length; i++) {
          const present = envUnits[i].employees.filter((e) => e.status === 'Present').length
          if (present < (envUnits[i].required || 0)) {
            understaffedIndex = i
            break
          }
        }

        // Find overstaffed unit
        for (let j = 0; j < envUnits.length; j++) {
          const present = envUnits[j].employees.filter((e) => e.status === 'Present').length
          if (present > (envUnits[j].required || 0)) {
            overstaffedIndex = j
            break
          }
        }

        if (understaffedIndex === -1 || overstaffedIndex === -1) break

        const fromUnit = envUnits[overstaffedIndex]
        const toUnit = envUnits[understaffedIndex]

        // Find a present employee to move
        const candidateIndex = fromUnit.employees.findIndex((e) => e.status === 'Present')
        if (candidateIndex === -1) break

        const moved = fromUnit.employees[candidateIndex]

        // Move employee via backend
        try {
          await handleEmployeeMove(environment, overstaffedIndex, understaffedIndex, candidateIndex)
          movesMade++
          
          // Update local state for next iteration
          envUnits[overstaffedIndex] = {
            ...fromUnit,
            employees: fromUnit.employees.filter((_, i) => i !== candidateIndex)
          }
          envUnits[understaffedIndex] = {
            ...toUnit,
            employees: [...toUnit.employees, moved]
          }

          const empPerf = getEmployeePerformance(moved.name, toUnit.type)
          const toAfter = calculateUnitEfficiency({
            ...toUnit,
            employees: [...toUnit.employees, moved],
          })

          messages.push(
            `AI moved ${moved.name} (Efficiency: ${empPerf}%) from ${fromUnit.unitName} to ${toUnit.unitName} to fix understaffing. New efficiency: ${toAfter.efficiency}%.`
          )
        } catch (moveError) {
          console.error('Error moving employee:', moveError)
          // Continue with next iteration
          break
        }
      }

      if (messages.length === 0) {
        messages.push('AI found no simple moves – units are already balanced or constrained.')
      }

      setAiMessages((old) => [...messages, ...old])
      
      // Final refresh to get latest data from backend
      await fetchRosterData()
      
      if (movesMade > 0) {
        setMessage({ 
          type: 'success', 
          text: `AI auto-adjust completed! ${movesMade} employee(s) moved successfully.` 
        })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) || 'Failed to auto-adjust roster' })
      setTimeout(() => setMessage(null), 5000)
      // Refresh data on error
      await fetchRosterData()
    } finally {
      setLoading(false)
    }
  }, [roster, environment, handleEmployeeMove, fetchRosterData])

  return (
    <AppLayout>
      <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 p-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link href="/roster">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Etelios Workforce Engine
              </h1>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Unified roster, leave, jobs & performance for Retail, Office, Warehouse, Lab/Plant.
            </p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Drag & drop rows between cards to plan transfers. Use &quot;Edit&quot; to tweak shifts/info.
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 dark:text-gray-400">Today&apos;s Team Efficiency</p>
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
              {teamSummary.efficiency}%
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Avg Performance {teamSummary.avgScore}% • Staffing {teamSummary.staffingRatio}%
            </p>
            <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-1">
              Pure staffing score: {staffingMetrics.staffingScore}% • Units at risk: {staffingMetrics.riskUnitsCount}
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <Button
                onClick={handleAiAutoAdjust}
                disabled={loading}
                className="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs shadow hover:bg-indigo-700"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                    Adjusting...
                  </>
                ) : (
                  <>
                    <Zap className="w-3 h-3 mr-1" />
                    AI Auto-Adjust Roster
                  </>
                )}
              </Button>
              <Button
                onClick={() => fetchRosterData()}
                disabled={loading}
                variant="outline"
                className="px-3 py-1 rounded-full text-xs border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                    Refreshing...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-3 h-3 mr-1" />
                    Refresh Data
                  </>
                )}
              </Button>
            </div>
          </div>
        </header>

        {/* Message Alert */}
        {message && (
          <div
            className={`mb-4 p-4 rounded-lg flex items-center gap-3 shadow-sm ${
              message.type === 'success'
                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 border border-green-300 dark:border-green-700'
                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border border-red-300 dark:border-red-700'
            }`}
          >
            {message.type === 'success' ? (
              <TrendingUp className="w-5 h-5 flex-shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            )}
            <span className="text-sm">{message.text}</span>
          </div>
        )}

        {/* Environment Switcher */}
        <EnvironmentSwitcher
          environments={ENVIRONMENTS}
          activeEnvironment={environment}
          onEnvironmentChange={(env) => {
            setEnvironment(env)
            setAiMessages([])
            // Refresh data when environment changes
            fetchRosterData()
          }}
        />

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 mb-3 flex gap-4 text-sm">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`pb-2 border-b-2 -mb-px transition-colors ${
                activeTab === tab.id
                  ? 'border-indigo-600 dark:border-indigo-400 text-indigo-700 dark:text-indigo-300 font-semibold'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'roster' && (
          <RosterTab
            units={units}
            environment={environment}
            onEmployeeMove={handleEmployeeMove}
            onShiftEdit={handleShiftEdit}
            aiMessages={aiMessages}
            loading={loading}
          />
        )}

        {activeTab === 'leave' && (
          <LeaveTab environment={environment} />
        )}

        {activeTab === 'jobs' && (
          <JobsTab environment={environment} />
        )}

        {activeTab === 'performance' && (
          <PerformanceTab environment={environment} units={units} />
        )}
      </div>
    </AppLayout>
  )
}


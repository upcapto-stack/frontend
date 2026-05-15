'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Edit, Loader2 } from 'lucide-react'
import type { Unit, Environment } from '../types'
import { calculateUnitEfficiency, getEmployeePerformance, getEfficiencyClasses } from '../utils/efficiencyCalculator'

interface RosterTabProps {
  units: Unit[]
  environment: Environment['id']
  onEmployeeMove: (
    sourceEnv: Environment['id'],
    sourceUnitIndex: number,
    targetUnitIndex: number,
    employeeIndex: number
  ) => void
  onShiftEdit: (unitIndex: number, employeeIndex: number, newShift: string) => void
  aiMessages: string[]
  loading: boolean
}

export function RosterTab({
  units,
  environment,
  onEmployeeMove,
  onShiftEdit,
  aiMessages,
  loading,
}: RosterTabProps) {
  const [dragState, setDragState] = useState<{
    env: Environment['id']
    unitIndex: number
    employeeIndex: number
  } | null>(null)
  const [editingShift, setEditingShift] = useState<{
    unitIndex: number
    employeeIndex: number
  } | null>(null)
  const [shiftInput, setShiftInput] = useState('')

  const handleDragStart = (unitIndex: number, employeeIndex: number) => {
    setDragState({ env: environment, unitIndex, employeeIndex })
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (targetUnitIndex: number) => {
    if (!dragState || dragState.env !== environment) return
    if (dragState.unitIndex === targetUnitIndex) {
      setDragState(null)
      return
    }

    onEmployeeMove(
      dragState.env,
      dragState.unitIndex,
      targetUnitIndex,
      dragState.employeeIndex
    )
    setDragState(null)
  }

  const handleEditClick = (unitIndex: number, employeeIndex: number, currentInfo: string) => {
    setEditingShift({ unitIndex, employeeIndex })
    setShiftInput(currentInfo)
  }

  const handleShiftSubmit = () => {
    if (!editingShift) return
    onShiftEdit(editingShift.unitIndex, editingShift.employeeIndex, shiftInput)
    setEditingShift(null)
    setShiftInput('')
  }

  const handleShiftCancel = () => {
    setEditingShift(null)
    setShiftInput('')
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-2 space-y-4 max-h-[70vh] overflow-y-auto pr-2">
        {units.map((u, unitIndex) => {
          const unitPerf = calculateUnitEfficiency(u)
          const effClasses = getEfficiencyClasses(unitPerf.efficiency)
          const presentCountUnit = u.employees.filter((e) => e.status === 'Present').length
          const absentCountUnit = u.employees.filter((e) => e.status !== 'Present').length

          return (
            <div
              key={u.unitName}
              className={`rounded-xl shadow p-4 border ${effClasses.bg} ${effClasses.border}`}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(unitIndex)}
            >
              <div className="flex justify-between mb-2">
                <div>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {u.unitName}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {u.type} • {u.city}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">{u.lead}</p>
                </div>
                <div className="text-right text-xs text-gray-600 dark:text-gray-300">
                  <p className={`text-2xl font-bold ${effClasses.text}`}>
                    {unitPerf.efficiency}%
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">Unit Efficiency</p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-300 mt-1">
                    Avg Performance: {unitPerf.avgScore}%
                  </p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-300">
                    Staffing: {unitPerf.staffingRatio}%
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                    Req {u.required} • Pres {presentCountUnit} • Abs {absentCountUnit}
                  </p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400">
                      <th className="py-2">Employee</th>
                      <th>Role / Info</th>
                      <th>Performance</th>
                      <th>Status</th>
                      <th>Edit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {u.employees.map((e, employeeIndex) => {
                      const perfScore = getEmployeePerformance(e.name, u.type)
                      const perfClass =
                        perfScore >= 85
                          ? 'text-green-600 dark:text-green-400'
                          : perfScore >= 70
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-red-600 dark:text-red-400'

                      const isEditing =
                        editingShift?.unitIndex === unitIndex &&
                        editingShift?.employeeIndex === employeeIndex

                      return (
                        <tr
                          key={e.name + employeeIndex}
                          className="border-b border-gray-100 dark:border-gray-700 cursor-move hover:bg-gray-50 dark:hover:bg-gray-800/50"
                          draggable
                          onDragStart={() => handleDragStart(unitIndex, employeeIndex)}
                        >
                          <td className="py-1 font-medium text-gray-800 dark:text-gray-200">
                            {e.name}
                          </td>
                          <td className="text-gray-600 dark:text-gray-300">
                            {isEditing ? (
                              <div className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={shiftInput}
                                  onChange={(e) => setShiftInput(e.target.value)}
                                  className="px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                  placeholder="e.g., Shift 10:00–19:00"
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleShiftSubmit()
                                    if (e.key === 'Escape') handleShiftCancel()
                                  }}
                                  autoFocus
                                />
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={handleShiftSubmit}
                                  className="h-6 px-2 text-xs"
                                >
                                  Save
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={handleShiftCancel}
                                  className="h-6 px-2 text-xs"
                                >
                                  Cancel
                                </Button>
                              </div>
                            ) : (
                              <>
                                {e.role}
                                <span className="text-[11px] text-gray-400 dark:text-gray-500">
                                  {' '}
                                  • {e.info}
                                </span>
                              </>
                            )}
                          </td>
                          <td className={`text-xs font-semibold ${perfClass}`}>{perfScore}%</td>
                          <td
                            className={`font-semibold ${
                              e.status === 'Present'
                                ? 'text-green-600 dark:text-green-400'
                                : 'text-red-500 dark:text-red-400'
                            }`}
                          >
                            {e.status}
                          </td>
                          <td>
                            {!isEditing && (
                              <button
                                type="button"
                                onClick={() => handleEditClick(unitIndex, employeeIndex, e.info)}
                                className="text-[11px] text-indigo-600 dark:text-indigo-400 underline hover:text-indigo-700 dark:hover:text-indigo-300"
                              >
                                <Edit className="w-3 h-3 inline" />
                              </button>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )
        })}

        {units.length === 0 && (
          <Card className="p-8 text-center">
            <CardContent>
              <p className="text-gray-500 dark:text-gray-400">
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin inline mr-2" />
                    Loading units...
                  </>
                ) : (
                  'No units found for this environment.'
                )}
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="col-span-1 space-y-4">
        <Card className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 text-xs">
          <h3 className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Environment Focus
          </h3>
          {environment === 'retail' && (
            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
              <li>Shift roster tied to daily sales & conversion.</li>
              <li>Multi-store roster: Marine Drive, Mowa, NRN.</li>
              <li>Use drag & drop + efficiency colour to plan.</li>
            </ul>
          )}
          {environment === 'office' && (
            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
              <li>Departments: Accounts, CRM, E-com & Logistics.</li>
              <li>Performance = task output × presence.</li>
              <li>Drag staff for cross-department support.</li>
            </ul>
          )}
          {environment === 'warehouse' && (
            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
              <li>Inbound, Storage, Outbound, Returns all visible.</li>
              <li>Efficiency = SLA hit-rate × staffing.</li>
              <li>Drag loaders/pickers as per volume.</li>
            </ul>
          )}
          {environment === 'lab' && (
            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
              <li>Procurement, Processing, QC, Packaging shown separately.</li>
              <li>Use info field for line/machine tagging.</li>
              <li>Efficiency = batch output × quality.</li>
            </ul>
          )}
        </Card>

        <Card className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 text-xs max-h-64 overflow-y-auto">
          <h3 className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            AI Activity Log
          </h3>
          {aiMessages.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-xs">
              No AI actions yet. Use Auto-Adjust or drag employees.
            </p>
          ) : (
            <ul className="space-y-1 list-disc list-inside text-gray-700 dark:text-gray-300">
              {aiMessages.map((m, idx) => (
                <li key={idx} className="text-xs">{m}</li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  )
}


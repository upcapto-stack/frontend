'use client'

import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toDeptValue } from '@/lib/dept-utils'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Users, Eye, Edit, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'

export interface EmployeeRow {
  id: string
  employeeId: string
  fullName: string
  email: string
  department: string
  designation: string
  status: string
  workLocation?: { storeName?: string }
}

interface EmployeesTableProps {
  employees: EmployeeRow[]
  loading: boolean
  totalRecords: number
  selectAll: boolean
  selectedEmployees: string[]
  onSelectAll: (checked: boolean | 'indeterminate') => void
  onSelectEmployee: (id: string) => void
  onOpenEmployeeDetail?: (employee: EmployeeRow) => void
  onDelete: (id: string) => void
  renderStatusBadge: (status: string) => ReactNode
}

const SKELETON_ROWS = 8

export function EmployeesTable({
  employees,
  loading,
  totalRecords,
  selectAll,
  selectedEmployees,
  onSelectAll,
  onSelectEmployee,
  onOpenEmployeeDetail,
  onDelete,
  renderStatusBadge,
}: EmployeesTableProps) {
  return (
    <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
      <CardHeader className="pb-3 sm:pb-4">
        <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
          👥 Employees Table
        </CardTitle>
        <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
          {loading ? 'Loading...' : `${totalRecords} employees found`}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: SKELETON_ROWS }, (_, i) => (
              <div key={i} className="flex items-center gap-4 border-b border-gray-100 dark:border-gray-700 pb-3 animate-pulse">
                <div className="h-4 w-4 rounded bg-gray-200 dark:bg-gray-600" />
                <div className="h-4 w-20 rounded bg-gray-200 dark:bg-gray-600" />
                <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-600" />
                <div className="h-4 w-40 rounded bg-gray-200 dark:bg-gray-600" />
                <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-600" />
                <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-600" />
                <div className="h-4 w-20 rounded bg-gray-200 dark:bg-gray-600" />
                <div className="h-4 w-16 rounded bg-gray-200 dark:bg-gray-600" />
              </div>
            ))}
          </div>
        ) : employees.length === 0 ? (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-300">No employees found</p>
          </div>
        ) : (
          <>
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">
                      <Checkbox checked={selectAll} onCheckedChange={onSelectAll} className="w-4 h-4" />
                    </th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Employee ID</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Name</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Email</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Department</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Designation</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Store</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <Checkbox
                          checked={selectedEmployees.includes(employee.id)}
                          onCheckedChange={() => onSelectEmployee(employee.id)}
                          className="w-4 h-4"
                        />
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400">{employee.employeeId}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{employee.fullName}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.email}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{toDeptValue(employee.department as string | { id?: string; _id?: string; name?: string; code?: string })}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.designation}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.workLocation?.storeName || 'N/A'}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">{renderStatusBadge(employee.status)}</td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <div className="flex space-x-1 sm:space-x-2">
                          <Link href={`/employees/${employee.id}`} onClick={() => onOpenEmployeeDetail?.(employee)}>
                            <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </Link>
                          <Link href={`/employees/${employee.id}/edit`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 text-red-600 hover:text-red-700"
                            onClick={() => onDelete(employee.id)}
                          >
                            <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:hidden space-y-4">
              {employees.map((employee) => (
                <Card key={employee.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          checked={selectedEmployees.includes(employee.id)}
                          onCheckedChange={() => onSelectEmployee(employee.id)}
                          className="w-4 h-4"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-base">{employee.fullName}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{employee.employeeId}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Link href={`/employees/${employee.id}`} onClick={() => onOpenEmployeeDetail?.(employee)}>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Link href={`/employees/${employee.id}/edit`}>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Department:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{toDeptValue(employee.department as string | { id?: string; _id?: string; name?: string; code?: string })}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Designation:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{employee.designation}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Store:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{employee.workLocation?.storeName || 'N/A'}</p>
                      </div>
                      <div className="col-span-2">
                        <span className="text-gray-500 dark:text-gray-400">Status:</span>
                        <div className="mt-1">{renderStatusBadge(employee.status)}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

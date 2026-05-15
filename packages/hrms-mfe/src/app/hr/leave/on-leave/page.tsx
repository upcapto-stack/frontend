'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { 
  Search, 
  Filter, 
  Download, 
  Users,
  Eye,
  ArrowLeft,
  User,
  Building2,
  Calendar,
  Clock,
  Loader2
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import { fetchAttendanceLeaveList } from '@/core/api'


interface OnLeaveEmployee {
  id: string
  employee: string
  employeeId: string
  department: string
  store?: string
  type: string
  startDate: string
  endDate: string
  daysRemaining: number
  contact: string
}

export default function HROnLeavePage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [employees, setEmployees] = useState<OnLeaveEmployee[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOnLeaveEmployees = async () => {
      try {
        setLoading(true)
        const params = new URLSearchParams()
        params.append('status', 'Approved')
        // Get current date range for active leaves
        const today = new Date()
        params.append('dateFrom', today.toISOString().split('T')[0])
        if (departmentFilter !== 'all') params.append('department', departmentFilter)

        const response = ({ data: await fetchAttendanceLeaveList(Object.fromEntries(params) as any) } as any)
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        
        if (result.success && result.data) {
          const todayDate = new Date()
          todayDate.setHours(0, 0, 0, 0)
          
          const transformed = Array.isArray(result.data) ? result.data
            .filter((item: any) => {
              // Filter only active leaves (approved and within date range)
              const fromDate = item.fromDate ? new Date(item.fromDate) : null
              const toDate = item.toDate ? new Date(item.toDate) : null
              return fromDate && toDate && fromDate <= todayDate && toDate >= todayDate
            })
            .map((item: any) => {
              const fromDate = item.fromDate ? new Date(item.fromDate) : new Date()
              const toDate = item.toDate ? new Date(item.toDate) : new Date()
              const daysRemaining = Math.ceil((toDate.getTime() - todayDate.getTime()) / (1000 * 60 * 60 * 24))
              
              return {
                id: item.id || item.requestId || item._id,
                employee: item.employeeName || item.employee || item.name,
                employeeId: item.employeeId || item.empId,
                department: toDeptValue(item.department) || 'N/A',
                store: item.store,
                type: item.leaveType || item.type,
                startDate: fromDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
                endDate: toDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
                daysRemaining: daysRemaining > 0 ? daysRemaining : 0,
                contact: item.phone || item.contact || item.emergencyContact || 'N/A'
              }
            }) : []
          setEmployees(transformed)
        }
      } catch (error) {
        console.error('Error fetching on-leave employees:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchOnLeaveEmployees()
  }, [departmentFilter])

  return (
    <Layout title="Employees On Leave" subtitle="View all employees currently on leave">
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Employees On Leave</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total On Leave</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100 mt-1">{employees.length}</p>
                </div>
                <Users className="h-10 w-10 text-blue-600 dark:text-blue-400 opacity-50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600 dark:text-green-400">Returning Today</p>
                  <p className="text-3xl font-bold text-green-900 dark:text-green-100 mt-1">
                    {employees.filter(e => e.daysRemaining === 0).length}
                  </p>
                </div>
                <Clock className="h-10 w-10 text-green-600 dark:text-green-400 opacity-50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">Returning This Week</p>
                  <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-100 mt-1">
                    {employees.filter(e => e.daysRemaining <= 7 && e.daysRemaining > 0).length}
                  </p>
                </div>
                <Calendar className="h-10 w-10 text-yellow-600 dark:text-yellow-400 opacity-50" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters & Search
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by employee name, ID, department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Department</Label>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="HR">HR</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Employees Currently On Leave ({employees.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              </div>
            ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Employee</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Leave Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Start Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">End Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Days Remaining</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Contact</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {employees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                            <User className="h-5 w-5 text-white" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 dark:text-white">{emp.employee}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{emp.employeeId}</div>
                            <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                              <Building2 className="h-3 w-3 mr-1" />
                              {toDeptValue(emp.department)}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 border-0">
                          {emp.type}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{emp.startDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{emp.endDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge className={emp.daysRemaining === 0 ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400'}>
                          {emp.daysRemaining} days
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{emp.contact}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => router.push(`/hr/leave/approve/${emp.id}`)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            )}
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400">
              Showing 1-{employees.length} of {employees.length} employees on leave
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}


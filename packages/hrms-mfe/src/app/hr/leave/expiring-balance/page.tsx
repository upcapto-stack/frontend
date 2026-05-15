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
  AlertTriangle,
  Eye,
  ArrowLeft,
  User,
  Building2,
  Calendar,
  Clock,
  Loader2
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import { fetchAttendanceLeaveBalances } from '@/core/api'


interface ExpiringBalance {
  id: string
  employee: string
  employeeId: string
  department: string
  store?: string
  leaveType: string
  currentBalance: number
  expiringDate: string
  daysUntilExpiry: number
}

export default function HRExpiringBalancePage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [balances, setBalances] = useState<ExpiringBalance[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchExpiringBalances = async () => {
      try {
        setLoading(true)
        // Fetch leave balances that are expiring within 30 days
        // This would typically come from a leave balance API endpoint
        const response = ({ data: await fetchAttendanceLeaveBalances({ expiringWithin: 30 } as any) } as any)
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        
        if (result.success && result.data) {
          const today = new Date()
          today.setHours(0, 0, 0, 0)
          
          const transformed = Array.isArray(result.data) ? result.data
            .filter((item: any) => {
              if (departmentFilter !== 'all' && toDeptValue(item.department) !== departmentFilter) return false
              if (typeFilter !== 'all' && item.leaveType !== typeFilter) return false
              return item.daysUntilExpiry <= 30
            })
            .map((item: any) => {
              const expiringDate = item.expiringDate ? new Date(item.expiringDate) : new Date()
              const daysUntilExpiry = Math.ceil((expiringDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
              
              return {
                id: item.id || item.employeeId || item._id,
                employee: item.employeeName || item.employee || item.name,
                employeeId: item.employeeId || item.empId,
                department: toDeptValue(item.department) || 'N/A',
                store: item.store,
                leaveType: item.leaveType || item.type || 'Earned Leave',
                currentBalance: item.currentBalance || item.balance || 0,
                expiringDate: expiringDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
                daysUntilExpiry: daysUntilExpiry > 0 ? daysUntilExpiry : 0
              }
            }) : []
          setBalances(transformed)
        } else {
          // Fallback: If API doesn't exist, show empty state
          setBalances([])
        }
      } catch (error) {
        console.error('Error fetching expiring balances:', error)
        setBalances([])
      } finally {
        setLoading(false)
      }
    }

    fetchExpiringBalances()
  }, [departmentFilter, typeFilter])

  const getUrgencyBadge = (days: number) => {
    if (days <= 7) {
      return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', label: 'Critical' }
    } else if (days <= 15) {
      return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', label: 'Urgent' }
    } else {
      return { bg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400', label: 'Normal' }
    }
  }

  return (
    <Layout title="Expiring Leave Balance" subtitle="Monitor leave balances expiring within 30 days">
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Expiring Leave Balance</h1>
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
          <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600 dark:text-red-400">Critical (≤7 days)</p>
                  <p className="text-3xl font-bold text-red-900 dark:text-red-100 mt-1">
                    {balances.filter(b => b.daysUntilExpiry <= 7).length}
                  </p>
                </div>
                <AlertTriangle className="h-10 w-10 text-red-600 dark:text-red-400 opacity-50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">Urgent (8-15 days)</p>
                  <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-100 mt-1">
                    {balances.filter(b => b.daysUntilExpiry > 7 && b.daysUntilExpiry <= 15).length}
                  </p>
                </div>
                <Clock className="h-10 w-10 text-yellow-600 dark:text-yellow-400 opacity-50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Expiring</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100 mt-1">{balances.length}</p>
                </div>
                <Calendar className="h-10 w-10 text-blue-600 dark:text-blue-400 opacity-50" />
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

              <div>
                <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Leave Type</Label>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="EL">Earned Leave</SelectItem>
                    <SelectItem value="CL">Casual Leave</SelectItem>
                    <SelectItem value="SL">Sick Leave</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Expiring Leave Balances ({balances.length})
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Current Balance</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Expiring Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Days Until Expiry</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Urgency</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {balances.map((balance) => {
                    const urgency = getUrgencyBadge(balance.daysUntilExpiry)
                    return (
                      <tr key={balance.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center">
                              <User className="h-5 w-5 text-white" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">{balance.employee}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{balance.employeeId}</div>
                              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                                <Building2 className="h-3 w-3 mr-1" />
                                {toDeptValue(balance.department)}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{balance.leaveType}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">{balance.currentBalance} days</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{balance.expiringDate}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">{balance.daysUntilExpiry} days</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge className={`${urgency.bg} border-0`}>
                            {urgency.label}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => router.push(`/hr/leave/approve/${balance.id}`)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            )}
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400">
              Showing 1-{balances.length} of {balances.length} expiring balances
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}


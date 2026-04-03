'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { 
  Shield, 
  FileText, 
  CheckCircle, 
  AlertTriangle,
  Eye,
  ArrowLeft,
  Search,
  Filter,
  Loader2,
  RefreshCw
} from 'lucide-react'

interface AuditLog {
  id: string
  action: string
  entityType: string
  entityId: string
  userId: string
  userName: string
  timestamp: string
  changes?: Record<string, { old: any; new: any }>
  ipAddress?: string
  userAgent?: string
  isRetroactive: boolean
}

export default function AuditPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [filteredLogs, setFilteredLogs] = useState<AuditLog[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [actionFilter, setActionFilter] = useState<string>('all')
  const [entityFilter, setEntityFilter] = useState<string>('all')
  const [consistencyStatus, setConsistencyStatus] = useState<{ status: string; message: string } | null>(null)

  useEffect(() => {
    fetchLogs()
    verifyConsistency()
  }, [])

  useEffect(() => {
    filterLogs()
  }, [logs, searchTerm, actionFilter, entityFilter])

  const fetchLogs = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/api/hr/audit-logs')
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success && result.data) {
        const logsData = Array.isArray(result.data) ? result.data : []
        setLogs(logsData)
      }
    } catch (error) {
      console.error('Error fetching audit logs:', error)
    } finally {
      setLoading(false)
    }
  }

  const verifyConsistency = async () => {
    try {
      const response = await apiClient.get('/api/hr/audit/verify-consistency')
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success && result.data) {
        setConsistencyStatus(result.data)
      }
    } catch (error) {
      console.error('Error verifying consistency:', error)
    }
  }

  const filterLogs = () => {
    let filtered = [...logs]

    if (searchTerm) {
      filtered = filtered.filter(log => 
        log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.entityType.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (actionFilter !== 'all') {
      filtered = filtered.filter(log => log.action === actionFilter)
    }

    if (entityFilter !== 'all') {
      filtered = filtered.filter(log => log.entityType === entityFilter)
    }

    setFilteredLogs(filtered)
  }

  const getActionBadge = (action: string) => {
    const actionMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      create: { label: 'Create', variant: 'default' },
      update: { label: 'Update', variant: 'outline' },
      delete: { label: 'Delete', variant: 'destructive' },
      approve: { label: 'Approve', variant: 'default' },
      reject: { label: 'Reject', variant: 'destructive' },
      lock: { label: 'Lock', variant: 'outline' },
      unlock: { label: 'Unlock', variant: 'outline' }
    }
    
    const actionInfo = actionMap[action.toLowerCase()] || { label: action, variant: 'outline' as const }
    return <Badge variant={actionInfo.variant}>{actionInfo.label}</Badge>
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Audit & Controls
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                View audit logs and verify system consistency
              </p>
            </div>
          </div>
          <Button onClick={verifyConsistency} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Verify Consistency
          </Button>
        </div>

        {/* Consistency Status */}
        {consistencyStatus && (
          <Card className={consistencyStatus.status === 'consistent' ? 'border-green-500' : 'border-red-500'}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                {consistencyStatus.status === 'consistent' ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                )}
                <span>System Consistency Status</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className={consistencyStatus.status === 'consistent' ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}>
                {consistencyStatus.message}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Logs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{logs.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Retroactive Changes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {logs.filter(l => l.isRetroactive).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Today's Actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {logs.filter(l => {
                  const logDate = new Date(l.timestamp).toDateString()
                  return logDate === new Date().toDateString()
                }).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Unique Users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {new Set(logs.map(l => l.userId)).size}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Audit Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search by user, action, or entity..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>
              <select
                value={actionFilter}
                onChange={(e) => setActionFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              >
                <option value="all">All Actions</option>
                <option value="create">Create</option>
                <option value="update">Update</option>
                <option value="delete">Delete</option>
                <option value="approve">Approve</option>
                <option value="reject">Reject</option>
                <option value="lock">Lock</option>
                <option value="unlock">Unlock</option>
              </select>
              <select
                value={entityFilter}
                onChange={(e) => setEntityFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              >
                <option value="all">All Entities</option>
                <option value="payroll">Payroll</option>
                <option value="leave">Leave</option>
                <option value="incentive">Incentive</option>
                <option value="fnf">F&F</option>
                <option value="statutory">Statutory</option>
              </select>
            </div>

            {/* Logs Table */}
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              </div>
            ) : filteredLogs.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No audit logs found
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">Timestamp</th>
                      <th className="text-left p-3 font-semibold">User</th>
                      <th className="text-left p-3 font-semibold">Action</th>
                      <th className="text-left p-3 font-semibold">Entity</th>
                      <th className="text-left p-3 font-semibold">Entity ID</th>
                      <th className="text-left p-3 font-semibold">Retroactive</th>
                      <th className="text-left p-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLogs.map((log) => (
                      <tr key={log.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-3 text-sm">
                          {new Date(log.timestamp).toLocaleString()}
                        </td>
                        <td className="p-3">{log.userName}</td>
                        <td className="p-3">{getActionBadge(log.action)}</td>
                        <td className="p-3">{log.entityType}</td>
                        <td className="p-3 text-sm text-gray-500">{log.entityId}</td>
                        <td className="p-3">
                          {log.isRetroactive ? (
                            <Badge variant="destructive">Yes</Badge>
                          ) : (
                            <Badge variant="outline">No</Badge>
                          )}
                        </td>
                        <td className="p-3">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => router.push(`/audit/${log.id}`)}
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
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}







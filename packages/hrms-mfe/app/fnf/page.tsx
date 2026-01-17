'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { 
  FileText, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  XCircle,
  Eye,
  Plus,
  ArrowLeft,
  Download,
  Search,
  Filter,
  Loader2
} from 'lucide-react'

interface FnFCase {
  id: string
  employeeId: string
  employeeName: string
  separationDate: string
  status: 'initiated' | 'pending_manager' | 'pending_accounts' | 'pending_hr_head' | 'approved' | 'payout_processed' | 'rejected'
  unpaidSalary: number
  elEncashment: number
  incentives: number
  recoveries: number
  netAmount: number
  createdAt: string
  approvedBy?: string
  approvedAt?: string
}

export default function FnFPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [cases, setCases] = useState<FnFCase[]>([])
  const [filteredCases, setFilteredCases] = useState<FnFCase[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const [stats, setStats] = useState({
    totalCases: 0,
    pendingApprovals: 0,
    approvedThisMonth: 0,
    totalPayoutAmount: 0,
    avgPayoutPerCase: 0
  })

  useEffect(() => {
    fetchCases()
  }, [])

  useEffect(() => {
    filterCases()
  }, [cases, searchTerm, statusFilter])

  const fetchCases = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/api/hr/fnf')
      const result = response.data
      
      if (result) {
        const casesData = Array.isArray(result) ? result : (result.data || [])
        setCases(casesData)
        
        // Calculate stats
        const pending = casesData.filter((c: FnFCase) => 
          c.status.includes('pending') || c.status === 'initiated'
        )
        const approved = casesData.filter((c: FnFCase) => 
          c.status === 'approved' || c.status === 'payout_processed'
        )
        const totalAmount = casesData.reduce((sum: number, c: FnFCase) => 
          sum + (c.netAmount || 0), 0
        )
        
        setStats({
          totalCases: casesData.length,
          pendingApprovals: pending.length,
          approvedThisMonth: approved.length,
          totalPayoutAmount: totalAmount,
          avgPayoutPerCase: casesData.length > 0 ? totalAmount / casesData.length : 0
        })
      }
    } catch (error) {
      console.error('Error fetching F&F cases:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterCases = () => {
    let filtered = [...cases]

    if (searchTerm) {
      filtered = filtered.filter(fnf => 
        fnf.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fnf.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(fnf => fnf.status === statusFilter)
    }

    setFilteredCases(filtered)
  }

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      initiated: { label: 'Initiated', variant: 'secondary' },
      pending_manager: { label: 'Pending Manager', variant: 'outline' },
      pending_accounts: { label: 'Pending Accounts', variant: 'outline' },
      pending_hr_head: { label: 'Pending HR Head', variant: 'outline' },
      approved: { label: 'Approved', variant: 'default' },
      payout_processed: { label: 'Payout Processed', variant: 'default' },
      rejected: { label: 'Rejected', variant: 'destructive' }
    }
    
    const statusInfo = statusMap[status] || { label: status, variant: 'outline' as const }
    return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
  }

  const handleApprove = async (caseId: string) => {
    try {
      const response = await apiClient.post(`/api/hr/fnf/${caseId}/approve`, {})
      const result = response.data
      
      if (result) {
        fetchCases()
      }
    } catch (error) {
      console.error('Error approving F&F case:', error)
    }
  }

  const handlePayout = async (caseId: string) => {
    try {
      const response = await apiClient.post(`/api/hr/fnf/${caseId}/payout`, {})
      const result = response.data
      
      if (result) {
        fetchCases()
      }
    } catch (error) {
      console.error('Error processing payout:', error)
    }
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
                Full & Final Settlement
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Manage employee separation and settlement cases
              </p>
            </div>
          </div>
          <Button onClick={() => router.push('/fnf/create')}>
            <Plus className="h-4 w-4 mr-2" />
            Initiate F&F Case
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Cases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCases}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Pending Approvals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{stats.pendingApprovals}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Approved This Month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.approvedThisMonth}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Payout</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{stats.totalPayoutAmount.toLocaleString()}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Avg per Case</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{Math.round(stats.avgPayoutPerCase).toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>

        {/* Cases Table */}
        <Card>
          <CardHeader>
            <CardTitle>F&F Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search by employee name or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="initiated">Initiated</option>
                <option value="pending_manager">Pending Manager</option>
                <option value="pending_accounts">Pending Accounts</option>
                <option value="pending_hr_head">Pending HR Head</option>
                <option value="approved">Approved</option>
                <option value="payout_processed">Payout Processed</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              </div>
            ) : filteredCases.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No F&F cases found
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">Employee</th>
                      <th className="text-left p-3 font-semibold">Separation Date</th>
                      <th className="text-right p-3 font-semibold">Unpaid Salary</th>
                      <th className="text-right p-3 font-semibold">EL Encashment</th>
                      <th className="text-right p-3 font-semibold">Incentives</th>
                      <th className="text-right p-3 font-semibold">Recoveries</th>
                      <th className="text-right p-3 font-semibold">Net Amount</th>
                      <th className="text-left p-3 font-semibold">Status</th>
                      <th className="text-left p-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCases.map((fnf) => (
                      <tr key={fnf.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-3">{fnf.employeeName}</td>
                        <td className="p-3">{new Date(fnf.separationDate).toLocaleDateString()}</td>
                        <td className="p-3 text-right">₹{fnf.unpaidSalary.toLocaleString()}</td>
                        <td className="p-3 text-right">₹{fnf.elEncashment.toLocaleString()}</td>
                        <td className="p-3 text-right">₹{fnf.incentives.toLocaleString()}</td>
                        <td className="p-3 text-right">₹{fnf.recoveries.toLocaleString()}</td>
                        <td className="p-3 text-right font-semibold">₹{fnf.netAmount.toLocaleString()}</td>
                        <td className="p-3">{getStatusBadge(fnf.status)}</td>
                        <td className="p-3">
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => router.push(`/fnf/${fnf.id}`)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            {fnf.status !== 'payout_processed' && fnf.status !== 'rejected' && fnf.status !== 'approved' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleApprove(fnf.id)}
                              >
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              </Button>
                            )}
                            {fnf.status === 'approved' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handlePayout(fnf.id)}
                              >
                                <DollarSign className="h-4 w-4 text-blue-600" />
                              </Button>
                            )}
                          </div>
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







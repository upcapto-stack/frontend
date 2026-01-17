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
  DollarSign, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  FileText,
  Users,
  Download,
  Plus,
  Eye,
  ArrowLeft,
  Filter,
  Search,
  XCircle,
  Loader2
} from 'lucide-react'

interface IncentiveClaim {
  id: string
  employeeId: string
  employeeName: string
  storeId: string
  storeName: string
  period: string
  salesAmount: number
  incentiveAmount: number
  status: 'pending' | 'approved_by_store_manager' | 'approved_by_area_manager' | 'approved_by_finance' | 'rejected'
  currentApprover: string
  createdAt: string
  approvedBy?: string
  approvedAt?: string
  rejectionReason?: string
}

export default function IncentiveClaimsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [claims, setClaims] = useState<IncentiveClaim[]>([])
  const [filteredClaims, setFilteredClaims] = useState<IncentiveClaim[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const [stats, setStats] = useState({
    totalClaims: 0,
    pendingApprovals: 0,
    approvedThisMonth: 0,
    totalIncentiveAmount: 0,
    avgIncentivePerClaim: 0
  })

  useEffect(() => {
    fetchClaims()
  }, [])

  useEffect(() => {
    filterClaims()
  }, [claims, searchTerm, statusFilter])

  const fetchClaims = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/api/hr/incentive/claims')
      const result = response.data
      
      if (result) {
        const claimsData = Array.isArray(result) ? result : (result.data || [])
        setClaims(claimsData)
        
        // Calculate stats
        const pending = claimsData.filter((c: IncentiveClaim) => 
          c.status.startsWith('pending') || c.status.includes('approved_by')
        )
        const approved = claimsData.filter((c: IncentiveClaim) => 
          c.status === 'approved_by_finance'
        )
        const totalAmount = claimsData.reduce((sum: number, c: IncentiveClaim) => 
          sum + (c.incentiveAmount || 0), 0
        )
        
        setStats({
          totalClaims: claimsData.length,
          pendingApprovals: pending.length,
          approvedThisMonth: approved.length,
          totalIncentiveAmount: totalAmount,
          avgIncentivePerClaim: claimsData.length > 0 ? totalAmount / claimsData.length : 0
        })
      }
    } catch (error) {
      console.error('Error fetching incentive claims:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterClaims = () => {
    let filtered = [...claims]

    if (searchTerm) {
      filtered = filtered.filter(claim => 
        claim.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        claim.storeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        claim.period.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(claim => claim.status === statusFilter)
    }

    setFilteredClaims(filtered)
  }

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      pending: { label: 'Pending Store Manager', variant: 'secondary' },
      approved_by_store_manager: { label: 'Pending Area Manager', variant: 'outline' },
      approved_by_area_manager: { label: 'Pending Finance', variant: 'outline' },
      approved_by_finance: { label: 'Approved', variant: 'default' },
      rejected: { label: 'Rejected', variant: 'destructive' }
    }
    
    const statusInfo = statusMap[status] || { label: status, variant: 'outline' as const }
    return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
  }

  const handleApprove = async (claimId: string) => {
    try {
      const response = await apiClient.post(`/api/hr/incentive/claims/${claimId}/approve`, {})
      const result = response.data
      
      if (result) {
        fetchClaims()
      }
    } catch (error) {
      console.error('Error approving claim:', error)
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
                Incentive Management (HR/Admin)
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Manage incentive claims, create department & performance incentives, and claw-back applications
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={() => router.push('/incentive/create-department')}>
              <Plus className="h-4 w-4 mr-2" />
              Department Incentive
            </Button>
            <Button variant="outline" onClick={() => router.push('/incentive/create-performance')}>
              <Plus className="h-4 w-4 mr-2" />
              Performance Incentive
            </Button>
            <Button onClick={() => router.push('/incentive/create')}>
              <Plus className="h-4 w-4 mr-2" />
              Create Claim
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Claims</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalClaims}</div>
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
              <CardDescription>Total Incentive</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{stats.totalIncentiveAmount.toLocaleString()}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Avg per Claim</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{Math.round(stats.avgIncentivePerClaim).toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Incentive Claims</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search by employee, store, or period..."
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
                <option value="pending">Pending</option>
                <option value="approved_by_store_manager">Pending Area Manager</option>
                <option value="approved_by_area_manager">Pending Finance</option>
                <option value="approved_by_finance">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            {/* Claims Table */}
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              </div>
            ) : filteredClaims.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No incentive claims found
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">Employee</th>
                      <th className="text-left p-3 font-semibold">Store</th>
                      <th className="text-left p-3 font-semibold">Period</th>
                      <th className="text-right p-3 font-semibold">Sales Amount</th>
                      <th className="text-right p-3 font-semibold">Incentive</th>
                      <th className="text-left p-3 font-semibold">Status</th>
                      <th className="text-left p-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredClaims.map((claim) => (
                      <tr key={claim.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-3">{claim.employeeName}</td>
                        <td className="p-3">{claim.storeName}</td>
                        <td className="p-3">{claim.period}</td>
                        <td className="p-3 text-right">₹{claim.salesAmount.toLocaleString()}</td>
                        <td className="p-3 text-right font-semibold">₹{claim.incentiveAmount.toLocaleString()}</td>
                        <td className="p-3">{getStatusBadge(claim.status)}</td>
                        <td className="p-3">
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => router.push(`/incentive/${claim.id}`)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            {claim.status !== 'approved_by_finance' && claim.status !== 'rejected' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleApprove(claim.id)}
                              >
                                <CheckCircle className="h-4 w-4 text-green-600" />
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

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Claw-back Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Apply claw-back for returns, remakes, or penalties
              </p>
              <Button onClick={() => router.push('/incentive/clawback')} className="w-full">
                Manage Claw-back
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Returns/Remakes Feed</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Process returns and remakes feed for claw-back calculation
              </p>
              <Button onClick={() => router.push('/incentive/returns-remakes')} className="w-full">
                Process Feed
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}






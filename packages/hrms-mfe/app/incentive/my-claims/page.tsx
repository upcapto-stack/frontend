'use client'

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
  Plus,
  Eye,
  ArrowLeft,
  Search,
  Filter,
  Loader2,
  Calendar
} from 'lucide-react'

interface IncentiveClaim {
  id: string
  type: 'department' | 'performance' | 'sales' | 'manual'
  incentiveType?: string
  performanceMetric?: string
  period: string
  date?: string
  amount: number
  status: 'pending' | 'approved' | 'rejected' | 'paid'
  createdAt: string
  approvedAt?: string
  paidAt?: string
  remarks?: string
  rejectionReason?: string
}

export default function MyIncentiveClaimsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [claims, setClaims] = useState<IncentiveClaim[]>([])
  const [filteredClaims, setFilteredClaims] = useState<IncentiveClaim[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')

  const [stats, setStats] = useState({
    totalClaims: 0,
    pendingClaims: 0,
    approvedAmount: 0,
    paidAmount: 0
  })

  useEffect(() => {
    fetchMyClaims()
  }, [])

  useEffect(() => {
    filterClaims()
  }, [claims, searchTerm, statusFilter, typeFilter])

  const fetchMyClaims = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/api/hr/incentive/my-claims')
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success && result.data) {
        const claimsData = Array.isArray(result.data) ? result.data : []
        setClaims(claimsData)
        
        const pending = claimsData.filter((c: IncentiveClaim) => c.status === 'pending')
        const approved = claimsData.filter((c: IncentiveClaim) => c.status === 'approved')
        const paid = claimsData.filter((c: IncentiveClaim) => c.status === 'paid')
        
        setStats({
          totalClaims: claimsData.length,
          pendingClaims: pending.length,
          approvedAmount: approved.reduce((sum: number, c: IncentiveClaim) => sum + c.amount, 0),
          paidAmount: paid.reduce((sum: number, c: IncentiveClaim) => sum + c.amount, 0)
        })
      } else {
        // Mock data
        setClaims([
          {
            id: '1',
            type: 'performance',
            performanceMetric: 'Tasks Completed',
            period: '2024-03',
            date: '2024-03-15',
            amount: 500,
            status: 'paid',
            createdAt: '2024-03-15',
            paidAt: '2024-03-20'
          },
          {
            id: '2',
            type: 'department',
            incentiveType: 'Sales',
            period: '2024-03',
            amount: 1500,
            status: 'approved',
            createdAt: '2024-03-10',
            approvedAt: '2024-03-12'
          }
        ])
      }
    } catch (error) {
      console.error('Error fetching claims:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterClaims = () => {
    let filtered = [...claims]

    if (searchTerm) {
      filtered = filtered.filter(claim => 
        claim.period?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        claim.incentiveType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        claim.performanceMetric?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(claim => claim.status === statusFilter)
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(claim => claim.type === typeFilter)
    }

    setFilteredClaims(filtered)
  }

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      pending: { label: 'Pending Approval', variant: 'secondary' },
      approved: { label: 'Approved', variant: 'outline' },
      rejected: { label: 'Rejected', variant: 'destructive' },
      paid: { label: 'Paid', variant: 'default' }
    }
    
    const statusInfo = statusMap[status] || { label: status, variant: 'outline' as const }
    return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
  }

  const getTypeLabel = (type: string, incentiveType?: string, performanceMetric?: string) => {
    if (type === 'department' && incentiveType) {
      return incentiveType
    }
    if (type === 'performance' && performanceMetric) {
      return performanceMetric
    }
    return type.charAt(0).toUpperCase() + type.slice(1)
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
                My Incentive Claims
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                View and track your incentive claims
              </p>
            </div>
          </div>
          <Button onClick={() => router.push('/incentive/claim')}>
            <Plus className="h-4 w-4 mr-2" />
            Submit Claim
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
              <CardDescription>Pending Approval</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{stats.pendingClaims}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Approved Amount</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">₹{stats.approvedAmount.toLocaleString()}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Paid Amount</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">₹{stats.paidAmount.toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>My Claims</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search claims..."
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
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="paid">Paid</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              >
                <option value="all">All Types</option>
                <option value="department">Department</option>
                <option value="performance">Performance</option>
                <option value="sales">Sales</option>
                <option value="manual">Manual</option>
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
                      <th className="text-left p-3 font-semibold">Type</th>
                      <th className="text-left p-3 font-semibold">Period/Date</th>
                      <th className="text-right p-3 font-semibold">Amount</th>
                      <th className="text-left p-3 font-semibold">Status</th>
                      <th className="text-left p-3 font-semibold">Created</th>
                      <th className="text-left p-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredClaims.map((claim) => (
                      <tr key={claim.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-3">
                          <div>
                            <p className="font-medium">{getTypeLabel(claim.type, claim.incentiveType, claim.performanceMetric)}</p>
                            {claim.remarks && (
                              <p className="text-sm text-gray-500">{claim.remarks.substring(0, 30)}...</p>
                            )}
                          </div>
                        </td>
                        <td className="p-3">
                          {claim.date ? (
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              <span>{new Date(claim.date).toLocaleDateString()}</span>
                            </div>
                          ) : (
                            claim.period
                          )}
                        </td>
                        <td className="p-3 text-right font-semibold">₹{claim.amount.toLocaleString()}</td>
                        <td className="p-3">{getStatusBadge(claim.status)}</td>
                        <td className="p-3">
                          {new Date(claim.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-3">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => router.push(`/incentive/${claim.id}`)}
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


'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowRightLeft, 
  User, 
  Building2, 
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  Filter,
  Search,
  Plus,
  Eye,
  Edit,
  Trash2
} from 'lucide-react'

export default function TransferManagementPage() {
  const [transfers, setTransfers] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  // Mock data for demonstration
  const mockTransfers = [
    {
      id: '1',
      employeeName: 'Ramesh Gupta',
      employeeId: 'EMP001',
      fromStore: 'Mumbai Central Store',
      toStore: 'Delhi NCR Store',
      requestDate: '2024-01-10',
      status: 'PENDING',
      approvedBy: '-',
      effectiveDate: '2024-02-01',
      reason: 'Better career opportunities and family relocation',
      notes: 'Employee has shown excellent performance in Mumbai store'
    },
    {
      id: '2',
      employeeName: 'Kavita Singh',
      employeeId: 'EMP002',
      fromStore: 'Delhi NCR Store',
      toStore: 'Bangalore Central Store',
      requestDate: '2024-01-08',
      status: 'APPROVED',
      approvedBy: 'Rajesh Kumar',
      effectiveDate: '2024-01-25',
      reason: 'Personal reasons and better work environment',
      notes: 'Approved by HR Manager'
    },
    {
      id: '3',
      employeeName: 'Suresh Kumar',
      employeeId: 'EMP003',
      fromStore: 'Bangalore Central Store',
      toStore: 'Chennai Express Store',
      requestDate: '2024-01-05',
      status: 'REJECTED',
      approvedBy: 'Amit Patel',
      effectiveDate: '-',
      reason: 'Career growth and new challenges',
      notes: 'Rejected due to operational requirements'
    },
    {
      id: '4',
      employeeName: 'Anita Desai',
      employeeId: 'EMP004',
      fromStore: 'Chennai Express Store',
      toStore: 'Mumbai Central Store',
      requestDate: '2024-01-12',
      status: 'COMPLETED',
      approvedBy: 'Priya Sharma',
      effectiveDate: '2024-01-20',
      reason: 'Family relocation to Mumbai',
      notes: 'Transfer completed successfully'
    }
  ]

  useEffect(() => {
    setTransfers(mockTransfers)
  }, [])

  const filteredTransfers = transfers.filter(transfer => {
    const matchesSearch = transfer.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.fromStore.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.toStore.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || transfer.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'PENDING': return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: Clock }
      case 'APPROVED': return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'REJECTED': return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: XCircle }
      case 'COMPLETED': return { bg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400', icon: CheckCircle }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400', icon: Clock }
    }
  }

  const handleViewTransfer = (transfer: any) => {
    console.log('View transfer:', transfer)
  }

  const handleEditTransfer = (transfer: any) => {
    console.log('Edit transfer:', transfer)
  }

  const handleApproveTransfer = (transfer: any) => {
    console.log('Approve transfer:', transfer)
  }

  const handleRejectTransfer = (transfer: any) => {
    console.log('Reject transfer:', transfer)
  }

  const handleExecuteTransfer = (transfer: any) => {
    console.log('Execute transfer:', transfer)
  }

  const handleDeleteTransfer = (transfer: any) => {
    if (confirm('Are you sure you want to delete this transfer request?')) {
      setTransfers(transfers.filter(t => t.id !== transfer.id))
    }
  }

  const pendingCount = transfers.filter(t => t.status === 'PENDING').length
  const approvedCount = transfers.filter(t => t.status === 'APPROVED').length
  const completedCount = transfers.filter(t => t.status === 'COMPLETED').length
  const rejectedCount = transfers.filter(t => t.status === 'REJECTED').length

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Transfer Management</h1>
            <p className="text-gray-200 mt-1">Manage employee transfers and approvals</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Transfer
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Pending</p>
                  <p className="text-2xl font-bold text-white">{pendingCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Approved</p>
                  <p className="text-2xl font-bold text-white">{approvedCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <ArrowRightLeft className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Completed</p>
                  <p className="text-2xl font-bold text-white">{completedCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <XCircle className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Rejected</p>
                  <p className="text-2xl font-bold text-white">{rejectedCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search by employee name, ID, or store..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/20 border-white/30 text-white placeholder-gray-400"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                >
                  <option value="all">All Status</option>
                  <option value="PENDING">Pending</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                  <option value="COMPLETED">Completed</option>
                </select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transfer Data Grid */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Transfer Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredTransfers.map((transfer) => {
                const StatusIcon = getStatusBadge(transfer.status).icon
                return (
                  <div key={transfer.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                          <ArrowRightLeft className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{transfer.employeeName}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-300">
                            <div className="flex items-center space-x-1">
                              <User className="w-3 h-3" />
                              <span>ID: {transfer.employeeId}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Building2 className="w-3 h-3" />
                              <span>{transfer.fromStore} → {transfer.toStore}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-3 h-3" />
                              <span>Request: {transfer.requestDate}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Effective Date</p>
                          <p className="font-semibold text-blue-400">{transfer.effectiveDate}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Approved By</p>
                          <p className="font-semibold text-green-400">{transfer.approvedBy}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Request Date</p>
                          <p className="font-semibold text-purple-400">{transfer.requestDate}</p>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className={`flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(transfer.status).bg}`}>
                            <StatusIcon className="h-3 w-3" />
                            <span>{transfer.status}</span>
                          </span>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewTransfer(transfer)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditTransfer(transfer)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          {transfer.status === 'PENDING' && (
                            <>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleApproveTransfer(transfer)}
                                className="text-green-400"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleRejectTransfer(transfer)}
                                className="text-red-400"
                              >
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                          {transfer.status === 'APPROVED' && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleExecuteTransfer(transfer)}
                              className="text-blue-400"
                            >
                              <ArrowRightLeft className="w-4 h-4" />
                            </Button>
                          )}
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteTransfer(transfer)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


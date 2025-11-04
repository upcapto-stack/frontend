'use client'

import React, { useState, useEffect } from 'react'
import AppLayout from '@/components/AppLayout'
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
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Transfer Management</h1>
              <p className="text-gray-200 mt-1">Manage employee transfers and approvals</p>
            </div>
            <div className="flex gap-2">
            </div>
          </div>
          
          {/* Transfers Content */}
          <Card>
            <CardHeader>
              <CardTitle>Transfers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">Transfer management functionality coming soon...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
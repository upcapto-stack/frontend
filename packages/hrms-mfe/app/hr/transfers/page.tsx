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
import { getAuthHeaders } from '@/lib/api-auth'

type TransferRow = {
  id: string
  employeeName: string
  employeeId: string
  fromStore: string
  toStore: string
  status: string
}

export default function TransferManagementPage() {
  const [transfers, setTransfers] = useState<TransferRow[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    const fetchTransfers = async () => {
      setLoading(true)
      try {
        const response = await fetch('/api/transfers', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
          },
          credentials: 'include',
        })

        if (response.ok) {
          const result = await response.json()
          if (result.success && result.data) {
            setTransfers(result.data)
          } else {
            console.error('Failed to load transfers:', result.error)
          }
        } else {
          console.error('Failed to load transfers:', response.statusText)
        }
      } catch (error) {
        console.error('Error loading transfers:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTransfers()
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
    }

  const handleEditTransfer = (transfer: any) => {
    }

  const handleApproveTransfer = (transfer: any) => {
    }

  const handleRejectTransfer = (transfer: any) => {
    }

  const handleExecuteTransfer = (transfer: any) => {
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
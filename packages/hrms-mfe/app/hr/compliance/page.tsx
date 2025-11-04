'use client'

import React, { useState, useEffect } from 'react'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Shield, 
  User, 
  Calendar,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  FileText,
  Users,
  Clock,
  Award
} from 'lucide-react'

export default function ComplianceManagementPage() {
  const [complianceData, setComplianceData] = useState({
    posh: {
      total: 156,
      compliant: 148,
      nonCompliant: 8,
      percentage: 95,
      lastTraining: '2024-01-10',
      nextTraining: '2024-04-10'
    },
    nda: {
      total: 156,
      signed: 153,
      pending: 3,
      percentage: 98,
      lastUpdate: '2024-01-15'
    },
    training: {
      total: 156,
      completed: 139,
      inProgress: 12,
      notStarted: 5,
      percentage: 89
    },
    alerts: [
      {
        id: '1',
        type: 'posh',
        message: '3 employees need POSH training renewal',
        severity: 'high',
        date: '2024-01-15'
      },
      {
        id: '2',
        type: 'nda',
        message: '2 new employees need NDA signing',
        severity: 'medium',
        date: '2024-01-14'
      },
      {
        id: '3',
        type: 'training',
        message: '5 employees have incomplete mandatory training',
        severity: 'medium',
        date: '2024-01-13'
      }
    ]
  })

  const [recentActivities, setRecentActivities] = useState([
    {
      id: '1',
      type: 'posh',
      action: 'POSH training completed',
      employee: 'Ramesh Gupta',
      date: '2024-01-15',
      status: 'completed'
    },
    {
      id: '2',
      type: 'nda',
      action: 'NDA signed',
      employee: 'Kavita Singh',
      date: '2024-01-14',
      status: 'completed'
    },
    {
      id: '3',
      type: 'training',
      action: 'Safety training completed',
      employee: 'Suresh Kumar',
      date: '2024-01-13',
      status: 'completed'
    },
    {
      id: '4',
      type: 'posh',
      action: 'POSH training scheduled',
      employee: 'Anita Desai',
      date: '2024-01-12',
      status: 'scheduled'
    }
  ])

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case 'high': return 'text-red-400 bg-red-100 dark:bg-red-900/30'
      case 'medium': return 'text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30'
      case 'low': return 'text-green-400 bg-green-100 dark:bg-green-900/30'
      default: return 'text-gray-400 bg-gray-100 dark:bg-gray-900/30'
    }
  }

  const getActivityIcon = (type: string) => {
    switch(type) {
      case 'posh': return Shield
      case 'nda': return FileText
      case 'training': return Award
      default: return Users
    }
  }

  const getActivityStatus = (status: string) => {
    switch(status) {
      case 'completed': return 'text-green-400'
      case 'scheduled': return 'text-blue-400'
      case 'pending': return 'text-yellow-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Compliance Management</h1>
              <p className="text-gray-200 mt-1">POSH and NDA compliance tracking</p>
            </div>
            <div className="flex gap-2">
            </div>
          </div>
          
          {/* Compliance Content */}
          <Card>
            <CardHeader>
              <CardTitle>Compliance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">Compliance management functionality coming soon...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
'use client'

import React, { useState, useEffect } from 'react'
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Compliance Management</h1>
            <p className="text-gray-200 mt-1">POSH and NDA compliance tracking</p>
          </div>
          <div className="flex gap-2">
            'use client'

import React, { useState, useEffect } from 'react'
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

  
  const handleFileTextclassNameh4w4mr2GenerateReport = () => {
    console.log('<FileText className="h-4 w-4 mr-2" />
              Generate Report clicked');
    // TODO: Implement <FileText className="h-4 w-4 mr-2" />
              Generate Report functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Compliance Management</h1>
            <p className="text-gray-200 mt-1">POSH and NDA compliance tracking</p>
          </div>
          <div className="flex gap-2">
            <Buttonvariant="outline" size="sm" onClick={handleFileTextclassNameh4w4mr2GenerateReport}>
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            'use client'

import React, { useState, useEffect } from 'react'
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

  
  const handleShieldclassNameh4w4mr2ScheduleTraining = () => {
    console.log('<Shield className="h-4 w-4 mr-2" />
              Schedule Training clicked');
    // TODO: Implement <Shield className="h-4 w-4 mr-2" />
              Schedule Training functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Compliance Management</h1>
            <p className="text-gray-200 mt-1">POSH and NDA compliance tracking</p>
          </div>
          <div className="flex gap-2">
            'use client'

import React, { useState, useEffect } from 'react'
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

  
  const handleFileTextclassNameh4w4mr2GenerateReport = () => {
    console.log('<FileText className="h-4 w-4 mr-2" />
              Generate Report clicked');
    // TODO: Implement <FileText className="h-4 w-4 mr-2" />
              Generate Report functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Compliance Management</h1>
            <p className="text-gray-200 mt-1">POSH and NDA compliance tracking</p>
          </div>
          <div className="flex gap-2">
            <Buttonvariant="outline" size="sm" onClick={handleFileTextclassNameh4w4mr2GenerateReport}>
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Buttonsize="sm" onClick={handleShieldclassNameh4w4mr2ScheduleTraining}>
              <Shield className="h-4 w-4 mr-2" />
              Schedule Training
            </Button>
          </div>
        </div>

        {/* Compliance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">POSH Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.posh.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.posh.compliant}/{complianceData.posh.total} employees
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">NDA Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.nda.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.nda.signed}/{complianceData.nda.total} signed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Award className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Training Status</p>
                  <p className="text-2xl font-bold text-white">{complianceData.training.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.training.completed}/{complianceData.training.total} completed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Alerts */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Compliance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceData.alerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(alert.severity).split(' ')[0].replace('text-', 'bg-')}`}></div>
                    <div>
                      <p className="text-white font-medium">{alert.message}</p>
                      <p className="text-sm text-gray-400">{alert.date}</p>
                    </div>
                  </div>
                  <Badge className={getSeverityColor(alert.severity)}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Compliance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* POSH Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                POSH Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Compliant Employees</span>
                  <span className="text-white font-semibold">{complianceData.posh.compliant}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: `${complianceData.posh.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Non-Compliant</span>
                  <span className="text-red-400 font-semibold">{complianceData.posh.nonCompliant}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-300">Last Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.lastTraining}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Next Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.nextTraining}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NDA Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                NDA Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Signed NDAs</span>
                  <span className="text-white font-semibold">{complianceData.nda.signed}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{width: `${complianceData.nda.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Pending Signatures</span>
                  <span className="text-yellow-400 font-semibold">{complianceData.nda.pending}</span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-gray-300">Last Updated</p>
                  <p className="text-white font-semibold">{complianceData.nda.lastUpdate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Status */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Training Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.completed}</p>
                <p className="text-sm text-gray-300">Completed</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.inProgress}</p>
                <p className="text-sm text-gray-300">In Progress</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.notStarted}</p>
                <p className="text-sm text-gray-300">Not Started</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Recent Compliance Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const ActivityIcon = getActivityIcon(activity.type)
                return (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <ActivityIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-300">{activity.employee}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${getActivityStatus(activity.status)}`}>
                        {activity.status}
                      </p>
                      <p className="text-xs text-gray-400">{activity.date}</p>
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
            'use client'

import React, { useState, useEffect } from 'react'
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

  
  const handleShieldclassNameh4w4mr2ScheduleTraining = () => {
    console.log('<Shield className="h-4 w-4 mr-2" />
              Schedule Training clicked');
    // TODO: Implement <Shield className="h-4 w-4 mr-2" />
              Schedule Training functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Compliance Management</h1>
            <p className="text-gray-200 mt-1">POSH and NDA compliance tracking</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Buttonsize="sm" onClick={handleShieldclassNameh4w4mr2ScheduleTraining}>
              <Shield className="h-4 w-4 mr-2" />
              Schedule Training
            </Button>
          </div>
        </div>

        {/* Compliance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">POSH Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.posh.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.posh.compliant}/{complianceData.posh.total} employees
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">NDA Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.nda.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.nda.signed}/{complianceData.nda.total} signed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Award className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Training Status</p>
                  <p className="text-2xl font-bold text-white">{complianceData.training.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.training.completed}/{complianceData.training.total} completed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Alerts */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Compliance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceData.alerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(alert.severity).split(' ')[0].replace('text-', 'bg-')}`}></div>
                    <div>
                      <p className="text-white font-medium">{alert.message}</p>
                      <p className="text-sm text-gray-400">{alert.date}</p>
                    </div>
                  </div>
                  <Badge className={getSeverityColor(alert.severity)}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Compliance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* POSH Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                POSH Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Compliant Employees</span>
                  <span className="text-white font-semibold">{complianceData.posh.compliant}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: `${complianceData.posh.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Non-Compliant</span>
                  <span className="text-red-400 font-semibold">{complianceData.posh.nonCompliant}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-300">Last Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.lastTraining}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Next Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.nextTraining}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NDA Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                NDA Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Signed NDAs</span>
                  <span className="text-white font-semibold">{complianceData.nda.signed}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{width: `${complianceData.nda.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Pending Signatures</span>
                  <span className="text-yellow-400 font-semibold">{complianceData.nda.pending}</span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-gray-300">Last Updated</p>
                  <p className="text-white font-semibold">{complianceData.nda.lastUpdate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Status */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Training Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.completed}</p>
                <p className="text-sm text-gray-300">Completed</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.inProgress}</p>
                <p className="text-sm text-gray-300">In Progress</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.notStarted}</p>
                <p className="text-sm text-gray-300">Not Started</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Recent Compliance Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const ActivityIcon = getActivityIcon(activity.type)
                return (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <ActivityIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-300">{activity.employee}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${getActivityStatus(activity.status)}`}>
                        {activity.status}
                      </p>
                      <p className="text-xs text-gray-400">{activity.date}</p>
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
          </div>
        </div>

        {/* Compliance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">POSH Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.posh.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.posh.compliant}/{complianceData.posh.total} employees
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">NDA Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.nda.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.nda.signed}/{complianceData.nda.total} signed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Award className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Training Status</p>
                  <p className="text-2xl font-bold text-white">{complianceData.training.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.training.completed}/{complianceData.training.total} completed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Alerts */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Compliance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceData.alerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(alert.severity).split(' ')[0].replace('text-', 'bg-')}`}></div>
                    <div>
                      <p className="text-white font-medium">{alert.message}</p>
                      <p className="text-sm text-gray-400">{alert.date}</p>
                    </div>
                  </div>
                  <Badge className={getSeverityColor(alert.severity)}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Compliance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* POSH Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                POSH Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Compliant Employees</span>
                  <span className="text-white font-semibold">{complianceData.posh.compliant}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: `${complianceData.posh.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Non-Compliant</span>
                  <span className="text-red-400 font-semibold">{complianceData.posh.nonCompliant}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-300">Last Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.lastTraining}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Next Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.nextTraining}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NDA Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                NDA Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Signed NDAs</span>
                  <span className="text-white font-semibold">{complianceData.nda.signed}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{width: `${complianceData.nda.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Pending Signatures</span>
                  <span className="text-yellow-400 font-semibold">{complianceData.nda.pending}</span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-gray-300">Last Updated</p>
                  <p className="text-white font-semibold">{complianceData.nda.lastUpdate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Status */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Training Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.completed}</p>
                <p className="text-sm text-gray-300">Completed</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.inProgress}</p>
                <p className="text-sm text-gray-300">In Progress</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.notStarted}</p>
                <p className="text-sm text-gray-300">Not Started</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Recent Compliance Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const ActivityIcon = getActivityIcon(activity.type)
                return (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <ActivityIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-300">{activity.employee}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${getActivityStatus(activity.status)}`}>
                        {activity.status}
                      </p>
                      <p className="text-xs text-gray-400">{activity.date}</p>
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
          </div>
        </div>

        {/* Compliance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">POSH Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.posh.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.posh.compliant}/{complianceData.posh.total} employees
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">NDA Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.nda.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.nda.signed}/{complianceData.nda.total} signed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Award className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Training Status</p>
                  <p className="text-2xl font-bold text-white">{complianceData.training.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.training.completed}/{complianceData.training.total} completed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Alerts */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Compliance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceData.alerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(alert.severity).split(' ')[0].replace('text-', 'bg-')}`}></div>
                    <div>
                      <p className="text-white font-medium">{alert.message}</p>
                      <p className="text-sm text-gray-400">{alert.date}</p>
                    </div>
                  </div>
                  <Badge className={getSeverityColor(alert.severity)}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Compliance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* POSH Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                POSH Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Compliant Employees</span>
                  <span className="text-white font-semibold">{complianceData.posh.compliant}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: `${complianceData.posh.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Non-Compliant</span>
                  <span className="text-red-400 font-semibold">{complianceData.posh.nonCompliant}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-300">Last Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.lastTraining}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Next Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.nextTraining}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NDA Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                NDA Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Signed NDAs</span>
                  <span className="text-white font-semibold">{complianceData.nda.signed}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{width: `${complianceData.nda.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Pending Signatures</span>
                  <span className="text-yellow-400 font-semibold">{complianceData.nda.pending}</span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-gray-300">Last Updated</p>
                  <p className="text-white font-semibold">{complianceData.nda.lastUpdate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Status */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Training Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.completed}</p>
                <p className="text-sm text-gray-300">Completed</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.inProgress}</p>
                <p className="text-sm text-gray-300">In Progress</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.notStarted}</p>
                <p className="text-sm text-gray-300">Not Started</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Recent Compliance Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const ActivityIcon = getActivityIcon(activity.type)
                return (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <ActivityIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-300">{activity.employee}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${getActivityStatus(activity.status)}`}>
                        {activity.status}
                      </p>
                      <p className="text-xs text-gray-400">{activity.date}</p>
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
            'use client'

import React, { useState, useEffect } from 'react'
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

  
  const handleShieldclassNameh4w4mr2ScheduleTraining = () => {
    console.log('<Shield className="h-4 w-4 mr-2" />
              Schedule Training clicked');
    // TODO: Implement <Shield className="h-4 w-4 mr-2" />
              Schedule Training functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Compliance Management</h1>
            <p className="text-gray-200 mt-1">POSH and NDA compliance tracking</p>
          </div>
          <div className="flex gap-2">
            'use client'

import React, { useState, useEffect } from 'react'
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

  
  const handleFileTextclassNameh4w4mr2GenerateReport = () => {
    console.log('<FileText className="h-4 w-4 mr-2" />
              Generate Report clicked');
    // TODO: Implement <FileText className="h-4 w-4 mr-2" />
              Generate Report functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Compliance Management</h1>
            <p className="text-gray-200 mt-1">POSH and NDA compliance tracking</p>
          </div>
          <div className="flex gap-2">
            'use client'

import React, { useState, useEffect } from 'react'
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

  
  const handleFileTextclassNameh4w4mr2GenerateReport = () => {
    console.log('<FileText className="h-4 w-4 mr-2" />
              Generate Report clicked');
    // TODO: Implement <FileText className="h-4 w-4 mr-2" />
              Generate Report functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Compliance Management</h1>
            <p className="text-gray-200 mt-1">POSH and NDA compliance tracking</p>
          </div>
          <div className="flex gap-2">
            <Buttonvariant="outline" size="sm" onClick={handleFileTextclassNameh4w4mr2GenerateReport}>
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Button size="sm">
              <Shield className="h-4 w-4 mr-2" />
              Schedule Training
            </Button>
          </div>
        </div>

        {/* Compliance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">POSH Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.posh.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.posh.compliant}/{complianceData.posh.total} employees
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">NDA Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.nda.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.nda.signed}/{complianceData.nda.total} signed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Award className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Training Status</p>
                  <p className="text-2xl font-bold text-white">{complianceData.training.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.training.completed}/{complianceData.training.total} completed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Alerts */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Compliance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceData.alerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(alert.severity).split(' ')[0].replace('text-', 'bg-')}`}></div>
                    <div>
                      <p className="text-white font-medium">{alert.message}</p>
                      <p className="text-sm text-gray-400">{alert.date}</p>
                    </div>
                  </div>
                  <Badge className={getSeverityColor(alert.severity)}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Compliance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* POSH Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                POSH Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Compliant Employees</span>
                  <span className="text-white font-semibold">{complianceData.posh.compliant}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: `${complianceData.posh.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Non-Compliant</span>
                  <span className="text-red-400 font-semibold">{complianceData.posh.nonCompliant}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-300">Last Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.lastTraining}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Next Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.nextTraining}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NDA Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                NDA Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Signed NDAs</span>
                  <span className="text-white font-semibold">{complianceData.nda.signed}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{width: `${complianceData.nda.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Pending Signatures</span>
                  <span className="text-yellow-400 font-semibold">{complianceData.nda.pending}</span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-gray-300">Last Updated</p>
                  <p className="text-white font-semibold">{complianceData.nda.lastUpdate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Status */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Training Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.completed}</p>
                <p className="text-sm text-gray-300">Completed</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.inProgress}</p>
                <p className="text-sm text-gray-300">In Progress</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.notStarted}</p>
                <p className="text-sm text-gray-300">Not Started</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Recent Compliance Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const ActivityIcon = getActivityIcon(activity.type)
                return (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <ActivityIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-300">{activity.employee}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${getActivityStatus(activity.status)}`}>
                        {activity.status}
                      </p>
                      <p className="text-xs text-gray-400">{activity.date}</p>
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
            'use client'

import React, { useState, useEffect } from 'react'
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

  
  const handleShieldclassNameh4w4mr2ScheduleTraining = () => {
    console.log('<Shield className="h-4 w-4 mr-2" />
              Schedule Training clicked');
    // TODO: Implement <Shield className="h-4 w-4 mr-2" />
              Schedule Training functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Compliance Management</h1>
            <p className="text-gray-200 mt-1">POSH and NDA compliance tracking</p>
          </div>
          <div className="flex gap-2">
            <Buttonvariant="outline" size="sm" onClick={handleFileTextclassNameh4w4mr2GenerateReport}>
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Buttonsize="sm" onClick={handleShieldclassNameh4w4mr2ScheduleTraining}>
              <Shield className="h-4 w-4 mr-2" />
              Schedule Training
            </Button>
          </div>
        </div>

        {/* Compliance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">POSH Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.posh.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.posh.compliant}/{complianceData.posh.total} employees
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">NDA Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.nda.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.nda.signed}/{complianceData.nda.total} signed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Award className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Training Status</p>
                  <p className="text-2xl font-bold text-white">{complianceData.training.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.training.completed}/{complianceData.training.total} completed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Alerts */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Compliance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceData.alerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(alert.severity).split(' ')[0].replace('text-', 'bg-')}`}></div>
                    <div>
                      <p className="text-white font-medium">{alert.message}</p>
                      <p className="text-sm text-gray-400">{alert.date}</p>
                    </div>
                  </div>
                  <Badge className={getSeverityColor(alert.severity)}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Compliance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* POSH Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                POSH Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Compliant Employees</span>
                  <span className="text-white font-semibold">{complianceData.posh.compliant}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: `${complianceData.posh.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Non-Compliant</span>
                  <span className="text-red-400 font-semibold">{complianceData.posh.nonCompliant}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-300">Last Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.lastTraining}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Next Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.nextTraining}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NDA Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                NDA Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Signed NDAs</span>
                  <span className="text-white font-semibold">{complianceData.nda.signed}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{width: `${complianceData.nda.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Pending Signatures</span>
                  <span className="text-yellow-400 font-semibold">{complianceData.nda.pending}</span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-gray-300">Last Updated</p>
                  <p className="text-white font-semibold">{complianceData.nda.lastUpdate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Status */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Training Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.completed}</p>
                <p className="text-sm text-gray-300">Completed</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.inProgress}</p>
                <p className="text-sm text-gray-300">In Progress</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.notStarted}</p>
                <p className="text-sm text-gray-300">Not Started</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Recent Compliance Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const ActivityIcon = getActivityIcon(activity.type)
                return (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <ActivityIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-300">{activity.employee}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${getActivityStatus(activity.status)}`}>
                        {activity.status}
                      </p>
                      <p className="text-xs text-gray-400">{activity.date}</p>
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
          </div>
        </div>

        {/* Compliance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">POSH Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.posh.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.posh.compliant}/{complianceData.posh.total} employees
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">NDA Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.nda.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.nda.signed}/{complianceData.nda.total} signed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Award className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Training Status</p>
                  <p className="text-2xl font-bold text-white">{complianceData.training.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.training.completed}/{complianceData.training.total} completed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Alerts */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Compliance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceData.alerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(alert.severity).split(' ')[0].replace('text-', 'bg-')}`}></div>
                    <div>
                      <p className="text-white font-medium">{alert.message}</p>
                      <p className="text-sm text-gray-400">{alert.date}</p>
                    </div>
                  </div>
                  <Badge className={getSeverityColor(alert.severity)}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Compliance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* POSH Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                POSH Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Compliant Employees</span>
                  <span className="text-white font-semibold">{complianceData.posh.compliant}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: `${complianceData.posh.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Non-Compliant</span>
                  <span className="text-red-400 font-semibold">{complianceData.posh.nonCompliant}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-300">Last Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.lastTraining}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Next Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.nextTraining}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NDA Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                NDA Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Signed NDAs</span>
                  <span className="text-white font-semibold">{complianceData.nda.signed}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{width: `${complianceData.nda.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Pending Signatures</span>
                  <span className="text-yellow-400 font-semibold">{complianceData.nda.pending}</span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-gray-300">Last Updated</p>
                  <p className="text-white font-semibold">{complianceData.nda.lastUpdate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Status */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Training Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.completed}</p>
                <p className="text-sm text-gray-300">Completed</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.inProgress}</p>
                <p className="text-sm text-gray-300">In Progress</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.notStarted}</p>
                <p className="text-sm text-gray-300">Not Started</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Recent Compliance Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const ActivityIcon = getActivityIcon(activity.type)
                return (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <ActivityIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-300">{activity.employee}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${getActivityStatus(activity.status)}`}>
                        {activity.status}
                      </p>
                      <p className="text-xs text-gray-400">{activity.date}</p>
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
            <Buttonsize="sm" onClick={handleShieldclassNameh4w4mr2ScheduleTraining}>
              <Shield className="h-4 w-4 mr-2" />
              Schedule Training
            </Button>
          </div>
        </div>

        {/* Compliance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">POSH Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.posh.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.posh.compliant}/{complianceData.posh.total} employees
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">NDA Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.nda.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.nda.signed}/{complianceData.nda.total} signed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Award className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Training Status</p>
                  <p className="text-2xl font-bold text-white">{complianceData.training.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.training.completed}/{complianceData.training.total} completed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Alerts */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Compliance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceData.alerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(alert.severity).split(' ')[0].replace('text-', 'bg-')}`}></div>
                    <div>
                      <p className="text-white font-medium">{alert.message}</p>
                      <p className="text-sm text-gray-400">{alert.date}</p>
                    </div>
                  </div>
                  <Badge className={getSeverityColor(alert.severity)}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Compliance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* POSH Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                POSH Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Compliant Employees</span>
                  <span className="text-white font-semibold">{complianceData.posh.compliant}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: `${complianceData.posh.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Non-Compliant</span>
                  <span className="text-red-400 font-semibold">{complianceData.posh.nonCompliant}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-300">Last Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.lastTraining}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Next Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.nextTraining}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NDA Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                NDA Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Signed NDAs</span>
                  <span className="text-white font-semibold">{complianceData.nda.signed}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{width: `${complianceData.nda.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Pending Signatures</span>
                  <span className="text-yellow-400 font-semibold">{complianceData.nda.pending}</span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-gray-300">Last Updated</p>
                  <p className="text-white font-semibold">{complianceData.nda.lastUpdate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Status */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Training Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.completed}</p>
                <p className="text-sm text-gray-300">Completed</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.inProgress}</p>
                <p className="text-sm text-gray-300">In Progress</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.notStarted}</p>
                <p className="text-sm text-gray-300">Not Started</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Recent Compliance Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const ActivityIcon = getActivityIcon(activity.type)
                return (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <ActivityIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-300">{activity.employee}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${getActivityStatus(activity.status)}`}>
                        {activity.status}
                      </p>
                      <p className="text-xs text-gray-400">{activity.date}</p>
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
          </div>
        </div>

        {/* Compliance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">POSH Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.posh.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.posh.compliant}/{complianceData.posh.total} employees
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">NDA Compliance</p>
                  <p className="text-2xl font-bold text-white">{complianceData.nda.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.nda.signed}/{complianceData.nda.total} signed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Award className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Training Status</p>
                  <p className="text-2xl font-bold text-white">{complianceData.training.percentage}%</p>
                  <p className="text-xs text-gray-400">
                    {complianceData.training.completed}/{complianceData.training.total} completed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Alerts */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Compliance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceData.alerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(alert.severity).split(' ')[0].replace('text-', 'bg-')}`}></div>
                    <div>
                      <p className="text-white font-medium">{alert.message}</p>
                      <p className="text-sm text-gray-400">{alert.date}</p>
                    </div>
                  </div>
                  <Badge className={getSeverityColor(alert.severity)}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Compliance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* POSH Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                POSH Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Compliant Employees</span>
                  <span className="text-white font-semibold">{complianceData.posh.compliant}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: `${complianceData.posh.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Non-Compliant</span>
                  <span className="text-red-400 font-semibold">{complianceData.posh.nonCompliant}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-300">Last Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.lastTraining}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Next Training</p>
                    <p className="text-white font-semibold">{complianceData.posh.nextTraining}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NDA Compliance Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                NDA Compliance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Signed NDAs</span>
                  <span className="text-white font-semibold">{complianceData.nda.signed}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{width: `${complianceData.nda.percentage}%`}}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Pending Signatures</span>
                  <span className="text-yellow-400 font-semibold">{complianceData.nda.pending}</span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-gray-300">Last Updated</p>
                  <p className="text-white font-semibold">{complianceData.nda.lastUpdate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Status */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Training Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.completed}</p>
                <p className="text-sm text-gray-300">Completed</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.inProgress}</p>
                <p className="text-sm text-gray-300">In Progress</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-white">{complianceData.training.notStarted}</p>
                <p className="text-sm text-gray-300">Not Started</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Recent Compliance Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const ActivityIcon = getActivityIcon(activity.type)
                return (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <ActivityIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-300">{activity.employee}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${getActivityStatus(activity.status)}`}>
                        {activity.status}
                      </p>
                      <p className="text-xs text-gray-400">{activity.date}</p>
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
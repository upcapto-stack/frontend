'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleMessageSquareclassNamew4h4mr2Contact = () => {
    console.log('<MessageSquare className="w-4 h-4 mr-2" />
                          Contact clicked');
    // TODO: Implement <MessageSquare className="w-4 h-4 mr-2" />
                          Contact functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Buttonvariant="outline" size="sm" onClick={handleMessageSquareclassNamew4h4mr2Contact}>
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleMessageSquareclassNamew4h4mr2Contact = () => {
    console.log('<MessageSquare className="w-4 h-4 mr-2" />
                          Contact clicked');
    // TODO: Implement <MessageSquare className="w-4 h-4 mr-2" />
                          Contact functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Buttonvariant="outline" size="sm" onClick={handleMessageSquareclassNamew4h4mr2Contact}>
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleDollarSignclassNamew5h5mr2InitiateRecovery = () => {
    console.log('<DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery clicked');
    // TODO: Implement <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Buttonsize="lg" 
                      className="bg-red-600 hover:bg-red-700" onClick={handleDollarSignclassNamew5h5mr2InitiateRecovery}>
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleDollarSignclassNamew5h5mr2InitiateRecovery = () => {
    console.log('<DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery clicked');
    // TODO: Implement <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Buttonsize="lg" 
                      className="bg-red-600 hover:bg-red-700" onClick={handleDollarSignclassNamew5h5mr2InitiateRecovery}>
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleMessageSquareclassNamew4h4mr2Contact = () => {
    console.log('<MessageSquare className="w-4 h-4 mr-2" />
                          Contact clicked');
    // TODO: Implement <MessageSquare className="w-4 h-4 mr-2" />
                          Contact functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Buttonvariant="outline" size="sm" onClick={handleMessageSquareclassNamew4h4mr2Contact}>
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleDollarSignclassNamew5h5mr2InitiateRecovery = () => {
    console.log('<DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery clicked');
    // TODO: Implement <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Buttonsize="lg" 
                      className="bg-red-600 hover:bg-red-700" onClick={handleDollarSignclassNamew5h5mr2InitiateRecovery}>
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleMessageSquareclassNamew4h4mr2Contact = () => {
    console.log('<MessageSquare className="w-4 h-4 mr-2" />
                          Contact clicked');
    // TODO: Implement <MessageSquare className="w-4 h-4 mr-2" />
                          Contact functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleMessageSquareclassNamew4h4mr2Contact = () => {
    console.log('<MessageSquare className="w-4 h-4 mr-2" />
                          Contact clicked');
    // TODO: Implement <MessageSquare className="w-4 h-4 mr-2" />
                          Contact functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Buttonvariant="outline" size="sm" onClick={handleMessageSquareclassNamew4h4mr2Contact}>
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleDollarSignclassNamew5h5mr2InitiateRecovery = () => {
    console.log('<DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery clicked');
    // TODO: Implement <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Buttonsize="lg" 
                      className="bg-red-600 hover:bg-red-700" onClick={handleDollarSignclassNamew5h5mr2InitiateRecovery}>
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Buttonvariant="outline" size="sm" onClick={handleMessageSquareclassNamew4h4mr2Contact}>
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleDollarSignclassNamew5h5mr2InitiateRecovery = () => {
    console.log('<DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery clicked');
    // TODO: Implement <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Buttonsize="lg" 
                      className="bg-red-600 hover:bg-red-700" onClick={handleDollarSignclassNamew5h5mr2InitiateRecovery}>
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleMessageSquareclassNamew4h4mr2Contact = () => {
    console.log('<MessageSquare className="w-4 h-4 mr-2" />
                          Contact clicked');
    // TODO: Implement <MessageSquare className="w-4 h-4 mr-2" />
                          Contact functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Buttonvariant="outline" size="sm" onClick={handleMessageSquareclassNamew4h4mr2Contact}>
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleDollarSignclassNamew5h5mr2InitiateRecovery = () => {
    console.log('<DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery clicked');
    // TODO: Implement <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Buttonsize="lg" 
                      className="bg-red-600 hover:bg-red-700" onClick={handleDollarSignclassNamew5h5mr2InitiateRecovery}>
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleDollarSignclassNamew5h5mr2InitiateRecovery = () => {
    console.log('<DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery clicked');
    // TODO: Implement <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleMessageSquareclassNamew4h4mr2Contact = () => {
    console.log('<MessageSquare className="w-4 h-4 mr-2" />
                          Contact clicked');
    // TODO: Implement <MessageSquare className="w-4 h-4 mr-2" />
                          Contact functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Buttonvariant="outline" size="sm" onClick={handleMessageSquareclassNamew4h4mr2Contact}>
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleDollarSignclassNamew5h5mr2InitiateRecovery = () => {
    console.log('<DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery clicked');
    // TODO: Implement <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Buttonsize="lg" 
                      className="bg-red-600 hover:bg-red-700" onClick={handleDollarSignclassNamew5h5mr2InitiateRecovery}>
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleMessageSquareclassNamew4h4mr2Contact = () => {
    console.log('<MessageSquare className="w-4 h-4 mr-2" />
                          Contact clicked');
    // TODO: Implement <MessageSquare className="w-4 h-4 mr-2" />
                          Contact functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Buttonvariant="outline" size="sm" onClick={handleMessageSquareclassNamew4h4mr2Contact}>
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleMessageSquareclassNamew4h4mr2Contact = () => {
    console.log('<MessageSquare className="w-4 h-4 mr-2" />
                          Contact clicked');
    // TODO: Implement <MessageSquare className="w-4 h-4 mr-2" />
                          Contact functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Buttonvariant="outline" size="sm" onClick={handleMessageSquareclassNamew4h4mr2Contact}>
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  const [overdueAssets, setOverdueAssets] = useState([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    console.log('Sending alerts to all overdue employees')
  }

  const handleCallEmployees = () => {
    console.log('Initiating phone calls to overdue employees')
  }

  const handleGenerateReport = () => {
    console.log('Generating recovery report')
  }

  
  const handleDollarSignclassNamew5h5mr2InitiateRecovery = () => {
    console.log('<DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery clicked');
    // TODO: Implement <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">RECOVERY REQUIRED</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Recovery Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="bg-red-50 border-red-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-red-800">Overdue Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{recoveryStats.overdue}</div>
                <p className="text-xs text-red-600">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-yellow-800">Recovery Initiated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{recoveryStats.initiated}</div>
                <p className="text-xs text-yellow-600">Process started</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{recoveryStats.inProgress}</div>
                <p className="text-xs text-blue-600">Being processed</p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{recoveryStats.completed}</div>
                <p className="text-xs text-green-600">Successfully recovered</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{recoveryStats.totalValue}</div>
                <p className="text-xs text-orange-600">At risk</p>
              </CardContent>
            </Card>
          </div>

          {/* Overdue Assets List */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Overdue Assets
                  </CardTitle>
                  <CardDescription>Assets that require immediate recovery action</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSendAlerts}>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Alerts
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCallEmployees}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call Employees
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueAssets.map((asset) => (
                  <div key={asset.id} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-gray-900">{asset.name} ({asset.id})</div>
                            <div className="text-sm text-gray-600">{asset.employee} ({asset.employeeId}) • {asset.department}</div>
                            <div className="text-sm text-red-600">
                              Issue Date: {asset.issueDate} • Expected Return: {asset.expectedReturn} • Overdue: {asset.overdueDays} days
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">{asset.value}</div>
                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                              {asset.overdueDays} days overdue
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleInitiateRecovery(asset)}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Initiate Recovery
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Buttonsize="lg" 
                      className="bg-red-600 hover:bg-red-700" onClick={handleDollarSignclassNamew5h5mr2InitiateRecovery}>
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Initiation Modal */}
          {selectedAsset && (
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-red-600" />
                  Initiate Recovery - {selectedAsset.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Asset & Employee Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Asset & Employee Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Asset: {selectedAsset.name} ({selectedAsset.id})</div>
                        <div className="text-sm text-gray-600">Value: {selectedAsset.value}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Employee: {selectedAsset.employee} ({selectedAsset.employeeId})</div>
                        <div className="text-sm text-gray-600">Department: {selectedAsset.department}</div>
                        <div className="text-sm text-gray-600">Issue Date: {selectedAsset.issueDate} • Overdue: {selectedAsset.overdueDays} days</div>
                      </div>
                    </div>
                  </div>

                  {/* Recovery Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Type</label>
                        <select 
                          value={recoveryDetails.type}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, type: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Asset Return</option>
                          <option>Monetary Recovery</option>
                          <option>Both</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Amount</label>
                        <input
                          type="text"
                          value={recoveryDetails.amount}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, amount: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recovery Method</label>
                        <select 
                          value={recoveryDetails.method}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, method: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Salary Deduction</option>
                          <option>Direct Payment</option>
                          <option>Asset Replacement</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Schedule</label>
                        <select 
                          value={recoveryDetails.schedule}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, schedule: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>One-time</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Installments</label>
                        <select 
                          value={recoveryDetails.installments}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, installments: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>3 months</option>
                          <option>6 months</option>
                          <option>12 months</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                        <textarea
                          value={recoveryDetails.reason}
                          onChange={(e) => setRecoveryDetails({...recoveryDetails, reason: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Communication</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                          <select 
                            value={communication.emailTemplate}
                            onChange={(e) => setCommunication({...communication, emailTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Asset Recovery Notice</option>
                            <option>Final Notice</option>
                            <option>Legal Notice</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SMS Template</label>
                          <select 
                            value={communication.smsTemplate}
                            onChange={(e) => setCommunication({...communication, smsTemplate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          >
                            <option>Recovery Alert</option>
                            <option>Urgent Notice</option>
                            <option>Final Warning</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Send Notification</label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendEmail}
                                onChange={(e) => setCommunication({...communication, sendEmail: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Email</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendSMS}
                                onChange={(e) => setCommunication({...communication, sendSMS: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">SMS</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={communication.sendCall}
                                onChange={(e) => setCommunication({...communication, sendCall: e.target.checked})}
                              />
                              <span className="text-sm text-gray-700">Phone Call</span>
                            </label>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <textarea
                            value={communication.message}
                            onChange={(e) => setCommunication({...communication, message: e.target.value})}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4">
                    <Button variant="outline" size="lg" onClick={() => setSelectedAsset(null)}>
                      Cancel
                    </Button>
                    <Buttonsize="lg" 
                      className="bg-red-600 hover:bg-red-700" onClick={handleDollarSignclassNamew5h5mr2InitiateRecovery}>
                      <DollarSign className="w-5 h-5 mr-2" />
                      Initiate Recovery
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { 
  Banknote, 
  DollarSign, 
  Calendar,
  Plus,
  Edit,
  Trash2,
  Eye,
  ArrowDownRight,
  BarChart3,
  FileText,
  CheckCircle,
  AlertTriangle,
  Clock,
  Building2,
  CreditCard
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function AccountsPayable() {
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    vendor: '',
    billDate: '',
    dueDate: '',
    amount: '',
    description: ''
  })

  const payableStats = [
    {
      title: 'Total Payable',
      amount: '₹2,200,000',
      change: '+8.5%',
      trend: 'up',
      icon: Banknote,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      borderColor: 'border-orange-200 dark:border-orange-800'
    },
    {
      title: 'Overdue',
      amount: '₹300,000',
      change: '+15.2%',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Current',
      amount: '₹1,900,000',
      change: '+5.1%',
      trend: 'up',
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Payment Rate',
      amount: '90%',
      change: '+3.2%',
      trend: 'up',
      icon: ArrowDownRight,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      borderColor: 'border-emerald-200 dark:border-emerald-800'
    }
  ]

  const vendors = [
    'ABC Corp',
    'XYZ Ltd',
    'DEF Inc',
    'GHI Co',
    'JKL Corp',
    'MNO Ltd',
    'PQR Inc',
    'STU Corp'
  ]

  const billRecords = [
    {
      id: 'BILL-001',
      vendor: 'ABC Corp',
      date: '2024-01-15',
      dueDate: '2024-02-15',
      amount: '₹25,000',
      status: 'Pending'
    },
    {
      id: 'BILL-002',
      vendor: 'XYZ Ltd',
      date: '2024-01-14',
      dueDate: '2024-02-14',
      amount: '₹15,000',
      status: 'Paid'
    },
    {
      id: 'BILL-003',
      vendor: 'DEF Inc',
      date: '2024-01-13',
      dueDate: '2024-02-13',
      amount: '₹35,000',
      status: 'Overdue'
    },
    {
      id: 'BILL-004',
      vendor: 'GHI Co',
      date: '2024-01-12',
      dueDate: '2024-02-12',
      amount: '₹10,000',
      status: 'Pending'
    },
    {
      id: 'BILL-005',
      vendor: 'JKL Corp',
      date: '2024-01-11',
      dueDate: '2024-02-11',
      amount: '₹20,000',
      status: 'Paid'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Bill added:', formData)
    setShowAddForm(false)
    setFormData({
      vendor: '',
      billDate: '',
      dueDate: '',
      amount: '',
      description: ''
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Paid</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Banknote className="h-8 w-8 text-orange-600" />
                Accounts Payable
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage vendor bills and track outstanding payments
              </p>
            </div>
            <Button 
              onClick={() => setShowAddForm(true)}
              className="bg-orange-600 hover:bg-orange-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Bill
            </Button>
          </div>
        </div>

        {/* Payable Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Payable Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {payableStats.map((stat, index) => (
              <Card key={index} className={`${stat.bgColor} ${stat.borderColor} border-2 hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.amount}
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowDownRight className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-600">
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
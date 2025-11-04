'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Eye,
  Target,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertTriangle,
  CreditCard,
  Banknote,
  PieChart,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankingManagement() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    bankName: '',
    accountNumber: '',
    accountType: '',
    balance: '',
    description: ''
  })

  const bankingStats = [
    {
      title: 'Total Banking',
      amount: '₹12,500,000',
      change: '+8.5%',
      trend: 'up',
      icon: Building2,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Active Accounts',
      amount: '8',
      change: '+2',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'This Month',
      amount: '₹2,300,000',
      change: '+15.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    },
    {
      title: 'Revenue',
      amount: '₹45,230',
      change: '+15.3%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      borderColor: 'border-orange-200 dark:border-orange-800'
    }
  ]

  const accountTypes = [
    'Savings Account',
    'Current Account',
    'Fixed Deposit',
    'Recurring Deposit',
    'Business Account',
    'Investment Account',
    'Foreign Currency Account',
    'Joint Account'
  ]

  const bankAccounts = [
    {
      id: 1,
      bankName: 'HDFC Bank',
      accountNumber: '****1234',
      accountType: 'Current Account',
      balance: '₹2,500,000',
      status: 'Active',
      lastTransaction: '2024-01-15',
      description: 'Primary business account'
    },
    {
      id: 2,
      bankName: 'ICICI Bank',
      accountNumber: '****5678',
      accountType: 'Savings Account',
      balance: '₹1,800,000',
      status: 'Active',
      lastTransaction: '2024-01-14',
      description: 'Secondary operating account'
    },
    {
      id: 3,
      bankName: 'SBI Bank',
      accountNumber: '****9012',
      accountType: 'Fixed Deposit',
      balance: '₹1,200,000',
      status: 'Active',
      lastTransaction: '2024-01-13',
      description: 'Fixed deposit for 1 year'
    },
    {
      id: 4,
      bankName: 'Axis Bank',
      accountNumber: '****3456',
      accountType: 'Business Account',
      balance: '₹300,000',
      status: 'Active',
      lastTransaction: '2024-01-12',
      description: 'Project-specific account'
    },
    {
      id: 5,
      bankName: 'Kotak Bank',
      accountNumber: '****7890',
      accountType: 'Investment Account',
      balance: '₹800,000',
      status: 'Active',
      lastTransaction: '2024-01-11',
      description: 'Investment and trading account'
    }
  ]

  const recentTransactions = [
    {
      id: 1,
      description: 'Payment received from Client A',
      amount: '+₹50,000',
      date: 'Today, 10:30 AM',
      account: 'HDFC Bank',
      type: 'credit'
    },
    {
      id: 2,
      description: 'Office rent payment',
      amount: '-₹15,000',
      date: 'Today, 09:15 AM',
      account: 'ICICI Bank',
      type: 'debit'
    },
    {
      id: 3,
      description: 'Salary transfer',
      amount: '-₹25,000',
      date: 'Today, 08:45 AM',
      account: 'HDFC Bank',
      type: 'debit'
    },
    {
      id: 4,
      description: 'Investment made',
      amount: '-₹10,000',
      date: 'Yesterday, 16:20 PM',
      account: 'Kotak Bank',
      type: 'debit'
    },
    {
      id: 5,
      description: 'Interest credited',
      amount: '+₹2,000',
      date: 'Yesterday, 14:30 PM',
      account: 'SBI Bank',
      type: 'credit'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Bank account created:', formData)
    setShowCreateForm(false)
    setFormData({
      bankName: '',
      accountNumber: '',
      accountType: '',
      balance: '',
      description: ''
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>
      case 'Suspended':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Suspended</Badge>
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
                <Building2 className="h-8 w-8 text-blue-600" />
                Banking Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage bank accounts, transactions, and banking operations
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Bank Account
            </Button>
          </div>
        </div>

        {/* Banking Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Banking Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankingStats.map((stat, index) => (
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
                    <ArrowUpRight className="h-4 w-4 text-green-600" />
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
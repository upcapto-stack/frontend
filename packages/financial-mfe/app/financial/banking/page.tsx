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

  
  const handleEyeclassNameh3w3mr1ViewDetails = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View Details clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View Details functionality
  };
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
                  <Buttonvariant="ghost" size="sm" className="mt-3 text-xs" onClick={handleEyeclassNameh3w3mr1ViewDetails}>
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Bank Account Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Add Bank Account
                </CardTitle>
                <CardDescription>
                  Register a new bank account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={formData.bankName}
                        onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter bank name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Number
                      </label>
                      <input
                        type="text"
                        value={formData.accountNumber}
                        onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account number"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Type
                      </label>
                      <select
                        value={formData.accountType}
                        onChange={(e) => setFormData({...formData, accountType: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select account type</option>
                        {accountTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Current Balance
                      </label>
                      <input
                        type="number"
                        value={formData.balance}
                        onChange={(e) => setFormData({...formData, balance: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter current balance"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Add Bank Account
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-gray-500" />
                Registered Bank Accounts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bankAccounts.map((account) => (
                  <div key={account.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <Building2 className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{account.bankName}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{account.accountType} • {account.accountNumber}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Last transaction: {account.lastTransaction}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{account.balance}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{account.description}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(account.status)}
                        <Button variant="ghost" size="sm">
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Recent Transactions</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-gray-500" />
                Latest Banking Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg bg-white dark:bg-gray-700`}>
                        {transaction.type === 'credit' ? (
                          <ArrowUpRight className="h-5 w-5 text-green-600" />
                        ) : (
                          <ArrowDownRight className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{transaction.description}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{transaction.account}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                      </div>
                    </div>
                    <div className={`font-semibold ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.amount}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Bank Account Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Add Bank Account
                </CardTitle>
                <CardDescription>
                  Register a new bank account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={formData.bankName}
                        onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter bank name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Number
                      </label>
                      <input
                        type="text"
                        value={formData.accountNumber}
                        onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account number"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Type
                      </label>
                      <select
                        value={formData.accountType}
                        onChange={(e) => setFormData({...formData, accountType: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select account type</option>
                        {accountTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Current Balance
                      </label>
                      <input
                        type="number"
                        value={formData.balance}
                        onChange={(e) => setFormData({...formData, balance: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter current balance"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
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

  
  const handleCheckCircleclassNameh4w4mr2AddBankAccount = () => {
    console.log('<CheckCircle className="h-4 w-4 mr-2" />
                      Add Bank Account clicked');
    // TODO: Implement <CheckCircle className="h-4 w-4 mr-2" />
                      Add Bank Account functionality
  };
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
                  <Button variant="ghost" size="sm" className="mt-3 text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Bank Account Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Add Bank Account
                </CardTitle>
                <CardDescription>
                  Register a new bank account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={formData.bankName}
                        onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter bank name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Number
                      </label>
                      <input
                        type="text"
                        value={formData.accountNumber}
                        onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account number"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Type
                      </label>
                      <select
                        value={formData.accountType}
                        onChange={(e) => setFormData({...formData, accountType: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select account type</option>
                        {accountTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Current Balance
                      </label>
                      <input
                        type="number"
                        value={formData.balance}
                        onChange={(e) => setFormData({...formData, balance: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter current balance"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleCheckCircleclassNameh4w4mr2AddBankAccount}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Add Bank Account
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-gray-500" />
                Registered Bank Accounts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bankAccounts.map((account) => (
                  <div key={account.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <Building2 className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{account.bankName}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{account.accountType} • {account.accountNumber}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Last transaction: {account.lastTransaction}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{account.balance}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{account.description}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(account.status)}
                        <Button variant="ghost" size="sm">
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Recent Transactions</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-gray-500" />
                Latest Banking Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg bg-white dark:bg-gray-700`}>
                        {transaction.type === 'credit' ? (
                          <ArrowUpRight className="h-5 w-5 text-green-600" />
                        ) : (
                          <ArrowDownRight className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{transaction.description}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{transaction.account}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                      </div>
                    </div>
                    <div className={`font-semibold ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.amount}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-gray-500" />
                Registered Bank Accounts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bankAccounts.map((account) => (
                  <div key={account.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <Building2 className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{account.bankName}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{account.accountType} • {account.accountNumber}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Last transaction: {account.lastTransaction}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{account.balance}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{account.description}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(account.status)}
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

  
  const handleRefreshCwclassNameh4w4 = () => {
    console.log('<RefreshCw className="h-4 w-4" /> clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" /> functionality
  };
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
                  <Button variant="ghost" size="sm" className="mt-3 text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Bank Account Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Add Bank Account
                </CardTitle>
                <CardDescription>
                  Register a new bank account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={formData.bankName}
                        onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter bank name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Number
                      </label>
                      <input
                        type="text"
                        value={formData.accountNumber}
                        onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account number"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Type
                      </label>
                      <select
                        value={formData.accountType}
                        onChange={(e) => setFormData({...formData, accountType: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select account type</option>
                        {accountTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Current Balance
                      </label>
                      <input
                        type="number"
                        value={formData.balance}
                        onChange={(e) => setFormData({...formData, balance: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter current balance"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Add Bank Account
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-gray-500" />
                Registered Bank Accounts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bankAccounts.map((account) => (
                  <div key={account.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <Building2 className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{account.bankName}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{account.accountType} • {account.accountNumber}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Last transaction: {account.lastTransaction}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{account.balance}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{account.description}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(account.status)}
                        <Buttonvariant="ghost" size="sm" onClick={handleRefreshCwclassNameh4w4}>
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Recent Transactions</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-gray-500" />
                Latest Banking Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg bg-white dark:bg-gray-700`}>
                        {transaction.type === 'credit' ? (
                          <ArrowUpRight className="h-5 w-5 text-green-600" />
                        ) : (
                          <ArrowDownRight className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{transaction.description}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{transaction.account}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                      </div>
                    </div>
                    <div className={`font-semibold ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.amount}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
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

  
  const handleEyeclassNameh4w4 = () => {
    console.log('<Eye className="h-4 w-4" /> clicked');
    // TODO: Implement <Eye className="h-4 w-4" /> functionality
  };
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
                  <Button variant="ghost" size="sm" className="mt-3 text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Bank Account Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Add Bank Account
                </CardTitle>
                <CardDescription>
                  Register a new bank account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={formData.bankName}
                        onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter bank name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Number
                      </label>
                      <input
                        type="text"
                        value={formData.accountNumber}
                        onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account number"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Type
                      </label>
                      <select
                        value={formData.accountType}
                        onChange={(e) => setFormData({...formData, accountType: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select account type</option>
                        {accountTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Current Balance
                      </label>
                      <input
                        type="number"
                        value={formData.balance}
                        onChange={(e) => setFormData({...formData, balance: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter current balance"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Add Bank Account
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-gray-500" />
                Registered Bank Accounts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bankAccounts.map((account) => (
                  <div key={account.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <Building2 className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{account.bankName}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{account.accountType} • {account.accountNumber}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Last transaction: {account.lastTransaction}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{account.balance}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{account.description}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(account.status)}
                        <Button variant="ghost" size="sm">
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                        <Buttonvariant="ghost" size="sm" onClick={handleEyeclassNameh4w4}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Recent Transactions</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-gray-500" />
                Latest Banking Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg bg-white dark:bg-gray-700`}>
                        {transaction.type === 'credit' ? (
                          <ArrowUpRight className="h-5 w-5 text-green-600" />
                        ) : (
                          <ArrowDownRight className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{transaction.description}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{transaction.account}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                      </div>
                    </div>
                    <div className={`font-semibold ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.amount}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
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

  
  const handleEditclassNameh4w4 = () => {
    console.log('<Edit className="h-4 w-4" /> clicked');
    // TODO: Implement <Edit className="h-4 w-4" /> functionality
  };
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
                  <Button variant="ghost" size="sm" className="mt-3 text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Bank Account Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Add Bank Account
                </CardTitle>
                <CardDescription>
                  Register a new bank account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={formData.bankName}
                        onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter bank name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Number
                      </label>
                      <input
                        type="text"
                        value={formData.accountNumber}
                        onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account number"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Type
                      </label>
                      <select
                        value={formData.accountType}
                        onChange={(e) => setFormData({...formData, accountType: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select account type</option>
                        {accountTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Current Balance
                      </label>
                      <input
                        type="number"
                        value={formData.balance}
                        onChange={(e) => setFormData({...formData, balance: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter current balance"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Add Bank Account
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-gray-500" />
                Registered Bank Accounts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bankAccounts.map((account) => (
                  <div key={account.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <Building2 className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{account.bankName}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{account.accountType} • {account.accountNumber}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Last transaction: {account.lastTransaction}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{account.balance}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{account.description}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(account.status)}
                        <Button variant="ghost" size="sm">
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Buttonvariant="ghost" size="sm" onClick={handleEditclassNameh4w4}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Recent Transactions</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-gray-500" />
                Latest Banking Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg bg-white dark:bg-gray-700`}>
                        {transaction.type === 'credit' ? (
                          <ArrowUpRight className="h-5 w-5 text-green-600" />
                        ) : (
                          <ArrowDownRight className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{transaction.description}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{transaction.account}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                      </div>
                    </div>
                    <div className={`font-semibold ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.amount}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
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

  
  const handleTrash2classNameh4w4 = () => {
    console.log('<Trash2 className="h-4 w-4" /> clicked');
    // TODO: Implement <Trash2 className="h-4 w-4" /> functionality
  };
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
                  <Button variant="ghost" size="sm" className="mt-3 text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Bank Account Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Add Bank Account
                </CardTitle>
                <CardDescription>
                  Register a new bank account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={formData.bankName}
                        onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter bank name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Number
                      </label>
                      <input
                        type="text"
                        value={formData.accountNumber}
                        onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account number"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Account Type
                      </label>
                      <select
                        value={formData.accountType}
                        onChange={(e) => setFormData({...formData, accountType: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select account type</option>
                        {accountTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Current Balance
                      </label>
                      <input
                        type="number"
                        value={formData.balance}
                        onChange={(e) => setFormData({...formData, balance: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter current balance"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter account description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Add Bank Account
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-gray-500" />
                Registered Bank Accounts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bankAccounts.map((account) => (
                  <div key={account.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <Building2 className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{account.bankName}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{account.accountType} • {account.accountNumber}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Last transaction: {account.lastTransaction}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{account.balance}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{account.description}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(account.status)}
                        <Button variant="ghost" size="sm">
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Buttonvariant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={handleTrash2classNameh4w4}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Recent Transactions</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-gray-500" />
                Latest Banking Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg bg-white dark:bg-gray-700`}>
                        {transaction.type === 'credit' ? (
                          <ArrowUpRight className="h-5 w-5 text-green-600" />
                        ) : (
                          <ArrowDownRight className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{transaction.description}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{transaction.account}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                      </div>
                    </div>
                    <div className={`font-semibold ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.amount}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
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
        </div>

        {/* Recent Transactions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Recent Transactions</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-gray-500" />
                Latest Banking Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg bg-white dark:bg-gray-700`}>
                        {transaction.type === 'credit' ? (
                          <ArrowUpRight className="h-5 w-5 text-green-600" />
                        ) : (
                          <ArrowDownRight className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{transaction.description}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{transaction.account}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                      </div>
                    </div>
                    <div className={`font-semibold ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.amount}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Button variant="ghost" size="sm" className="text-xs">
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh3w3mr1Reconcile = () => {
    console.log('<RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile clicked');
    // TODO: Implement <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  'use client'

import { useState } from 'react'
import { 
  Building2, 
  DollarSign, 
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  FileText,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BankReconciliation() {
  const [reconciliationData, setReconciliationData] = useState({
    bankStatementDate: '',
    bankStatementBalance: '',
    bookBalance: ''
  })
  const [showReconciliation, setShowReconciliation] = useState(false)

  const bankAccounts = [
    {
      name: 'HDFC Bank',
      balance: '₹2,500,000',
      accountNumber: '****1234',
      status: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'ICICI Bank',
      balance: '₹1,800,000',
      accountNumber: '****5678',
      status: 'Active',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'SBI Bank',
      balance: '₹1,200,000',
      accountNumber: '****9012',
      status: 'Active',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Axis Bank',
      balance: '₹300,000',
      accountNumber: '****3456',
      status: 'Active',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const unreconciledItems = [
    {
      type: 'Deposit in transit',
      amount: '₹25,000',
      description: 'Check deposit not yet cleared',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      type: 'Outstanding check',
      amount: '₹15,000',
      description: 'Check issued but not yet cashed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Bank charges',
      amount: '₹5,000',
      description: 'Monthly service charges',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      type: 'Interest earned',
      amount: '₹2,000',
      description: 'Interest credited to account',
      icon: ArrowUpRight,
      color: 'text-green-600'
    }
  ]

  const handleReconciliation = (e: React.FormEvent) => {
    e.preventDefault()
    setShowReconciliation(true)
  }

  const completeReconciliation = () => {
    console.log('Reconciliation completed')
    setShowReconciliation(false)
    setReconciliationData({
      bankStatementDate: '',
      bankStatementBalance: '',
      bookBalance: ''
    })
  }

  
  const handleRefreshCwclassNameh4w4mr2StartReconciliation = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation functionality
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
                Bank Reconciliation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Reconcile your bank accounts with book records
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Bank Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bankAccounts.map((account, index) => (
              <Card key={index} className={`${account.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.name}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${account.bgColor}`}>
                    <Building2 className={`h-5 w-5 ${account.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    Account: {account.accountNumber}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {account.status}
                    </Badge>
                    <Buttonvariant="ghost" size="sm" className="text-xs" onClick={handleRefreshCwclassNameh3w3mr1Reconcile}>
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Reconcile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reconciliation Process */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Process</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Start Reconciliation
              </CardTitle>
              <CardDescription>
                Enter bank statement details to begin reconciliation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReconciliation} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Date
                    </label>
                    <input
                      type="date"
                      value={reconciliationData.bankStatementDate}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Statement Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bankStatementBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bankStatementBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter bank balance"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Book Balance
                    </label>
                    <input
                      type="number"
                      value={reconciliationData.bookBalance}
                      onChange={(e) => setReconciliationData({...reconciliationData, bookBalance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="Enter book balance"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2StartReconciliation}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Start Reconciliation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Reconciliation Results */}
        {showReconciliation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Reconciliation Results</h2>
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Reconciliation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,500,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Bank Statement Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2,450,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Book Balance</div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">₹50,000</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Difference</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Unreconciled Items:</h3>
                    <div className="space-y-3">
                      {unreconciledItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                              <item.icon className={`h-4 w-4 ${item.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{item.type}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
                            </div>
                          </div>
                          <div className={`font-semibold ${item.color}`}>
                            {item.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={completeReconciliation} className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Complete Reconciliation
                    </Button>
                    <Button variant="outline" onClick={() => setShowReconciliation(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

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
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
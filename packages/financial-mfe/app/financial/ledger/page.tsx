'use client'

import { useState } from 'react'
import { 
  BookOpen, 
  Plus, 
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  Download,
  Calendar,
  DollarSign,
  TrendingUp,
  BarChart3,
  FileText,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function GeneralLedger() {
  const [selectedAccount, setSelectedAccount] = useState('')
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  })

  const accounts = [
    { code: '1100', name: 'Cash and Cash Equivalents', balance: '₹800,000' },
    { code: '1200', name: 'Accounts Receivable', balance: '₹1,200,000' },
    { code: '1300', name: 'Inventory', balance: '₹500,000' },
    { code: '2100', name: 'Accounts Payable', balance: '₹1,200,000' },
    { code: '2200', name: 'Short-term Debt', balance: '₹600,000' },
    { code: '3100', name: 'Share Capital', balance: '₹2,000,000' },
    { code: '3200', name: 'Retained Earnings', balance: '₹1,500,000' }
  ]

  const ledgerEntries = [
    {
      id: 1,
      date: '2024-01-15',
      description: 'Payment received from Client A',
      reference: 'INV-001',
      debit: '₹50,000',
      credit: '-',
      balance: '₹850,000'
    },
    {
      id: 2,
      date: '2024-01-15',
      description: 'Office rent payment',
      reference: 'BILL-001',
      debit: '-',
      credit: '₹15,000',
      balance: '₹835,000'
    },
    {
      id: 3,
      date: '2024-01-14',
      description: 'Salary payment',
      reference: 'PAY-001',
      debit: '-',
      credit: '₹25,000',
      balance: '₹810,000'
    },
    {
      id: 4,
      date: '2024-01-14',
      description: 'Inventory purchase',
      reference: 'PO-001',
      debit: '₹10,000',
      credit: '-',
      balance: '₹820,000'
    },
    {
      id: 5,
      date: '2024-01-13',
      description: 'Service revenue',
      reference: 'INV-002',
      debit: '₹30,000',
      credit: '-',
      balance: '₹850,000'
    }
  ]

  const getTransactionIcon = (type: string) => {
    return type === 'debit' ? ArrowUpRight : ArrowDownRight
  }

  const getTransactionColor = (type: string) => {
    return type === 'debit' ? 'text-green-600' : 'text-red-600'
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-purple-600" />
                General Ledger
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                View detailed transaction history for all accounts
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Entry
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Account
                  </label>
                  <select
                    value={selectedAccount}
                    onChange={(e) => setSelectedAccount(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="">All Accounts</option>
                    {accounts.map((account) => (
                      <option key={account.code} value={account.code}>
                        {account.code} - {account.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={dateRange.startDate}
                    onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={dateRange.endDate}
                    onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="flex items-end">
                  <Button className="w-full">
                    <Filter className="h-4 w-4 mr-2" />
                    Apply Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Account Summary */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Account Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {accounts.slice(0, 4).map((account, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {account.code}
                  </CardTitle>
                  <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                    <DollarSign className="h-5 w-5 text-purple-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {account.balance}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {account.name}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Ledger Entries */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Ledger Entries</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-gray-500" />
                Transaction History
              </CardTitle>
              <CardDescription>
                Detailed transaction history for all accounts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Description</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Reference</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Debit</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Credit</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Balance</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ledgerEntries.map((entry) => (
                      <tr key={entry.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{entry.date}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{entry.description}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-mono">{entry.reference}</td>
                        <td className="py-3 px-4 text-green-600 font-semibold">{entry.debit}</td>
                        <td className="py-3 px-4 text-red-600 font-semibold">{entry.credit}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{entry.balance}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

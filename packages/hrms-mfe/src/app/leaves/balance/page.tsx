'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { 
  Plane, 
  Heart, 
  AlertCircle, 
  Gift,
  Baby,
  User,
  Download,
  Calendar,
  TrendingUp,
  FileText,
  ArrowLeft
} from 'lucide-react'

interface LeaveBalance {
  type: string
  code: string
  icon: any
  openingBalance: number
  earned: number
  used: number
  closing: number
  total: number
}

interface Transaction {
  date: string
  type: string
  description: string
  credit: number
  debit: number
  balance: number
  status: string
}

export default function LeaveBalancePage() {
  const router = useRouter()
  const [selectedYear, setSelectedYear] = useState('2024')

  const leaveBalances: LeaveBalance[] = [
    { type: 'Earned Leave', code: 'EL', icon: Plane, openingBalance: 10, earned: 2, used: 8, closing: 12, total: 20 },
    { type: 'Casual Leave', code: 'CL', icon: Heart, openingBalance: 8, earned: 0, used: 2, closing: 8, total: 10 },
    { type: 'Sick Leave', code: 'SL', icon: AlertCircle, openingBalance: 10, earned: 0, used: 5, closing: 5, total: 10 },
    { type: 'Compensatory Off', code: 'CO', icon: Gift, openingBalance: 0, earned: 2, used: 0, closing: 2, total: 5 },
    { type: 'Maternity Leave', code: 'ML', icon: Baby, openingBalance: 90, earned: 0, used: 0, closing: 90, total: 90 },
    { type: 'Paternity Leave', code: 'PL', icon: User, openingBalance: 7, earned: 0, used: 0, closing: 7, total: 7 }
  ]

  const transactions: Transaction[] = [
    { date: '01 Jan', type: 'EL', description: 'Opening', credit: 10, debit: 0, balance: 10, status: '-' },
    { date: '01 Jan', type: 'EL', description: 'Earned', credit: 2, debit: 0, balance: 12, status: '-' },
    { date: '15 Dec', type: 'EL', description: 'Applied', credit: 0, debit: 4, balance: 8, status: 'Approved' },
    { date: '20 Jan', type: 'EL', description: 'Applied', credit: 0, debit: 4, balance: 4, status: 'Pending' },
    { date: '05 Jan', type: 'CL', description: 'Opening', credit: 8, debit: 0, balance: 8, status: '-' },
    { date: '10 Nov', type: 'SL', description: 'Applied', credit: 0, debit: 1, balance: 9, status: 'Approved' }
  ]

  const totalAvailable = leaveBalances.reduce((sum, lb) => sum + lb.closing, 0)
  const totalUsed = leaveBalances.reduce((sum, lb) => sum + lb.used, 0)
  const totalAllocated = leaveBalances.reduce((sum, lb) => sum + lb.total, 0)
  const utilization = totalAllocated > 0 ? ((totalUsed / totalAllocated) * 100).toFixed(1) : '0'

  return (
    <Layout title="Leave Balance" subtitle="View your leave balances and transaction history">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">🏖️ My Leave Balance</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => router.push('/leaves/balance/detailed-report')}>
              <FileText className="h-4 w-4 mr-2" />
              Detailed Report
            </Button>
            <Button variant="outline" onClick={() => router.push('/leaves/calendar')}>
              <Calendar className="h-4 w-4 mr-2" />
              Calendar View
            </Button>
          </div>
        </div>

        {/* Year Selector */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-32 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Period: Jan {selectedYear} - Dec {selectedYear}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Leave Balance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {leaveBalances.slice(0, 4).map((balance) => {
            const Icon = balance.icon
            const percentage = (balance.closing / balance.total) * 100
            return (
              <Card key={balance.code} className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 bg-blue-500 rounded-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs text-blue-600 dark:text-blue-400">
                      View Details
                    </Button>
                  </div>
                  <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
                    {balance.type}
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Opening:</span>
                      <span className="text-gray-900 dark:text-white">{balance.openingBalance} days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Earned:</span>
                      <span className="text-green-600 dark:text-green-400">+{balance.earned} days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Used:</span>
                      <span className="text-red-600 dark:text-red-400">-{balance.used} days</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                      <span className="font-semibold text-gray-900 dark:text-white">Closing:</span>
                      <span className="font-bold text-blue-600 dark:text-blue-400">{balance.closing} days</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-1">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      {balance.closing}/{balance.total} days ({percentage.toFixed(0)}%)
                    </p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Additional Leave Types */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {leaveBalances.slice(4).map((balance) => {
            const Icon = balance.icon
            const percentage = (balance.closing / balance.total) * 100
            return (
              <Card key={balance.code} className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 bg-purple-500 rounded-lg`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-gray-900 dark:text-white">{balance.type}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Available: {balance.closing} days • Used: {balance.used} days
                        </p>
                      </div>
                    </div>
                    <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="mt-4 text-xs">
                    View Policy
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Leave Utilization Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                TOTAL LEAVE UTILIZATION
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Total Available:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{totalAllocated} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Total Used:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{totalUsed} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Total Remaining:</span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">{totalAvailable} days</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                  <span className="font-semibold text-gray-900 dark:text-white">Utilization:</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">{utilization}%</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                <div 
                  className="bg-blue-500 h-4 rounded-full transition-all"
                  style={{ width: `${utilization}%` }}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                UPCOMING LEAVES
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">25-28 Jan 2024</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Earned Leave (4 days) - Pending</p>
                  </div>
                  <Badge className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400">Pending</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">05-07 Feb 2024</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Casual Leave (3 days) - Approved</p>
                  </div>
                  <Badge className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">Approved</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">20-22 Mar 2024</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Earned Leave (3 days) - Approved</p>
                  </div>
                  <Badge className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">Approved</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leave Transaction History */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                LEAVE TRANSACTION HISTORY
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  View All Transactions
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export History
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Description</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Credit</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Debit</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Balance</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {transactions.map((txn, index) => (
                    <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{txn.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{txn.type}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{txn.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-green-600 dark:text-green-400">
                        {txn.credit > 0 ? `+${txn.credit}` : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-red-600 dark:text-red-400">
                        {txn.debit > 0 ? `-${txn.debit}` : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold text-gray-900 dark:text-white">
                        {txn.balance} days
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {txn.status !== '-' ? (
                          <Badge className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">
                            {txn.status}
                          </Badge>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}


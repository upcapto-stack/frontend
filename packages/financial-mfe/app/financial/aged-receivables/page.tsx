'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, DollarSign, Clock } from 'lucide-react'

export default function AgedReceivablesPage() {
  const router = useRouter()
  const [receivables] = useState([
    {
      id: 1,
      customer: 'ABC Company Ltd',
      invoice: 'INV-001',
      amount: 5000.00,
      dueDate: '2024-01-15',
      daysOverdue: 15,
      status: 'overdue'
    },
    {
      id: 2,
      customer: 'XYZ Corp',
      invoice: 'INV-002',
      amount: 2500.00,
      dueDate: '2024-01-20',
      daysOverdue: 10,
      status: 'overdue'
    },
    {
      id: 3,
      customer: 'DEF Industries',
      invoice: 'INV-003',
      amount: 1200.00,
      dueDate: '2024-02-01',
      daysOverdue: 0,
      status: 'current'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Users className="h-8 w-8 text-blue-600" />
                Aged Receivables
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track outstanding receivables by aging period
              </p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Outstanding</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$8,700.00</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current (0-30 days)</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$1,200.00</p>
                </div>
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">31-60 days</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$0.00</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Over 60 days</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$7,500.00</p>
                </div>
                <Clock className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Receivables List */}
        <Card>
          <CardHeader>
            <CardTitle>Outstanding Receivables</CardTitle>
            <CardDescription>
              Detailed breakdown of aged receivables
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {receivables.map((receivable) => (
                <div key={receivable.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{receivable.customer}</h3>
                      <Badge 
                        variant={receivable.status === 'overdue' ? 'destructive' : 'default'}
                      >
                        {receivable.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Invoice: {receivable.invoice}</span>
                      <span>Amount: ${receivable.amount.toFixed(2)}</span>
                      <span>Due Date: {receivable.dueDate}</span>
                      <span>Days Overdue: {receivable.daysOverdue}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, DollarSign, Clock } from 'lucide-react'

export default function AgedReceivablesPage() {
  const router = useRouter()
  const [receivables] = useState([
    {
      id: 1,
      customer: 'ABC Company Ltd',
      invoice: 'INV-001',
      amount: 5000.00,
      dueDate: '2024-01-15',
      daysOverdue: 15,
      status: 'overdue'
    },
    {
      id: 2,
      customer: 'XYZ Corp',
      invoice: 'INV-002',
      amount: 2500.00,
      dueDate: '2024-01-20',
      daysOverdue: 10,
      status: 'overdue'
    },
    {
      id: 3,
      customer: 'DEF Industries',
      invoice: 'INV-003',
      amount: 1200.00,
      dueDate: '2024-02-01',
      daysOverdue: 0,
      status: 'current'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Users className="h-8 w-8 text-blue-600" />
                Aged Receivables
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track outstanding receivables by aging period
              </p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Outstanding</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$8,700.00</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current (0-30 days)</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$1,200.00</p>
                </div>
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">31-60 days</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$0.00</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Over 60 days</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$7,500.00</p>
                </div>
                <Clock className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Receivables List */}
        <Card>
          <CardHeader>
            <CardTitle>Outstanding Receivables</CardTitle>
            <CardDescription>
              Detailed breakdown of aged receivables
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {receivables.map((receivable) => (
                <div key={receivable.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{receivable.customer}</h3>
                      <Badge 
                        variant={receivable.status === 'overdue' ? 'destructive' : 'default'}
                      >
                        {receivable.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Invoice: {receivable.invoice}</span>
                      <span>Amount: ${receivable.amount.toFixed(2)}</span>
                      <span>Due Date: {receivable.dueDate}</span>
                      <span>Days Overdue: {receivable.daysOverdue}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Buttonvariant="outline" size="sm" onClick={handleViewDetails}>
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      Send Reminder
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, DollarSign, Clock } from 'lucide-react'

export default function AgedReceivablesPage() {
  const router = useRouter()
  const [receivables] = useState([
    {
      id: 1,
      customer: 'ABC Company Ltd',
      invoice: 'INV-001',
      amount: 5000.00,
      dueDate: '2024-01-15',
      daysOverdue: 15,
      status: 'overdue'
    },
    {
      id: 2,
      customer: 'XYZ Corp',
      invoice: 'INV-002',
      amount: 2500.00,
      dueDate: '2024-01-20',
      daysOverdue: 10,
      status: 'overdue'
    },
    {
      id: 3,
      customer: 'DEF Industries',
      invoice: 'INV-003',
      amount: 1200.00,
      dueDate: '2024-02-01',
      daysOverdue: 0,
      status: 'current'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  
  const handleSendReminder = () => {
    console.log('Send Reminder clicked');
    // TODO: Implement Send Reminder functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Users className="h-8 w-8 text-blue-600" />
                Aged Receivables
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track outstanding receivables by aging period
              </p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Outstanding</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$8,700.00</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current (0-30 days)</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$1,200.00</p>
                </div>
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">31-60 days</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$0.00</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Over 60 days</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$7,500.00</p>
                </div>
                <Clock className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Receivables List */}
        <Card>
          <CardHeader>
            <CardTitle>Outstanding Receivables</CardTitle>
            <CardDescription>
              Detailed breakdown of aged receivables
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {receivables.map((receivable) => (
                <div key={receivable.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{receivable.customer}</h3>
                      <Badge 
                        variant={receivable.status === 'overdue' ? 'destructive' : 'default'}
                      >
                        {receivable.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Invoice: {receivable.invoice}</span>
                      <span>Amount: ${receivable.amount.toFixed(2)}</span>
                      <span>Due Date: {receivable.dueDate}</span>
                      <span>Days Overdue: {receivable.daysOverdue}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Buttonvariant="outline" size="sm" onClick={handleSendReminder}>
                      Send Reminder
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

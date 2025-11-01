'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Building2, DollarSign, Clock } from 'lucide-react'

export default function AgedPayablesPage() {
  const router = useRouter()
  const [payables] = useState([
    {
      id: 1,
      vendor: 'Supplier ABC Ltd',
      invoice: 'INV-1001',
      amount: 3000.00,
      dueDate: '2024-01-10',
      daysOverdue: 20,
      status: 'overdue'
    },
    {
      id: 2,
      vendor: 'Vendor XYZ Corp',
      invoice: 'INV-1002',
      amount: 1500.00,
      dueDate: '2024-01-25',
      daysOverdue: 5,
      status: 'overdue'
    },
    {
      id: 3,
      vendor: 'Service Provider DEF',
      invoice: 'INV-1003',
      amount: 800.00,
      dueDate: '2024-02-05',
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
                <Building2 className="h-8 w-8 text-purple-600" />
                Aged Payables
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track outstanding payables by aging period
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$5,300.00</p>
                </div>
                <DollarSign className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current (0-30 days)</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$800.00</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$1,500.00</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$3,000.00</p>
                </div>
                <Clock className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payables List */}
        <Card>
          <CardHeader>
            <CardTitle>Outstanding Payables</CardTitle>
            <CardDescription>
              Detailed breakdown of aged payables
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {payables.map((payable) => (
                <div key={payable.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{payable.vendor}</h3>
                      <Badge 
                        variant={payable.status === 'overdue' ? 'destructive' : 'default'}
                      >
                        {payable.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Invoice: {payable.invoice}</span>
                      <span>Amount: ${payable.amount.toFixed(2)}</span>
                      <span>Due Date: {payable.dueDate}</span>
                      <span>Days Overdue: {payable.daysOverdue}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Building2, DollarSign, Clock } from 'lucide-react'

export default function AgedPayablesPage() {
  const router = useRouter()
  const [payables] = useState([
    {
      id: 1,
      vendor: 'Supplier ABC Ltd',
      invoice: 'INV-1001',
      amount: 3000.00,
      dueDate: '2024-01-10',
      daysOverdue: 20,
      status: 'overdue'
    },
    {
      id: 2,
      vendor: 'Vendor XYZ Corp',
      invoice: 'INV-1002',
      amount: 1500.00,
      dueDate: '2024-01-25',
      daysOverdue: 5,
      status: 'overdue'
    },
    {
      id: 3,
      vendor: 'Service Provider DEF',
      invoice: 'INV-1003',
      amount: 800.00,
      dueDate: '2024-02-05',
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
                <Building2 className="h-8 w-8 text-purple-600" />
                Aged Payables
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track outstanding payables by aging period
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$5,300.00</p>
                </div>
                <DollarSign className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current (0-30 days)</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$800.00</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$1,500.00</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$3,000.00</p>
                </div>
                <Clock className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payables List */}
        <Card>
          <CardHeader>
            <CardTitle>Outstanding Payables</CardTitle>
            <CardDescription>
              Detailed breakdown of aged payables
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {payables.map((payable) => (
                <div key={payable.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{payable.vendor}</h3>
                      <Badge 
                        variant={payable.status === 'overdue' ? 'destructive' : 'default'}
                      >
                        {payable.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Invoice: {payable.invoice}</span>
                      <span>Amount: ${payable.amount.toFixed(2)}</span>
                      <span>Due Date: {payable.dueDate}</span>
                      <span>Days Overdue: {payable.daysOverdue}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Buttonvariant="outline" size="sm" onClick={handleViewDetails}>
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      Make Payment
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
import { ArrowLeft, Building2, DollarSign, Clock } from 'lucide-react'

export default function AgedPayablesPage() {
  const router = useRouter()
  const [payables] = useState([
    {
      id: 1,
      vendor: 'Supplier ABC Ltd',
      invoice: 'INV-1001',
      amount: 3000.00,
      dueDate: '2024-01-10',
      daysOverdue: 20,
      status: 'overdue'
    },
    {
      id: 2,
      vendor: 'Vendor XYZ Corp',
      invoice: 'INV-1002',
      amount: 1500.00,
      dueDate: '2024-01-25',
      daysOverdue: 5,
      status: 'overdue'
    },
    {
      id: 3,
      vendor: 'Service Provider DEF',
      invoice: 'INV-1003',
      amount: 800.00,
      dueDate: '2024-02-05',
      daysOverdue: 0,
      status: 'current'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  
  const handleMakePayment = () => {
    console.log('Make Payment clicked');
    // TODO: Implement Make Payment functionality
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
                <Building2 className="h-8 w-8 text-purple-600" />
                Aged Payables
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track outstanding payables by aging period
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$5,300.00</p>
                </div>
                <DollarSign className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current (0-30 days)</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$800.00</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$1,500.00</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">$3,000.00</p>
                </div>
                <Clock className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payables List */}
        <Card>
          <CardHeader>
            <CardTitle>Outstanding Payables</CardTitle>
            <CardDescription>
              Detailed breakdown of aged payables
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {payables.map((payable) => (
                <div key={payable.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{payable.vendor}</h3>
                      <Badge 
                        variant={payable.status === 'overdue' ? 'destructive' : 'default'}
                      >
                        {payable.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Invoice: {payable.invoice}</span>
                      <span>Amount: ${payable.amount.toFixed(2)}</span>
                      <span>Due Date: {payable.dueDate}</span>
                      <span>Days Overdue: {payable.daysOverdue}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Buttonvariant="outline" size="sm" onClick={handleMakePayment}>
                      Make Payment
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

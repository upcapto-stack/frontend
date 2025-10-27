'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, CheckCircle, XCircle, Eye } from 'lucide-react'

export default function ExpenseApprovalsPage() {
  const router = useRouter()
  const [expenses] = useState([
    {
      id: 1,
      employee: 'John Doe',
      amount: 250.00,
      category: 'Travel',
      date: '2024-01-15',
      status: 'pending',
      description: 'Client meeting travel expenses'
    },
    {
      id: 2,
      employee: 'Jane Smith',
      amount: 150.00,
      category: 'Meals',
      date: '2024-01-14',
      status: 'approved',
      description: 'Team lunch expenses'
    },
    {
      id: 3,
      employee: 'Mike Johnson',
      amount: 75.00,
      category: 'Office Supplies',
      date: '2024-01-13',
      status: 'rejected',
      description: 'Stationery purchase'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  const handleApprove = (id: number) => {
    console.log('Approving expense:', id)
    alert('Expense approved!')
  }

  const handleReject = (id: number) => {
    console.log('Rejecting expense:', id)
    alert('Expense rejected!')
  }

  const handleView = (id: number) => {
    console.log('Viewing expense:', id)
    alert('Opening expense details...')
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
                <CheckCircle className="h-8 w-8 text-blue-600" />
                Expense Approvals
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Review and approve expense submissions
              </p>
            </div>
          </div>
        </div>

        {/* Expenses List */}
        <div className="space-y-4">
          {expenses.map((expense) => (
            <Card key={expense.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{expense.employee}</h3>
                      <Badge 
                        variant={expense.status === 'approved' ? 'default' : 
                                expense.status === 'rejected' ? 'destructive' : 'secondary'}
                      >
                        {expense.status}
                      </Badge>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">{expense.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>Amount: ${expense.amount}</span>
                      <span>Category: {expense.category}</span>
                      <span>Date: {expense.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleView(expense.id)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    {expense.status === 'pending' && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleApprove(expense.id)}
                          className="text-green-600 hover:text-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReject(expense.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

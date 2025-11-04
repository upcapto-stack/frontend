'use client'

import { useState } from 'react'
import { 
  TrendingDown, 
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
  Building2,
  Users
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function ExpenseManagement() {
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    type: '',
    amount: '',
    description: '',
    date: '',
    category: '',
    vendor: ''
  })

  const expenseStats = [
    {
      title: 'Total Expenses',
      amount: '₹12,500,000',
      change: '+15.8%',
      trend: 'up',
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'This Month',
      amount: '₹1,100,000',
      change: '+8.2%',
      trend: 'up',
      icon: Calendar,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      borderColor: 'border-orange-200 dark:border-orange-800'
    },
    {
      title: 'Last Month',
      amount: '₹950,000',
      change: '+5.1%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    },
    {
      title: 'Growth Rate',
      amount: '+15.8%',
      change: '+2.3%',
      trend: 'up',
      icon: ArrowDownRight,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    }
  ]

  const expenseTypes = [
    'Office Supplies',
    'Salary & Wages',
    'Rent & Utilities',
    'Marketing',
    'Travel',
    'Equipment',
    'Professional Services',
    'Insurance',
    'Taxes',
    'Other'
  ]

  const categories = [
    'Supplies',
    'Payroll',
    'Rent',
    'Marketing',
    'Travel',
    'Equipment',
    'Services',
    'Insurance',
    'Taxes',
    'Other'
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

  const expenseRecords = [
    {
      id: 1,
      date: '2024-01-15',
      type: 'Office',
      description: 'Office Supplies',
      amount: '₹5,000',
      category: 'Supplies',
      vendor: 'ABC Corp',
      status: 'completed'
    },
    {
      id: 2,
      date: '2024-01-14',
      type: 'Salary',
      description: 'Employee Salary',
      amount: '₹25,000',
      category: 'Payroll',
      vendor: '-',
      status: 'completed'
    },
    {
      id: 3,
      date: '2024-01-13',
      type: 'Rent',
      description: 'Office Rent',
      amount: '₹15,000',
      category: 'Rent',
      vendor: 'Landlord',
      status: 'completed'
    },
    {
      id: 4,
      date: '2024-01-12',
      type: 'Utilities',
      description: 'Electricity',
      amount: '₹3,000',
      category: 'Utilities',
      vendor: 'Power Co',
      status: 'completed'
    },
    {
      id: 5,
      date: '2024-01-11',
      type: 'Marketing',
      description: 'Advertisement',
      amount: '₹8,000',
      category: 'Marketing',
      vendor: 'Ad Agency',
      status: 'completed'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Expense added:', formData)
    setShowAddForm(false)
    setFormData({
      type: '',
      amount: '',
      description: '',
      date: '',
      category: '',
      vendor: ''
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
                <TrendingDown className="h-8 w-8 text-red-600" />
                Expense Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track and manage all your business expenses and transactions
              </p>
            </div>
            <Button 
              onClick={() => setShowAddForm(true)}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Expense
            </Button>
          </div>
        </div>

        {/* Expense Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Expense Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expenseStats.map((stat, index) => (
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
                    <ArrowDownRight className="h-4 w-4 text-red-600" />
                    <span className="text-sm font-medium text-red-600">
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
'use client'

import { useState } from 'react'
import { 
  TrendingUp, 
  DollarSign, 
  Calendar,
  Plus,
  Edit,
  Trash2,
  Eye,
  ArrowUpRight,
  BarChart3,
  FileText,
  CheckCircle
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function IncomeManagement() {
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    type: '',
    amount: '',
    description: '',
    date: '',
    category: ''
  })

  const incomeStats = [
    {
      title: 'Total Income',
      amount: '₹15,200,000',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'This Month',
      amount: '₹1,250,000',
      change: '+8.2%',
      trend: 'up',
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Last Month',
      amount: '₹1,100,000',
      change: '+5.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    },
    {
      title: 'Growth Rate',
      amount: '+13.6%',
      change: '+2.3%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      borderColor: 'border-emerald-200 dark:border-emerald-800'
    }
  ]

  const incomeTypes = [
    'Sales Revenue',
    'Service Revenue',
    'Investment Income',
    'Rental Income',
    'Commission',
    'Interest Income',
    'Other Income'
  ]

  const categories = [
    'Sales',
    'Services',
    'Investment',
    'Rental',
    'Commission',
    'Interest',
    'Other'
  ]

  const incomeRecords = [
    {
      id: 1,
      date: '2024-01-15',
      type: 'Sales',
      description: 'Product Sales',
      amount: '₹50,000',
      category: 'Sales',
      status: 'completed'
    },
    {
      id: 2,
      date: '2024-01-14',
      type: 'Service',
      description: 'Consulting',
      amount: '₹25,000',
      category: 'Services',
      status: 'completed'
    },
    {
      id: 3,
      date: '2024-01-13',
      type: 'Investment',
      description: 'Dividend',
      amount: '₹5,000',
      category: 'Investment',
      status: 'completed'
    },
    {
      id: 4,
      date: '2024-01-12',
      type: 'Sales',
      description: 'Product Sales',
      amount: '₹75,000',
      category: 'Sales',
      status: 'completed'
    },
    {
      id: 5,
      date: '2024-01-11',
      type: 'Service',
      description: 'Maintenance',
      amount: '₹15,000',
      category: 'Services',
      status: 'completed'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Income added:', formData)
    setShowAddForm(false)
    setFormData({
      type: '',
      amount: '',
      description: '',
      date: '',
      category: ''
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
                <TrendingUp className="h-8 w-8 text-green-600" />
                Income Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track and manage all your income sources and transactions
              </p>
            </div>
            <Button 
              onClick={() => setShowAddForm(true)}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Income
            </Button>
          </div>
        </div>

        {/* Income Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Income Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {incomeStats.map((stat, index) => (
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
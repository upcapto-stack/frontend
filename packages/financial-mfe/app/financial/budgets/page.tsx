'use client'

import { useState } from 'react'
import { 
  Target, 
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
  AlertCircle,
  CheckCircle
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BudgetsPage() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    budgetName: '',
    category: '',
    amount: '',
    period: '',
    description: ''
  })

  const budgetCategories = [
    'Marketing',
    'Operations',
    'Human Resources',
    'Technology',
    'Sales',
    'Administration',
    'Research & Development',
    'Other'
  ]

  const budgets = [
    {
      id: 1,
      name: 'Q1 Marketing Budget',
      category: 'Marketing',
      amount: '₹500,000',
      spent: '₹350,000',
      remaining: '₹150,000',
      period: 'Q1 2024',
      status: 'On Track',
      utilization: 70
    },
    {
      id: 2,
      name: 'Annual Operations Budget',
      category: 'Operations',
      amount: '₹2,000,000',
      spent: '₹1,800,000',
      remaining: '₹200,000',
      period: '2024',
      status: 'Over Budget',
      utilization: 90
    },
    {
      id: 3,
      name: 'HR Training Budget',
      category: 'Human Resources',
      amount: '₹300,000',
      spent: '₹120,000',
      remaining: '₹180,000',
      period: '2024',
      status: 'Under Budget',
      utilization: 40
    },
    {
      id: 4,
      name: 'IT Infrastructure',
      category: 'Technology',
      amount: '₹800,000',
      spent: '₹600,000',
      remaining: '₹200,000',
      period: '2024',
      status: 'On Track',
      utilization: 75
    },
    {
      id: 5,
      name: 'Sales Commission',
      category: 'Sales',
      amount: '₹1,200,000',
      spent: '₹950,000',
      remaining: '₹250,000',
      period: '2024',
      status: 'On Track',
      utilization: 79
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'On Track':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">On Track</Badge>
      case 'Over Budget':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Over Budget</Badge>
      case 'Under Budget':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Under Budget</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 90) return 'text-red-600'
    if (utilization >= 75) return 'text-yellow-600'
    return 'text-green-600'
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Budget created:', formData)
    setShowCreateForm(false)
    setFormData({
      budgetName: '',
      category: '',
      amount: '',
      period: '',
      description: ''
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
                <Target className="h-8 w-8 text-indigo-600" />
                Budget Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage budgets for different categories and periods
              </p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Budgets</CardTitle>
            <CardDescription>Manage your budgets</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Budget management content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
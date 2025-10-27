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
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button 
                onClick={() => setShowCreateForm(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Budget
              </Button>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search budgets..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Period
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Create Budget Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border-indigo-200 dark:border-indigo-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-indigo-600" />
                  Create Budget
                </CardTitle>
                <CardDescription>
                  Create a new budget for tracking expenses
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Budget Name
                      </label>
                      <input
                        type="text"
                        value={formData.budgetName}
                        onChange={(e) => setFormData({...formData, budgetName: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter budget name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select category</option>
                        {budgetCategories.map((category) => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Amount
                      </label>
                      <input
                        type="number"
                        value={formData.amount}
                        onChange={(e) => setFormData({...formData, amount: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter budget amount"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Period
                      </label>
                      <select
                        value={formData.period}
                        onChange={(e) => setFormData({...formData, period: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select period</option>
                        <option value="Monthly">Monthly</option>
                        <option value="Quarterly">Quarterly</option>
                        <option value="Annually">Annually</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter budget description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Budget
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Budgets Table */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">All Budgets</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-gray-500" />
                Budget Overview
              </CardTitle>
              <CardDescription>
                Complete list of all budgets and their utilization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Budget Name</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Category</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Spent</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Remaining</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Utilization</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {budgets.map((budget) => (
                      <tr key={budget.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{budget.name}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{budget.category}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{budget.amount}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{budget.spent}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{budget.remaining}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  budget.utilization >= 90 ? 'bg-red-500' : 
                                  budget.utilization >= 75 ? 'bg-yellow-500' : 'bg-green-500'
                                }`}
                                style={{ width: `${budget.utilization}%` }}
                              ></div>
                            </div>
                            <span className={`text-sm font-medium ${getUtilizationColor(budget.utilization)}`}>
                              {budget.utilization}%
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          {getStatusBadge(budget.status)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                              <Trash2 className="h-4 w-4" />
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

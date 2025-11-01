'use client'

import { useState } from 'react'
import { 
  PieChart, 
  DollarSign, 
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  FileText,
  CheckCircle,
  AlertTriangle,
  Target
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BudgetManagement() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    period: '',
    amount: '',
    categories: []
  })

  const budgetStats = [
    {
      title: 'Total Budget',
      amount: '₹5,000,000',
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Spent Amount',
      amount: '₹3,200,000',
      change: '+8.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      borderColor: 'border-orange-200 dark:border-orange-800'
    },
    {
      title: 'Remaining',
      amount: '₹1,800,000',
      change: '-2.3%',
      trend: 'down',
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Utilization',
      amount: '64%',
      change: '+3.1%',
      trend: 'up',
      icon: PieChart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const budgetPeriods = [
    'Monthly',
    'Quarterly',
    'Yearly',
    'Custom'
  ]

  const budgetCategories = [
    {
      category: 'Office Supplies',
      budgeted: '₹100,000',
      spent: '₹75,000',
      remaining: '₹25,000',
      utilization: '75%',
      status: 'on-track'
    },
    {
      category: 'Marketing',
      budgeted: '₹200,000',
      spent: '₹150,000',
      remaining: '₹50,000',
      utilization: '75%',
      status: 'on-track'
    },
    {
      category: 'Salaries',
      budgeted: '₹1,500,000',
      spent: '₹1,200,000',
      remaining: '₹300,000',
      utilization: '80%',
      status: 'on-track'
    },
    {
      category: 'Rent',
      budgeted: '₹300,000',
      spent: '₹300,000',
      remaining: '₹0',
      utilization: '100%',
      status: 'exceeded'
    },
    {
      category: 'Utilities',
      budgeted: '₹150,000',
      spent: '₹100,000',
      remaining: '₹50,000',
      utilization: '67%',
      status: 'on-track'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Budget created:', formData)
    setShowCreateForm(false)
    setFormData({
      name: '',
      period: '',
      amount: '',
      categories: []
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'on-track':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">On Track</Badge>
      case 'exceeded':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Exceeded</Badge>
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <PieChart className="h-8 w-8 text-purple-600" />
                Budget Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage budgets for better financial control
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Budget
            </Button>
          </div>
        </div>

        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Budget Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {budgetStats.map((stat, index) => (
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
                    {stat.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                  'use client'

import { useState } from 'react'
import { 
  PieChart, 
  DollarSign, 
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  FileText,
  CheckCircle,
  AlertTriangle,
  Target
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BudgetManagement() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    period: '',
    amount: '',
    categories: []
  })

  const budgetStats = [
    {
      title: 'Total Budget',
      amount: '₹5,000,000',
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Spent Amount',
      amount: '₹3,200,000',
      change: '+8.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      borderColor: 'border-orange-200 dark:border-orange-800'
    },
    {
      title: 'Remaining',
      amount: '₹1,800,000',
      change: '-2.3%',
      trend: 'down',
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Utilization',
      amount: '64%',
      change: '+3.1%',
      trend: 'up',
      icon: PieChart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const budgetPeriods = [
    'Monthly',
    'Quarterly',
    'Yearly',
    'Custom'
  ]

  const budgetCategories = [
    {
      category: 'Office Supplies',
      budgeted: '₹100,000',
      spent: '₹75,000',
      remaining: '₹25,000',
      utilization: '75%',
      status: 'on-track'
    },
    {
      category: 'Marketing',
      budgeted: '₹200,000',
      spent: '₹150,000',
      remaining: '₹50,000',
      utilization: '75%',
      status: 'on-track'
    },
    {
      category: 'Salaries',
      budgeted: '₹1,500,000',
      spent: '₹1,200,000',
      remaining: '₹300,000',
      utilization: '80%',
      status: 'on-track'
    },
    {
      category: 'Rent',
      budgeted: '₹300,000',
      spent: '₹300,000',
      remaining: '₹0',
      utilization: '100%',
      status: 'exceeded'
    },
    {
      category: 'Utilities',
      budgeted: '₹150,000',
      spent: '₹100,000',
      remaining: '₹50,000',
      utilization: '67%',
      status: 'on-track'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Budget created:', formData)
    setShowCreateForm(false)
    setFormData({
      name: '',
      period: '',
      amount: '',
      categories: []
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'on-track':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">On Track</Badge>
      case 'exceeded':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Exceeded</Badge>
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  
  const handleEyeclassNameh3w3mr1ViewDetails = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View Details clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View Details functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <PieChart className="h-8 w-8 text-purple-600" />
                Budget Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage budgets for better financial control
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Budget
            </Button>
          </div>
        </div>

        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Budget Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {budgetStats.map((stat, index) => (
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
                    {stat.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                  <Buttonvariant="ghost" size="sm" className="mt-3 text-xs" onClick={handleEyeclassNameh3w3mr1ViewDetails}>
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Budget Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200 dark:border-purple-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-purple-600" />
                  Create Budget
                </CardTitle>
                <CardDescription>
                  Set up a new budget for financial planning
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
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter budget name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Budget Period
                      </label>
                      <select
                        value={formData.period}
                        onChange={(e) => setFormData({...formData, period: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select period</option>
                        {budgetPeriods.map((period) => (
                          <option key={period} value={period}>{period}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Budget Amount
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
                        Categories
                      </label>
                      <div className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        Add budget categories
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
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

        {/* Budget Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Budget Categories</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Budget Performance by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Category</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Budgeted</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Spent</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Remaining</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Utilization</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {budgetCategories.map((category, index) => (
                      <tr key={index} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{category.category}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.budgeted}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.spent}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.remaining}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{category.utilization}</td>
                        <td className="py-3 px-4">
                          {getStatusBadge(category.status)}
                        </td>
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

                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Budget Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200 dark:border-purple-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-purple-600" />
                  Create Budget
                </CardTitle>
                <CardDescription>
                  Set up a new budget for financial planning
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
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter budget name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Budget Period
                      </label>
                      <select
                        value={formData.period}
                        onChange={(e) => setFormData({...formData, period: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select period</option>
                        {budgetPeriods.map((period) => (
                          <option key={period} value={period}>{period}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Budget Amount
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
                        Categories
                      </label>
                      <div className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        Add budget categories
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    'use client'

import { useState } from 'react'
import { 
  PieChart, 
  DollarSign, 
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  FileText,
  CheckCircle,
  AlertTriangle,
  Target
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BudgetManagement() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    period: '',
    amount: '',
    categories: []
  })

  const budgetStats = [
    {
      title: 'Total Budget',
      amount: '₹5,000,000',
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Spent Amount',
      amount: '₹3,200,000',
      change: '+8.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      borderColor: 'border-orange-200 dark:border-orange-800'
    },
    {
      title: 'Remaining',
      amount: '₹1,800,000',
      change: '-2.3%',
      trend: 'down',
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Utilization',
      amount: '64%',
      change: '+3.1%',
      trend: 'up',
      icon: PieChart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const budgetPeriods = [
    'Monthly',
    'Quarterly',
    'Yearly',
    'Custom'
  ]

  const budgetCategories = [
    {
      category: 'Office Supplies',
      budgeted: '₹100,000',
      spent: '₹75,000',
      remaining: '₹25,000',
      utilization: '75%',
      status: 'on-track'
    },
    {
      category: 'Marketing',
      budgeted: '₹200,000',
      spent: '₹150,000',
      remaining: '₹50,000',
      utilization: '75%',
      status: 'on-track'
    },
    {
      category: 'Salaries',
      budgeted: '₹1,500,000',
      spent: '₹1,200,000',
      remaining: '₹300,000',
      utilization: '80%',
      status: 'on-track'
    },
    {
      category: 'Rent',
      budgeted: '₹300,000',
      spent: '₹300,000',
      remaining: '₹0',
      utilization: '100%',
      status: 'exceeded'
    },
    {
      category: 'Utilities',
      budgeted: '₹150,000',
      spent: '₹100,000',
      remaining: '₹50,000',
      utilization: '67%',
      status: 'on-track'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Budget created:', formData)
    setShowCreateForm(false)
    setFormData({
      name: '',
      period: '',
      amount: '',
      categories: []
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'on-track':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">On Track</Badge>
      case 'exceeded':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Exceeded</Badge>
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  
  const handleCheckCircleclassNameh4w4mr2CreateBudget = () => {
    console.log('<CheckCircle className="h-4 w-4 mr-2" />
                      Create Budget clicked');
    // TODO: Implement <CheckCircle className="h-4 w-4 mr-2" />
                      Create Budget functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <PieChart className="h-8 w-8 text-purple-600" />
                Budget Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage budgets for better financial control
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Budget
            </Button>
          </div>
        </div>

        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Budget Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {budgetStats.map((stat, index) => (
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
                    {stat.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                  <Button variant="ghost" size="sm" className="mt-3 text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Budget Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200 dark:border-purple-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-purple-600" />
                  Create Budget
                </CardTitle>
                <CardDescription>
                  Set up a new budget for financial planning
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
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter budget name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Budget Period
                      </label>
                      <select
                        value={formData.period}
                        onChange={(e) => setFormData({...formData, period: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select period</option>
                        {budgetPeriods.map((period) => (
                          <option key={period} value={period}>{period}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Budget Amount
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
                        Categories
                      </label>
                      <div className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        Add budget categories
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Buttontype="submit" className="bg-purple-600 hover:bg-purple-700 text-white" onClick={handleCheckCircleclassNameh4w4mr2CreateBudget}>
                      <CheckCircle className="h-4 w-4 mr-2" />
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

        {/* Budget Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Budget Categories</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Budget Performance by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Category</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Budgeted</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Spent</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Remaining</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Utilization</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {budgetCategories.map((category, index) => (
                      <tr key={index} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{category.category}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.budgeted}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.spent}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.remaining}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{category.utilization}</td>
                        <td className="py-3 px-4">
                          {getStatusBadge(category.status)}
                        </td>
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

        {/* Budget Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Budget Categories</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Budget Performance by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Category</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Budgeted</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Spent</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Remaining</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Utilization</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {budgetCategories.map((category, index) => (
                      <tr key={index} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{category.category}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.budgeted}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.spent}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.remaining}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{category.utilization}</td>
                        <td className="py-3 px-4">
                          {getStatusBadge(category.status)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            'use client'

import { useState } from 'react'
import { 
  PieChart, 
  DollarSign, 
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  FileText,
  CheckCircle,
  AlertTriangle,
  Target
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BudgetManagement() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    period: '',
    amount: '',
    categories: []
  })

  const budgetStats = [
    {
      title: 'Total Budget',
      amount: '₹5,000,000',
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Spent Amount',
      amount: '₹3,200,000',
      change: '+8.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      borderColor: 'border-orange-200 dark:border-orange-800'
    },
    {
      title: 'Remaining',
      amount: '₹1,800,000',
      change: '-2.3%',
      trend: 'down',
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Utilization',
      amount: '64%',
      change: '+3.1%',
      trend: 'up',
      icon: PieChart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const budgetPeriods = [
    'Monthly',
    'Quarterly',
    'Yearly',
    'Custom'
  ]

  const budgetCategories = [
    {
      category: 'Office Supplies',
      budgeted: '₹100,000',
      spent: '₹75,000',
      remaining: '₹25,000',
      utilization: '75%',
      status: 'on-track'
    },
    {
      category: 'Marketing',
      budgeted: '₹200,000',
      spent: '₹150,000',
      remaining: '₹50,000',
      utilization: '75%',
      status: 'on-track'
    },
    {
      category: 'Salaries',
      budgeted: '₹1,500,000',
      spent: '₹1,200,000',
      remaining: '₹300,000',
      utilization: '80%',
      status: 'on-track'
    },
    {
      category: 'Rent',
      budgeted: '₹300,000',
      spent: '₹300,000',
      remaining: '₹0',
      utilization: '100%',
      status: 'exceeded'
    },
    {
      category: 'Utilities',
      budgeted: '₹150,000',
      spent: '₹100,000',
      remaining: '₹50,000',
      utilization: '67%',
      status: 'on-track'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Budget created:', formData)
    setShowCreateForm(false)
    setFormData({
      name: '',
      period: '',
      amount: '',
      categories: []
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'on-track':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">On Track</Badge>
      case 'exceeded':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Exceeded</Badge>
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  
  const handleEyeclassNameh4w4 = () => {
    console.log('<Eye className="h-4 w-4" /> clicked');
    // TODO: Implement <Eye className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <PieChart className="h-8 w-8 text-purple-600" />
                Budget Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage budgets for better financial control
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Budget
            </Button>
          </div>
        </div>

        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Budget Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {budgetStats.map((stat, index) => (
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
                    {stat.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                  <Button variant="ghost" size="sm" className="mt-3 text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Budget Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200 dark:border-purple-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-purple-600" />
                  Create Budget
                </CardTitle>
                <CardDescription>
                  Set up a new budget for financial planning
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
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter budget name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Budget Period
                      </label>
                      <select
                        value={formData.period}
                        onChange={(e) => setFormData({...formData, period: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select period</option>
                        {budgetPeriods.map((period) => (
                          <option key={period} value={period}>{period}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Budget Amount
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
                        Categories
                      </label>
                      <div className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        Add budget categories
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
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

        {/* Budget Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Budget Categories</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Budget Performance by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Category</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Budgeted</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Spent</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Remaining</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Utilization</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {budgetCategories.map((category, index) => (
                      <tr key={index} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{category.category}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.budgeted}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.spent}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.remaining}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{category.utilization}</td>
                        <td className="py-3 px-4">
                          {getStatusBadge(category.status)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Buttonvariant="ghost" size="sm" onClick={handleEyeclassNameh4w4}>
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

                            'use client'

import { useState } from 'react'
import { 
  PieChart, 
  DollarSign, 
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  FileText,
  CheckCircle,
  AlertTriangle,
  Target
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function BudgetManagement() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    period: '',
    amount: '',
    categories: []
  })

  const budgetStats = [
    {
      title: 'Total Budget',
      amount: '₹5,000,000',
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Spent Amount',
      amount: '₹3,200,000',
      change: '+8.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      borderColor: 'border-orange-200 dark:border-orange-800'
    },
    {
      title: 'Remaining',
      amount: '₹1,800,000',
      change: '-2.3%',
      trend: 'down',
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Utilization',
      amount: '64%',
      change: '+3.1%',
      trend: 'up',
      icon: PieChart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const budgetPeriods = [
    'Monthly',
    'Quarterly',
    'Yearly',
    'Custom'
  ]

  const budgetCategories = [
    {
      category: 'Office Supplies',
      budgeted: '₹100,000',
      spent: '₹75,000',
      remaining: '₹25,000',
      utilization: '75%',
      status: 'on-track'
    },
    {
      category: 'Marketing',
      budgeted: '₹200,000',
      spent: '₹150,000',
      remaining: '₹50,000',
      utilization: '75%',
      status: 'on-track'
    },
    {
      category: 'Salaries',
      budgeted: '₹1,500,000',
      spent: '₹1,200,000',
      remaining: '₹300,000',
      utilization: '80%',
      status: 'on-track'
    },
    {
      category: 'Rent',
      budgeted: '₹300,000',
      spent: '₹300,000',
      remaining: '₹0',
      utilization: '100%',
      status: 'exceeded'
    },
    {
      category: 'Utilities',
      budgeted: '₹150,000',
      spent: '₹100,000',
      remaining: '₹50,000',
      utilization: '67%',
      status: 'on-track'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Budget created:', formData)
    setShowCreateForm(false)
    setFormData({
      name: '',
      period: '',
      amount: '',
      categories: []
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'on-track':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">On Track</Badge>
      case 'exceeded':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Exceeded</Badge>
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  
  const handleEditclassNameh4w4 = () => {
    console.log('<Edit className="h-4 w-4" /> clicked');
    // TODO: Implement <Edit className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <PieChart className="h-8 w-8 text-purple-600" />
                Budget Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage budgets for better financial control
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Budget
            </Button>
          </div>
        </div>

        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Budget Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {budgetStats.map((stat, index) => (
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
                    {stat.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                  <Button variant="ghost" size="sm" className="mt-3 text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Budget Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200 dark:border-purple-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-purple-600" />
                  Create Budget
                </CardTitle>
                <CardDescription>
                  Set up a new budget for financial planning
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
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter budget name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Budget Period
                      </label>
                      <select
                        value={formData.period}
                        onChange={(e) => setFormData({...formData, period: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select period</option>
                        {budgetPeriods.map((period) => (
                          <option key={period} value={period}>{period}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Budget Amount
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
                        Categories
                      </label>
                      <div className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        Add budget categories
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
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

        {/* Budget Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Budget Categories</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Budget Performance by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Category</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Budgeted</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Spent</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Remaining</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Utilization</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {budgetCategories.map((category, index) => (
                      <tr key={index} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{category.category}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.budgeted}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.spent}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{category.remaining}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{category.utilization}</td>
                        <td className="py-3 px-4">
                          {getStatusBadge(category.status)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Buttonvariant="ghost" size="sm" onClick={handleEditclassNameh4w4}>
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

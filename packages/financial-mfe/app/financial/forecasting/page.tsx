'use client'

import { useState } from 'react'
import { 
  TrendingUp, 
  BarChart3, 
  PieChart,
  Plus,
  Edit,
  Trash2,
  Eye,
  Target,
  Calendar,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function FinancialForecasting() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    period: '',
    amount: '',
    description: ''
  })

  const forecastingStats = [
    {
      title: 'Total Forecasts',
      amount: '₹25,000,000',
      change: '+8.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Revenue Forecast',
      amount: '₹18,500,000',
      change: '+12.3%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Expense Forecast',
      amount: '₹12,200,000',
      change: '+5.1%',
      trend: 'up',
      icon: ArrowDownRight,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Net Forecast',
      amount: '₹6,300,000',
      change: '+18.7%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const forecastTypes = [
    'Revenue Forecast',
    'Expense Forecast',
    'Cash Flow Forecast',
    'Budget Forecast',
    'Investment Forecast',
    'Growth Forecast'
  ]

  const forecastPeriods = [
    'Monthly',
    'Quarterly',
    'Yearly',
    '5 Years',
    '10 Years'
  ]

  const forecasts = [
    {
      id: 1,
      name: 'Q1 2024 Revenue Forecast',
      type: 'Revenue Forecast',
      period: 'Quarterly',
      amount: '₹4,500,000',
      status: 'Active',
      accuracy: '92%',
      createdDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Annual Expense Forecast',
      type: 'Expense Forecast',
      period: 'Yearly',
      amount: '₹12,200,000',
      status: 'Active',
      accuracy: '88%',
      createdDate: '2024-01-10'
    },
    {
      id: 3,
      name: 'Cash Flow Projection',
      type: 'Cash Flow Forecast',
      period: 'Monthly',
      amount: '₹2,800,000',
      status: 'Draft',
      accuracy: '85%',
      createdDate: '2024-01-08'
    },
    {
      id: 4,
      name: 'Investment Growth Forecast',
      type: 'Investment Forecast',
      period: '5 Years',
      amount: '₹8,500,000',
      status: 'Active',
      accuracy: '95%',
      createdDate: '2024-01-05'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Forecast created:', formData)
    setShowCreateForm(false)
    setFormData({
      name: '',
      type: '',
      period: '',
      amount: '',
      description: ''
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Draft':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Draft</Badge>
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>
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
                <TrendingUp className="h-8 w-8 text-blue-600" />
                Financial Forecasting
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage financial forecasts for better planning
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Forecast
            </Button>
          </div>
        </div>

        {/* Forecasting Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Forecasting Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forecastingStats.map((stat, index) => (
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
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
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
  TrendingUp, 
  BarChart3, 
  PieChart,
  Plus,
  Edit,
  Trash2,
  Eye,
  Target,
  Calendar,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function FinancialForecasting() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    period: '',
    amount: '',
    description: ''
  })

  const forecastingStats = [
    {
      title: 'Total Forecasts',
      amount: '₹25,000,000',
      change: '+8.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Revenue Forecast',
      amount: '₹18,500,000',
      change: '+12.3%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Expense Forecast',
      amount: '₹12,200,000',
      change: '+5.1%',
      trend: 'up',
      icon: ArrowDownRight,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Net Forecast',
      amount: '₹6,300,000',
      change: '+18.7%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const forecastTypes = [
    'Revenue Forecast',
    'Expense Forecast',
    'Cash Flow Forecast',
    'Budget Forecast',
    'Investment Forecast',
    'Growth Forecast'
  ]

  const forecastPeriods = [
    'Monthly',
    'Quarterly',
    'Yearly',
    '5 Years',
    '10 Years'
  ]

  const forecasts = [
    {
      id: 1,
      name: 'Q1 2024 Revenue Forecast',
      type: 'Revenue Forecast',
      period: 'Quarterly',
      amount: '₹4,500,000',
      status: 'Active',
      accuracy: '92%',
      createdDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Annual Expense Forecast',
      type: 'Expense Forecast',
      period: 'Yearly',
      amount: '₹12,200,000',
      status: 'Active',
      accuracy: '88%',
      createdDate: '2024-01-10'
    },
    {
      id: 3,
      name: 'Cash Flow Projection',
      type: 'Cash Flow Forecast',
      period: 'Monthly',
      amount: '₹2,800,000',
      status: 'Draft',
      accuracy: '85%',
      createdDate: '2024-01-08'
    },
    {
      id: 4,
      name: 'Investment Growth Forecast',
      type: 'Investment Forecast',
      period: '5 Years',
      amount: '₹8,500,000',
      status: 'Active',
      accuracy: '95%',
      createdDate: '2024-01-05'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Forecast created:', formData)
    setShowCreateForm(false)
    setFormData({
      name: '',
      type: '',
      period: '',
      amount: '',
      description: ''
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Draft':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Draft</Badge>
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>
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
                <TrendingUp className="h-8 w-8 text-blue-600" />
                Financial Forecasting
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage financial forecasts for better planning
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Forecast
            </Button>
          </div>
        </div>

        {/* Forecasting Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Forecasting Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forecastingStats.map((stat, index) => (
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
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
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

        {/* Create Forecast Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Create Forecast
                </CardTitle>
                <CardDescription>
                  Set up a new financial forecast
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Type
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select forecast type</option>
                        {forecastTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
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
                        {forecastPeriods.map((period) => (
                          <option key={period} value={period}>{period}</option>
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
                        placeholder="Enter forecast amount"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Create Forecast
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

        {/* Forecasts List */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Financial Forecasts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Active Forecasts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {forecasts.map((forecast) => (
                  <div key={forecast.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{forecast.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{forecast.type} • {forecast.period}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Created: {forecast.createdDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{forecast.amount}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy: {forecast.accuracy}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(forecast.status)}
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
                    </div>
                  </div>
                ))}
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

        {/* Create Forecast Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Create Forecast
                </CardTitle>
                <CardDescription>
                  Set up a new financial forecast
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Type
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select forecast type</option>
                        {forecastTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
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
                        {forecastPeriods.map((period) => (
                          <option key={period} value={period}>{period}</option>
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
                        placeholder="Enter forecast amount"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    'use client'

import { useState } from 'react'
import { 
  TrendingUp, 
  BarChart3, 
  PieChart,
  Plus,
  Edit,
  Trash2,
  Eye,
  Target,
  Calendar,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function FinancialForecasting() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    period: '',
    amount: '',
    description: ''
  })

  const forecastingStats = [
    {
      title: 'Total Forecasts',
      amount: '₹25,000,000',
      change: '+8.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Revenue Forecast',
      amount: '₹18,500,000',
      change: '+12.3%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Expense Forecast',
      amount: '₹12,200,000',
      change: '+5.1%',
      trend: 'up',
      icon: ArrowDownRight,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Net Forecast',
      amount: '₹6,300,000',
      change: '+18.7%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const forecastTypes = [
    'Revenue Forecast',
    'Expense Forecast',
    'Cash Flow Forecast',
    'Budget Forecast',
    'Investment Forecast',
    'Growth Forecast'
  ]

  const forecastPeriods = [
    'Monthly',
    'Quarterly',
    'Yearly',
    '5 Years',
    '10 Years'
  ]

  const forecasts = [
    {
      id: 1,
      name: 'Q1 2024 Revenue Forecast',
      type: 'Revenue Forecast',
      period: 'Quarterly',
      amount: '₹4,500,000',
      status: 'Active',
      accuracy: '92%',
      createdDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Annual Expense Forecast',
      type: 'Expense Forecast',
      period: 'Yearly',
      amount: '₹12,200,000',
      status: 'Active',
      accuracy: '88%',
      createdDate: '2024-01-10'
    },
    {
      id: 3,
      name: 'Cash Flow Projection',
      type: 'Cash Flow Forecast',
      period: 'Monthly',
      amount: '₹2,800,000',
      status: 'Draft',
      accuracy: '85%',
      createdDate: '2024-01-08'
    },
    {
      id: 4,
      name: 'Investment Growth Forecast',
      type: 'Investment Forecast',
      period: '5 Years',
      amount: '₹8,500,000',
      status: 'Active',
      accuracy: '95%',
      createdDate: '2024-01-05'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Forecast created:', formData)
    setShowCreateForm(false)
    setFormData({
      name: '',
      type: '',
      period: '',
      amount: '',
      description: ''
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Draft':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Draft</Badge>
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  
  const handleCheckCircleclassNameh4w4mr2CreateForecast = () => {
    console.log('<CheckCircle className="h-4 w-4 mr-2" />
                      Create Forecast clicked');
    // TODO: Implement <CheckCircle className="h-4 w-4 mr-2" />
                      Create Forecast functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                Financial Forecasting
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage financial forecasts for better planning
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Forecast
            </Button>
          </div>
        </div>

        {/* Forecasting Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Forecasting Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forecastingStats.map((stat, index) => (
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
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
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

        {/* Create Forecast Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Create Forecast
                </CardTitle>
                <CardDescription>
                  Set up a new financial forecast
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Type
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select forecast type</option>
                        {forecastTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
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
                        {forecastPeriods.map((period) => (
                          <option key={period} value={period}>{period}</option>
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
                        placeholder="Enter forecast amount"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleCheckCircleclassNameh4w4mr2CreateForecast}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Create Forecast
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

        {/* Forecasts List */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Financial Forecasts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Active Forecasts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {forecasts.map((forecast) => (
                  <div key={forecast.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{forecast.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{forecast.type} • {forecast.period}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Created: {forecast.createdDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{forecast.amount}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy: {forecast.accuracy}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(forecast.status)}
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
                    </div>
                  </div>
                ))}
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

        {/* Forecasts List */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Financial Forecasts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Active Forecasts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {forecasts.map((forecast) => (
                  <div key={forecast.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{forecast.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{forecast.type} • {forecast.period}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Created: {forecast.createdDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{forecast.amount}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy: {forecast.accuracy}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(forecast.status)}
                        'use client'

import { useState } from 'react'
import { 
  TrendingUp, 
  BarChart3, 
  PieChart,
  Plus,
  Edit,
  Trash2,
  Eye,
  Target,
  Calendar,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function FinancialForecasting() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    period: '',
    amount: '',
    description: ''
  })

  const forecastingStats = [
    {
      title: 'Total Forecasts',
      amount: '₹25,000,000',
      change: '+8.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Revenue Forecast',
      amount: '₹18,500,000',
      change: '+12.3%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Expense Forecast',
      amount: '₹12,200,000',
      change: '+5.1%',
      trend: 'up',
      icon: ArrowDownRight,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Net Forecast',
      amount: '₹6,300,000',
      change: '+18.7%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const forecastTypes = [
    'Revenue Forecast',
    'Expense Forecast',
    'Cash Flow Forecast',
    'Budget Forecast',
    'Investment Forecast',
    'Growth Forecast'
  ]

  const forecastPeriods = [
    'Monthly',
    'Quarterly',
    'Yearly',
    '5 Years',
    '10 Years'
  ]

  const forecasts = [
    {
      id: 1,
      name: 'Q1 2024 Revenue Forecast',
      type: 'Revenue Forecast',
      period: 'Quarterly',
      amount: '₹4,500,000',
      status: 'Active',
      accuracy: '92%',
      createdDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Annual Expense Forecast',
      type: 'Expense Forecast',
      period: 'Yearly',
      amount: '₹12,200,000',
      status: 'Active',
      accuracy: '88%',
      createdDate: '2024-01-10'
    },
    {
      id: 3,
      name: 'Cash Flow Projection',
      type: 'Cash Flow Forecast',
      period: 'Monthly',
      amount: '₹2,800,000',
      status: 'Draft',
      accuracy: '85%',
      createdDate: '2024-01-08'
    },
    {
      id: 4,
      name: 'Investment Growth Forecast',
      type: 'Investment Forecast',
      period: '5 Years',
      amount: '₹8,500,000',
      status: 'Active',
      accuracy: '95%',
      createdDate: '2024-01-05'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Forecast created:', formData)
    setShowCreateForm(false)
    setFormData({
      name: '',
      type: '',
      period: '',
      amount: '',
      description: ''
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Draft':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Draft</Badge>
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>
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
                <TrendingUp className="h-8 w-8 text-blue-600" />
                Financial Forecasting
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage financial forecasts for better planning
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Forecast
            </Button>
          </div>
        </div>

        {/* Forecasting Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Forecasting Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forecastingStats.map((stat, index) => (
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
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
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

        {/* Create Forecast Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Create Forecast
                </CardTitle>
                <CardDescription>
                  Set up a new financial forecast
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Type
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select forecast type</option>
                        {forecastTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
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
                        {forecastPeriods.map((period) => (
                          <option key={period} value={period}>{period}</option>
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
                        placeholder="Enter forecast amount"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Create Forecast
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

        {/* Forecasts List */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Financial Forecasts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Active Forecasts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {forecasts.map((forecast) => (
                  <div key={forecast.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{forecast.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{forecast.type} • {forecast.period}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Created: {forecast.createdDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{forecast.amount}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy: {forecast.accuracy}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(forecast.status)}
                        <Buttonvariant="ghost" size="sm" onClick={handleEyeclassNameh4w4}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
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
  TrendingUp, 
  BarChart3, 
  PieChart,
  Plus,
  Edit,
  Trash2,
  Eye,
  Target,
  Calendar,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function FinancialForecasting() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    period: '',
    amount: '',
    description: ''
  })

  const forecastingStats = [
    {
      title: 'Total Forecasts',
      amount: '₹25,000,000',
      change: '+8.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Revenue Forecast',
      amount: '₹18,500,000',
      change: '+12.3%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Expense Forecast',
      amount: '₹12,200,000',
      change: '+5.1%',
      trend: 'up',
      icon: ArrowDownRight,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Net Forecast',
      amount: '₹6,300,000',
      change: '+18.7%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const forecastTypes = [
    'Revenue Forecast',
    'Expense Forecast',
    'Cash Flow Forecast',
    'Budget Forecast',
    'Investment Forecast',
    'Growth Forecast'
  ]

  const forecastPeriods = [
    'Monthly',
    'Quarterly',
    'Yearly',
    '5 Years',
    '10 Years'
  ]

  const forecasts = [
    {
      id: 1,
      name: 'Q1 2024 Revenue Forecast',
      type: 'Revenue Forecast',
      period: 'Quarterly',
      amount: '₹4,500,000',
      status: 'Active',
      accuracy: '92%',
      createdDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Annual Expense Forecast',
      type: 'Expense Forecast',
      period: 'Yearly',
      amount: '₹12,200,000',
      status: 'Active',
      accuracy: '88%',
      createdDate: '2024-01-10'
    },
    {
      id: 3,
      name: 'Cash Flow Projection',
      type: 'Cash Flow Forecast',
      period: 'Monthly',
      amount: '₹2,800,000',
      status: 'Draft',
      accuracy: '85%',
      createdDate: '2024-01-08'
    },
    {
      id: 4,
      name: 'Investment Growth Forecast',
      type: 'Investment Forecast',
      period: '5 Years',
      amount: '₹8,500,000',
      status: 'Active',
      accuracy: '95%',
      createdDate: '2024-01-05'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Forecast created:', formData)
    setShowCreateForm(false)
    setFormData({
      name: '',
      type: '',
      period: '',
      amount: '',
      description: ''
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Draft':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Draft</Badge>
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>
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
                <TrendingUp className="h-8 w-8 text-blue-600" />
                Financial Forecasting
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage financial forecasts for better planning
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Forecast
            </Button>
          </div>
        </div>

        {/* Forecasting Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Forecasting Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forecastingStats.map((stat, index) => (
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
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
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

        {/* Create Forecast Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Create Forecast
                </CardTitle>
                <CardDescription>
                  Set up a new financial forecast
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Type
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select forecast type</option>
                        {forecastTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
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
                        {forecastPeriods.map((period) => (
                          <option key={period} value={period}>{period}</option>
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
                        placeholder="Enter forecast amount"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Create Forecast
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

        {/* Forecasts List */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Financial Forecasts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Active Forecasts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {forecasts.map((forecast) => (
                  <div key={forecast.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{forecast.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{forecast.type} • {forecast.period}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Created: {forecast.createdDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{forecast.amount}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy: {forecast.accuracy}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(forecast.status)}
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Buttonvariant="ghost" size="sm" onClick={handleEditclassNameh4w4}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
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
  TrendingUp, 
  BarChart3, 
  PieChart,
  Plus,
  Edit,
  Trash2,
  Eye,
  Target,
  Calendar,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function FinancialForecasting() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    period: '',
    amount: '',
    description: ''
  })

  const forecastingStats = [
    {
      title: 'Total Forecasts',
      amount: '₹25,000,000',
      change: '+8.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Revenue Forecast',
      amount: '₹18,500,000',
      change: '+12.3%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Expense Forecast',
      amount: '₹12,200,000',
      change: '+5.1%',
      trend: 'up',
      icon: ArrowDownRight,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Net Forecast',
      amount: '₹6,300,000',
      change: '+18.7%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const forecastTypes = [
    'Revenue Forecast',
    'Expense Forecast',
    'Cash Flow Forecast',
    'Budget Forecast',
    'Investment Forecast',
    'Growth Forecast'
  ]

  const forecastPeriods = [
    'Monthly',
    'Quarterly',
    'Yearly',
    '5 Years',
    '10 Years'
  ]

  const forecasts = [
    {
      id: 1,
      name: 'Q1 2024 Revenue Forecast',
      type: 'Revenue Forecast',
      period: 'Quarterly',
      amount: '₹4,500,000',
      status: 'Active',
      accuracy: '92%',
      createdDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Annual Expense Forecast',
      type: 'Expense Forecast',
      period: 'Yearly',
      amount: '₹12,200,000',
      status: 'Active',
      accuracy: '88%',
      createdDate: '2024-01-10'
    },
    {
      id: 3,
      name: 'Cash Flow Projection',
      type: 'Cash Flow Forecast',
      period: 'Monthly',
      amount: '₹2,800,000',
      status: 'Draft',
      accuracy: '85%',
      createdDate: '2024-01-08'
    },
    {
      id: 4,
      name: 'Investment Growth Forecast',
      type: 'Investment Forecast',
      period: '5 Years',
      amount: '₹8,500,000',
      status: 'Active',
      accuracy: '95%',
      createdDate: '2024-01-05'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Forecast created:', formData)
    setShowCreateForm(false)
    setFormData({
      name: '',
      type: '',
      period: '',
      amount: '',
      description: ''
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Draft':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Draft</Badge>
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  
  const handleTrash2classNameh4w4 = () => {
    console.log('<Trash2 className="h-4 w-4" /> clicked');
    // TODO: Implement <Trash2 className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                Financial Forecasting
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Create and manage financial forecasts for better planning
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Forecast
            </Button>
          </div>
        </div>

        {/* Forecasting Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Forecasting Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forecastingStats.map((stat, index) => (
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
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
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

        {/* Create Forecast Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Create Forecast
                </CardTitle>
                <CardDescription>
                  Set up a new financial forecast
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Forecast Type
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select forecast type</option>
                        {forecastTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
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
                        {forecastPeriods.map((period) => (
                          <option key={period} value={period}>{period}</option>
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
                        placeholder="Enter forecast amount"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Enter forecast description"
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Create Forecast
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

        {/* Forecasts List */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Financial Forecasts</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Active Forecasts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {forecasts.map((forecast) => (
                  <div key={forecast.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{forecast.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{forecast.type} • {forecast.period}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Created: {forecast.createdDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900 dark:text-white">{forecast.amount}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy: {forecast.accuracy}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(forecast.status)}
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Buttonvariant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={handleTrash2classNameh4w4}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
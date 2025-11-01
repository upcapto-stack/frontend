'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Plus,
  BarChart3,
  PieChart,
  Target,
  Calendar,
  Settings,
  Download,
  Eye
} from 'lucide-react'

export default function BudgetDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const budgetOverview = {
    totalBudget: 5000000,
    spentAmount: 3200000,
    remaining: 1800000,
    utilization: 64,
    variance: -200000,
    overBudget: 3,
    underBudget: 5,
    budgetHealth: 85
  }

  const budgetAlerts = [
    {
      type: 'danger',
      message: 'Marketing budget exceeded by 15% (₹75,000 over budget)',
      icon: AlertTriangle
    },
    {
      type: 'warning',
      message: 'Office supplies approaching limit (85% of budget used)',
      icon: TrendingUp
    },
    {
      type: 'success',
      message: 'IT budget under control (60% of budget used)',
      icon: CheckCircle
    },
    {
      type: 'info',
      message: 'Q1 budget performance: 78% utilization',
      icon: BarChart3
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const handleQuickAction = (action: string) => {
    switch(action) {
      case 'create':
        router.push('/financial/budget-creation')
        break
      case 'variance':
        router.push('/financial/variance-analysis')
        break
      case 'capital':
        router.push('/financial/capital-budgeting')
        break
      case 'settings':
        router.push('/financial/budget-settings')
        break
      default:
        break
    }
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                ← Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                💰 Budget & Planning Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Budget Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.totalBudget.toLocaleString()}
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Plus,
  BarChart3,
  PieChart,
  Target,
  Calendar,
  Settings,
  Download,
  Eye
} from 'lucide-react'

export default function BudgetDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const budgetOverview = {
    totalBudget: 5000000,
    spentAmount: 3200000,
    remaining: 1800000,
    utilization: 64,
    variance: -200000,
    overBudget: 3,
    underBudget: 5,
    budgetHealth: 85
  }

  const budgetAlerts = [
    {
      type: 'danger',
      message: 'Marketing budget exceeded by 15% (₹75,000 over budget)',
      icon: AlertTriangle
    },
    {
      type: 'warning',
      message: 'Office supplies approaching limit (85% of budget used)',
      icon: TrendingUp
    },
    {
      type: 'success',
      message: 'IT budget under control (60% of budget used)',
      icon: CheckCircle
    },
    {
      type: 'info',
      message: 'Q1 budget performance: 78% utilization',
      icon: BarChart3
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const handleQuickAction = (action: string) => {
    switch(action) {
      case 'create':
        router.push('/financial/budget-creation')
        break
      case 'variance':
        router.push('/financial/variance-analysis')
        break
      case 'capital':
        router.push('/financial/capital-budgeting')
        break
      case 'settings':
        router.push('/financial/budget-settings')
        break
      default:
        break
    }
  }

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                ← Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                💰 Budget & Planning Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Budget Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.totalBudget.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Spent Amount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.spentAmount.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Remaining
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.remaining.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Utilization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {budgetOverview.utilization}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Budget Performance */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{budgetOverview.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Over Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  {budgetOverview.overBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Under Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  {budgetOverview.underBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.budgetHealth >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                  {budgetOverview.budgetHealth}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            ⚡ Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={() => handleQuickAction('create')}
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Create Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('variance')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <BarChart3 className="h-6 w-6" />
              <span>Variance Analysis</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('capital')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Target className="h-6 w-6" />
              <span>Capital Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('settings')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Settings className="h-6 w-6" />
              <span>Settings</span>
            </Button>
          </div>
        </div>

        {/* Budget Alerts */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            🚨 Budget Alerts
          </h2>
          <div className="space-y-4">
            {budgetAlerts.map((alert, index) => {
              const Icon = alert.icon
              return (
                <Card key={index} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${
                        alert.type === 'danger' ? 'text-red-500' :
                        alert.type === 'warning' ? 'text-yellow-500' :
                        alert.type === 'success' ? 'text-green-500' :
                        'text-blue-500'
                      }`} />
                      <span className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {alert.message}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Spent Amount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.spentAmount.toLocaleString()}
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Plus,
  BarChart3,
  PieChart,
  Target,
  Calendar,
  Settings,
  Download,
  Eye
} from 'lucide-react'

export default function BudgetDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const budgetOverview = {
    totalBudget: 5000000,
    spentAmount: 3200000,
    remaining: 1800000,
    utilization: 64,
    variance: -200000,
    overBudget: 3,
    underBudget: 5,
    budgetHealth: 85
  }

  const budgetAlerts = [
    {
      type: 'danger',
      message: 'Marketing budget exceeded by 15% (₹75,000 over budget)',
      icon: AlertTriangle
    },
    {
      type: 'warning',
      message: 'Office supplies approaching limit (85% of budget used)',
      icon: TrendingUp
    },
    {
      type: 'success',
      message: 'IT budget under control (60% of budget used)',
      icon: CheckCircle
    },
    {
      type: 'info',
      message: 'Q1 budget performance: 78% utilization',
      icon: BarChart3
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const handleQuickAction = (action: string) => {
    switch(action) {
      case 'create':
        router.push('/financial/budget-creation')
        break
      case 'variance':
        router.push('/financial/variance-analysis')
        break
      case 'capital':
        router.push('/financial/capital-budgeting')
        break
      case 'settings':
        router.push('/financial/budget-settings')
        break
      default:
        break
    }
  }

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                ← Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                💰 Budget & Planning Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Budget Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.totalBudget.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Spent Amount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.spentAmount.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Remaining
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.remaining.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Utilization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {budgetOverview.utilization}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Budget Performance */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{budgetOverview.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Over Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  {budgetOverview.overBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Under Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  {budgetOverview.underBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.budgetHealth >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                  {budgetOverview.budgetHealth}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            ⚡ Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={() => handleQuickAction('create')}
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Create Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('variance')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <BarChart3 className="h-6 w-6" />
              <span>Variance Analysis</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('capital')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Target className="h-6 w-6" />
              <span>Capital Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('settings')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Settings className="h-6 w-6" />
              <span>Settings</span>
            </Button>
          </div>
        </div>

        {/* Budget Alerts */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            🚨 Budget Alerts
          </h2>
          <div className="space-y-4">
            {budgetAlerts.map((alert, index) => {
              const Icon = alert.icon
              return (
                <Card key={index} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${
                        alert.type === 'danger' ? 'text-red-500' :
                        alert.type === 'warning' ? 'text-yellow-500' :
                        alert.type === 'success' ? 'text-green-500' :
                        'text-blue-500'
                      }`} />
                      <span className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {alert.message}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Remaining
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.remaining.toLocaleString()}
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Plus,
  BarChart3,
  PieChart,
  Target,
  Calendar,
  Settings,
  Download,
  Eye
} from 'lucide-react'

export default function BudgetDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const budgetOverview = {
    totalBudget: 5000000,
    spentAmount: 3200000,
    remaining: 1800000,
    utilization: 64,
    variance: -200000,
    overBudget: 3,
    underBudget: 5,
    budgetHealth: 85
  }

  const budgetAlerts = [
    {
      type: 'danger',
      message: 'Marketing budget exceeded by 15% (₹75,000 over budget)',
      icon: AlertTriangle
    },
    {
      type: 'warning',
      message: 'Office supplies approaching limit (85% of budget used)',
      icon: TrendingUp
    },
    {
      type: 'success',
      message: 'IT budget under control (60% of budget used)',
      icon: CheckCircle
    },
    {
      type: 'info',
      message: 'Q1 budget performance: 78% utilization',
      icon: BarChart3
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const handleQuickAction = (action: string) => {
    switch(action) {
      case 'create':
        router.push('/financial/budget-creation')
        break
      case 'variance':
        router.push('/financial/variance-analysis')
        break
      case 'capital':
        router.push('/financial/capital-budgeting')
        break
      case 'settings':
        router.push('/financial/budget-settings')
        break
      default:
        break
    }
  }

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                ← Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                💰 Budget & Planning Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Budget Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.totalBudget.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Spent Amount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.spentAmount.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Remaining
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.remaining.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Utilization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {budgetOverview.utilization}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Budget Performance */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{budgetOverview.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Over Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  {budgetOverview.overBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Under Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  {budgetOverview.underBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.budgetHealth >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                  {budgetOverview.budgetHealth}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            ⚡ Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={() => handleQuickAction('create')}
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Create Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('variance')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <BarChart3 className="h-6 w-6" />
              <span>Variance Analysis</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('capital')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Target className="h-6 w-6" />
              <span>Capital Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('settings')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Settings className="h-6 w-6" />
              <span>Settings</span>
            </Button>
          </div>
        </div>

        {/* Budget Alerts */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            🚨 Budget Alerts
          </h2>
          <div className="space-y-4">
            {budgetAlerts.map((alert, index) => {
              const Icon = alert.icon
              return (
                <Card key={index} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${
                        alert.type === 'danger' ? 'text-red-500' :
                        alert.type === 'warning' ? 'text-yellow-500' :
                        alert.type === 'success' ? 'text-green-500' :
                        'text-blue-500'
                      }`} />
                      <span className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {alert.message}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Utilization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {budgetOverview.utilization}%
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Plus,
  BarChart3,
  PieChart,
  Target,
  Calendar,
  Settings,
  Download,
  Eye
} from 'lucide-react'

export default function BudgetDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const budgetOverview = {
    totalBudget: 5000000,
    spentAmount: 3200000,
    remaining: 1800000,
    utilization: 64,
    variance: -200000,
    overBudget: 3,
    underBudget: 5,
    budgetHealth: 85
  }

  const budgetAlerts = [
    {
      type: 'danger',
      message: 'Marketing budget exceeded by 15% (₹75,000 over budget)',
      icon: AlertTriangle
    },
    {
      type: 'warning',
      message: 'Office supplies approaching limit (85% of budget used)',
      icon: TrendingUp
    },
    {
      type: 'success',
      message: 'IT budget under control (60% of budget used)',
      icon: CheckCircle
    },
    {
      type: 'info',
      message: 'Q1 budget performance: 78% utilization',
      icon: BarChart3
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const handleQuickAction = (action: string) => {
    switch(action) {
      case 'create':
        router.push('/financial/budget-creation')
        break
      case 'variance':
        router.push('/financial/variance-analysis')
        break
      case 'capital':
        router.push('/financial/capital-budgeting')
        break
      case 'settings':
        router.push('/financial/budget-settings')
        break
      default:
        break
    }
  }

  
  const handleViewChart = () => {
    console.log('View Chart clicked');
    // TODO: Implement View Chart functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                ← Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                💰 Budget & Planning Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Budget Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.totalBudget.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Spent Amount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.spentAmount.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Remaining
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.remaining.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Utilization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {budgetOverview.utilization}%
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewChart}>
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Budget Performance */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{budgetOverview.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Over Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  {budgetOverview.overBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Under Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  {budgetOverview.underBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.budgetHealth >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                  {budgetOverview.budgetHealth}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            ⚡ Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={() => handleQuickAction('create')}
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Create Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('variance')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <BarChart3 className="h-6 w-6" />
              <span>Variance Analysis</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('capital')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Target className="h-6 w-6" />
              <span>Capital Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('settings')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Settings className="h-6 w-6" />
              <span>Settings</span>
            </Button>
          </div>
        </div>

        {/* Budget Alerts */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            🚨 Budget Alerts
          </h2>
          <div className="space-y-4">
            {budgetAlerts.map((alert, index) => {
              const Icon = alert.icon
              return (
                <Card key={index} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${
                        alert.type === 'danger' ? 'text-red-500' :
                        alert.type === 'warning' ? 'text-yellow-500' :
                        alert.type === 'success' ? 'text-green-500' :
                        'text-blue-500'
                      }`} />
                      <span className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {alert.message}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

              </CardContent>
            </Card>
          </div>
        </div>

        {/* Budget Performance */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{budgetOverview.variance.toLocaleString()}
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Plus,
  BarChart3,
  PieChart,
  Target,
  Calendar,
  Settings,
  Download,
  Eye
} from 'lucide-react'

export default function BudgetDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const budgetOverview = {
    totalBudget: 5000000,
    spentAmount: 3200000,
    remaining: 1800000,
    utilization: 64,
    variance: -200000,
    overBudget: 3,
    underBudget: 5,
    budgetHealth: 85
  }

  const budgetAlerts = [
    {
      type: 'danger',
      message: 'Marketing budget exceeded by 15% (₹75,000 over budget)',
      icon: AlertTriangle
    },
    {
      type: 'warning',
      message: 'Office supplies approaching limit (85% of budget used)',
      icon: TrendingUp
    },
    {
      type: 'success',
      message: 'IT budget under control (60% of budget used)',
      icon: CheckCircle
    },
    {
      type: 'info',
      message: 'Q1 budget performance: 78% utilization',
      icon: BarChart3
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const handleQuickAction = (action: string) => {
    switch(action) {
      case 'create':
        router.push('/financial/budget-creation')
        break
      case 'variance':
        router.push('/financial/variance-analysis')
        break
      case 'capital':
        router.push('/financial/capital-budgeting')
        break
      case 'settings':
        router.push('/financial/budget-settings')
        break
      default:
        break
    }
  }

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                ← Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                💰 Budget & Planning Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Budget Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.totalBudget.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Spent Amount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.spentAmount.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Remaining
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.remaining.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Utilization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {budgetOverview.utilization}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Budget Performance */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{budgetOverview.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Over Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  {budgetOverview.overBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Under Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  {budgetOverview.underBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.budgetHealth >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                  {budgetOverview.budgetHealth}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            ⚡ Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={() => handleQuickAction('create')}
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Create Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('variance')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <BarChart3 className="h-6 w-6" />
              <span>Variance Analysis</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('capital')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Target className="h-6 w-6" />
              <span>Capital Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('settings')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Settings className="h-6 w-6" />
              <span>Settings</span>
            </Button>
          </div>
        </div>

        {/* Budget Alerts */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            🚨 Budget Alerts
          </h2>
          <div className="space-y-4">
            {budgetAlerts.map((alert, index) => {
              const Icon = alert.icon
              return (
                <Card key={index} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${
                        alert.type === 'danger' ? 'text-red-500' :
                        alert.type === 'warning' ? 'text-yellow-500' :
                        alert.type === 'success' ? 'text-green-500' :
                        'text-blue-500'
                      }`} />
                      <span className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {alert.message}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Over Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  {budgetOverview.overBudget} Categories
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Plus,
  BarChart3,
  PieChart,
  Target,
  Calendar,
  Settings,
  Download,
  Eye
} from 'lucide-react'

export default function BudgetDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const budgetOverview = {
    totalBudget: 5000000,
    spentAmount: 3200000,
    remaining: 1800000,
    utilization: 64,
    variance: -200000,
    overBudget: 3,
    underBudget: 5,
    budgetHealth: 85
  }

  const budgetAlerts = [
    {
      type: 'danger',
      message: 'Marketing budget exceeded by 15% (₹75,000 over budget)',
      icon: AlertTriangle
    },
    {
      type: 'warning',
      message: 'Office supplies approaching limit (85% of budget used)',
      icon: TrendingUp
    },
    {
      type: 'success',
      message: 'IT budget under control (60% of budget used)',
      icon: CheckCircle
    },
    {
      type: 'info',
      message: 'Q1 budget performance: 78% utilization',
      icon: BarChart3
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const handleQuickAction = (action: string) => {
    switch(action) {
      case 'create':
        router.push('/financial/budget-creation')
        break
      case 'variance':
        router.push('/financial/variance-analysis')
        break
      case 'capital':
        router.push('/financial/capital-budgeting')
        break
      case 'settings':
        router.push('/financial/budget-settings')
        break
      default:
        break
    }
  }

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                ← Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                💰 Budget & Planning Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Budget Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.totalBudget.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Spent Amount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.spentAmount.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Remaining
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.remaining.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Utilization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {budgetOverview.utilization}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Budget Performance */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{budgetOverview.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Over Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  {budgetOverview.overBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Under Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  {budgetOverview.underBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.budgetHealth >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                  {budgetOverview.budgetHealth}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            ⚡ Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={() => handleQuickAction('create')}
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Create Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('variance')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <BarChart3 className="h-6 w-6" />
              <span>Variance Analysis</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('capital')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Target className="h-6 w-6" />
              <span>Capital Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('settings')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Settings className="h-6 w-6" />
              <span>Settings</span>
            </Button>
          </div>
        </div>

        {/* Budget Alerts */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            🚨 Budget Alerts
          </h2>
          <div className="space-y-4">
            {budgetAlerts.map((alert, index) => {
              const Icon = alert.icon
              return (
                <Card key={index} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${
                        alert.type === 'danger' ? 'text-red-500' :
                        alert.type === 'warning' ? 'text-yellow-500' :
                        alert.type === 'success' ? 'text-green-500' :
                        'text-blue-500'
                      }`} />
                      <span className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {alert.message}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Under Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  {budgetOverview.underBudget} Categories
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Plus,
  BarChart3,
  PieChart,
  Target,
  Calendar,
  Settings,
  Download,
  Eye
} from 'lucide-react'

export default function BudgetDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const budgetOverview = {
    totalBudget: 5000000,
    spentAmount: 3200000,
    remaining: 1800000,
    utilization: 64,
    variance: -200000,
    overBudget: 3,
    underBudget: 5,
    budgetHealth: 85
  }

  const budgetAlerts = [
    {
      type: 'danger',
      message: 'Marketing budget exceeded by 15% (₹75,000 over budget)',
      icon: AlertTriangle
    },
    {
      type: 'warning',
      message: 'Office supplies approaching limit (85% of budget used)',
      icon: TrendingUp
    },
    {
      type: 'success',
      message: 'IT budget under control (60% of budget used)',
      icon: CheckCircle
    },
    {
      type: 'info',
      message: 'Q1 budget performance: 78% utilization',
      icon: BarChart3
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const handleQuickAction = (action: string) => {
    switch(action) {
      case 'create':
        router.push('/financial/budget-creation')
        break
      case 'variance':
        router.push('/financial/variance-analysis')
        break
      case 'capital':
        router.push('/financial/capital-budgeting')
        break
      case 'settings':
        router.push('/financial/budget-settings')
        break
      default:
        break
    }
  }

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                ← Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                💰 Budget & Planning Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Budget Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.totalBudget.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Spent Amount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.spentAmount.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Remaining
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.remaining.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Utilization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {budgetOverview.utilization}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Budget Performance */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{budgetOverview.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Over Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  {budgetOverview.overBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Under Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  {budgetOverview.underBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.budgetHealth >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                  {budgetOverview.budgetHealth}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            ⚡ Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={() => handleQuickAction('create')}
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Create Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('variance')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <BarChart3 className="h-6 w-6" />
              <span>Variance Analysis</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('capital')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Target className="h-6 w-6" />
              <span>Capital Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('settings')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Settings className="h-6 w-6" />
              <span>Settings</span>
            </Button>
          </div>
        </div>

        {/* Budget Alerts */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            🚨 Budget Alerts
          </h2>
          <div className="space-y-4">
            {budgetAlerts.map((alert, index) => {
              const Icon = alert.icon
              return (
                <Card key={index} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${
                        alert.type === 'danger' ? 'text-red-500' :
                        alert.type === 'warning' ? 'text-yellow-500' :
                        alert.type === 'success' ? 'text-green-500' :
                        'text-blue-500'
                      }`} />
                      <span className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {alert.message}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.budgetHealth >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                  {budgetOverview.budgetHealth}%
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Plus,
  BarChart3,
  PieChart,
  Target,
  Calendar,
  Settings,
  Download,
  Eye
} from 'lucide-react'

export default function BudgetDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const budgetOverview = {
    totalBudget: 5000000,
    spentAmount: 3200000,
    remaining: 1800000,
    utilization: 64,
    variance: -200000,
    overBudget: 3,
    underBudget: 5,
    budgetHealth: 85
  }

  const budgetAlerts = [
    {
      type: 'danger',
      message: 'Marketing budget exceeded by 15% (₹75,000 over budget)',
      icon: AlertTriangle
    },
    {
      type: 'warning',
      message: 'Office supplies approaching limit (85% of budget used)',
      icon: TrendingUp
    },
    {
      type: 'success',
      message: 'IT budget under control (60% of budget used)',
      icon: CheckCircle
    },
    {
      type: 'info',
      message: 'Q1 budget performance: 78% utilization',
      icon: BarChart3
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const handleQuickAction = (action: string) => {
    switch(action) {
      case 'create':
        router.push('/financial/budget-creation')
        break
      case 'variance':
        router.push('/financial/variance-analysis')
        break
      case 'capital':
        router.push('/financial/capital-budgeting')
        break
      case 'settings':
        router.push('/financial/budget-settings')
        break
      default:
        break
    }
  }

  
  const handleViewAnalysis = () => {
    console.log('View Analysis clicked');
    // TODO: Implement View Analysis functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                ← Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                💰 Budget & Planning Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Budget Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.totalBudget.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Spent Amount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.spentAmount.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Remaining
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{budgetOverview.remaining.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Utilization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {budgetOverview.utilization}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Budget Performance */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{budgetOverview.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Over Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  {budgetOverview.overBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Under Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  {budgetOverview.underBudget} Categories
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budget Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${budgetOverview.budgetHealth >= 80 ? 'text-green-600' : 'text-yellow-600'}`}>
                  {budgetOverview.budgetHealth}%
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewAnalysis}>
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            ⚡ Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={() => handleQuickAction('create')}
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Create Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('variance')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <BarChart3 className="h-6 w-6" />
              <span>Variance Analysis</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('capital')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Target className="h-6 w-6" />
              <span>Capital Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('settings')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Settings className="h-6 w-6" />
              <span>Settings</span>
            </Button>
          </div>
        </div>

        {/* Budget Alerts */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            🚨 Budget Alerts
          </h2>
          <div className="space-y-4">
            {budgetAlerts.map((alert, index) => {
              const Icon = alert.icon
              return (
                <Card key={index} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${
                        alert.type === 'danger' ? 'text-red-500' :
                        alert.type === 'warning' ? 'text-yellow-500' :
                        alert.type === 'success' ? 'text-green-500' :
                        'text-blue-500'
                      }`} />
                      <span className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {alert.message}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            ⚡ Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={() => handleQuickAction('create')}
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Create Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('variance')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <BarChart3 className="h-6 w-6" />
              <span>Variance Analysis</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('capital')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Target className="h-6 w-6" />
              <span>Capital Budget</span>
            </Button>
            <Button 
              onClick={() => handleQuickAction('settings')}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
            >
              <Settings className="h-6 w-6" />
              <span>Settings</span>
            </Button>
          </div>
        </div>

        {/* Budget Alerts */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            🚨 Budget Alerts
          </h2>
          <div className="space-y-4">
            {budgetAlerts.map((alert, index) => {
              const Icon = alert.icon
              return (
                <Card key={index} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${
                        alert.type === 'danger' ? 'text-red-500' :
                        alert.type === 'warning' ? 'text-yellow-500' :
                        alert.type === 'success' ? 'text-green-500' :
                        'text-blue-500'
                      }`} />
                      <span className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {alert.message}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

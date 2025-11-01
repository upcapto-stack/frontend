'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  BarChart3
} from 'lucide-react'

export default function BudgetVsActual() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const comparisonData = {
    budgeted: 5000000,
    actual: 3200000,
    variance: -200000,
    variancePercent: -4.0
  }

  const categoryData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      status: 'under'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      status: 'over'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      status: 'under'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      status: 'on-target'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      status: 'over'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'under':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'over':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'on-target':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'under':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Under</Badge>
      case 'over':
        return <Badge variant="destructive">🚨 Over</Badge>
      case 'on-target':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">✅ On Target</Badge>
      default:
        return null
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget vs Actual Analysis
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
        {/* Comparison Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Comparison Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budgeted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.budgeted.toLocaleString()}
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  BarChart3
} from 'lucide-react'

export default function BudgetVsActual() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const comparisonData = {
    budgeted: 5000000,
    actual: 3200000,
    variance: -200000,
    variancePercent: -4.0
  }

  const categoryData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      status: 'under'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      status: 'over'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      status: 'under'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      status: 'on-target'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      status: 'over'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'under':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'over':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'on-target':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'under':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Under</Badge>
      case 'over':
        return <Badge variant="destructive">🚨 Over</Badge>
      case 'on-target':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">✅ On Target</Badge>
      default:
        return null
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget vs Actual Analysis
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
        {/* Comparison Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Comparison Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budgeted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.budgeted.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Actual Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.actual.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{comparisonData.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {comparisonData.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Category Breakdown
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Category
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Budgeted
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actual
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance %
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                    {categoryData.map((item, index) => (
                      <tr key={index}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.budgeted.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.actual.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variance < 0 ? 'text-green-600' : item.variance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          ₹{item.variance.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variancePercent < 0 ? 'text-green-600' : item.variancePercent > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {item.variancePercent}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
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

        {/* Variance Analysis Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget vs Actual Comparison
              </CardTitle>
              <CardDescription>
                Visual representation of budget performance across categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Interactive Chart Placeholder
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Budget vs Actual comparison chart will be displayed here
                  </p>
                  <Button className="mt-4" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Chart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Budget
          </Button>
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
                  Actual Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.actual.toLocaleString()}
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  BarChart3
} from 'lucide-react'

export default function BudgetVsActual() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const comparisonData = {
    budgeted: 5000000,
    actual: 3200000,
    variance: -200000,
    variancePercent: -4.0
  }

  const categoryData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      status: 'under'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      status: 'over'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      status: 'under'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      status: 'on-target'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      status: 'over'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'under':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'over':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'on-target':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'under':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Under</Badge>
      case 'over':
        return <Badge variant="destructive">🚨 Over</Badge>
      case 'on-target':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">✅ On Target</Badge>
      default:
        return null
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget vs Actual Analysis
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
        {/* Comparison Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Comparison Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budgeted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.budgeted.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Actual Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.actual.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{comparisonData.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {comparisonData.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Category Breakdown
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Category
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Budgeted
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actual
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance %
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                    {categoryData.map((item, index) => (
                      <tr key={index}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.budgeted.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.actual.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variance < 0 ? 'text-green-600' : item.variance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          ₹{item.variance.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variancePercent < 0 ? 'text-green-600' : item.variancePercent > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {item.variancePercent}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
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

        {/* Variance Analysis Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget vs Actual Comparison
              </CardTitle>
              <CardDescription>
                Visual representation of budget performance across categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Interactive Chart Placeholder
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Budget vs Actual comparison chart will be displayed here
                  </p>
                  <Button className="mt-4" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Chart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Budget
          </Button>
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
                  Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{comparisonData.variance.toLocaleString()}
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  BarChart3
} from 'lucide-react'

export default function BudgetVsActual() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const comparisonData = {
    budgeted: 5000000,
    actual: 3200000,
    variance: -200000,
    variancePercent: -4.0
  }

  const categoryData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      status: 'under'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      status: 'over'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      status: 'under'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      status: 'on-target'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      status: 'over'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'under':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'over':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'on-target':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'under':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Under</Badge>
      case 'over':
        return <Badge variant="destructive">🚨 Over</Badge>
      case 'on-target':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">✅ On Target</Badge>
      default:
        return null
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget vs Actual Analysis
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
        {/* Comparison Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Comparison Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budgeted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.budgeted.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Actual Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.actual.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{comparisonData.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {comparisonData.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Category Breakdown
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Category
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Budgeted
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actual
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance %
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                    {categoryData.map((item, index) => (
                      <tr key={index}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.budgeted.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.actual.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variance < 0 ? 'text-green-600' : item.variance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          ₹{item.variance.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variancePercent < 0 ? 'text-green-600' : item.variancePercent > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {item.variancePercent}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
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

        {/* Variance Analysis Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget vs Actual Comparison
              </CardTitle>
              <CardDescription>
                Visual representation of budget performance across categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Interactive Chart Placeholder
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Budget vs Actual comparison chart will be displayed here
                  </p>
                  <Button className="mt-4" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Chart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Budget
          </Button>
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
                  Variance %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {comparisonData.variancePercent}%
                </div>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  BarChart3
} from 'lucide-react'

export default function BudgetVsActual() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const comparisonData = {
    budgeted: 5000000,
    actual: 3200000,
    variance: -200000,
    variancePercent: -4.0
  }

  const categoryData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      status: 'under'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      status: 'over'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      status: 'under'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      status: 'on-target'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      status: 'over'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'under':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'over':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'on-target':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'under':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Under</Badge>
      case 'over':
        return <Badge variant="destructive">🚨 Over</Badge>
      case 'on-target':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">✅ On Target</Badge>
      default:
        return null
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget vs Actual Analysis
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
        {/* Comparison Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Comparison Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budgeted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.budgeted.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Actual Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.actual.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{comparisonData.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {comparisonData.variancePercent}%
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewChart}>
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Category Breakdown
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Category
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Budgeted
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actual
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance %
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                    {categoryData.map((item, index) => (
                      <tr key={index}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.budgeted.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.actual.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variance < 0 ? 'text-green-600' : item.variance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          ₹{item.variance.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variancePercent < 0 ? 'text-green-600' : item.variancePercent > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {item.variancePercent}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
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

        {/* Variance Analysis Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget vs Actual Comparison
              </CardTitle>
              <CardDescription>
                Visual representation of budget performance across categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Interactive Chart Placeholder
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Budget vs Actual comparison chart will be displayed here
                  </p>
                  <Button className="mt-4" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Chart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Budget
          </Button>
        </div>
      </div>
    </div>
  )
}

              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Category Breakdown
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Category
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Budgeted
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actual
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance %
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                    {categoryData.map((item, index) => (
                      <tr key={index}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.budgeted.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.actual.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variance < 0 ? 'text-green-600' : item.variance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          ₹{item.variance.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variancePercent < 0 ? 'text-green-600' : item.variancePercent > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {item.variancePercent}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  BarChart3
} from 'lucide-react'

export default function BudgetVsActual() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const comparisonData = {
    budgeted: 5000000,
    actual: 3200000,
    variance: -200000,
    variancePercent: -4.0
  }

  const categoryData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      status: 'under'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      status: 'over'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      status: 'under'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      status: 'on-target'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      status: 'over'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'under':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'over':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'on-target':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'under':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Under</Badge>
      case 'over':
        return <Badge variant="destructive">🚨 Over</Badge>
      case 'on-target':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">✅ On Target</Badge>
      default:
        return null
    }
  }

  
  const handleEyeclassNameh4w4 = () => {
    console.log('<Eye className="h-4 w-4" /> clicked');
    // TODO: Implement <Eye className="h-4 w-4" /> functionality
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget vs Actual Analysis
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
        {/* Comparison Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Comparison Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budgeted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.budgeted.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Actual Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.actual.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{comparisonData.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {comparisonData.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Category Breakdown
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Category
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Budgeted
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actual
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance %
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                    {categoryData.map((item, index) => (
                      <tr key={index}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.budgeted.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.actual.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variance < 0 ? 'text-green-600' : item.variance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          ₹{item.variance.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variancePercent < 0 ? 'text-green-600' : item.variancePercent > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {item.variancePercent}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh4w4}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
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

        {/* Variance Analysis Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget vs Actual Comparison
              </CardTitle>
              <CardDescription>
                Visual representation of budget performance across categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Interactive Chart Placeholder
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Budget vs Actual comparison chart will be displayed here
                  </p>
                  <Button className="mt-4" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Chart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Budget
          </Button>
        </div>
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
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  BarChart3
} from 'lucide-react'

export default function BudgetVsActual() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const comparisonData = {
    budgeted: 5000000,
    actual: 3200000,
    variance: -200000,
    variancePercent: -4.0
  }

  const categoryData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      status: 'under'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      status: 'over'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      status: 'under'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      status: 'on-target'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      status: 'over'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'under':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'over':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'on-target':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'under':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Under</Badge>
      case 'over':
        return <Badge variant="destructive">🚨 Over</Badge>
      case 'on-target':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">✅ On Target</Badge>
      default:
        return null
    }
  }

  
  const handleEditclassNameh4w4 = () => {
    console.log('<Edit className="h-4 w-4" /> clicked');
    // TODO: Implement <Edit className="h-4 w-4" /> functionality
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget vs Actual Analysis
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
        {/* Comparison Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Comparison Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budgeted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.budgeted.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Actual Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.actual.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{comparisonData.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {comparisonData.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Category Breakdown
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Category
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Budgeted
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actual
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance %
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                    {categoryData.map((item, index) => (
                      <tr key={index}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.budgeted.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.actual.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variance < 0 ? 'text-green-600' : item.variance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          ₹{item.variance.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variancePercent < 0 ? 'text-green-600' : item.variancePercent > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {item.variancePercent}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh4w4}>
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

        {/* Variance Analysis Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget vs Actual Comparison
              </CardTitle>
              <CardDescription>
                Visual representation of budget performance across categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Interactive Chart Placeholder
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Budget vs Actual comparison chart will be displayed here
                  </p>
                  <Button className="mt-4" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Chart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Budget
          </Button>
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

        {/* Variance Analysis Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget vs Actual Comparison
              </CardTitle>
              <CardDescription>
                Visual representation of budget performance across categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Interactive Chart Placeholder
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Budget vs Actual comparison chart will be displayed here
                  </p>
                  'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  BarChart3
} from 'lucide-react'

export default function BudgetVsActual() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const comparisonData = {
    budgeted: 5000000,
    actual: 3200000,
    variance: -200000,
    variancePercent: -4.0
  }

  const categoryData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      status: 'under'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      status: 'over'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      status: 'under'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      status: 'on-target'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      status: 'over'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'under':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'over':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'on-target':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'under':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Under</Badge>
      case 'over':
        return <Badge variant="destructive">🚨 Over</Badge>
      case 'on-target':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">✅ On Target</Badge>
      default:
        return null
    }
  }

  
  const handleDownloadclassNameh4w4mr2ExportChart = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
                    Export Chart clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
                    Export Chart functionality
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget vs Actual Analysis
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
        {/* Comparison Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Comparison Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budgeted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.budgeted.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Actual Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.actual.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{comparisonData.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {comparisonData.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Category Breakdown
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Category
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Budgeted
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actual
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance %
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                    {categoryData.map((item, index) => (
                      <tr key={index}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.budgeted.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.actual.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variance < 0 ? 'text-green-600' : item.variance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          ₹{item.variance.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variancePercent < 0 ? 'text-green-600' : item.variancePercent > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {item.variancePercent}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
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

        {/* Variance Analysis Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget vs Actual Comparison
              </CardTitle>
              <CardDescription>
                Visual representation of budget performance across categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Interactive Chart Placeholder
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Budget vs Actual comparison chart will be displayed here
                  </p>
                  <ButtonclassName="mt-4" variant="outline" onClick={handleDownloadclassNameh4w4mr2ExportChart}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Chart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Budget
          </Button>
        </div>
      </div>
    </div>
  )
}

                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  BarChart3
} from 'lucide-react'

export default function BudgetVsActual() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const comparisonData = {
    budgeted: 5000000,
    actual: 3200000,
    variance: -200000,
    variancePercent: -4.0
  }

  const categoryData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      status: 'under'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      status: 'over'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      status: 'under'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      status: 'on-target'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      status: 'over'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'under':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'over':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'on-target':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'under':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Under</Badge>
      case 'over':
        return <Badge variant="destructive">🚨 Over</Badge>
      case 'on-target':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">✅ On Target</Badge>
      default:
        return null
    }
  }

  
  const handleDownloadclassNameh4w4mr2ExportReport = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
            Export Report clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
            Export Report functionality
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget vs Actual Analysis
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
        {/* Comparison Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Comparison Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budgeted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.budgeted.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Actual Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.actual.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{comparisonData.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {comparisonData.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Category Breakdown
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Category
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Budgeted
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actual
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance %
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                    {categoryData.map((item, index) => (
                      <tr key={index}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.budgeted.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.actual.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variance < 0 ? 'text-green-600' : item.variance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          ₹{item.variance.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variancePercent < 0 ? 'text-green-600' : item.variancePercent > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {item.variancePercent}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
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

        {/* Variance Analysis Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget vs Actual Comparison
              </CardTitle>
              <CardDescription>
                Visual representation of budget performance across categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Interactive Chart Placeholder
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Budget vs Actual comparison chart will be displayed here
                  </p>
                  <Button className="mt-4" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Chart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button onClick={handleDownloadclassNameh4w4mr2ExportReport}>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Budget
          </Button>
        </div>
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
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  BarChart3
} from 'lucide-react'

export default function BudgetVsActual() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const comparisonData = {
    budgeted: 5000000,
    actual: 3200000,
    variance: -200000,
    variancePercent: -4.0
  }

  const categoryData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      status: 'under'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      status: 'over'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      status: 'under'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      status: 'on-target'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      status: 'over'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'under':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'over':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'on-target':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'under':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Under</Badge>
      case 'over':
        return <Badge variant="destructive">🚨 Over</Badge>
      case 'on-target':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">✅ On Target</Badge>
      default:
        return null
    }
  }

  
  const handleBarChart3classNameh4w4mr2GenerateChart = () => {
    console.log('<BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart clicked');
    // TODO: Implement <BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart functionality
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget vs Actual Analysis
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
        {/* Comparison Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Comparison Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budgeted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.budgeted.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Actual Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.actual.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{comparisonData.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {comparisonData.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Category Breakdown
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Category
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Budgeted
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actual
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance %
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                    {categoryData.map((item, index) => (
                      <tr key={index}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.budgeted.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.actual.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variance < 0 ? 'text-green-600' : item.variance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          ₹{item.variance.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variancePercent < 0 ? 'text-green-600' : item.variancePercent > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {item.variancePercent}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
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

        {/* Variance Analysis Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget vs Actual Comparison
              </CardTitle>
              <CardDescription>
                Visual representation of budget performance across categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Interactive Chart Placeholder
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Budget vs Actual comparison chart will be displayed here
                  </p>
                  <Button className="mt-4" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Chart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Buttonvariant="outline" onClick={handleBarChart3classNameh4w4mr2GenerateChart}>
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Budget
          </Button>
        </div>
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
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  BarChart3
} from 'lucide-react'

export default function BudgetVsActual() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const comparisonData = {
    budgeted: 5000000,
    actual: 3200000,
    variance: -200000,
    variancePercent: -4.0
  }

  const categoryData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      status: 'under'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      status: 'over'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      status: 'under'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      status: 'on-target'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      status: 'over'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'under':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'over':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'on-target':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'under':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Under</Badge>
      case 'over':
        return <Badge variant="destructive">🚨 Over</Badge>
      case 'on-target':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">✅ On Target</Badge>
      default:
        return null
    }
  }

  
  const handleEditclassNameh4w4mr2EditBudget = () => {
    console.log('<Edit className="h-4 w-4 mr-2" />
            Edit Budget clicked');
    // TODO: Implement <Edit className="h-4 w-4 mr-2" />
            Edit Budget functionality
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
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget vs Actual Analysis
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
        {/* Comparison Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Comparison Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Budgeted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.budgeted.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Actual Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{comparisonData.actual.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{comparisonData.variance.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Variance %
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${comparisonData.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {comparisonData.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Category Breakdown
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Category
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Budgeted
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actual
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Variance %
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${darkMode ? 'bg-gray-800' : 'bg-white'} divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                    {categoryData.map((item, index) => (
                      <tr key={index}>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.budgeted.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ₹{item.actual.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variance < 0 ? 'text-green-600' : item.variance > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          ₹{item.variance.toLocaleString()}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${item.variancePercent < 0 ? 'text-green-600' : item.variancePercent > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {item.variancePercent}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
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

        {/* Variance Analysis Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget vs Actual Comparison
              </CardTitle>
              <CardDescription>
                Visual representation of budget performance across categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Interactive Chart Placeholder
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Budget vs Actual comparison chart will be displayed here
                  </p>
                  <Button className="mt-4" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Chart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Chart
          </Button>
          <Buttonvariant="outline" onClick={handleEditclassNameh4w4mr2EditBudget}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Budget
          </Button>
        </div>
      </div>
    </div>
  )
}

        </div>
      </div>
    </div>
  )
}

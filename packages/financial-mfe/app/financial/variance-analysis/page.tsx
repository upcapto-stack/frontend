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
  BarChart3,
  PieChart
} from 'lucide-react'

export default function VarianceAnalysis() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const varianceOverview = {
    favorable: 350000,
    unfavorable: 150000,
    totalVariance: -200000,
    variancePercent: -4.0
  }

  const varianceData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      trend: 'up',
      status: 'unfavorable'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      trend: 'stable',
      status: 'neutral'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      trend: 'up',
      status: 'unfavorable'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case 'stable':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'favorable':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Favorable</Badge>
      case 'unfavorable':
        return <Badge variant="destructive">❌ Unfavorable</Badge>
      case 'neutral':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">➖ Neutral</Badge>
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
                📈 Variance Analysis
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
        {/* Variance Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Variance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Favorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{varianceOverview.favorable.toLocaleString()}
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
  BarChart3,
  PieChart
} from 'lucide-react'

export default function VarianceAnalysis() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const varianceOverview = {
    favorable: 350000,
    unfavorable: 150000,
    totalVariance: -200000,
    variancePercent: -4.0
  }

  const varianceData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      trend: 'up',
      status: 'unfavorable'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      trend: 'stable',
      status: 'neutral'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      trend: 'up',
      status: 'unfavorable'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case 'stable':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'favorable':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Favorable</Badge>
      case 'unfavorable':
        return <Badge variant="destructive">❌ Unfavorable</Badge>
      case 'neutral':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">➖ Neutral</Badge>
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
                📈 Variance Analysis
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
        {/* Variance Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Variance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Favorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{varianceOverview.favorable.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Unfavorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  ₹{varianceOverview.unfavorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${varianceOverview.totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{varianceOverview.totalVariance.toLocaleString()}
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
                <div className={`text-2xl font-bold ${varianceOverview.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {varianceOverview.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Variance Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Variance Breakdown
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
                        Trend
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
                    {varianceData.map((item, index) => (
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
                          {getTrendIcon(item.trend)}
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

        {/* Variance Trends Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Trends
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Variance Analysis Over Time
              </CardTitle>
              <CardDescription>
                Track variance trends across different time periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Variance Trend Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive variance analysis chart will be displayed here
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

        {/* Summary Insights */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            💡 Summary Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Findings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Office Supplies: 15% under budget (₹15,000 savings)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Marketing: 37.5% over budget (₹75,000 overspend)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Salaries: 3.3% under budget (₹50,000 savings)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  📊 Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review marketing spend allocation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Consider reallocating surplus funds
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Maintain current salary structure
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Adjust Budget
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
                  Unfavorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  ₹{varianceOverview.unfavorable.toLocaleString()}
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
  BarChart3,
  PieChart
} from 'lucide-react'

export default function VarianceAnalysis() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const varianceOverview = {
    favorable: 350000,
    unfavorable: 150000,
    totalVariance: -200000,
    variancePercent: -4.0
  }

  const varianceData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      trend: 'up',
      status: 'unfavorable'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      trend: 'stable',
      status: 'neutral'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      trend: 'up',
      status: 'unfavorable'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case 'stable':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'favorable':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Favorable</Badge>
      case 'unfavorable':
        return <Badge variant="destructive">❌ Unfavorable</Badge>
      case 'neutral':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">➖ Neutral</Badge>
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
                📈 Variance Analysis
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
        {/* Variance Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Variance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Favorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{varianceOverview.favorable.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Unfavorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  ₹{varianceOverview.unfavorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${varianceOverview.totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{varianceOverview.totalVariance.toLocaleString()}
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
                <div className={`text-2xl font-bold ${varianceOverview.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {varianceOverview.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Variance Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Variance Breakdown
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
                        Trend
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
                    {varianceData.map((item, index) => (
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
                          {getTrendIcon(item.trend)}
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

        {/* Variance Trends Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Trends
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Variance Analysis Over Time
              </CardTitle>
              <CardDescription>
                Track variance trends across different time periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Variance Trend Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive variance analysis chart will be displayed here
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

        {/* Summary Insights */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            💡 Summary Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Findings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Office Supplies: 15% under budget (₹15,000 savings)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Marketing: 37.5% over budget (₹75,000 overspend)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Salaries: 3.3% under budget (₹50,000 savings)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  📊 Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review marketing spend allocation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Consider reallocating surplus funds
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Maintain current salary structure
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Adjust Budget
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
                  Total Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${varianceOverview.totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{varianceOverview.totalVariance.toLocaleString()}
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
  BarChart3,
  PieChart
} from 'lucide-react'

export default function VarianceAnalysis() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const varianceOverview = {
    favorable: 350000,
    unfavorable: 150000,
    totalVariance: -200000,
    variancePercent: -4.0
  }

  const varianceData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      trend: 'up',
      status: 'unfavorable'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      trend: 'stable',
      status: 'neutral'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      trend: 'up',
      status: 'unfavorable'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case 'stable':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'favorable':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Favorable</Badge>
      case 'unfavorable':
        return <Badge variant="destructive">❌ Unfavorable</Badge>
      case 'neutral':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">➖ Neutral</Badge>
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
                📈 Variance Analysis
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
        {/* Variance Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Variance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Favorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{varianceOverview.favorable.toLocaleString()}
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Unfavorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  ₹{varianceOverview.unfavorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${varianceOverview.totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{varianceOverview.totalVariance.toLocaleString()}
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
                <div className={`text-2xl font-bold ${varianceOverview.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {varianceOverview.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Variance Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Variance Breakdown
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
                        Trend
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
                    {varianceData.map((item, index) => (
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
                          {getTrendIcon(item.trend)}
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

        {/* Variance Trends Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Trends
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Variance Analysis Over Time
              </CardTitle>
              <CardDescription>
                Track variance trends across different time periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Variance Trend Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive variance analysis chart will be displayed here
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

        {/* Summary Insights */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            💡 Summary Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Findings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Office Supplies: 15% under budget (₹15,000 savings)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Marketing: 37.5% over budget (₹75,000 overspend)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Salaries: 3.3% under budget (₹50,000 savings)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  📊 Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review marketing spend allocation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Consider reallocating surplus funds
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Maintain current salary structure
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Adjust Budget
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
                <div className={`text-2xl font-bold ${varianceOverview.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {varianceOverview.variancePercent}%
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
  BarChart3,
  PieChart
} from 'lucide-react'

export default function VarianceAnalysis() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const varianceOverview = {
    favorable: 350000,
    unfavorable: 150000,
    totalVariance: -200000,
    variancePercent: -4.0
  }

  const varianceData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      trend: 'up',
      status: 'unfavorable'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      trend: 'stable',
      status: 'neutral'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      trend: 'up',
      status: 'unfavorable'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case 'stable':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'favorable':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Favorable</Badge>
      case 'unfavorable':
        return <Badge variant="destructive">❌ Unfavorable</Badge>
      case 'neutral':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">➖ Neutral</Badge>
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
                📈 Variance Analysis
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
        {/* Variance Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Variance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Favorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{varianceOverview.favorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Unfavorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  ₹{varianceOverview.unfavorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${varianceOverview.totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{varianceOverview.totalVariance.toLocaleString()}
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
                <div className={`text-2xl font-bold ${varianceOverview.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {varianceOverview.variancePercent}%
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewChart}>
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Variance Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Variance Breakdown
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
                        Trend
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
                    {varianceData.map((item, index) => (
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
                          {getTrendIcon(item.trend)}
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

        {/* Variance Trends Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Trends
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Variance Analysis Over Time
              </CardTitle>
              <CardDescription>
                Track variance trends across different time periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Variance Trend Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive variance analysis chart will be displayed here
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

        {/* Summary Insights */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            💡 Summary Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Findings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Office Supplies: 15% under budget (₹15,000 savings)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Marketing: 37.5% over budget (₹75,000 overspend)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Salaries: 3.3% under budget (₹50,000 savings)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  📊 Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review marketing spend allocation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Consider reallocating surplus funds
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Maintain current salary structure
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Adjust Budget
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

        {/* Variance Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Variance Breakdown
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
                        Trend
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
                    {varianceData.map((item, index) => (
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
                          {getTrendIcon(item.trend)}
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
  BarChart3,
  PieChart
} from 'lucide-react'

export default function VarianceAnalysis() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const varianceOverview = {
    favorable: 350000,
    unfavorable: 150000,
    totalVariance: -200000,
    variancePercent: -4.0
  }

  const varianceData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      trend: 'up',
      status: 'unfavorable'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      trend: 'stable',
      status: 'neutral'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      trend: 'up',
      status: 'unfavorable'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case 'stable':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'favorable':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Favorable</Badge>
      case 'unfavorable':
        return <Badge variant="destructive">❌ Unfavorable</Badge>
      case 'neutral':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">➖ Neutral</Badge>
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
                📈 Variance Analysis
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
        {/* Variance Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Variance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Favorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{varianceOverview.favorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Unfavorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  ₹{varianceOverview.unfavorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${varianceOverview.totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{varianceOverview.totalVariance.toLocaleString()}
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
                <div className={`text-2xl font-bold ${varianceOverview.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {varianceOverview.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Variance Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Variance Breakdown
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
                        Trend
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
                    {varianceData.map((item, index) => (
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
                          {getTrendIcon(item.trend)}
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

        {/* Variance Trends Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Trends
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Variance Analysis Over Time
              </CardTitle>
              <CardDescription>
                Track variance trends across different time periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Variance Trend Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive variance analysis chart will be displayed here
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

        {/* Summary Insights */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            💡 Summary Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Findings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Office Supplies: 15% under budget (₹15,000 savings)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Marketing: 37.5% over budget (₹75,000 overspend)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Salaries: 3.3% under budget (₹50,000 savings)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  📊 Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review marketing spend allocation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Consider reallocating surplus funds
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Maintain current salary structure
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Adjust Budget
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
  BarChart3,
  PieChart
} from 'lucide-react'

export default function VarianceAnalysis() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const varianceOverview = {
    favorable: 350000,
    unfavorable: 150000,
    totalVariance: -200000,
    variancePercent: -4.0
  }

  const varianceData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      trend: 'up',
      status: 'unfavorable'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      trend: 'stable',
      status: 'neutral'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      trend: 'up',
      status: 'unfavorable'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case 'stable':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'favorable':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Favorable</Badge>
      case 'unfavorable':
        return <Badge variant="destructive">❌ Unfavorable</Badge>
      case 'neutral':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">➖ Neutral</Badge>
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
                📈 Variance Analysis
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
        {/* Variance Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Variance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Favorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{varianceOverview.favorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Unfavorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  ₹{varianceOverview.unfavorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${varianceOverview.totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{varianceOverview.totalVariance.toLocaleString()}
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
                <div className={`text-2xl font-bold ${varianceOverview.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {varianceOverview.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Variance Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Variance Breakdown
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
                        Trend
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
                    {varianceData.map((item, index) => (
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
                          {getTrendIcon(item.trend)}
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

        {/* Variance Trends Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Trends
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Variance Analysis Over Time
              </CardTitle>
              <CardDescription>
                Track variance trends across different time periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Variance Trend Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive variance analysis chart will be displayed here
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

        {/* Summary Insights */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            💡 Summary Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Findings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Office Supplies: 15% under budget (₹15,000 savings)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Marketing: 37.5% over budget (₹75,000 overspend)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Salaries: 3.3% under budget (₹50,000 savings)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  📊 Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review marketing spend allocation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Consider reallocating surplus funds
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Maintain current salary structure
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Adjust Budget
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

        {/* Variance Trends Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Trends
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Variance Analysis Over Time
              </CardTitle>
              <CardDescription>
                Track variance trends across different time periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Variance Trend Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive variance analysis chart will be displayed here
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
  BarChart3,
  PieChart
} from 'lucide-react'

export default function VarianceAnalysis() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const varianceOverview = {
    favorable: 350000,
    unfavorable: 150000,
    totalVariance: -200000,
    variancePercent: -4.0
  }

  const varianceData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      trend: 'up',
      status: 'unfavorable'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      trend: 'stable',
      status: 'neutral'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      trend: 'up',
      status: 'unfavorable'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case 'stable':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'favorable':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Favorable</Badge>
      case 'unfavorable':
        return <Badge variant="destructive">❌ Unfavorable</Badge>
      case 'neutral':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">➖ Neutral</Badge>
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
                📈 Variance Analysis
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
        {/* Variance Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Variance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Favorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{varianceOverview.favorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Unfavorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  ₹{varianceOverview.unfavorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${varianceOverview.totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{varianceOverview.totalVariance.toLocaleString()}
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
                <div className={`text-2xl font-bold ${varianceOverview.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {varianceOverview.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Variance Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Variance Breakdown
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
                        Trend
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
                    {varianceData.map((item, index) => (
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
                          {getTrendIcon(item.trend)}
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

        {/* Variance Trends Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Trends
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Variance Analysis Over Time
              </CardTitle>
              <CardDescription>
                Track variance trends across different time periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Variance Trend Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive variance analysis chart will be displayed here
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

        {/* Summary Insights */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            💡 Summary Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Findings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Office Supplies: 15% under budget (₹15,000 savings)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Marketing: 37.5% over budget (₹75,000 overspend)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Salaries: 3.3% under budget (₹50,000 savings)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  📊 Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review marketing spend allocation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Consider reallocating surplus funds
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Maintain current salary structure
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Adjust Budget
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

        {/* Summary Insights */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            💡 Summary Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Findings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Office Supplies: 15% under budget (₹15,000 savings)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Marketing: 37.5% over budget (₹75,000 overspend)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Salaries: 3.3% under budget (₹50,000 savings)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  📊 Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review marketing spend allocation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Consider reallocating surplus funds
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Maintain current salary structure
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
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
  BarChart3,
  PieChart
} from 'lucide-react'

export default function VarianceAnalysis() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const varianceOverview = {
    favorable: 350000,
    unfavorable: 150000,
    totalVariance: -200000,
    variancePercent: -4.0
  }

  const varianceData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      trend: 'up',
      status: 'unfavorable'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      trend: 'stable',
      status: 'neutral'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      trend: 'up',
      status: 'unfavorable'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case 'stable':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'favorable':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Favorable</Badge>
      case 'unfavorable':
        return <Badge variant="destructive">❌ Unfavorable</Badge>
      case 'neutral':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">➖ Neutral</Badge>
      default:
        return null
    }
  }

  
  const handleDownloadclassNameh4w4mr2ExportAnalysis = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
            Export Analysis clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
            Export Analysis functionality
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
                📈 Variance Analysis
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
        {/* Variance Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Variance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Favorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{varianceOverview.favorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Unfavorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  ₹{varianceOverview.unfavorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${varianceOverview.totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{varianceOverview.totalVariance.toLocaleString()}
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
                <div className={`text-2xl font-bold ${varianceOverview.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {varianceOverview.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Variance Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Variance Breakdown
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
                        Trend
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
                    {varianceData.map((item, index) => (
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
                          {getTrendIcon(item.trend)}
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

        {/* Variance Trends Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Trends
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Variance Analysis Over Time
              </CardTitle>
              <CardDescription>
                Track variance trends across different time periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Variance Trend Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive variance analysis chart will be displayed here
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

        {/* Summary Insights */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            💡 Summary Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Findings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Office Supplies: 15% under budget (₹15,000 savings)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Marketing: 37.5% over budget (₹75,000 overspend)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Salaries: 3.3% under budget (₹50,000 savings)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  📊 Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review marketing spend allocation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Consider reallocating surplus funds
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Maintain current salary structure
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button onClick={handleDownloadclassNameh4w4mr2ExportAnalysis}>
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Adjust Budget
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
  BarChart3,
  PieChart
} from 'lucide-react'

export default function VarianceAnalysis() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const varianceOverview = {
    favorable: 350000,
    unfavorable: 150000,
    totalVariance: -200000,
    variancePercent: -4.0
  }

  const varianceData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      trend: 'up',
      status: 'unfavorable'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      trend: 'stable',
      status: 'neutral'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      trend: 'up',
      status: 'unfavorable'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case 'stable':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'favorable':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Favorable</Badge>
      case 'unfavorable':
        return <Badge variant="destructive">❌ Unfavorable</Badge>
      case 'neutral':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">➖ Neutral</Badge>
      default:
        return null
    }
  }

  
  const handleBarChart3classNameh4w4mr2GenerateReport = () => {
    console.log('<BarChart3 className="h-4 w-4 mr-2" />
            Generate Report clicked');
    // TODO: Implement <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report functionality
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
                📈 Variance Analysis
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
        {/* Variance Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Variance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Favorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{varianceOverview.favorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Unfavorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  ₹{varianceOverview.unfavorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${varianceOverview.totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{varianceOverview.totalVariance.toLocaleString()}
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
                <div className={`text-2xl font-bold ${varianceOverview.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {varianceOverview.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Variance Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Variance Breakdown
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
                        Trend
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
                    {varianceData.map((item, index) => (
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
                          {getTrendIcon(item.trend)}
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

        {/* Variance Trends Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Trends
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Variance Analysis Over Time
              </CardTitle>
              <CardDescription>
                Track variance trends across different time periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Variance Trend Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive variance analysis chart will be displayed here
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

        {/* Summary Insights */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            💡 Summary Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Findings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Office Supplies: 15% under budget (₹15,000 savings)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Marketing: 37.5% over budget (₹75,000 overspend)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Salaries: 3.3% under budget (₹50,000 savings)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  📊 Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review marketing spend allocation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Consider reallocating surplus funds
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Maintain current salary structure
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
          <Buttonvariant="outline" onClick={handleBarChart3classNameh4w4mr2GenerateReport}>
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Adjust Budget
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
  BarChart3,
  PieChart
} from 'lucide-react'

export default function VarianceAnalysis() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const varianceOverview = {
    favorable: 350000,
    unfavorable: 150000,
    totalVariance: -200000,
    variancePercent: -4.0
  }

  const varianceData = [
    {
      category: 'Office Supplies',
      budgeted: 100000,
      actual: 85000,
      variance: -15000,
      variancePercent: -15.0,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Marketing',
      budgeted: 200000,
      actual: 275000,
      variance: 75000,
      variancePercent: 37.5,
      trend: 'up',
      status: 'unfavorable'
    },
    {
      category: 'Salaries',
      budgeted: 1500000,
      actual: 1450000,
      variance: -50000,
      variancePercent: -3.3,
      trend: 'up',
      status: 'favorable'
    },
    {
      category: 'Rent',
      budgeted: 300000,
      actual: 300000,
      variance: 0,
      variancePercent: 0.0,
      trend: 'stable',
      status: 'neutral'
    },
    {
      category: 'IT & Software',
      budgeted: 150000,
      actual: 180000,
      variance: 30000,
      variancePercent: 20.0,
      trend: 'up',
      status: 'unfavorable'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case 'stable':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'favorable':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Favorable</Badge>
      case 'unfavorable':
        return <Badge variant="destructive">❌ Unfavorable</Badge>
      case 'neutral':
        return <Badge variant="outline" className="border-blue-500 text-blue-800">➖ Neutral</Badge>
      default:
        return null
    }
  }

  
  const handleEditclassNameh4w4mr2AdjustBudget = () => {
    console.log('<Edit className="h-4 w-4 mr-2" />
            Adjust Budget clicked');
    // TODO: Implement <Edit className="h-4 w-4 mr-2" />
            Adjust Budget functionality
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
                📈 Variance Analysis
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
        {/* Variance Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Variance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Favorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{varianceOverview.favorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Unfavorable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-red-600`}>
                  ₹{varianceOverview.unfavorable.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Variance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${varianceOverview.totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{varianceOverview.totalVariance.toLocaleString()}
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
                <div className={`text-2xl font-bold ${varianceOverview.variancePercent < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {varianceOverview.variancePercent}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Variance Breakdown */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📋 Variance Breakdown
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
                        Trend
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
                    {varianceData.map((item, index) => (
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
                          {getTrendIcon(item.trend)}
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

        {/* Variance Trends Chart */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 Variance Trends
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Variance Analysis Over Time
              </CardTitle>
              <CardDescription>
                Track variance trends across different time periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Variance Trend Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive variance analysis chart will be displayed here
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

        {/* Summary Insights */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            💡 Summary Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Findings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Office Supplies: 15% under budget (₹15,000 savings)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Marketing: 37.5% over budget (₹75,000 overspend)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Salaries: 3.3% under budget (₹50,000 savings)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  📊 Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Review marketing spend allocation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Consider reallocating surplus funds
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Maintain current salary structure
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Buttonvariant="outline" onClick={handleEditclassNameh4w4mr2AdjustBudget}>
            <Edit className="h-4 w-4 mr-2" />
            Adjust Budget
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

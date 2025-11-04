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
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
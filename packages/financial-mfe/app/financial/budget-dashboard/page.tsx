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
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
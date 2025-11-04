'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Target,
  TrendingUp,
  CheckCircle,
  Clock,
  Eye,
  Edit,
  Download,
  BarChart3,
  Plus,
  Building,
  Laptop,
  Wrench,
  Code
} from 'lucide-react'

export default function CapitalBudgeting() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  const capitalOverview = {
    totalCapital: 10000000,
    approved: 7500000,
    pending: 2500000,
    roiTarget: 15
  }

  const capitalProjects = [
    {
      id: 1,
      name: 'New Office Building',
      investment: 5000000,
      roi: 18,
      payback: 5.5,
      status: 'approved',
      icon: Building,
      description: 'Construction of new corporate headquarters'
    },
    {
      id: 2,
      name: 'IT Infrastructure',
      investment: 2000000,
      roi: 22,
      payback: 4.2,
      status: 'approved',
      icon: Laptop,
      description: 'Upgrade of IT systems and infrastructure'
    },
    {
      id: 3,
      name: 'Manufacturing Equipment',
      investment: 3000000,
      roi: 15,
      payback: 6.0,
      status: 'pending',
      icon: Wrench,
      description: 'New production machinery and equipment'
    },
    {
      id: 4,
      name: 'Software Upgrade',
      investment: 500000,
      roi: 25,
      payback: 3.8,
      status: 'pending',
      icon: Code,
      description: 'Enterprise software and digital transformation'
    }
  ]

  const handleBack = () => {
    router.back()
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'approved':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">✅ Approved</Badge>
      case 'pending':
        return <Badge variant="outline" className="border-yellow-500 text-yellow-800">⏳ Pending</Badge>
      case 'rejected':
        return <Badge variant="destructive">❌ Rejected</Badge>
      default:
        return null
    }
  }

  const getROIColor = (roi: number) => {
    if (roi >= 20) return 'text-green-600'
    if (roi >= 15) return 'text-blue-600'
    if (roi >= 10) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getPaybackColor = (payback: number) => {
    if (payback <= 3) return 'text-green-600'
    if (payback <= 5) return 'text-blue-600'
    if (payback <= 7) return 'text-yellow-600'
    return 'text-red-600'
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
                💰 Capital Budgeting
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
        {/* Capital Budget Overview */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Capital Budget Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Total Capital
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ₹{capitalOverview.totalCapital.toLocaleString()}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
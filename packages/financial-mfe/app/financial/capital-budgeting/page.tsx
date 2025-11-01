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
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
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
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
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
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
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
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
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
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewDetails}>
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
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
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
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
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Buttonvariant="link" className="p-0 h-auto text-blue-600" onClick={handleViewAnalysis}>
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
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

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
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

  
  const handlePlusclassNameh4w4mr2AddProject = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
              Add Project clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
              Add Project functionality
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
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button onClick={handlePlusclassNameh4w4mr2AddProject}>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </Button>
        </div>
      </div>
    </div>
  )
}

          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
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

  
  const handleEyeclassNameh4w4mr1View = () => {
    console.log('<Eye className="h-4 w-4 mr-1" />
                          View clicked');
    // TODO: Implement <Eye className="h-4 w-4 mr-1" />
                          View functionality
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
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh4w4mr1View}>
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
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

  
  const handleEditclassNameh4w4mr1Edit = () => {
    console.log('<Edit className="h-4 w-4 mr-1" />
                          Edit clicked');
    // TODO: Implement <Edit className="h-4 w-4 mr-1" />
                          Edit functionality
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
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh4w4mr1Edit}>
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </Button>
        </div>
      </div>
    </div>
  )
}

                        {project.status === 'pending' && (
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

  
  const handleCheckCircleclassNameh4w4mr1Approve = () => {
    console.log('<CheckCircle className="h-4 w-4 mr-1" />
                            Approve clicked');
    // TODO: Implement <CheckCircle className="h-4 w-4 mr-1" />
                            Approve functionality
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
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Buttonsize="sm" onClick={handleCheckCircleclassNameh4w4mr1Approve}>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </Button>
        </div>
      </div>
    </div>
  )
}

                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
                  </p>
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
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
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
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button onClick={handleDownloadclassNameh4w4mr2ExportReport}>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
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

  
  const handleBarChart3classNameh4w4mr2GenerateAnalysis = () => {
    console.log('<BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis clicked');
    // TODO: Implement <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis functionality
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
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Buttonvariant="outline" onClick={handleBarChart3classNameh4w4mr2GenerateAnalysis}>
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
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

  
  const handlePlusclassNameh4w4mr2AddProject = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
            Add Project clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
            Add Project functionality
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
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-green-600`}>
                  ₹{capitalOverview.approved.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-yellow-600`}>
                  ₹{capitalOverview.pending.toLocaleString()}
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Details
                </Button>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader className="pb-2">
                <CardTitle className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  ROI Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold text-blue-600`}>
                  {capitalOverview.roiTarget}%
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Capital Projects */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              🏗️ Capital Projects
            </h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capitalProjects.map((project) => {
              const Icon = project.icon
              return (
                <Card key={project.id} className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {project.name}
                        </CardTitle>
                      </div>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription>
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Investment
                          </div>
                          <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            ₹{project.investment.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            ROI
                          </div>
                          <div className={`text-lg font-semibold ${getROIColor(project.roi)}`}>
                            {project.roi}%
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Payback Period
                          </div>
                          <div className={`text-lg font-semibold ${getPaybackColor(project.payback)}`}>
                            {project.payback} years
                          </div>
                        </div>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Status
                          </div>
                          <div className="text-lg font-semibold">
                            {project.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        {project.status === 'pending' && (
                          <Button size="sm">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* ROI Analysis */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📈 ROI Analysis
          </h2>
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Return on Investment Analysis
              </CardTitle>
              <CardDescription>
                Compare ROI performance across different capital projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`h-64 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    ROI Analysis Chart
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Interactive ROI comparison chart will be displayed here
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

        {/* Project Performance Summary */}
        <div className="mb-8">
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            📊 Project Performance Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Software Upgrade
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    25% ROI
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    3.8 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⚡ Highest Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      New Office Building
                    </span>
                  </div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹5,000,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    18% ROI, 5.5 years payback
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  ⏳ Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      2 Projects
                    </span>
                  </div>
                  <div className={`text-lg font-semibold text-yellow-600`}>
                    ₹3,500,000
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Awaiting approval
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
          <Buttonvariant="outline" onClick={handlePlusclassNameh4w4mr2AddProject}>
            <Plus className="h-4 w-4 mr-2" />
            Add Project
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

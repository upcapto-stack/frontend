'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Buttonvariant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Buttonvariant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Buttonvariant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleViewAnalysis = () => {
    console.log('View Analysis clicked');
    // TODO: Implement View Analysis functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Buttonvariant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={handleViewAnalysis}>
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleViewSources = () => {
    console.log('View Sources clicked');
    // TODO: Implement View Sources functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Buttonvariant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300" onClick={handleViewSources}>
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleViewProgress = () => {
    console.log('View Progress clicked');
    // TODO: Implement View Progress functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Buttonvariant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300" onClick={handleViewProgress}>
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Buttonvariant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Buttonvariant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Buttonvariant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`} onClick={handleEyeclassNameh3w3}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Buttonvariant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`} onClick={handleEditclassNameh3w3}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Buttonvariant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`} onClick={handleEyeclassNameh3w3}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Buttonvariant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`} onClick={handleEditclassNameh3w3}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Trash2 className="h-3 w-3" />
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

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserPlus,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  Globe,
  Mail,
  Share2,
  Target
} from 'lucide-react'

export default function NewCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const newCustomerStats = {
    newThisWeek: 12,
    newThisMonth: 45,
    newThisYear: 180,
    conversionRate: 78,
    sourceWebsite: 60,
    sourceReferral: 25,
    sourceSocial: 10,
    sourceEmail: 5,
    onboardingComplete: 85,
    firstPurchase: 65,
    retention: 80
  }

  const newCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', source: 'Website', date: '2024-01-15', status: 'New' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', source: 'Referral', date: '2024-01-14', status: 'New' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', source: 'Social', date: '2024-01-13', status: 'New' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', source: 'Website', date: '2024-01-12', status: 'New' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', source: 'Email', date: '2024-01-11', status: 'New' }
  ]

  const onboardingSteps = [
    { step: 'Step 1', description: 'Welcome Email', status: 'Complete', completion: 100 },
    { step: 'Step 2', description: 'Profile Setup', status: 'Complete', completion: 95 },
    { step: 'Step 3', description: 'First Purchase', status: 'Pending', completion: 65 },
    { step: 'Step 4', description: 'Feedback', status: 'Not Started', completion: 0 }
  ]

  
  const handleTrash2classNameh3w3 = () => {
    console.log('<Trash2 className="h-3 w-3" /> clicked');
    // TODO: Implement <Trash2 className="h-3 w-3" /> functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 New Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                New customer onboarding and conversion tracking
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* New Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>New This Week</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{newCustomerStats.newThisWeek} Customers</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>New This Month</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{newCustomerStats.newThisMonth} Customers</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New This Year</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{newCustomerStats.newThisYear} Customers</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Conversion Rate</h3>
                  <Target className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{newCustomerStats.conversionRate}%</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Analysis
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Source Analysis</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>Website: {newCustomerStats.sourceWebsite}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Sources
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Onboarding</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{newCustomerStats.onboardingComplete}% Complete</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Progress
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>First Purchase</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{newCustomerStats.firstPurchase}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Retention</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{newCustomerStats.retention}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Customer List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>New Customer List</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Recently registered customers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newCustomers.map((customer) => (
                  <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {customer.email} • {customer.source}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          Registered: {customer.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {customer.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Onboarding Workflow */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Onboarding Workflow</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Customer onboarding progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'Complete' ? 'bg-green-500' :
                        step.status === 'Pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}>
                        {step.status === 'Complete' ? <CheckCircle className="h-4 w-4 text-white" /> :
                         step.status === 'Pending' ? <Clock className="h-4 w-4 text-white" /> :
                         <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{step.step}</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{step.description}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              step.status === 'Complete' ? 'bg-green-500' :
                              step.status === 'Pending' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${step.completion}%` }}
                          ></div>
                        </div>
                        <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{step.completion}% Complete</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={step.status === 'Complete' ? 'default' : step.status === 'Pending' ? 'secondary' : 'outline'}>
                        {step.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Buttonvariant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`} onClick={handleTrash2classNameh3w3}>
                          <Trash2 className="h-3 w-3" />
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
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  UserCheck,
  UserPlus,
  Award,
  TrendingUp,
  DollarSign,
  Star,
  ArrowLeft,
  RefreshCw,
  Plus,
  BarChart3,
  Settings,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Tag
} from 'lucide-react'

export default function CustomerManagementDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [lastRefresh, setLastRefresh] = useState('')

  useEffect(() => {
    setMounted(true)
    setLastRefresh(new Date().toLocaleTimeString())
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleRefresh = () => {
    setLastRefresh(new Date().toLocaleTimeString())
  }

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  // Mock data
  const customerStats = {
    totalCustomers: 1250,
    activeCustomers: 1180,
    newCustomers: 45,
    vipCustomers: 25,
    customerGrowth: 12.5,
    customerValue: 2500000,
    retentionRate: 85,
    satisfaction: 4.8
  }

  const recentCustomers = [
    { name: 'Raj Kumar', type: 'New Customer', time: '2 hours ago', status: 'new' },
    { name: 'Priya Sharma', type: 'VIP Customer', time: '4 hours ago', status: 'vip' },
    { name: 'Amit Singh', type: 'Active Customer', time: '6 hours ago', status: 'active' },
    { name: 'Sarah Johnson', type: 'New Customer', time: '8 hours ago', status: 'new' },
    { name: 'Mike Wilson', type: 'Active Customer', time: '12 hours ago', status: 'active' }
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
                👥 Customer Management Dashboard
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Last updated: {mounted ? lastRefresh : 'Loading...'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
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
        {/* Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Customers</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{customerStats.totalCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={() => handleModuleClick('/crm/customers/all')}>
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Active Customers</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{customerStats.activeCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={() => handleModuleClick('/crm/customers/active')}>
                  View Active
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New Customers</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{customerStats.newCustomers}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={() => handleModuleClick('/crm/customers/new')}>
                  View New
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>VIP Customers</h3>
                  <Award className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{customerStats.vipCustomers}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={() => handleModuleClick('/crm/customers/vip')}>
                  View VIP
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Customer Growth</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>+{customerStats.customerGrowth}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Chart
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Customer Value</h3>
                  <DollarSign className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>₹{customerStats.customerValue.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Retention Rate</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{customerStats.retentionRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Satisfaction</h3>
                  <Star className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{customerStats.satisfaction}/5 Stars</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Reviews
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => handleModuleClick('/crm/customers/add')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Customer
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/segments')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Segments
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/vip')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Award className="h-4 w-4 mr-2" />
                VIP
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/settings')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Customers */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Customers</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Latest customer activities
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCustomers.map((customer, index) => (
                <div key={index} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      customer.status === 'vip' ? 'bg-yellow-500' :
                      customer.status === 'active' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}>
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>👤 {customer.name}</h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{customer.type} ({customer.time})</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={customer.status === 'vip' ? 'default' : customer.status === 'active' ? 'secondary' : 'outline'}>
                      {customer.status.toUpperCase()}
                    </Badge>
                    <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                      <Eye className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button
                onClick={() => handleModuleClick('/crm/customers/all')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                VIEW ALL CUSTOMERS
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
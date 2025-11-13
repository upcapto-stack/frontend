'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BarChart3,
  TrendingUp,
  Users,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  Smartphone,
  Monitor,
  Globe,
  User,
  Check} from 'lucide-react'

export default function LoginAnalyticsPage() {
  const [timeRange, setTimeRange] = useState('Today')

  const timeRanges = ['Today', 'Last 7 days', 'Last 30 days', 'Last 90 days']

  const [loginStats] = useState({
    totalLogins: 1250,
    successfulLogins: 1200,
    failedLogins: 50,
    activeUsers: 45
  })

  const [recentAttempts] = useState([
    {
      time: '10:30 AM',
      user: 'John Doe',
      ip: '192.168.1.100',
      status: 'Success',
      device: 'Chrome/Windows'
    },
    {
      time: '10:25 AM',
      user: 'Jane Smith',
      ip: '192.168.1.101',
      status: 'Success',
      device: 'Safari/Mac'
    },
    {
      time: '10:20 AM',
      user: 'Bob Wilson',
      ip: '192.168.1.102',
      status: 'Failed',
      device: 'Mobile App'
    },
    {
      time: '10:15 AM',
      user: 'Alice M.',
      ip: '192.168.1.103',
      status: 'Success',
      device: 'Firefox/Windows'
    },
    {
      time: '10:10 AM',
      user: 'Mike R.',
      ip: '192.168.1.104',
      status: 'Success',
      device: 'Chrome/Android'
    }
  ])

  const [securityAlerts] = useState([
    {
      type: 'warning',
      message: 'Multiple failed login attempts from 192.168.1.105',
      time: '10:35 AM'
    },
    {
      type: 'info',
      message: 'Unusual login pattern detected for user: Alice M.',
      time: '10:20 AM'
    },
    {
      type: 'success',
      message: '2FA enabled for user: Mike R.',
      time: '10:15 AM'
    },
    {
      type: 'info',
      message: 'New device login for user: John Doe',
      time: '10:10 AM'
    }
  ])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Success':
        return <Badge className="bg-green-100 text-green-800">✅ Success</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800">❌ Failed</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'info':
        return <Shield className="h-4 w-4 text-blue-500" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-500" />
    }
  }

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning':
        return 'bg-yellow-50 border-yellow-200'
      case 'success':
        return 'bg-green-50 border-green-200'
      case 'info':
        return 'bg-blue-50 border-blue-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 LOGIN ANALYTICS DASHBOARD</h1>
          <p className="text-gray-600">Monitor login patterns and security metrics</p>
        </div>

        {/* Time Range Selector */}
        <div className="mb-6">
          <div className="flex space-x-2">
            {timeRanges.map(range => (
              <Button
                key={range}
                onClick={() => setTimeRange(range)}
                variant={timeRange === range ? 'default' : 'outline'}
                className={timeRange === range ? 'bg-blue-600 text-white' : 'border-gray-300'}
              >
                {range}
              </Button>
            ))}
          </div>
        </div>

        {/* Login Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Logins</p>
                  <p className="text-2xl font-bold text-gray-900">{loginStats.totalLogins.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">Today</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Successful</p>
                  <p className="text-2xl font-bold text-green-600">{loginStats.successfulLogins.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">96% success rate</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Failed Logins</p>
                  <p className="text-2xl font-bold text-red-600">{loginStats.failedLogins}</p>
                  <p className="text-xs text-gray-500">4% failure rate</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Users</p>
                  <p className="text-2xl font-bold text-blue-600">{loginStats.activeUsers}</p>
                  <p className="text-xs text-gray-500">Currently online</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Login Trends Chart */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                LOGIN TRENDS CHART
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">📈</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">LOGIN ACTIVITY OVER TIME</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>00:00</span>
                    <span>06:00</span>
                    <span>12:00</span>
                    <span>18:00</span>
                    <span>24:00</span>
                  </div>
                  <div className="h-32 bg-white rounded border-2 border-gray-200 flex items-end justify-center">
                    <div className="text-xs text-gray-500">Chart visualization would be here</div>
                  </div>
                  <div className="flex justify-center space-x-4 text-xs">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded mr-1"></div>
                      <span>Successful Logins</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded mr-1"></div>
                      <span>Failed Logins</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Login Attempts */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                RECENT LOGIN ATTEMPTS
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentAttempts.map((attempt, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{attempt.user}</p>
                        <p className="text-xs text-gray-500">{attempt.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="mb-1">{getStatusBadge(attempt.status)}</div>
                      <p className="text-xs text-gray-500">{attempt.ip}</p>
                      <p className="text-xs text-gray-500">{attempt.device}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Security Alerts */}
        <Card className="shadow-lg mt-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              SECURITY ALERTS
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {securityAlerts.map((alert, index) => (
                <div key={index} className={`border rounded-lg p-4 ${getAlertColor(alert.type)}`}>
                  <div className="flex items-start space-x-3">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Device Statistics */}
        <Card className="shadow-lg mt-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Monitor className="h-5 w-5 mr-2" />
              DEVICE STATISTICS
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Monitor className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Desktop</h3>
                <p className="text-2xl font-bold text-blue-600">65%</p>
                <p className="text-sm text-gray-500">Chrome, Firefox, Safari</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Smartphone className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Mobile</h3>
                <p className="text-2xl font-bold text-green-600">30%</p>
                <p className="text-sm text-gray-500">iOS, Android Apps</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Globe className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Other</h3>
                <p className="text-2xl font-bold text-purple-600">5%</p>
                <p className="text-sm text-gray-500">Tablets, POS Systems</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

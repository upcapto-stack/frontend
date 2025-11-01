'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Search,
  Filter,
  Download,
  Mail,
  FileText,
  Calendar,
  User,
  Activity,
  Shield,
  Clock,
  MapPin,
  Smartphone,
  Users,
  X} from 'lucide-react'

export default function UserActivityLogPage() {
  const [selectedUser, setSelectedUser] = useState('All Users')
  const [dateRange, setDateRange] = useState('Last 7 days')
  const [activityType, setActivityType] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const users = ['All Users', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.']
  const dateRanges = ['Last 7 days', 'Last 30 days', 'Last 90 days', 'Custom Range']
  const activityTypes = ['All', 'Login', 'Logout', 'Password Change', 'Profile Update', 'System Access', 'Data Export']

  const [activityLog] = useState([
    {
      id: 1,
      time: 'Today, 10:30 AM',
      user: 'John Doe',
      role: 'Admin',
      action: 'Changed password',
      icon: Shield,
      ip: '192.168.1.100',
      device: 'Chrome on Windows',
      location: 'Mumbai, India'
    },
    {
      id: 2,
      time: 'Today, 09:15 AM',
      user: 'Jane Smith',
      role: 'HR',
      action: 'Created new employee: Bob Wilson',
      icon: User,
      ip: '192.168.1.101',
      device: 'Safari on Mac',
      location: 'Delhi, India'
    },
    {
      id: 3,
      time: 'Today, 08:45 AM',
      user: 'Alice M.',
      role: 'Manager',
      action: 'Clocked in at Store C',
      icon: Clock,
      ip: '192.168.1.102',
      device: 'Mobile App',
      location: 'Bangalore, India'
    },
    {
      id: 4,
      time: 'Yesterday, 18:30 PM',
      user: 'Mike R.',
      role: 'Employee',
      action: 'Processed sale: ₹2,500',
      icon: Activity,
      ip: '192.168.1.103',
      device: 'POS Terminal',
      location: 'Chennai, India'
    },
    {
      id: 5,
      time: 'Yesterday, 16:20 PM',
      user: 'John Doe',
      role: 'Admin',
      action: 'Enabled 2FA for user: Alice M.',
      icon: Shield,
      ip: '192.168.1.100',
      device: 'Chrome on Windows',
      location: 'Mumbai, India'
    },
    {
      id: 6,
      time: 'Yesterday, 14:15 PM',
      user: 'Bob Wilson',
      role: 'Employee',
      action: 'Updated profile information',
      icon: User,
      ip: '192.168.1.104',
      device: 'Firefox on Windows',
      location: 'Pune, India'
    },
    {
      id: 7,
      time: 'Yesterday, 12:30 PM',
      user: 'Jane Smith',
      role: 'HR',
      action: 'Exported employee data',
      icon: Download,
      ip: '192.168.1.101',
      device: 'Safari on Mac',
      location: 'Delhi, India'
    },
    {
      id: 8,
      time: 'Yesterday, 10:45 AM',
      user: 'Alice M.',
      role: 'Manager',
      action: 'Generated sales report',
      icon: FileText,
      ip: '192.168.1.102',
      device: 'Mobile App',
      location: 'Bangalore, India'
    }
  ])

  const getActivityIcon = (action: string) => {
    if (action.includes('password') || action.includes('2FA')) return Shield
    if (action.includes('employee') || action.includes('profile')) return User
    if (action.includes('clocked') || action.includes('time')) return Clock
    if (action.includes('sale') || action.includes('processed')) return Activity
    if (action.includes('export') || action.includes('report')) return Download
    return Activity
  }

  const getActivityColor = (action: string) => {
    if (action.includes('password') || action.includes('2FA')) return 'text-red-600'
    if (action.includes('employee') || action.includes('profile')) return 'text-blue-600'
    if (action.includes('clocked') || action.includes('time')) return 'text-green-600'
    if (action.includes('sale') || action.includes('processed')) return 'text-purple-600'
    if (action.includes('export') || action.includes('report')) return 'text-orange-600'
    return 'text-gray-600'
  }

  const filteredActivities = activityLog.filter(activity => {
    const matchesUser = selectedUser === 'All Users' || activity.user === selectedUser
    const matchesActivity = activityType === 'All' || activity.action.toLowerCase().includes(activityType.toLowerCase())
    const matchesSearch = activity.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        activity.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        activity.ip.includes(searchTerm)
    return matchesUser && matchesActivity && matchesSearch
  })

  const handleExport = (format: string) => {
    alert(`Exporting activity log to ${format}...`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 USER ACTIVITY LOG</h1>
          <p className="text-gray-600">Monitor user activities and system access logs</p>
        </div>

        {/* Filter Controls */}
        <Card className="shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              FILTER CONTROLS
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">User:</Label>
                <select
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                >
                  {users.map(user => (
                    <option key={user} value={user}>{user}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Date Range:</Label>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                >
                  {dateRanges.map(range => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Activity:</Label>
                <select
                  value={activityType}
                  onChange={(e) => setActivityType(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                >
                  {activityTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Search:</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search activities..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-2 border-gray-300 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Search,
  Filter,
  Download,
  Mail,
  FileText,
  Calendar,
  User,
  Activity,
  Shield,
  Clock,
  MapPin,
  Smartphone,
  Users,
  X} from 'lucide-react'

export default function UserActivityLogPage() {
  const [selectedUser, setSelectedUser] = useState('All Users')
  const [dateRange, setDateRange] = useState('Last 7 days')
  const [activityType, setActivityType] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const users = ['All Users', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.']
  const dateRanges = ['Last 7 days', 'Last 30 days', 'Last 90 days', 'Custom Range']
  const activityTypes = ['All', 'Login', 'Logout', 'Password Change', 'Profile Update', 'System Access', 'Data Export']

  const [activityLog] = useState([
    {
      id: 1,
      time: 'Today, 10:30 AM',
      user: 'John Doe',
      role: 'Admin',
      action: 'Changed password',
      icon: Shield,
      ip: '192.168.1.100',
      device: 'Chrome on Windows',
      location: 'Mumbai, India'
    },
    {
      id: 2,
      time: 'Today, 09:15 AM',
      user: 'Jane Smith',
      role: 'HR',
      action: 'Created new employee: Bob Wilson',
      icon: User,
      ip: '192.168.1.101',
      device: 'Safari on Mac',
      location: 'Delhi, India'
    },
    {
      id: 3,
      time: 'Today, 08:45 AM',
      user: 'Alice M.',
      role: 'Manager',
      action: 'Clocked in at Store C',
      icon: Clock,
      ip: '192.168.1.102',
      device: 'Mobile App',
      location: 'Bangalore, India'
    },
    {
      id: 4,
      time: 'Yesterday, 18:30 PM',
      user: 'Mike R.',
      role: 'Employee',
      action: 'Processed sale: ₹2,500',
      icon: Activity,
      ip: '192.168.1.103',
      device: 'POS Terminal',
      location: 'Chennai, India'
    },
    {
      id: 5,
      time: 'Yesterday, 16:20 PM',
      user: 'John Doe',
      role: 'Admin',
      action: 'Enabled 2FA for user: Alice M.',
      icon: Shield,
      ip: '192.168.1.100',
      device: 'Chrome on Windows',
      location: 'Mumbai, India'
    },
    {
      id: 6,
      time: 'Yesterday, 14:15 PM',
      user: 'Bob Wilson',
      role: 'Employee',
      action: 'Updated profile information',
      icon: User,
      ip: '192.168.1.104',
      device: 'Firefox on Windows',
      location: 'Pune, India'
    },
    {
      id: 7,
      time: 'Yesterday, 12:30 PM',
      user: 'Jane Smith',
      role: 'HR',
      action: 'Exported employee data',
      icon: Download,
      ip: '192.168.1.101',
      device: 'Safari on Mac',
      location: 'Delhi, India'
    },
    {
      id: 8,
      time: 'Yesterday, 10:45 AM',
      user: 'Alice M.',
      role: 'Manager',
      action: 'Generated sales report',
      icon: FileText,
      ip: '192.168.1.102',
      device: 'Mobile App',
      location: 'Bangalore, India'
    }
  ])

  const getActivityIcon = (action: string) => {
    if (action.includes('password') || action.includes('2FA')) return Shield
    if (action.includes('employee') || action.includes('profile')) return User
    if (action.includes('clocked') || action.includes('time')) return Clock
    if (action.includes('sale') || action.includes('processed')) return Activity
    if (action.includes('export') || action.includes('report')) return Download
    return Activity
  }

  const getActivityColor = (action: string) => {
    if (action.includes('password') || action.includes('2FA')) return 'text-red-600'
    if (action.includes('employee') || action.includes('profile')) return 'text-blue-600'
    if (action.includes('clocked') || action.includes('time')) return 'text-green-600'
    if (action.includes('sale') || action.includes('processed')) return 'text-purple-600'
    if (action.includes('export') || action.includes('report')) return 'text-orange-600'
    return 'text-gray-600'
  }

  const filteredActivities = activityLog.filter(activity => {
    const matchesUser = selectedUser === 'All Users' || activity.user === selectedUser
    const matchesActivity = activityType === 'All' || activity.action.toLowerCase().includes(activityType.toLowerCase())
    const matchesSearch = activity.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        activity.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        activity.ip.includes(searchTerm)
    return matchesUser && matchesActivity && matchesSearch
  })

  const handleExport = (format: string) => {
    alert(`Exporting activity log to ${format}...`)
  }

  
  const handleFilterclassNameh4w4mr2ApplyFilters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
                Apply Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
                Apply Filters functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 USER ACTIVITY LOG</h1>
          <p className="text-gray-600">Monitor user activities and system access logs</p>
        </div>

        {/* Filter Controls */}
        <Card className="shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              FILTER CONTROLS
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">User:</Label>
                <select
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                >
                  {users.map(user => (
                    <option key={user} value={user}>{user}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Date Range:</Label>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                >
                  {dateRanges.map(range => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Activity:</Label>
                <select
                  value={activityType}
                  onChange={(e) => setActivityType(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                >
                  {activityTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Search:</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search activities..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-2 border-gray-300 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4">
              <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleFilterclassNameh4w4mr2ApplyFilters}>
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Activity Timeline */}
        <Card className="shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2" />
              ACTIVITY TIMELINE
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {filteredActivities.map((activity) => {
                const ActivityIcon = getActivityIcon(activity.action)
                const iconColor = getActivityColor(activity.action)
                
                return (
                  <div key={activity.id} className="border-l-4 border-blue-200 pl-6 py-4 bg-gray-50 rounded-r-lg">
                    <div className="flex items-start space-x-4">
                      <div className={`w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm ${iconColor}`}>
                        <ActivityIcon className="h-5 w-5" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-medium text-gray-900">{activity.time}</span>
                          <Badge className="bg-blue-100 text-blue-800 text-xs">
                            {activity.role}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-2 mb-2">
                          <User className="h-4 w-4 text-gray-500" />
                          <span className="text-sm font-semibold text-gray-800">{activity.user}</span>
                        </div>
                        
                        <p className="text-sm text-gray-700 mb-3">{activity.action}</p>
                        
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            <span>IP: {activity.ip}</span>
                          </div>
                          <div className="flex items-center">
                            <Smartphone className="h-3 w-3 mr-1" />
                            <span>{activity.device}</span>
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            <span>{activity.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Export Options */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>EXPORT OPTIONS</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-wrap items-center gap-4">
              <Button
                onClick={() => handleExport('Excel')}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Download className="h-4 w-4 mr-2" />
                📊 Export to Excel
              </Button>
              
              <Button
                onClick={() => handleExport('PDF')}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <FileText className="h-4 w-4 mr-2" />
                📄 Export to PDF
              </Button>
              
              <Button
                onClick={() => handleExport('Email')}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                <Mail className="h-4 w-4 mr-2" />
                📧 Email Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

            </div>
          </CardContent>
        </Card>

        {/* Activity Timeline */}
        <Card className="shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2" />
              ACTIVITY TIMELINE
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {filteredActivities.map((activity) => {
                const ActivityIcon = getActivityIcon(activity.action)
                const iconColor = getActivityColor(activity.action)
                
                return (
                  <div key={activity.id} className="border-l-4 border-blue-200 pl-6 py-4 bg-gray-50 rounded-r-lg">
                    <div className="flex items-start space-x-4">
                      <div className={`w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm ${iconColor}`}>
                        <ActivityIcon className="h-5 w-5" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-medium text-gray-900">{activity.time}</span>
                          <Badge className="bg-blue-100 text-blue-800 text-xs">
                            {activity.role}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-2 mb-2">
                          <User className="h-4 w-4 text-gray-500" />
                          <span className="text-sm font-semibold text-gray-800">{activity.user}</span>
                        </div>
                        
                        <p className="text-sm text-gray-700 mb-3">{activity.action}</p>
                        
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            <span>IP: {activity.ip}</span>
                          </div>
                          <div className="flex items-center">
                            <Smartphone className="h-3 w-3 mr-1" />
                            <span>{activity.device}</span>
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            <span>{activity.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Export Options */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>EXPORT OPTIONS</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-wrap items-center gap-4">
              <Button
                onClick={() => handleExport('Excel')}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Download className="h-4 w-4 mr-2" />
                📊 Export to Excel
              </Button>
              
              <Button
                onClick={() => handleExport('PDF')}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <FileText className="h-4 w-4 mr-2" />
                📄 Export to PDF
              </Button>
              
              <Button
                onClick={() => handleExport('Email')}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                <Mail className="h-4 w-4 mr-2" />
                📧 Email Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

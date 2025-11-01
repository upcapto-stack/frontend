'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
  const handleViewAll = () => {
    console.log('View All clicked');
    // TODO: Implement View All functionality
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Buttonvariant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={handleViewAll}>
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
  const handleViewInternal = () => {
    console.log('View Internal clicked');
    // TODO: Implement View Internal functionality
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Buttonvariant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={handleViewInternal}>
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
  const handleViewClient = () => {
    console.log('View Client clicked');
    // TODO: Implement View Client functionality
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Buttonvariant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={handleViewClient}>
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
  const handleViewTeam = () => {
    console.log('View Team clicked');
    // TODO: Implement View Team functionality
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Buttonvariant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={handleViewTeam}>
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Buttonvariant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Buttonvariant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Buttonvariant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Buttonvariant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
  const handleFilterclassNameh4w4mr2ApplyFilters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
                Apply Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
                Apply Filters functionality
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleFilterclassNameh4w4mr2ApplyFilters}>
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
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

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Buttonvariant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`} onClick={handleEyeclassNameh3w3}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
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
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Buttonvariant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`} onClick={handleEditclassNameh3w3}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
  const handleMailclassNameh4w4mr2SendInvite = () => {
    console.log('<Mail className="h-4 w-4 mr-2" />
                Send Invite clicked');
    // TODO: Implement <Mail className="h-4 w-4 mr-2" />
                Send Invite functionality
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Buttonvariant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`} onClick={handleMailclassNameh4w4mr2SendInvite}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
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
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
  const handlePhoneclassNameh4w4mr2SendSMS = () => {
    console.log('<Phone className="h-4 w-4 mr-2" />
                Send SMS clicked');
    // TODO: Implement <Phone className="h-4 w-4 mr-2" />
                Send SMS functionality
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Buttonvariant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`} onClick={handlePhoneclassNameh4w4mr2SendSMS}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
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
import { Input } from '@/components/ui/input'
import { 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings
} from 'lucide-react'

export default function Meetings() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock meeting data
  const meetingStats = {
    totalMeetings: 80,
    internalMeetings: 30,
    clientMeetings: 40,
    teamMeetings: 10,
    meetingDuration: 45,
    attendanceRate: 85,
    productivity: 4.2,
    followUpRate: 90
  }

  const meetings = [
    { id: 'MEET-001', title: 'Sales Review', participants: 5, date: '2024-01-15', time: '10:00 AM', duration: '60 min', status: 'Scheduled' },
    { id: 'MEET-002', title: 'Client Demo', participants: 3, date: '2024-01-15', time: '2:00 PM', duration: '90 min', status: 'Scheduled' },
    { id: 'MEET-003', title: 'Team Standup', participants: 8, date: '2024-01-16', time: '9:00 AM', duration: '30 min', status: 'Completed' },
    { id: 'MEET-004', title: 'Project Review', participants: 6, date: '2024-01-16', time: '3:00 PM', duration: '45 min', status: 'Scheduled' },
    { id: 'MEET-005', title: 'Strategy Session', participants: 4, date: '2024-01-17', time: '11:00 AM', duration: '120 min', status: 'Scheduled' }
  ]

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || meeting.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  
  const handleBarChart3classNameh4w4mr2Analytics = () => {
    console.log('<BarChart3 className="h-4 w-4 mr-2" />
                Analytics clicked');
    // TODO: Implement <BarChart3 className="h-4 w-4 mr-2" />
                Analytics functionality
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
                👥 Meetings
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Comprehensive meeting management and tracking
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
        {/* Meeting Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{meetingStats.totalMeetings}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Internal Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{meetingStats.internalMeetings}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Internal
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Client Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{meetingStats.clientMeetings}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Client
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Team Meetings</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{meetingStats.teamMeetings}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Team
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Meeting Duration</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{meetingStats.meetingDuration} minutes</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Attendance Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>{meetingStats.attendanceRate}%</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Productivity</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{meetingStats.productivity}/5 Stars</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Follow-up Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{meetingStats.followUpRate}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="postponed">Postponed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Types</option>
                <option value="internal">Internal</option>
                <option value="client">Client</option>
                <option value="team">Team</option>
                <option value="project">Project</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meeting List */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting List</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredMeetings.length} meetings found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Meeting</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Title</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Participants</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Time</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Duration</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</th>
                    <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.id}</span>
                        </div>
                      </td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{meeting.title}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.participants} People</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.date}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.time}</td>
                      <td className={`py-3 px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{meeting.duration}</td>
                      <td className="py-3 px-4">
                        <Badge variant={meeting.status === 'Completed' ? 'default' : meeting.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {meeting.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                            <Edit className="h-3 w-3" />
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

        {/* Meeting Actions */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Meeting Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => router.push('/crm/meetings/schedule')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invite
              </Button>
              <Button variant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <Phone className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Buttonvariant="outline" className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`} onClick={handleBarChart3classNameh4w4mr2Analytics}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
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
      </div>
    </div>
  )
}

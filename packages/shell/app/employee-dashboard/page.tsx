'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Calendar, 
  FileText, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  Eye,
  Settings,
  Bell,
  Menu,
  X,
  Home,
  Plus,
  Edit,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Activity,
  Award,
  Briefcase,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Receipt,
  Target,
  TrendingUp,
  Users,
  Building2
} from 'lucide-react'

export default function EmployeeSelfServiceDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for employee self-service
  const employeeStats = {
    totalLeaves: 20,
    usedLeaves: 8,
    remainingLeaves: 12,
    pendingRequests: 3,
    completedTasks: 15,
    upcomingMeetings: 4,
    performanceScore: 4.2,
    yearsOfService: 2.5
  }

  const personalInfo = {
    name: 'John Smith',
    employeeId: 'EMP001',
    department: 'Sales',
    position: 'Sales Executive',
    manager: 'Sarah Johnson',
    email: 'john.smith@company.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, City, State 12345',
    joinDate: '2022-01-15',
    salary: 65000
  }

  const pendingRequests = [
    { id: 1, type: 'Leave Request', details: 'Vacation - 5 days', status: 'pending', date: '2024-01-15' },
    { id: 2, type: 'Expense Claim', details: 'Travel Expenses - $500', status: 'pending', date: '2024-01-14' },
    { id: 3, type: 'Training Request', details: 'Sales Training Course', status: 'pending', date: '2024-01-13' }
  ]

  const recentActivities = [
    { id: 1, activity: 'Leave Approved', details: 'Sick Leave - 2 days', type: 'leave', date: '2024-01-15' },
    { id: 2, activity: 'Expense Processed', details: 'Office Supplies - $50', type: 'expense', date: '2024-01-14' },
    { id: 3, activity: 'Performance Review', details: 'Q4 2023 Review Completed', type: 'performance', date: '2024-01-13' },
    { id: 4, activity: 'Training Completed', details: 'Customer Service Training', type: 'training', date: '2024-01-12' }
  ]

  const upcomingEvents = [
    { id: 1, event: 'Team Meeting', date: '2024-01-20', time: '10:00 AM', type: 'meeting' },
    { id: 2, event: 'Performance Review', date: '2024-01-25', time: '2:00 PM', type: 'review' },
    { id: 3, event: 'Training Session', date: '2024-01-30', time: '9:00 AM', type: 'training' },
    { id: 4, event: 'Company Event', date: '2024-02-05', time: '6:00 PM', type: 'event' }
  ]

  const handleBell = () => {
    console.log('Notifications clicked')
  }

  const handleEye = () => {
    console.log('View details clicked')
  }

  const handleEdit = () => {
    console.log('Edit clicked')
  }

  const handleSettings = () => {
    console.log('Settings clicked')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="mr-2 lg:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">Employee Self-Service</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBell} className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {employeeStats.pendingRequests}
                </span>
              </Button>
              <div className="h-8 w-8 bg-gradient-to-r from-slate-500 to-slate-600 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'block' : 'hidden'} lg:block lg:w-64 bg-white shadow-sm`}>
          <nav className="p-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('overview')}>
              <Home className="h-4 w-4 mr-2" />
              Overview
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('profile')}>
              <User className="h-4 w-4 mr-2" />
              Profile
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('leaves')}>
              <Calendar className="h-4 w-4 mr-2" />
              Leaves
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('expenses')}>
              <DollarSign className="h-4 w-4 mr-2" />
              Expenses
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('payroll')}>
              <CreditCard className="h-4 w-4 mr-2" />
              Payroll
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('performance')}>
              <Target className="h-4 w-4 mr-2" />
              Performance
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('documents')}>
              <FileText className="h-4 w-4 mr-2" />
              Documents
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('settings')}>
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-8">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="leaves">Leaves</TabsTrigger>
              <TabsTrigger value="expenses">Expenses</TabsTrigger>
              <TabsTrigger value="payroll">Payroll</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Welcome Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Welcome back, {personalInfo.name}!</CardTitle>
                  <CardDescription>Here's your personal dashboard overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <User className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{personalInfo.position}</h3>
                      <p className="text-gray-600">{personalInfo.department} • {personalInfo.employeeId}</p>
                      <p className="text-sm text-gray-500">Manager: {personalInfo.manager}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Remaining Leaves</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{employeeStats.remainingLeaves}</div>
                    <p className="text-xs text-muted-foreground">
                      out of {employeeStats.totalLeaves} total
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Performance Score</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{employeeStats.performanceScore}/5</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+0.2</span> from last review
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Years of Service</CardTitle>
                    <Award className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{employeeStats.yearsOfService}</div>
                    <p className="text-xs text-muted-foreground">
                      since {personalInfo.joinDate}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Upcoming Meetings</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{employeeStats.upcomingMeetings}</div>
                    <p className="text-xs text-muted-foreground">
                      this week
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common self-service tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Plus className="h-6 w-6 mb-2" />
                      <span className="text-sm">Request Leave</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Receipt className="h-6 w-6 mb-2" />
                      <span className="text-sm">Submit Expense</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <FileText className="h-6 w-6 mb-2" />
                      <span className="text-sm">View Payslip</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Edit className="h-6 w-6 mb-2" />
                      <span className="text-sm">Update Profile</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Pending Requests */}
              <Card>
                <CardHeader>
                  <CardTitle>Pending Requests</CardTitle>
                  <CardDescription>Your pending requests and approvals</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingRequests.map((request) => (
                      <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <FileText className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{request.type}</p>
                            <p className="text-sm text-gray-600">{request.details}</p>
                            <p className="text-xs text-gray-500">Submitted: {request.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary">
                            {request.status}
                          </Badge>
                          <Button size="sm" onClick={handleEye}>
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardDescription>Your recent activities and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${activity.type === 'leave' ? 'bg-green-100' : activity.type === 'expense' ? 'bg-blue-100' : activity.type === 'performance' ? 'bg-purple-100' : 'bg-orange-100'}`}>
                            {activity.type === 'leave' ? (
                              <Calendar className="h-4 w-4 text-green-600" />
                            ) : activity.type === 'expense' ? (
                              <DollarSign className="h-4 w-4 text-blue-600" />
                            ) : activity.type === 'performance' ? (
                              <Target className="h-4 w-4 text-purple-600" />
                            ) : (
                              <Award className="h-4 w-4 text-orange-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{activity.activity}</p>
                            <p className="text-sm text-gray-600">{activity.details}</p>
                            <p className="text-xs text-gray-500">{activity.date}</p>
                          </div>
                        </div>
                        <Badge variant="outline">
                          {activity.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Events */}
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Events</CardTitle>
                  <CardDescription>Your upcoming meetings and events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${event.type === 'meeting' ? 'bg-blue-100' : event.type === 'review' ? 'bg-purple-100' : event.type === 'training' ? 'bg-green-100' : 'bg-orange-100'}`}>
                            {event.type === 'meeting' ? (
                              <Users className="h-4 w-4 text-blue-600" />
                            ) : event.type === 'review' ? (
                              <Target className="h-4 w-4 text-purple-600" />
                            ) : event.type === 'training' ? (
                              <Award className="h-4 w-4 text-green-600" />
                            ) : (
                              <Calendar className="h-4 w-4 text-orange-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{event.event}</p>
                            <p className="text-sm text-gray-600">{event.date} at {event.time}</p>
                          </div>
                        </div>
                        <Badge variant="outline">
                          {event.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Your personal and contact details</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Full Name</label>
                        <p className="text-lg">{personalInfo.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Employee ID</label>
                        <p className="text-lg">{personalInfo.employeeId}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Department</label>
                        <p className="text-lg">{personalInfo.department}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Position</label>
                        <p className="text-lg">{personalInfo.position}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <p className="text-lg">{personalInfo.email}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Phone</label>
                        <p className="text-lg">{personalInfo.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Address</label>
                        <p className="text-lg">{personalInfo.address}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Join Date</label>
                        <p className="text-lg">{personalInfo.joinDate}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button onClick={handleEdit}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Other tabs would contain similar structured content */}
            <TabsContent value="leaves" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Leave Management</CardTitle>
                  <CardDescription>Request and track your leaves</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Leave management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="expenses" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Expense Management</CardTitle>
                  <CardDescription>Submit and track your expenses</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Expense management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payroll" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payroll Information</CardTitle>
                  <CardDescription>View your salary and payslips</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Payroll interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Tracking</CardTitle>
                  <CardDescription>View your performance metrics and goals</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Performance tracking interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Document Center</CardTitle>
                  <CardDescription>Access your documents and certificates</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Document center interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>Manage your account preferences</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Account settings interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
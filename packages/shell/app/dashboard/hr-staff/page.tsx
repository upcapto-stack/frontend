'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Users, 
  TrendingUp, 
  Calendar, 
  FileText, 
  CheckCircle, 
  Eye,
  Settings,
  Bell,
  Menu,
  X,
  Home,
  UserPlus,
  Clock,
  BarChart3,
  Target,
  Award,
  AlertCircle,
  Plus,
  Edit,
  Search,
  Filter,
  Download,
  Upload,
  Activity,
  DollarSign,
  Briefcase,
  GraduationCap,
  UserCheck,
  Mail
} from 'lucide-react'

export default function HRStaffDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for HR staff metrics
  const hrStats = {
    assignedEmployees: 45,
    pendingTasks: 8,
    completedTasks: 32,
    upcomingInterviews: 5,
    newHires: 3,
    employeeSatisfaction: 4.1,
    taskCompletionRate: 80,
    avgResponseTime: 1.5
  }

  const pendingTasks = [
    { id: 1, task: 'Process Leave Request', employee: 'John Smith', priority: 'high', dueDate: '2024-01-20' },
    { id: 2, task: 'Update Employee Record', employee: 'Sarah Johnson', priority: 'medium', dueDate: '2024-01-18' },
    { id: 3, task: 'Schedule Interview', employee: 'Mike Wilson', priority: 'high', dueDate: '2024-01-17' },
    { id: 4, task: 'Prepare Onboarding Docs', employee: 'Lisa Brown', priority: 'low', dueDate: '2024-01-25' }
  ]

  const recentActivities = [
    { id: 1, activity: 'Leave Request Processed', employee: 'Alex Thompson', type: 'leave', date: '2024-01-15' },
    { id: 2, activity: 'Employee Record Updated', employee: 'Emma Davis', type: 'record', date: '2024-01-14' },
    { id: 3, activity: 'Interview Scheduled', employee: 'David Lee', type: 'interview', date: '2024-01-13' },
    { id: 4, activity: 'Onboarding Completed', employee: 'Maria Garcia', type: 'onboarding', date: '2024-01-12' }
  ]

  const employeeRequests = [
    { id: 1, type: 'Leave Request', employee: 'John Smith', details: 'Sick Leave - 2 days', status: 'pending' },
    { id: 2, type: 'Record Update', employee: 'Sarah Johnson', details: 'Address Change', status: 'pending' },
    { id: 3, type: 'Training Request', employee: 'Mike Wilson', details: 'Software Training', status: 'pending' },
    { id: 4, type: 'Expense Claim', employee: 'Lisa Brown', details: 'Travel Expenses', status: 'pending' }
  ]

  const handleBell = () => {
    console.log('Notifications clicked')
  }

  const handleEye = () => {
    console.log('View details clicked')
  }

  const handleCheckCircle = () => {
    console.log('Approve clicked')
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
              <h1 className="text-xl font-semibold text-gray-900">HR Staff Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBell} className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {hrStats.pendingTasks}
                </span>
              </Button>
              <div className="h-8 w-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <Users className="h-4 w-4 text-white" />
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
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('employees')}>
              <Users className="h-4 w-4 mr-2" />
              Employees
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('tasks')}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Tasks
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('requests')}>
              <Mail className="h-4 w-4 mr-2" />
              Requests
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('reports')}>
              <BarChart3 className="h-4 w-4 mr-2" />
              Reports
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
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="employees">Employees</TabsTrigger>
              <TabsTrigger value="tasks">Tasks</TabsTrigger>
              <TabsTrigger value="requests">Requests</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Assigned Employees</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{hrStats.assignedEmployees}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+3</span> new assignments
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Task Completion</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{hrStats.taskCompletionRate}%</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+5%</span> from last week
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
                    <AlertCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{hrStats.pendingTasks}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-red-600">-2</span> from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{hrStats.avgResponseTime}h</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">-0.3h</span> improvement
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common HR staff tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <UserPlus className="h-6 w-6 mb-2" />
                      <span className="text-sm">Add Employee</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Calendar className="h-6 w-6 mb-2" />
                      <span className="text-sm">Schedule Interview</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <FileText className="h-6 w-6 mb-2" />
                      <span className="text-sm">Process Request</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <BarChart3 className="h-6 w-6 mb-2" />
                      <span className="text-sm">View Reports</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Pending Tasks */}
              <Card>
                <CardHeader>
                  <CardTitle>Pending Tasks</CardTitle>
                  <CardDescription>Tasks requiring your attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingTasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${task.priority === 'high' ? 'bg-red-100' : task.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'}`}>
                            <AlertCircle className={`h-4 w-4 ${task.priority === 'high' ? 'text-red-600' : task.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'}`} />
                          </div>
                          <div>
                            <p className="font-medium">{task.task}</p>
                            <p className="text-sm text-gray-600">{task.employee}</p>
                            <p className="text-xs text-gray-500">Due: {task.dueDate}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'secondary' : 'default'}>
                            {task.priority}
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

              {/* Employee Requests */}
              <Card>
                <CardHeader>
                  <CardTitle>Employee Requests</CardTitle>
                  <CardDescription>Requests from assigned employees</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {employeeRequests.map((request) => (
                      <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Mail className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{request.type}</p>
                            <p className="text-sm text-gray-600">{request.employee}</p>
                            <p className="text-xs text-gray-500">{request.details}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary">
                            {request.status}
                          </Badge>
                          <Button size="sm" onClick={handleCheckCircle}>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Process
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
                  <CardDescription>Your recent HR activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${activity.type === 'leave' ? 'bg-green-100' : activity.type === 'record' ? 'bg-blue-100' : activity.type === 'interview' ? 'bg-purple-100' : 'bg-orange-100'}`}>
                            {activity.type === 'leave' ? (
                              <Calendar className="h-4 w-4 text-green-600" />
                            ) : activity.type === 'record' ? (
                              <FileText className="h-4 w-4 text-blue-600" />
                            ) : activity.type === 'interview' ? (
                              <Users className="h-4 w-4 text-purple-600" />
                            ) : (
                              <UserCheck className="h-4 w-4 text-orange-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{activity.activity}</p>
                            <p className="text-sm text-gray-600">{activity.employee}</p>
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
            </TabsContent>

            {/* Other tabs would contain similar structured content */}
            <TabsContent value="employees" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Employee Management</CardTitle>
                  <CardDescription>Manage assigned employee records</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Employee management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tasks" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Task Management</CardTitle>
                  <CardDescription>Manage your assigned tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Task management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="requests" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Request Processing</CardTitle>
                  <CardDescription>Process employee requests</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Request processing interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>HR Reports</CardTitle>
                  <CardDescription>Generate and view HR reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">HR reports interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>HR Settings</CardTitle>
                  <CardDescription>Configure HR module settings</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">HR settings interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}

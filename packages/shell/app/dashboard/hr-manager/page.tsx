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
  GraduationCap
} from 'lucide-react'

export default function HRManagerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for HR manager metrics
  const hrStats = {
    totalEmployees: 245,
    newHires: 12,
    pendingLeaves: 8,
    performanceReviews: 15,
    trainingPrograms: 6,
    employeeSatisfaction: 4.2,
    turnoverRate: 8.5,
    avgTenure: 3.2
  }

  const pendingTasks = [
    { id: 1, task: 'Review Performance Appraisal', employee: 'John Smith', priority: 'high', dueDate: '2024-01-20' },
    { id: 2, task: 'Approve Leave Request', employee: 'Sarah Johnson', priority: 'medium', dueDate: '2024-01-18' },
    { id: 3, task: 'Conduct Exit Interview', employee: 'Mike Wilson', priority: 'high', dueDate: '2024-01-17' },
    { id: 4, task: 'Schedule Training Session', employee: 'Lisa Brown', priority: 'low', dueDate: '2024-01-25' }
  ]

  const recentActivities = [
    { id: 1, activity: 'New Employee Onboarded', employee: 'Alex Thompson', type: 'onboarding', date: '2024-01-15' },
    { id: 2, activity: 'Performance Review Completed', employee: 'Emma Davis', type: 'review', date: '2024-01-14' },
    { id: 3, activity: 'Training Completed', employee: 'David Lee', type: 'training', date: '2024-01-13' },
    { id: 4, activity: 'Leave Request Approved', employee: 'Maria Garcia', type: 'leave', date: '2024-01-12' }
  ]

  const teamPerformance = [
    { team: 'Sales Team', members: 25, avgRating: 4.1, goals: 85 },
    { team: 'Development Team', members: 18, avgRating: 4.3, goals: 92 },
    { team: 'Marketing Team', members: 12, avgRating: 4.0, goals: 78 },
    { team: 'Support Team', members: 15, avgRating: 4.2, goals: 88 }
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
              <h1 className="text-xl font-semibold text-gray-900">HR Manager Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBell} className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {hrStats.pendingLeaves + hrStats.performanceReviews}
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
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('performance')}>
              <Target className="h-4 w-4 mr-2" />
              Performance
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('training')}>
              <GraduationCap className="h-4 w-4 mr-2" />
              Training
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
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="training">Training</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{hrStats.totalEmployees}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+{hrStats.newHires}</span> new hires this month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Employee Satisfaction</CardTitle>
                    <Award className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{hrStats.employeeSatisfaction}/5</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+0.2</span> from last quarter
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Turnover Rate</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{hrStats.turnoverRate}%</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-red-600">+1.2%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg Tenure</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{hrStats.avgTenure} years</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+0.1</span> from last month
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common HR management tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <UserPlus className="h-6 w-6 mb-2" />
                      <span className="text-sm">Add Employee</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Calendar className="h-6 w-6 mb-2" />
                      <span className="text-sm">Schedule Review</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <GraduationCap className="h-6 w-6 mb-2" />
                      <span className="text-sm">Assign Training</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <FileText className="h-6 w-6 mb-2" />
                      <span className="text-sm">Generate Report</span>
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

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardDescription>Latest HR activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${activity.type === 'onboarding' ? 'bg-green-100' : activity.type === 'review' ? 'bg-blue-100' : activity.type === 'training' ? 'bg-purple-100' : 'bg-orange-100'}`}>
                            {activity.type === 'onboarding' ? (
                              <UserPlus className="h-4 w-4 text-green-600" />
                            ) : activity.type === 'review' ? (
                              <Target className="h-4 w-4 text-blue-600" />
                            ) : activity.type === 'training' ? (
                              <GraduationCap className="h-4 w-4 text-purple-600" />
                            ) : (
                              <Calendar className="h-4 w-4 text-orange-600" />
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

              {/* Team Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Team Performance</CardTitle>
                  <CardDescription>Performance overview by team</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {teamPerformance.map((team) => (
                      <div key={team.team} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Users className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{team.team}</p>
                            <p className="text-sm text-gray-600">{team.members} members</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{team.avgRating}/5.0</p>
                          <p className="text-sm text-gray-600">Goals: {team.goals}%</p>
                        </div>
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
                  <CardDescription>Manage employee records and information</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Employee management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Management</CardTitle>
                  <CardDescription>Track and manage employee performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Performance management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="training" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Training Management</CardTitle>
                  <CardDescription>Manage training programs and assignments</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Training management interface would go here...</p>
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

'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  TrendingUp, 
  Users, 
  Target, 
  DollarSign, 
  Calendar, 
  BarChart3, 
  FileText, 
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
  Clock,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'

export default function SalesManagerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for sales manager metrics
  const salesStats = {
    totalRevenue: 450000,
    monthlyTarget: 500000,
    achievementRate: 90,
    activeDeals: 25,
    closedDeals: 12,
    avgDealSize: 15000,
    conversionRate: 35,
    teamSize: 8
  }

  const pendingTasks = [
    { id: 1, task: 'Follow up with Client', client: 'ABC Corp', priority: 'high', dueDate: '2024-01-20' },
    { id: 2, task: 'Prepare Proposal', client: 'XYZ Ltd', priority: 'medium', dueDate: '2024-01-18' },
    { id: 3, task: 'Contract Review', client: 'DEF Inc', priority: 'high', dueDate: '2024-01-17' },
    { id: 4, task: 'Team Meeting', client: 'Internal', priority: 'low', dueDate: '2024-01-25' }
  ]

  const recentActivities = [
    { id: 1, activity: 'Deal Closed', client: 'ABC Corp', amount: 25000, type: 'closed', date: '2024-01-15' },
    { id: 2, activity: 'Proposal Sent', client: 'XYZ Ltd', amount: 15000, type: 'proposal', date: '2024-01-14' },
    { id: 3, activity: 'Meeting Scheduled', client: 'DEF Inc', amount: 0, type: 'meeting', date: '2024-01-13' },
    { id: 4, activity: 'Follow-up Completed', client: 'GHI Corp', amount: 0, type: 'followup', date: '2024-01-12' }
  ]

  const teamPerformance = [
    { name: 'John Smith', deals: 8, revenue: 120000, target: 100000, achievement: 120 },
    { name: 'Sarah Johnson', deals: 6, revenue: 95000, target: 100000, achievement: 95 },
    { name: 'Mike Wilson', deals: 10, revenue: 150000, target: 120000, achievement: 125 },
    { name: 'Lisa Brown', deals: 7, revenue: 85000, target: 100000, achievement: 85 }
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
              <h1 className="text-xl font-semibold text-gray-900">Sales Manager Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBell} className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {salesStats.activeDeals}
                </span>
              </Button>
              <div className="h-8 w-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-white" />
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
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('deals')}>
              <Target className="h-4 w-4 mr-2" />
              Deals
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('team')}>
              <Users className="h-4 w-4 mr-2" />
              Team
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('clients')}>
              <Briefcase className="h-4 w-4 mr-2" />
              Clients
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
              <TabsTrigger value="deals">Deals</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
              <TabsTrigger value="clients">Clients</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${salesStats.totalRevenue.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+12.5%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Achievement Rate</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{salesStats.achievementRate}%</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+5.2%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Deals</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{salesStats.activeDeals}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+3</span> from last week
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{salesStats.conversionRate}%</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+2.1%</span> from last month
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common sales management tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Plus className="h-6 w-6 mb-2" />
                      <span className="text-sm">New Deal</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Users className="h-6 w-6 mb-2" />
                      <span className="text-sm">Add Client</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Calendar className="h-6 w-6 mb-2" />
                      <span className="text-sm">Schedule Meeting</span>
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
                            <p className="text-sm text-gray-600">{task.client}</p>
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
                  <CardDescription>Latest sales activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${activity.type === 'closed' ? 'bg-green-100' : activity.type === 'proposal' ? 'bg-blue-100' : activity.type === 'meeting' ? 'bg-purple-100' : 'bg-orange-100'}`}>
                            {activity.type === 'closed' ? (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            ) : activity.type === 'proposal' ? (
                              <FileText className="h-4 w-4 text-blue-600" />
                            ) : activity.type === 'meeting' ? (
                              <Calendar className="h-4 w-4 text-purple-600" />
                            ) : (
                              <Clock className="h-4 w-4 text-orange-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{activity.activity}</p>
                            <p className="text-sm text-gray-600">{activity.client}</p>
                            <p className="text-xs text-gray-500">{activity.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          {activity.amount > 0 && (
                            <p className="font-medium text-green-600">${activity.amount.toLocaleString()}</p>
                          )}
                          <Badge variant="outline">
                            {activity.type}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Team Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Team Performance</CardTitle>
                  <CardDescription>Individual performance metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {teamPerformance.map((member) => (
                      <div key={member.name} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Users className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{member.name}</p>
                            <p className="text-sm text-gray-600">{member.deals} deals</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${member.revenue.toLocaleString()}</p>
                          <p className="text-sm text-gray-600">Target: {member.achievement}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Other tabs would contain similar structured content */}
            <TabsContent value="deals" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Deal Management</CardTitle>
                  <CardDescription>Manage all sales deals and opportunities</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Deal management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="team" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Team Management</CardTitle>
                  <CardDescription>Manage sales team members and performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Team management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="clients" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Client Management</CardTitle>
                  <CardDescription>Manage client relationships and accounts</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Client management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Sales Reports</CardTitle>
                  <CardDescription>Generate and view sales reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Sales reports interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Sales Settings</CardTitle>
                  <CardDescription>Configure sales module settings</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Sales settings interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}

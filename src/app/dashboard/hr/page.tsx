'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  UserPlus, 
  Calendar, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  FileText,
  DollarSign,
  Building,
  UserCheck,
  BarChart3
} from 'lucide-react';

export default function HRDashboard() {
  const [searchTerm, setSearchTerm] = useState('');

  const hrStats = [
    {
      title: 'Total Employees',
      value: '2,847',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'New Hires',
      value: '45',
      change: '+8%',
      trend: 'up',
      icon: UserPlus,
      color: 'text-green-600'
    },
    {
      title: 'Pending Approvals',
      value: '23',
      change: '-5%',
      trend: 'down',
      icon: AlertTriangle,
      color: 'text-orange-600'
    },
    {
      title: 'Attendance Rate',
      value: '94.2%',
      change: '+2.1%',
      trend: 'up',
      icon: UserCheck,
      color: 'text-purple-600'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'hire',
      message: 'New employee John Smith joined',
      department: 'Engineering',
      timestamp: '2 hours ago',
      status: 'success'
    },
    {
      id: 2,
      type: 'leave',
      message: 'Leave request from Sarah Johnson',
      department: 'Marketing',
      timestamp: '4 hours ago',
      status: 'pending'
    },
    {
      id: 3,
      type: 'promotion',
      message: 'Mike Davis promoted to Senior Manager',
      department: 'Sales',
      timestamp: '1 day ago',
      status: 'success'
    },
    {
      id: 4,
      type: 'resignation',
      message: 'Tom Wilson submitted resignation',
      department: 'Finance',
      timestamp: '2 days ago',
      status: 'warning'
    }
  ];

  const departmentStats = [
    { name: 'Engineering', employees: 450, growth: '+15%', color: 'bg-blue-500' },
    { name: 'Sales', employees: 320, growth: '+8%', color: 'bg-green-500' },
    { name: 'Marketing', employees: 180, growth: '+12%', color: 'bg-purple-500' },
    { name: 'Finance', employees: 120, growth: '+5%', color: 'bg-orange-500' },
    { name: 'HR', employees: 45, growth: '+3%', color: 'bg-pink-500' }
  ];

  const upcomingEvents = [
    {
      title: 'Performance Review Meeting',
      date: 'Today, 2:00 PM',
      attendees: 8,
      type: 'meeting'
    },
    {
      title: 'New Employee Orientation',
      date: 'Tomorrow, 9:00 AM',
      attendees: 12,
      type: 'training'
    },
    {
      title: 'HR Team Standup',
      date: 'Friday, 10:00 AM',
      attendees: 5,
      type: 'meeting'
    }
  ];

  const quickActions = [
    { title: 'Add Employee', icon: UserPlus, href: '/hr/employees/create' },
    { title: 'View Attendance', icon: Calendar, href: '/hr/attendance' },
    { title: 'Process Payroll', icon: DollarSign, href: '/hr/payroll' },
    { title: 'Generate Reports', icon: BarChart3, href: '/hr/reports' }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">HR Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Human resources overview and management
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Input
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Employee
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hrStats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className={`h-4 w-4 mr-1 ${
                      stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                    }`} />
                    <span className={`text-sm ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <stat.icon className={`h-12 w-12 ${stat.color}`} />
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <Card className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Activities</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    {activity.status === 'success' && (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    )}
                    {activity.status === 'pending' && (
                      <Clock className="h-5 w-5 text-yellow-500" />
                    )}
                    {activity.status === 'warning' && (
                      <AlertTriangle className="h-5 w-5 text-orange-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.department} • {activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Upcoming Events */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Upcoming Events</h3>
              <Button variant="outline" size="sm">View Calendar</Button>
            </div>
            <div className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="font-medium text-sm">{event.title}</p>
                  <p className="text-xs text-gray-500">{event.date}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-400">{event.attendees} attendees</span>
                    <Badge variant="outline" className="text-xs">
                      {event.type}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Department Statistics */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Department Statistics</h3>
            <Button variant="outline" size="sm">View Details</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {departmentStats.map((dept, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                  <Building className="h-8 w-8 text-gray-600" />
                </div>
                <p className="font-medium text-sm">{dept.name}</p>
                <p className="text-2xl font-bold">{dept.employees}</p>
                <p className="text-xs text-green-600">{dept.growth}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center space-y-2"
              >
                <action.icon className="h-6 w-6" />
                <span className="text-sm">{action.title}</span>
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

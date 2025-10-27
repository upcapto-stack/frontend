'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp, 
  FileText,
  Users,
  MessageSquare,
  Bell,
  Settings,
  LogOut,
  Home
} from 'lucide-react';

export default function EmployeeDashboard() {
  const [searchTerm, setSearchTerm] = useState('');

  const employeeStats = [
    {
      title: 'Hours Worked',
      value: '32.5',
      unit: 'hours',
      change: '+2.5h',
      trend: 'up',
      icon: Clock,
      color: 'text-blue-600'
    },
    {
      title: 'Tasks Completed',
      value: '12',
      unit: 'tasks',
      change: '+3',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      title: 'Pending Tasks',
      value: '5',
      unit: 'tasks',
      change: '-2',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-orange-600'
    },
    {
      title: 'Performance Score',
      value: '87%',
      unit: '',
      change: '+5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600'
    }
  ];

  const todaySchedule = [
    {
      time: '09:00 AM',
      title: 'Team Standup',
      type: 'meeting',
      duration: '30 min',
      status: 'completed'
    },
    {
      time: '10:30 AM',
      title: 'Project Review',
      type: 'meeting',
      duration: '1 hour',
      status: 'upcoming'
    },
    {
      time: '02:00 PM',
      title: 'Client Call',
      type: 'call',
      duration: '45 min',
      status: 'upcoming'
    },
    {
      time: '04:00 PM',
      title: 'Code Review',
      type: 'task',
      duration: '1 hour',
      status: 'pending'
    }
  ];

  const recentTasks = [
    {
      id: 1,
      title: 'Update user documentation',
      priority: 'high',
      dueDate: 'Today',
      status: 'in_progress'
    },
    {
      id: 2,
      title: 'Review pull requests',
      priority: 'medium',
      dueDate: 'Tomorrow',
      status: 'pending'
    },
    {
      id: 3,
      title: 'Prepare quarterly report',
      priority: 'high',
      dueDate: 'Friday',
      status: 'pending'
    }
  ];

  const notifications = [
    {
      id: 1,
      title: 'New message from Sarah',
      message: 'Can you review the latest changes?',
      time: '5 min ago',
      type: 'message',
      unread: true
    },
    {
      id: 2,
      title: 'Task assigned',
      message: 'You have been assigned to the new project',
      time: '1 hour ago',
      type: 'task',
      unread: true
    },
    {
      id: 3,
      title: 'Meeting reminder',
      message: 'Team standup in 15 minutes',
      time: '2 hours ago',
      type: 'reminder',
      unread: false
    }
  ];

  const quickActions = [
    { title: 'Clock In/Out', icon: Clock, href: '/attendance' },
    { title: 'View Schedule', icon: Calendar, href: '/schedule' },
    { title: 'Submit Timesheet', icon: FileText, href: '/timesheet' },
    { title: 'Team Chat', icon: MessageSquare, href: '/chat' }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Employee Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Welcome back! Here's your daily overview
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Bell className="mr-2 h-4 w-4" />
              Notifications
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {employeeStats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold">
                    {stat.value}
                    <span className="text-sm text-gray-500 ml-1">{stat.unit}</span>
                  </p>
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
          {/* Today's Schedule */}
          <Card className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Today's Schedule</h3>
              <Button variant="outline" size="sm">View Calendar</Button>
            </div>
            <div className="space-y-3">
              {todaySchedule.map((item, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="text-sm font-medium text-gray-500 w-20">
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-gray-500">{item.duration}</p>
                  </div>
                  <Badge variant={
                    item.status === 'completed' ? 'default' :
                    item.status === 'upcoming' ? 'secondary' : 'outline'
                  }>
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Notifications */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Notifications</h3>
              <Badge variant="secondary">3 new</Badge>
            </div>
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div key={notification.id} className={`p-3 rounded-lg ${
                  notification.unread ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-gray-50 dark:bg-gray-800'
                }`}>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      {notification.type === 'message' && (
                        <MessageSquare className="h-5 w-5 text-blue-500" />
                      )}
                      {notification.type === 'task' && (
                        <FileText className="h-5 w-5 text-green-500" />
                      )}
                      {notification.type === 'reminder' && (
                        <Bell className="h-5 w-5 text-orange-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{notification.title}</p>
                      <p className="text-xs text-gray-500">{notification.message}</p>
                      <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Tasks */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Tasks</h3>
            <Button variant="outline" size="sm">View All Tasks</Button>
          </div>
          <div className="space-y-3">
            {recentTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div>
                    <p className="font-medium">{task.title}</p>
                    <p className="text-sm text-gray-500">Due: {task.dueDate}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={
                    task.priority === 'high' ? 'destructive' :
                    task.priority === 'medium' ? 'secondary' : 'outline'
                  }>
                    {task.priority}
                  </Badge>
                  <Badge variant="outline">{task.status}</Badge>
                </div>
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

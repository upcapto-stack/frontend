'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Wrench, 
  Plus, 
  Eye,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  Users,
  FileText,
  BarChart3,
  Settings,
  Building,
  Package,
  DollarSign,
  Calendar,
  Activity,
  Ticket,
  Star
} from 'lucide-react';
import Link from 'next/link';

export default function ServiceDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const stats = [
    { title: 'Total Services', value: '2,500', color: 'text-blue-600', change: '+5%' },
    { title: 'Active Services', value: '1,800', color: 'text-green-600', change: '+8%' },
    { title: 'Pending Services', value: '300', color: 'text-yellow-600', change: '+3%' },
    { title: 'Completed Services', value: '400', color: 'text-purple-600', change: '+12%' },
    { title: 'Service Revenue', value: '₹15,000,000', color: 'text-indigo-600', change: '+15%' },
    { title: 'Monthly Revenue', value: '₹1,250,000', color: 'text-cyan-600', change: '+10%' },
    { title: 'Average Ticket', value: '₹6,000', color: 'text-orange-600', change: '+8%' },
    { title: 'Customer Rating', value: '4.8/5', color: 'text-pink-600', change: '+6%' }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'ticket',
      icon: Ticket,
      color: 'text-green-500',
      message: 'New service ticket created: #ST-001 (High Priority)',
      time: 'Today, 10:30 AM',
      status: 'completed'
    },
    {
      id: 2,
      type: 'service',
      icon: CheckCircle,
      color: 'text-blue-500',
      message: 'Service completed: #ST-002 (Customer: ABC Corp)',
      time: 'Today, 09:15 AM',
      status: 'completed'
    },
    {
      id: 3,
      type: 'progress',
      icon: Clock,
      color: 'text-orange-500',
      message: 'Service in progress: #ST-003 (Technician: John D.)',
      time: 'Today, 08:45 AM',
      status: 'pending'
    },
    {
      id: 4,
      type: 'schedule',
      icon: Calendar,
      color: 'text-purple-500',
      message: 'Service scheduled: #ST-004 (Date: 2024-01-20)',
      time: 'Yesterday, 16:20 PM',
      status: 'completed'
    },
    {
      id: 5,
      type: 'rating',
      icon: Star,
      color: 'text-yellow-500',
      message: 'Service rated: #ST-005 (Rating: 5/5)',
      time: 'Yesterday, 14:30 PM',
      status: 'completed'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'ticket':
        return <Ticket className="h-5 w-5 text-green-500" />;
      case 'service':
        return <CheckCircle className="h-5 w-5 text-blue-500" />;
      case 'progress':
        return <Clock className="h-5 w-5 text-orange-500" />;
      case 'schedule':
        return <Calendar className="h-5 w-5 text-purple-500" />;
      case 'rating':
        return <Star className="h-5 w-5 text-yellow-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Service Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Overview of service statistics and quick actions
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <Button asChild>
              <Link href="/services/create">
                <Plus className="mr-2 h-4 w-4" />
                New Ticket
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  <p className="text-xs text-green-600 mt-1">{stat.change}</p>
                </div>
                <Wrench className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button asChild className="h-20 flex flex-col items-center justify-center space-y-2">
              <Link href="/services/create">
                <Ticket className="h-6 w-6" />
                <span>New Ticket</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Link href="/services/tickets">
                <FileText className="h-6 w-6" />
                <span>View Services</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Link href="/services/reports">
                <BarChart3 className="h-6 w-6" />
                <span>Reports</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Link href="/services/settings">
                <Settings className="h-6 w-6" />
                <span>Settings</span>
              </Link>
            </Button>
          </div>
        </Card>

        {/* Recent Activities */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Service Activities</h3>
            <Button variant="outline" size="sm">View All Activities</Button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                {getActivityIcon(activity.type)}
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium">{activity.message}</p>
                    {getStatusBadge(activity.status)}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Service Trends */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Service Trends</h3>
              <Button variant="outline" size="sm">View Chart</Button>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
              <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Service Trends Chart</p>
              <p className="text-sm text-gray-400 mt-2">Visual representation of service trends over time</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Top Performing Technicians</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">John Doe</p>
                    <p className="text-xs text-gray-500">150 services completed</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">4.9/5</p>
                  <p className="text-xs text-green-600">+15%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded flex items-center justify-center">
                    <Users className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Jane Smith</p>
                    <p className="text-xs text-gray-500">120 services completed</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">4.8/5</p>
                  <p className="text-xs text-green-600">+12%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded flex items-center justify-center">
                    <Users className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Bob Wilson</p>
                    <p className="text-xs text-gray-500">100 services completed</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">4.7/5</p>
                  <p className="text-xs text-green-600">+8%</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

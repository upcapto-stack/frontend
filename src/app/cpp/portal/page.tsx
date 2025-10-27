'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Eye,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  FileText,
  BarChart3,
  Settings,
  Building,
  Package,
  DollarSign,
  Calendar,
  Activity,
  Download,
  Mail,
  Printer
} from 'lucide-react';

export default function CPPEmployeePortal() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const employeeStats = [
    { title: 'CPP Balance', value: '₹125,000', color: 'text-blue-600', change: '+15%' },
    { title: 'Monthly Contrib', value: '₹12,500', color: 'text-green-600', change: '+8%' },
    { title: 'Total Contrib', value: '₹150,000', color: 'text-purple-600', change: '+12%' },
    { title: 'Interest Earned', value: '₹15,000', color: 'text-orange-600', change: '+5%' }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'contribution',
      icon: DollarSign,
      color: 'text-green-500',
      message: 'CPP contribution processed: ₹12,500',
      time: 'Today, 10:30 AM',
      status: 'completed'
    },
    {
      id: 2,
      type: 'statement',
      icon: FileText,
      color: 'text-blue-500',
      message: 'CPP statement generated: Q4 2024',
      time: 'Today, 09:15 AM',
      status: 'completed'
    },
    {
      id: 3,
      type: 'transfer',
      icon: Package,
      color: 'text-orange-500',
      message: 'CPP transfer initiated: ₹25,000',
      time: 'Yesterday, 16:20 PM',
      status: 'pending'
    },
    {
      id: 4,
      type: 'report',
      icon: BarChart3,
      color: 'text-cyan-500',
      message: 'CPP report generated: Monthly Summary',
      time: 'Yesterday, 14:30 PM',
      status: 'completed'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'contribution':
        return <DollarSign className="h-5 w-5 text-green-500" />;
      case 'statement':
        return <FileText className="h-5 w-5 text-blue-500" />;
      case 'transfer':
        return <Package className="h-5 w-5 text-orange-500" />;
      case 'report':
        return <BarChart3 className="h-5 w-5 text-cyan-500" />;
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
            <h1 className="text-3xl font-bold">CPP Employee Portal</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Employee self-service portal for CPP management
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
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download Statement
            </Button>
          </div>
        </div>

        {/* Employee CPP Dashboard */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Users className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Employee CPP Dashboard</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {employeeStats.map((stat, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                    <p className="text-xs text-green-600 mt-1">{stat.change}</p>
                  </div>
                  <Users className="h-8 w-8 text-gray-400" />
                </div>
              </Card>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Activity className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button asChild className="h-20 flex flex-col items-center justify-center space-y-2">
              <div>
                <FileText className="h-6 w-6" />
                <span>View Statement</span>
              </div>
            </Button>
            <Button asChild variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <div>
                <DollarSign className="h-6 w-6" />
                <span>View Contributions</span>
              </div>
            </Button>
            <Button asChild variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <div>
                <BarChart3 className="h-6 w-6" />
                <span>View Reports</span>
              </div>
            </Button>
          </div>
        </Card>

        {/* Recent Activities */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Activities</h3>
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

        {/* CPP Statement Preview */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <FileText className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">CPP Statement Preview</h3>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
            <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-sm">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold">CPP Statement</h3>
                <p className="text-gray-600 dark:text-gray-400">Employee: John Doe (EMP001)</p>
                <p className="text-gray-600 dark:text-gray-400">Period: January 2024</p>
                <p className="text-gray-600 dark:text-gray-400">CPP Account: 1234567890</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="font-medium">Employee Contribution:</span>
                  <span>₹5,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Employer Contribution:</span>
                  <span>₹7,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Total Contribution:</span>
                  <span className="font-bold">₹12,500</span>
                </div>
                <hr className="border-gray-200 dark:border-gray-700" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Balance:</span>
                  <span>₹125,000</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Statement Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Download className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Statement Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
            >
              <Download className="h-6 w-6" />
              <span>Download PDF</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
            >
              <Mail className="h-6 w-6" />
              <span>Email Statement</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
            >
              <Printer className="h-6 w-6" />
              <span>Print Statement</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
            >
              <Eye className="h-6 w-6" />
              <span>View Details</span>
            </Button>
          </div>
        </Card>

        {/* Contribution History */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <DollarSign className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Contribution History</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <DollarSign className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">January 2024</p>
                  <p className="text-xs text-gray-500">Employee: ₹5,000 | Employer: ₹7,500</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">₹12,500</p>
                <p className="text-xs text-green-600">Completed</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <DollarSign className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">December 2023</p>
                  <p className="text-xs text-gray-500">Employee: ₹5,000 | Employer: ₹7,500</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">₹12,500</p>
                <p className="text-xs text-green-600">Completed</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                  <DollarSign className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">November 2023</p>
                  <p className="text-xs text-gray-500">Employee: ₹5,000 | Employer: ₹7,500</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">₹12,500</p>
                <p className="text-xs text-green-600">Completed</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

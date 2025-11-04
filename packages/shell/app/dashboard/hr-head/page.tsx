'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users,
  UserCheck,
  Clock,
  Calendar,
  DollarSign,
  TrendingUp,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  FileText,
  Target,
  Award,
  BookOpen,
  Shield,
  Briefcase,
  Store,
  Zap,
  Star,
  CheckCircle,
  AlertCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  Filter,
  MoreHorizontal,
  UserPlus,
  UserMinus,
  Building,
  PieChart,
  LineChart,
  BarChart,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Activity,
  Database,
  Server,
  Globe,
  Lock,
  GraduationCap,
  Heart,
  Briefcase as BriefcaseIcon,
  Calendar as CalendarIcon,
  CreditCard,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react';

export default function HRHeadDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const hrStats = {
    totalEmployees: 247,
    activeEmployees: 235,
    onLeave: 12,
    newHires: 8,
    departures: 3,
    pendingLeaves: 15,
    pendingExpenses: 7,
    performanceReviews: 23,
    trainingPrograms: 5
  };

  const recentActivities = [
    {
      id: 1,
      type: 'employee_added',
      message: 'New employee "Sarah Johnson" onboarded successfully',
      time: '15 minutes ago',
      user: 'HR System',
      icon: UserPlus,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'leave_request',
      message: 'Leave request from John Smith needs approval',
      time: '30 minutes ago',
      user: 'John Smith',
      icon: Calendar,
      color: 'text-yellow-600'
    },
    {
      id: 3,
      type: 'performance_review',
      message: 'Performance review completed for Lisa Brown',
      time: '1 hour ago',
      user: 'HR Manager',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'expense_claim',
      message: 'Expense claim from Mike Wilson needs approval',
      time: '2 hours ago',
      user: 'Mike Wilson',
      icon: CreditCard,
      color: 'text-purple-600'
    }
  ];

  const departmentMetrics = [
    { name: 'Total Employees', value: 247, change: '+8', trend: 'up' },
    { name: 'Active Employees', value: 235, change: '+5', trend: 'up' },
    { name: 'On Leave', value: 12, change: '+2', trend: 'up' },
    { name: 'New Hires', value: 8, change: '+3', trend: 'up' }
  ];

  const leaveRequests = [
    { id: 1, employee: 'John Smith', department: 'Sales', type: 'Sick Leave', days: 3, startDate: '2024-01-15', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', type: 'Vacation', days: 5, startDate: '2024-01-20', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', type: 'Personal', days: 2, startDate: '2024-01-18', status: 'pending' },
    { id: 4, employee: 'Lisa Brown', department: 'Finance', type: 'Emergency', days: 1, startDate: '2024-01-16', status: 'pending' }
  ];

  const expenseClaims = [
    { id: 1, employee: 'John Smith', department: 'Sales', amount: 2500, description: 'Client meeting expenses', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', amount: 1800, description: 'Training materials', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', amount: 3200, description: 'Software licenses', status: 'pending' }
  ];

  const performanceData = [
    { name: 'Excellent', count: 45, percentage: 19 },
    { name: 'Good', count: 89, percentage: 38 },
    { name: 'Satisfactory', count: 67, percentage: 28 },
    { name: 'Needs Improvement', count: 34, percentage: 15 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden mr-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    👥 HR HEAD DASHBOARD
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Human Resources Management
                  </p>
                </div>
              </div>
            </div>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search employees, departments, policies..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">HR Dashboard Content</h2>
          {/* Dashboard content would go here */}
        </div>
      </div>
    </div>
  );
}
'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import BackButton from '@/components/ui/back-button';
import { 
  Calculator, 
  FileText, 
  MapPin, 
  TrendingUp,
  Settings,
  BarChart3,
  Download,
  Upload,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';

export default function TaxManagementPage() {
  const quickStats = [
    {
      title: 'GST Rates',
      value: '15',
      description: 'Configured rates',
      icon: Calculator,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
      link: '/tax-management/gst-rates'
    },
    {
      title: 'HSN Codes',
      value: '2,847',
      description: 'Product classifications',
      icon: FileText,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
      link: '/tax-management/hsn-codes'
    },
    {
      title: 'States',
      value: '36',
      description: 'States & UTs',
      icon: MapPin,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
      link: '/tax-management/states'
    },
    {
      title: 'Tax Collection',
      value: '₹2.4M',
      description: 'This month',
      icon: TrendingUp,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-100 dark:bg-orange-900/30',
      link: '/tax-management/reports'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'gst_rate',
      title: 'New GST Rate Added',
      description: 'CGST rate updated to 9%',
      time: '2 hours ago',
      status: 'success'
    },
    {
      id: 2,
      type: 'hsn_code',
      title: 'HSN Code Imported',
      description: '8471 - Computer equipment codes imported',
      time: '4 hours ago',
      status: 'success'
    },
    {
      id: 3,
      type: 'state',
      title: 'State Configuration Updated',
      description: 'Maharashtra tax rates updated',
      time: '6 hours ago',
      status: 'warning'
    },
    {
      id: 4,
      type: 'compliance',
      title: 'Tax Filing Due',
      description: 'GST return filing due in 3 days',
      time: '1 day ago',
      status: 'error'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'gst_rate': return Calculator;
      case 'hsn_code': return FileText;
      case 'state': return MapPin;
      case 'compliance': return AlertCircle;
      default: return Clock;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-600 dark:text-green-400';
      case 'warning': return 'text-yellow-600 dark:text-yellow-400';
      case 'error': return 'text-red-600 dark:text-red-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />;
      case 'warning': return <AlertCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />;
      case 'error': return <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />;
      default: return <Clock className="h-4 w-4 text-gray-600 dark:text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <BackButton href="/financial" label="Back to Financial" />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2 sm:gap-3">
                  <Calculator className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-blue-600 dark:text-blue-400" />
                  Tax Management
                </h1>
              </div>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button variant="outline" size="sm" className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                <Settings className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Settings</span>
              </Button>
              <Button variant="outline" size="sm" className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                <Download className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Export</span>
              </Button>
            </div>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Comprehensive tax management system for GST, HSN codes, and state configurations
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
          {quickStats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <Link key={idx} href={stat.link}>
                <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200 cursor-pointer">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className={`p-2 sm:p-3 ${stat.bgColor} rounded-lg`}>
                        <IconComponent className={`h-4 w-4 sm:h-5 sm:w-5 ${stat.color}`} />
                      </div>
                    </div>
                    <h3 className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{stat.title}</h3>
                    <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{stat.description}</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Quick Actions */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
            <CardHeader>
              <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/tax-management/gst-rates">
                <Button className="w-full justify-start bg-white dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400" variant="outline">
                  <Calculator className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm sm:text-base">Manage GST Rates</span>
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </Button>
              </Link>
              <Link href="/tax-management/hsn-codes">
                <Button className="w-full justify-start bg-white dark:bg-gray-700 hover:bg-green-50 dark:hover:bg-green-900/30 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:text-green-600 dark:hover:text-green-400" variant="outline">
                  <FileText className="h-4 w-4 mr-2 text-green-600 dark:text-green-400" />
                  <span className="text-sm sm:text-base">Manage HSN Codes</span>
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </Button>
              </Link>
              <Link href="/tax-management/states">
                <Button className="w-full justify-start bg-white dark:bg-gray-700 hover:bg-purple-50 dark:hover:bg-purple-900/30 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400" variant="outline">
                  <MapPin className="h-4 w-4 mr-2 text-purple-600 dark:text-purple-400" />
                  <span className="text-sm sm:text-base">Manage States</span>
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </Button>
              </Link>
              <Link href="/tax-management/reports">
                <Button className="w-full justify-start bg-white dark:bg-gray-700 hover:bg-orange-50 dark:hover:bg-orange-900/30 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-400" variant="outline">
                  <BarChart3 className="h-4 w-4 mr-2 text-orange-600 dark:text-orange-400" />
                  <span className="text-sm sm:text-base">View Reports</span>
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
            <CardHeader>
              <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 sm:space-y-4">
                {recentActivities.map((activity) => {
                  const ActivityIcon = getActivityIcon(activity.type);
                  return (
                    <div
                      key={activity.id}
                      className="flex items-start gap-3 p-3 sm:p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
                    >
                      <div className={`p-2 rounded-lg bg-white dark:bg-gray-800 ${activity.status === 'success' ? 'text-green-600 dark:text-green-400' : activity.status === 'warning' ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'}`}>
                        <ActivityIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{activity.title}</h3>
                          {getStatusIcon(activity.status)}
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">{activity.description}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
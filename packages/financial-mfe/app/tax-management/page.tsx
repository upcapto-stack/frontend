'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
import Link from 'next/link';

const TaxManagementPage = () => {
  const quickStats = [
    {
      title: 'GST Rates',
      value: '15',
      description: 'Configured rates',
      icon: Calculator,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      link: '/tax-management/gst-rates'
    },
    {
      title: 'HSN Codes',
      value: '2,847',
      description: 'Product classifications',
      icon: FileText,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      link: '/tax-management/hsn-codes'
    },
    {
      title: 'States',
      value: '36',
      description: 'States & UTs',
      icon: MapPin,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      link: '/tax-management/states'
    },
    {
      title: 'Tax Collection',
      value: '₹2.4M',
      description: 'This month',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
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
      case 'success': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'error': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return CheckCircle;
      case 'warning': return AlertCircle;
      case 'error': return AlertCircle;
      default: return Clock;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Tax Management</h1>
              <p className="text-gray-600 mt-2">Comprehensive tax management system for GST, HSN codes, and state configurations</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export Reports
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Import Data
              </Button>
              <Button className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Tax Settings
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => (
            <Link key={index} href={stat.link}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <div className={`p-2 rounded-full ${stat.bgColor}`}>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Modules */}
          <div className="lg:col-span-2 space-y-6">
            {/* GST Rate Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Calculator className="h-5 w-5" />
                      GST Rate Management
                    </CardTitle>
                    <CardDescription>
                      Configure and manage GST rates for different tax types
                    </CardDescription>
                  </div>
                  <Link href="/tax-management/gst-rates">
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      Manage Rates
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Active Rates</span>
                      <span className="font-medium">12</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Default Rates</span>
                      <span className="font-medium">4</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Last Updated</span>
                      <span className="font-medium">2 hours ago</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">
                      <strong>Rate Types:</strong>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">CGST</span>
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">SGST</span>
                      <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">IGST</span>
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">CESS</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* HSN Code Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      HSN Code Management
                    </CardTitle>
                    <CardDescription>
                      Manage product classifications and tax codes
                    </CardDescription>
                  </div>
                  <Link href="/tax-management/hsn-codes">
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      Manage Codes
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Total Codes</span>
                      <span className="font-medium">2,847</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Active Codes</span>
                      <span className="font-medium">2,800</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Mapped Products</span>
                      <span className="font-medium">1,234</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">
                      <strong>Top Categories:</strong>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs">Machinery (847 items)</div>
                      <div className="text-xs">Electronics (523 items)</div>
                      <div className="text-xs">Textiles (456 items)</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* State Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      State Management
                    </CardTitle>
                    <CardDescription>
                      Configure states, union territories, and regional tax settings
                    </CardDescription>
                  </div>
                  <Link href="/tax-management/states">
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      Manage States
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Total States</span>
                      <span className="font-medium">36</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Union Territories</span>
                      <span className="font-medium">8</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Active States</span>
                      <span className="font-medium">36</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">
                      <strong>Regions:</strong>
                    </div>
                    <div className="grid grid-cols-2 gap-1 text-xs">
                      <div>North: 8</div>
                      <div>South: 5</div>
                      <div>East: 4</div>
                      <div>West: 3</div>
                      <div>Central: 4</div>
                      <div>Northeast: 8</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Activities
                </CardTitle>
                <CardDescription>
                  Latest tax management activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => {
                    const ActivityIcon = getActivityIcon(activity.type);
                    const StatusIcon = getStatusIcon(activity.status);
                    return (
                      <div key={activity.id} className="flex items-start gap-3">
                        <div className="p-2 bg-gray-100 rounded-full">
                          <ActivityIcon className="h-4 w-4 text-gray-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                            <StatusIcon className={`h-3 w-3 ${getStatusColor(activity.status)}`} />
                          </div>
                          <p className="text-xs text-gray-500">{activity.description}</p>
                          <p className="text-xs text-gray-400">{activity.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4">
                  View All Activities
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Common tax management tasks
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/tax-management/gst-rates/create">
                  <Button variant="outline" className="w-full justify-start">
                    <Calculator className="h-4 w-4 mr-2" />
                    Add GST Rate
                  </Button>
                </Link>
                <Link href="/tax-management/hsn-codes/import">
                  <Button variant="outline" className="w-full justify-start">
                    <Upload className="h-4 w-4 mr-2" />
                    Import HSN Codes
                  </Button>
                </Link>
                <Link href="/tax-management/states/create">
                  <Button variant="outline" className="w-full justify-start">
                    <MapPin className="h-4 w-4 mr-2" />
                    Add State
                  </Button>
                </Link>
                <Link href="/tax-management/reports">
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Generate Reports
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Tax Compliance Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Compliance Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">GST Registration</span>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Last Filing</span>
                    <span className="text-sm text-gray-600">15 days ago</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Next Due</span>
                    <span className="text-sm text-red-600">3 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Returns Filed</span>
                    <span className="text-sm text-gray-600">12/12</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4">
                  View Compliance Details
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxManagementPage;

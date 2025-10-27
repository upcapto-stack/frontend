'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  FileText, 
  Upload, 
  Download, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Users,
  Calculator,
  Receipt,
  BarChart3,
  Filter,
  MoreHorizontal,
  Menu,
  ArrowLeft,
  Home,
  User,
  CreditCard,
  Calendar,
  Building,
  Shield,
  Eye,
  Edit,
  RefreshCw
} from 'lucide-react';

interface TDSStats {
  totalTDS: number;
  pending: number;
  overdue: number;
  dueThisWeek: number;
}

interface RecentEntry {
  id: string;
  section: string;
  vendorName: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
}

interface QuickAction {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: string;
  href: string;
}

const TDSMobileDashboard = () => {
  const [stats, setStats] = useState<TDSStats>({
    totalTDS: 245680,
    pending: 45230,
    overdue: 12450,
    dueThisWeek: 15600
  });

  const [recentEntries, setRecentEntries] = useState<RecentEntry[]>([
    {
      id: '1',
      section: '194C',
      vendorName: 'ABC Construction',
      amount: 5000,
      status: 'paid'
    },
    {
      id: '2',
      section: '194J',
      vendorName: 'Tech Solutions',
      amount: 2500,
      status: 'pending'
    },
    {
      id: '3',
      section: '194I',
      vendorName: 'Property Owner',
      amount: 3000,
      status: 'paid'
    }
  ]);

  const [quickActions] = useState<QuickAction[]>([
    {
      id: '1',
      title: 'Add Entry',
      icon: <Plus className="h-6 w-6" />,
      color: 'bg-blue-600',
      href: '/financial/tds/entry'
    },
    {
      id: '2',
      title: 'Reports',
      icon: <BarChart3 className="h-6 w-6" />,
      color: 'bg-green-600',
      href: '/financial/tds/reports'
    },
    {
      id: '3',
      title: 'File Return',
      icon: <FileText className="h-6 w-6" />,
      color: 'bg-purple-600',
      href: '/financial/tds/returns'
    },
    {
      id: '4',
      title: 'Search',
      icon: <Search className="h-6 w-6" />,
      color: 'bg-orange-600',
      href: '/financial/tds/search'
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'overdue': return <AlertTriangle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-bold text-gray-900">TDS Mobile</h1>
              <p className="text-xs text-gray-600">Dashboard</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="sm">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Content */}
      <div className="p-4 space-y-6">
        {/* Quick Stats */}
        <Card>
          <CardContent className="p-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total TDS</p>
                  <p className="text-xl font-bold text-gray-900">{formatCurrency(stats.totalTDS)}</p>
                </div>
                <Calculator className="h-8 w-8 text-blue-600" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-lg font-bold text-yellow-600">{formatCurrency(stats.pending)}</p>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <p className="text-sm text-gray-600">Overdue</p>
                  <p className="text-lg font-bold text-red-600">{formatCurrency(stats.overdue)}</p>
                </div>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <p className="text-sm text-gray-600">Due This Week</p>
                <p className="text-lg font-bold text-orange-600">{formatCurrency(stats.dueThisWeek)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => (
                <Button
                  key={action.id}
                  className={`h-16 flex flex-col items-center justify-center space-y-2 ${action.color} hover:opacity-90`}
                >
                  {action.icon}
                  <span className="text-sm font-medium">{action.title}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Entries */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Entries</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {recentEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <Badge variant="outline" className="text-xs">{entry.section}</Badge>
                      <Badge className={getStatusColor(entry.status)}>
                        {getStatusIcon(entry.status)}
                        <span className="ml-1 capitalize">{entry.status}</span>
                      </Badge>
                    </div>
                    <div className="text-sm font-medium">{entry.vendorName}</div>
                    <div className="text-sm text-gray-600">{formatCurrency(entry.amount)}</div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
            <div className="mt-4 flex space-x-2">
              <Button variant="outline" size="sm" className="flex-1">
                View All
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                Add New
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Search */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Quick Search</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              <div className="flex space-x-2">
                <Input 
                  placeholder="Enter PAN, Vendor, or TDS ID..." 
                  className="flex-1"
                />
                <Button size="sm">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mobile Navigation */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="grid grid-cols-4 divide-x">
            <Button variant="ghost" className="h-16 flex flex-col items-center justify-center space-y-1">
              <Home className="h-5 w-5" />
              <span className="text-xs">Dashboard</span>
            </Button>
            <Button variant="ghost" className="h-16 flex flex-col items-center justify-center space-y-1">
              <Plus className="h-5 w-5" />
              <span className="text-xs">Add Entry</span>
            </Button>
            <Button variant="ghost" className="h-16 flex flex-col items-center justify-center space-y-1">
              <FileText className="h-5 w-5" />
              <span className="text-xs">Returns</span>
            </Button>
            <Button variant="ghost" className="h-16 flex flex-col items-center justify-center space-y-1">
              <User className="h-5 w-5" />
              <span className="text-xs">Vendors</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
        <div className="grid grid-cols-5 divide-x">
          <Button variant="ghost" className="h-16 flex flex-col items-center justify-center space-y-1">
            <Home className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </Button>
          <Button variant="ghost" className="h-16 flex flex-col items-center justify-center space-y-1">
            <Calculator className="h-5 w-5" />
            <span className="text-xs">TDS</span>
          </Button>
          <Button variant="ghost" className="h-16 flex flex-col items-center justify-center space-y-1">
            <FileText className="h-5 w-5" />
            <span className="text-xs">Returns</span>
          </Button>
          <Button variant="ghost" className="h-16 flex flex-col items-center justify-center space-y-1">
            <Users className="h-5 w-5" />
            <span className="text-xs">Vendors</span>
          </Button>
          <Button variant="ghost" className="h-16 flex flex-col items-center justify-center space-y-1">
            <Settings className="h-5 w-5" />
            <span className="text-xs">Settings</span>
          </Button>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 hidden">
        <div className="bg-white rounded-t-lg mt-20 p-4">
          <div className="flex items-center space-x-3 mb-4">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h2 className="text-lg font-semibold">Search TDS</h2>
          </div>
          <div className="space-y-4">
            <Input placeholder="Enter search term..." />
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">By PAN</Button>
              <Button variant="outline" size="sm">By Vendor</Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">By Section</Button>
              <Button variant="outline" size="sm">By Amount</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Quick Stats Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 hidden">
        <div className="bg-white rounded-t-lg mt-20 p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Quick Stats</h2>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">Total TDS</p>
                <p className="text-xl font-bold text-blue-600">{formatCurrency(stats.totalTDS)}</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Active Entries</p>
                <p className="text-xl font-bold text-green-600">1,180</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-xl font-bold text-yellow-600">{formatCurrency(stats.pending)}</p>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <p className="text-sm text-gray-600">Overdue</p>
                <p className="text-xl font-bold text-red-600">{formatCurrency(stats.overdue)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TDSMobileDashboard;

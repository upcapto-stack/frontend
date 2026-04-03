'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Home,
  Plus,
  FileText,
  Users,
  Search,
  BarChart3,
  Settings,
  Calculator,
  Receipt,
  Shield,
  Upload,
  Download,
  Filter,
  Menu,
  X,
  ArrowLeft,
  Building,
  CreditCard,
  Calendar,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';

interface TDSNavigationItem {
  id: string;
  title: string;
  href: string;
  icon: React.ReactNode;
  description: string;
  color: string;
  badge?: string;
}

const TDSLayout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname() ?? '';

  const navigationItems: TDSNavigationItem[] = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      href: '/financial/tds',
      icon: <Home className="h-5 w-5" />,
      description: 'TDS Overview & Statistics',
      color: 'text-blue-600',
      badge: 'Live'
    },
    {
      id: 'entry',
      title: 'TDS Entry',
      href: '/financial/tds/entry',
      icon: <Plus className="h-5 w-5" />,
      description: 'Create New TDS Entries',
      color: 'text-green-600',
      badge: '32 Sections'
    },
    {
      id: 'vendors',
      title: 'Vendor PAN',
      href: '/financial/tds/vendors',
      icon: <Users className="h-5 w-5" />,
      description: 'Vendor & PAN Management',
      color: 'text-purple-600',
      badge: '1,250'
    },
    {
      id: 'challans',
      title: 'Challans',
      href: '/financial/tds/challans',
      icon: <Receipt className="h-5 w-5" />,
      description: 'Challan Management',
      color: 'text-orange-600',
      badge: '245'
    },
    {
      id: 'returns',
      title: 'Returns',
      href: '/financial/tds/returns',
      icon: <FileText className="h-5 w-5" />,
      description: 'Return Filing',
      color: 'text-red-600',
      badge: '12'
    },
    {
      id: 'reports',
      title: 'Reports',
      href: '/financial/tds/reports',
      icon: <BarChart3 className="h-5 w-5" />,
      description: 'Analytics & Reports',
      color: 'text-indigo-600'
    },
    {
      id: 'search',
      title: 'Search',
      href: '/financial/tds/search',
      icon: <Search className="h-5 w-5" />,
      description: 'Advanced Search',
      color: 'text-teal-600'
    },
    {
      id: 'mobile',
      title: 'Mobile',
      href: '/financial/tds/mobile',
      icon: <Calculator className="h-5 w-5" />,
      description: 'Mobile Interface',
      color: 'text-pink-600'
    }
  ];

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-bold text-gray-900">TDS Management</h1>
              <p className="text-xs text-gray-600">Complete TDS Solution</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-80 bg-white shadow-sm border-r min-h-screen">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">TDS Management</h1>
                <p className="text-sm text-gray-600">Complete TDS Solution</p>
              </div>
            </div>

            <nav className="space-y-2">
              {navigationItems.map((item) => (
                <Link key={item.id} href={item.href}>
                  <Card className={`cursor-pointer transition-all hover:shadow-md ${
                    isActive(item.href) ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className={`${item.color}`}>
                          {item.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium text-gray-900">{item.title}</h3>
                            {item.badge && (
                              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </nav>

            {/* Quick Stats */}
            <div className="mt-8">
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Quick Stats</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Total TDS</span>
                      <span className="text-sm font-medium">₹2,45,680</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Pending</span>
                      <span className="text-sm font-medium text-yellow-600">₹45,230</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Overdue</span>
                      <span className="text-sm font-medium text-red-600">₹12,450</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Due This Week</span>
                      <span className="text-sm font-medium text-orange-600">₹15,600</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="mt-4">
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Entry
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      File Return
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Generate Report
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Upload className="h-4 w-4 mr-2" />
                      Bulk Upload
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)} />
            <div className="fixed left-0 top-0 bottom-0 w-80 bg-white shadow-lg">
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <Calculator className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-gray-900">TDS Management</h1>
                      <p className="text-sm text-gray-600">Complete TDS Solution</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                <nav className="space-y-2">
                  {navigationItems.map((item) => (
                    <Link key={item.id} href={item.href} onClick={() => setSidebarOpen(false)}>
                      <Card className={`cursor-pointer transition-all hover:shadow-md ${
                        isActive(item.href) ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                      }`}>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <div className={`${item.color}`}>
                              {item.icon}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h3 className="font-medium text-gray-900">{item.title}</h3>
                                {item.badge && (
                                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-600">{item.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1">
          {children}
        </div>
      </div>
    </div>
  );
};

export default TDSLayout;
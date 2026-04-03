'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Home,
  BarChart3,
  Settings,
  FileText,
  Users,
  Building2,
  Package,
  Calculator,
  TrendingUp,
  DollarSign,
  Scale,
  CreditCard,
  Bell,
  RefreshCw
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface FinanceLayoutProps {
  children: React.ReactNode;
}

const FinanceLayout: React.FC<FinanceLayoutProps> = ({ children }) => {
  const pathname = usePathname() ?? '';

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/finance',
      icon: <Home className="h-4 w-4" />,
      description: 'Financial overview and quick stats'
    },
    {
      name: 'General Ledger',
      href: '/finance/ledger',
      icon: <BarChart3 className="h-4 w-4" />,
      description: 'Complete transaction ledger'
    },
    {
      name: 'Transaction Types',
      href: '/finance/transaction-types',
      icon: <Settings className="h-4 w-4" />,
      description: '8 transaction types management'
    },
    {
      name: 'Account Heads',
      href: '/finance/account-heads',
      icon: <FileText className="h-4 w-4" />,
      description: '13 account heads management'
    },
    {
      name: 'Tax Tracking',
      href: '/finance/tax-tracking',
      icon: <Calculator className="h-4 w-4" />,
      description: 'CGST, SGST, IGST, TDS tracking'
    },
    {
      name: 'Customer/Vendor',
      href: '/finance/customer-vendor',
      icon: <Users className="h-4 w-4" />,
      description: 'Customer and vendor integration'
    },
    {
      name: 'Product Integration',
      href: '/finance/product-integration',
      icon: <Package className="h-4 w-4" />,
      description: 'Product catalog integration'
    },
    {
      name: 'Journal Entry',
      href: '/finance/journal-entry',
      icon: <FileText className="h-4 w-4" />,
      description: 'Manual journal entry system'
    },
    {
      name: 'Reports',
      href: '/finance/reports',
      icon: <TrendingUp className="h-4 w-4" />,
      description: 'Financial reports and analytics'
    },
    {
      name: 'Settings',
      href: '/finance/settings',
      icon: <Settings className="h-4 w-4" />,
      description: 'Finance system configuration'
    }
  ];

  const isActive = (href: string) => {
    if (href === '/finance') {
      return pathname === '/finance';
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-40 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Finance System</h2>
              <p className="text-xs text-gray-500">Financial Service</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <div
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    isActive(item.href)
                      ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className={`${isActive(item.href) ? 'text-blue-600' : 'text-gray-400'}`}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </nav>

          {/* Quick Stats */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">Total Assets:</span>
                <span className="font-medium">₹25.2M</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">Total Liabilities:</span>
                <span className="font-medium">₹12.5M</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">Net Worth:</span>
                <span className="font-medium text-green-600">₹12.7M</span>
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <h4 className="text-sm font-semibold text-green-900">System Status</h4>
            </div>
            <p className="text-xs text-green-700 mb-3">
              All systems operational
            </p>
            <Button size="sm" variant="outline" className="w-full text-xs">
              <RefreshCw className="h-3 w-3 mr-1" />
              Refresh Status
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64">
        {/* Top Navigation Bar */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-900">
                {navigationItems.find(item => isActive(item.href))?.name || 'Finance System'}
              </h1>
              <div className="text-sm text-gray-500">
                {navigationItems.find(item => isActive(item.href))?.description}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Button size="sm" variant="outline">
                  <Bell className="h-4 w-4 mr-1" />
                  Notifications
                </Button>
                <Button size="sm" variant="outline">
                  <RefreshCw className="h-4 w-4 mr-1" />
                  Refresh
                </Button>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">FM</span>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900">Finance Manager</p>
                  <p className="text-gray-500">finance@company.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default FinanceLayout;
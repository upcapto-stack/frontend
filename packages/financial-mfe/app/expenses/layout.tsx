'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Home,
  Plus,
  CheckCircle,
  Building2,
  CreditCard,
  Calculator,
  BarChart3,
  Settings,
  FileText,
  Users,
  DollarSign
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@etelios/shared/hooks/useAuth';

interface ExpenseLayoutProps {
  children: React.ReactNode;
}

const ExpenseLayout: React.FC<ExpenseLayoutProps> = ({ children }) => {
  const pathname = usePathname() ?? '';
  const { user, isReady } = useAuth();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const showResolvedUser = isHydrated && isReady;
  const displayName =
    (showResolvedUser
      ? user?.name?.trim() ||
        (user?.email?.trim() ? user.email.trim().split('@')[0] : '')
      : '') ||
    'User';
  const displayEmail = showResolvedUser ? user?.email?.trim() || 'No email' : 'No email';

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/expenses',
      icon: <Home className="h-4 w-4" />,
      description: 'Expense overview and quick stats'
    },
    {
      name: 'Submit Expense',
      href: '/expenses/submit',
      icon: <Plus className="h-4 w-4" />,
      description: 'Create new expense submission'
    },
    {
      name: 'Approvals',
      href: '/expenses/approvals',
      icon: <CheckCircle className="h-4 w-4" />,
      description: 'Multi-level approval workflow'
    },
    {
      name: 'Vendors',
      href: '/expenses/vendors',
      icon: <Building2 className="h-4 w-4" />,
      description: 'Vendor management system'
    },
    {
      name: 'Payments',
      href: '/expenses/payments',
      icon: <CreditCard className="h-4 w-4" />,
      description: 'Payment tracking and history'
    },
    {
      name: 'Tax Calculation',
      href: '/expenses/tax',
      icon: <Calculator className="h-4 w-4" />,
      description: 'Tax calculations and compliance'
    },
    {
      name: 'Analytics',
      href: '/expenses/analytics',
      icon: <BarChart3 className="h-4 w-4" />,
      description: 'Reports and analytics'
    }
  ];

  const isActive = (href: string) => {
    if (href === '/expenses') {
      return pathname === '/expenses';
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
              <h2 className="text-lg font-bold text-gray-900">Expense Management</h2>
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
                <span className="text-gray-600">Total Expenses:</span>
                <span className="font-medium">245</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">Pending Approvals:</span>
                <span className="font-medium text-yellow-600">12</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">This Month:</span>
                <span className="font-medium text-green-600">₹2.5L</span>
              </div>
            </div>
          </div>

          {/* Help & Support */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <h4 className="text-sm font-semibold text-blue-900">Need Help?</h4>
            </div>
            <p className="text-xs text-blue-700 mb-3">
              Access documentation and support resources
            </p>
            <Button size="sm" variant="outline" className="w-full text-xs">
              <Settings className="h-3 w-3 mr-1" />
              Help Center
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
                {navigationItems.find(item => isActive(item.href))?.name || 'Expense Management'}
              </h1>
              <div className="text-sm text-gray-500">
                {navigationItems.find(item => isActive(item.href))?.description}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900">{displayName}</p>
                  <p className="text-gray-500">{displayEmail}</p>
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

export default ExpenseLayout;
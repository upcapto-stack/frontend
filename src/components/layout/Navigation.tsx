'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Home, 
  Users, 
  Building2, 
  ShoppingCart, 
  Package, 
  DollarSign, 
  BarChart3, 
  Settings,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';

interface NavigationProps {
  userRole: 'super-admin' | 'company-admin' | 'manager' | 'employee' | 'customer';
}

export default function Navigation({ userRole }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const handleLogout = () => {
    // Clear user session
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('theme');
    // Redirect to login
    window.location.href = '/login';
  };

  const navigationItems = {
    'super-admin': [
      { name: 'Dashboard', href: '/super-admin', icon: Home },
      { name: 'Companies', href: '/super-admin/companies', icon: Building2 },
      { name: 'Users', href: '/super-admin/users', icon: Users },
      { name: 'Monitoring', href: '/super-admin/monitoring', icon: BarChart3 },
      { name: 'Settings', href: '/super-admin/settings', icon: Settings },
    ],
    'company-admin': [
      { name: 'Dashboard', href: '/company-admin', icon: Home },
      { name: 'Employees', href: '/company-admin/employees', icon: Users },
      { name: 'Sales', href: '/company-admin/sales', icon: ShoppingCart },
      { name: 'Inventory', href: '/company-admin/inventory', icon: Package },
      { name: 'Financial', href: '/company-admin/financial', icon: DollarSign },
      { name: 'Analytics', href: '/company-admin/analytics', icon: BarChart3 },
    ],
    'manager': [
      { name: 'Dashboard', href: '/manager', icon: Home },
      { name: 'Team', href: '/manager/team', icon: Users },
      { name: 'Store', href: '/manager/store', icon: Building2 },
      { name: 'Sales', href: '/manager/sales', icon: ShoppingCart },
      { name: 'Performance', href: '/manager/performance', icon: BarChart3 },
    ],
    'employee': [
      { name: 'Dashboard', href: '/employee', icon: Home },
      { name: 'Attendance', href: '/employee/attendance', icon: Users },
      { name: 'Payroll', href: '/employee/payroll', icon: DollarSign },
      { name: 'Tasks', href: '/employee/tasks', icon: Package },
      { name: 'Profile', href: '/employee/profile', icon: User },
    ],
    'customer': [
      { name: 'Dashboard', href: '/customer', icon: Home },
      { name: 'Orders', href: '/customer/orders', icon: ShoppingCart },
      { name: 'Profile', href: '/customer/profile', icon: User },
      { name: 'Support', href: '/customer/support', icon: Settings },
    ],
  };

  const currentItems = navigationItems[userRole] || [];

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <nav className="bg-white shadow-lg border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">E</span>
                </div>
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-900">ETELIOS</h1>
                <p className="text-xs text-gray-500">ERP Platform</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {currentItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-2">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">John Doe</p>
                <p className="text-xs text-gray-500 capitalize">{userRole.replace('-', ' ')}</p>
              </div>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50 rounded-lg mt-2">
              {currentItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      isActive(item.href)
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {item.name}
                  </Link>
                );
              })}
              <div className="border-t pt-4 mt-4">
                <div className="flex items-center px-3 py-2">
                  <User className="h-5 w-5 mr-3 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">John Doe</p>
                    <p className="text-xs text-gray-500 capitalize">{userRole.replace('-', ' ')}</p>
                  </div>
                </div>
                <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Building,
  Store,
  Users,
  DollarSign,
  Package,
  RefreshCw,
  BarChart3,
  Settings,
  Home,
  ChevronRight
} from 'lucide-react';

const navigation = [
  {
    name: 'Company Dashboard',
    href: '/company-dashboard',
    icon: Building,
    current: true
  },
  {
    name: 'Store Management',
    href: '/store-management',
    icon: Store,
    current: false
  },
  {
    name: 'Store Details',
    href: '/store-details',
    icon: Store,
    current: false
  },
  {
    name: 'Sales Team',
    href: '/sales-team-management',
    icon: Users,
    current: false
  },
  {
    name: 'Shared Operations',
    href: '/shared-operations',
    icon: RefreshCw,
    current: false
  }
];

const multiTenantNavigation = [
  {
    name: 'Multi-Tenant Admin',
    href: '/multi-tenant-admin',
    icon: Building,
    current: true
  },
  {
    name: 'Tenant Management',
    href: '/tenant-management',
    icon: Users,
    current: false
  },
  {
    name: 'Tenant Details',
    href: '/tenant-details',
    icon: Building,
    current: false
  },
  {
    name: 'Tenant Analytics',
    href: '/tenant-analytics',
    icon: BarChart3,
    current: false
  },
  {
    name: 'Tenant Billing',
    href: '/tenant-billing',
    icon: DollarSign,
    current: false
  },
  {
    name: 'Tenant Security',
    href: '/tenant-security',
    icon: Settings,
    current: false
  },
  {
    name: 'Tenant Support',
    href: '/tenant-support',
    icon: Users,
    current: false
  },
  {
    name: 'Tenant Settings',
    href: '/tenant-settings',
    icon: Settings,
    current: false
  }
];

export default function CompanyDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isCompanyDashboard = pathname?.includes('company-dashboard') || 
                           pathname?.includes('store-management') || 
                           pathname?.includes('store-details') || 
                           pathname?.includes('sales-team-management') || 
                           pathname?.includes('shared-operations');

  const isMultiTenant = pathname?.includes('multi-tenant-admin') || 
                       pathname?.includes('tenant-management') || 
                       pathname?.includes('tenant-details') || 
                       pathname?.includes('tenant-analytics') || 
                       pathname?.includes('tenant-billing') || 
                       pathname?.includes('tenant-security') || 
                       pathname?.includes('tenant-support') || 
                       pathname?.includes('tenant-settings');

  const currentNavigation = isCompanyDashboard ? navigation : multiTenantNavigation;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0`}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <Building className="h-8 w-8 text-blue-600" />
            <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
              {isCompanyDashboard ? 'Company' : 'Multi-Tenant'} Admin
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <nav className="mt-5 px-2">
          <div className="space-y-1">
            {currentNavigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Quick Actions */}
        <div className="mt-8 px-2">
          <h3 className="px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Quick Actions
          </h3>
          <div className="mt-2 space-y-1">
            <Link
              href="/company-dashboard"
              className="group flex items-center px-2 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              <Home className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
              Dashboard Home
            </Link>
            <Link
              href="/multi-tenant-admin"
              className="group flex items-center px-2 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              <Building className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
              Multi-Tenant Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8 dark:bg-gray-800 dark:border-gray-700">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-700 lg:hidden dark:text-gray-300"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1 items-center">
              <div className="flex items-center space-x-2">
                <ChevronRight className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-500">
                  {isCompanyDashboard ? 'Company Management' : 'Multi-Tenant Management'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <button
                type="button"
                className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500"
              >
                <span className="sr-only">View notifications</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="absolute inset-0 bg-gray-600 opacity-75"></div>
        </div>
      )}
    </div>
  );
}

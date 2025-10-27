'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Building,
  Store,
  Users,
  DollarSign,
  Package,
  RefreshCw,
  BarChart3,
  Settings,
  ArrowRight,
  TrendingUp,
  Activity,
  Shield,
  Globe
} from 'lucide-react';

export default function CompanyDashboardIndex() {
  const companyModules = [
    {
      title: 'Company Dashboard',
      description: 'Complete company overview with statistics and activities',
      href: '/company-dashboard',
      icon: Building,
      color: 'bg-blue-500',
      features: ['Company Statistics', 'Quick Actions', 'Recent Activities', 'Performance Charts']
    },
    {
      title: 'Store Management',
      description: 'Manage all company stores and locations',
      href: '/store-management',
      icon: Store,
      color: 'bg-green-500',
      features: ['Store Statistics', 'Add New Store', 'Store Table', 'Store Operations']
    },
    {
      title: 'Store Details',
      description: 'Detailed view of individual stores',
      href: '/store-details',
      icon: Store,
      color: 'bg-purple-500',
      features: ['Store Information', 'Store Statistics', 'Store Employees', 'Store Operations']
    },
    {
      title: 'Sales Team Management',
      description: 'Manage sales team performance and targets',
      href: '/sales-team-management',
      icon: Users,
      color: 'bg-orange-500',
      features: ['Sales Team Statistics', 'Add Team Member', 'Performance Tracking', 'Sales Analytics']
    },
    {
      title: 'Shared Operations',
      description: 'Manage shared operations across all stores',
      href: '/shared-operations',
      icon: RefreshCw,
      color: 'bg-cyan-500',
      features: ['Operations Dashboard', 'Operation Types', 'Recent Operations', 'Operation Flow']
    }
  ];

  const multiTenantModules = [
    {
      title: 'Multi-Tenant Admin',
      description: 'System overview and administrative controls for all tenants',
      href: '/multi-tenant-admin',
      icon: Building,
      color: 'bg-blue-500',
      features: ['System Overview', 'Quick Actions', 'Recent Activities', 'System Health']
    },
    {
      title: 'Tenant Management',
      description: 'Manage all tenants and their subscriptions',
      href: '/tenant-management',
      icon: Users,
      color: 'bg-green-500',
      features: ['Tenant Statistics', 'Add New Tenant', 'Tenant Table', 'Tenant Analytics']
    },
    {
      title: 'Tenant Details',
      description: 'Detailed view of individual tenants',
      href: '/tenant-details',
      icon: Building,
      color: 'bg-purple-500',
      features: ['Tenant Information', 'Tenant Statistics', 'Tenant Modules', 'Tenant Actions']
    },
    {
      title: 'Tenant Analytics',
      description: 'Comprehensive analytics and insights for all tenants',
      href: '/tenant-analytics',
      icon: BarChart3,
      color: 'bg-orange-500',
      features: ['Analytics Overview', 'Usage Trends', 'Top Tenants', 'Performance Insights']
    },
    {
      title: 'Tenant Billing',
      description: 'Manage billing and payments for all tenants',
      href: '/tenant-billing',
      icon: DollarSign,
      color: 'bg-yellow-500',
      features: ['Billing Statistics', 'Billing Configuration', 'Billing Records', 'Payment Methods']
    },
    {
      title: 'Tenant Security',
      description: 'Monitor and manage security across all tenants',
      href: '/tenant-security',
      icon: Shield,
      color: 'bg-red-500',
      features: ['Security Overview', 'Security Policies', 'Security Events', 'Security Insights']
    },
    {
      title: 'Tenant Support',
      description: 'Manage support tickets and customer service',
      href: '/tenant-support',
      icon: Users,
      color: 'bg-pink-500',
      features: ['Support Statistics', 'Support Tickets', 'Team Performance', 'Customer Satisfaction']
    },
    {
      title: 'Tenant Settings',
      description: 'Configure system settings and preferences',
      href: '/tenant-settings',
      icon: Settings,
      color: 'bg-gray-500',
      features: ['General Settings', 'Notifications', 'Security', 'Integrations']
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          🏢 Complete Company & Multi-Tenant Management System
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Comprehensive enterprise management system with company dashboards, store management, 
          sales teams, shared operations, and complete multi-tenant administration.
        </p>
      </div>

      {/* Company Management Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Building className="h-8 w-8 text-blue-600" />
            Company Management
          </h2>
          <Badge className="bg-blue-100 text-blue-800">5 Modules</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyModules.map((module, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${module.color} rounded-lg flex items-center justify-center`}>
                  <module.icon className="h-6 w-6 text-white" />
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {module.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {module.description}
              </p>
              <div className="space-y-2 mb-4">
                {module.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
                  </div>
                ))}
              </div>
              <Link href={module.href}>
                <Button className="w-full">
                  View Module
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>

      {/* Multi-Tenant Management Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Globe className="h-8 w-8 text-green-600" />
            Multi-Tenant Management
          </h2>
          <Badge className="bg-green-100 text-green-800">8 Modules</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {multiTenantModules.map((module, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${module.color} rounded-lg flex items-center justify-center`}>
                  <module.icon className="h-6 w-6 text-white" />
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {module.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {module.description}
              </p>
              <div className="space-y-2 mb-4">
                {module.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
                  </div>
                ))}
              </div>
              <Link href={module.href}>
                <Button className="w-full">
                  View Module
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>

      {/* System Overview */}
      <Card className="p-8 bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Complete Enterprise Management System
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            This comprehensive system provides everything needed to manage companies, stores, 
            sales teams, shared operations, and multi-tenant administration with complete 
            wireframe implementations.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">13 Complete Modules</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">All wireframes implemented</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Enterprise Features</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Complete business management</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Multi-Tenant Ready</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Complete tenant management</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

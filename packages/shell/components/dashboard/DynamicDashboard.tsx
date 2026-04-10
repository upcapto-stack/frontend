'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import dynamic from 'next/dynamic';
import { 
  User as UserIcon, 
  Building2, 
  Users, 
  DollarSign, 
  TrendingUp,
  TrendingDown,
  Package, 
  ShoppingCart,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  Clock,
  Calendar,
  FileText,
  Target,
  Award,
  BookOpen,
  Shield,
  Crown,
  Briefcase,
  Store,
  UserCheck,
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
  GraduationCap,
  PieChart,
  LineChart,
  Activity,
  AlertTriangle,
  UserPlus,
  UserMinus,
  Calculator,
  CreditCard,
  Banknote,
  Receipt,
  Warehouse,
  Truck,
  RefreshCw,
  ChevronDown
} from 'lucide-react';
import {
  coalesceEffectivePermissionStrings,
  effectivePermissionSet,
  hasAnyPermission,
  hasWildcard,
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
  TENANT_ADMIN_AREA_PERMISSION_CODES,
} from '@etelios/shared';
import { getNavTier } from '@etelios/shared/lib/hrms-nav-access';
import type { User, UserRole } from '@/lib/rbac';

// Dynamic import for WidgetRenderer (employee-tier dashboard with interactive widgets)
const WidgetRenderer = dynamic(() => import('@/components/dashboard/WidgetRenderer'), {
  loading: () => (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  ),
  ssr: false
});

interface DashboardWidget {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  color: string;
  /** String id for WidgetRenderer dynamic imports (employee dashboard) */
  component?: string;
  category?: string;
  permission?: {
    module: string;
    resource: string;
    action: string;
  };
  action?: {
    label: string;
    path: string;
  };
}

interface QuickAction {
  id: string;
  label: string;
  description: string;
  icon: React.ComponentType<any>;
  path: string;
  color: string;
  permission?: {
    module: string;
    resource: string;
    action: string;
  };
}

interface DashboardProps {
  user: User;
  widgets?: Array<{
    id: string;
    title: string;
    description?: string;
    component?: string;
    alwaysVisible?: boolean;
    permission?: {
      module: string;
      resource: string;
      action: string;
    };
    order?: number;
    category?: 'basic' | 'module' | 'analytics' | 'reports' | 'admin';
    icon?: string;
    color?: string;
    size?: 'small' | 'medium' | 'large' | 'full';
    value?: string | number;
    change?: string;
    trend?: 'up' | 'down' | 'neutral';
    action?: {
      label: string;
      path: string;
    };
  }>; // Widgets from registry
}

export default function DynamicDashboard({ user, widgets: propsWidgets }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  // Use widgets from props if provided, otherwise get from role
  const widgets = propsWidgets && propsWidgets.length > 0 
    ? propsWidgets 
    : getRoleWidgets(user);
  const quickActions = getRoleQuickActions(user);
  const notifications = getRoleNotifications(user);

  const permStrings = coalesceEffectivePermissionStrings({ permissions: user.permissions as unknown })
  const permSynth = { permissions: permStrings }
  const isPlatformOrTenantAdminArea =
    hasWildcard(effectivePermissionSet(permSynth)) ||
    hasAnyPermission(permSynth, [...PLATFORM_SUPER_ADMIN_PERMISSION_CODES]) ||
    hasAnyPermission(permSynth, [...TENANT_ADMIN_AREA_PERMISSION_CODES])
  const navTier = getNavTier({ permissions: permStrings })
  const isEmployeeRole = !isPlatformOrTenantAdminArea && navTier === 'employee'

  useEffect(() => {
    console.log('DynamicDashboard - Nav tier:', navTier)
    console.log('DynamicDashboard - Widgets received:', widgets)
    console.log('DynamicDashboard - Widgets with component:', widgets.filter(w => w.component))
  }, [widgets, user, navTier])

  const widgetsWithComponent = widgets.filter(w => w.component)
  const hasInteractiveWidgets = widgetsWithComponent.length > 0

  // If employee role with interactive widgets, use WidgetRenderer
  if (isEmployeeRole && hasInteractiveWidgets) {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-8 py-6" style={{ textAlign: 'left' }}>
        {/* Dashboard Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user.name || 'Employee'}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage your workday, tasks, and performance
          </p>
        </div>

        {/* Widget Renderer for interactive widgets */}
        {widgetsWithComponent.length > 0 ? (
          <WidgetRenderer 
            user={user} 
            widgets={widgetsWithComponent.map((w) => ({
              ...w,
              component: w.component ?? w.id,
            })) as Array<{
              id: string
              title: string
              description?: string
              component: string
              alwaysVisible?: boolean
              category?: string
              icon?: string
              color?: string
              size?: 'small' | 'medium' | 'large' | 'full'
            }>}
            role={navTier}
          />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No widgets available</p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
              Total widgets: {widgets.length}
            </p>
          </div>
        )}
      </div>
    );
  }

  // Otherwise, use existing static widget display
  return (
    <div className="w-full">
      {/* Dashboard Header */}
      <div className="mb-6">
        <p className="text-lg font-semibold text-gray-900 dark:text-white">
          Welcome back, {user.name || 'Employee'}
        </p>
      </div>

      {/* Main Content */}
      <div className="w-full">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 mt-6">
              {/* Quick Actions */}
              {quickActions && quickActions.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {quickActions.map((action) => (
                      <Card key={action.id} className="hover:shadow-xl transition-all duration-200 cursor-pointer group border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                        <CardContent className="p-5">
                          <div className="flex items-center space-x-4">
                            <div className={`p-3 rounded-xl ${action.color} shadow-md group-hover:scale-110 transition-transform`}>
                              <action.icon className="h-6 w-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-base text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {action.label}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                {action.description}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Widgets Grid - Grouped by Category */}
              {(() => {
                // Group widgets by category
                const widgetsByCategory = widgets.reduce((acc, widget) => {
                  const category = String(widget.category || 'module')
                  if (!acc[category]) {
                    acc[category] = []
                  }
                  acc[category].push(widget as DashboardWidget)
                  return acc
                }, {} as Record<string, DashboardWidget[]>)

                return Object.entries(widgetsByCategory).map(([category, categoryWidgets]) => (
                  <div key={category} className="space-y-4">
                    {/* Category Header */}
                    {category !== 'basic' && (
                      <div className="flex items-center space-x-2">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                          {category === 'module' ? 'Module Features' : category}
                        </h2>
                        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
                      </div>
                    )}
                    
                    {/* Widgets Grid */}
                    <div className={`grid grid-cols-1 md:grid-cols-2 ${category === 'basic' ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} gap-6`}>
                      {categoryWidgets.map((widget: any) => {
                        // Get icon component dynamically
                        const IconComponent = getIconComponent(widget.icon || 'Activity')
                        
                        return (
                          <Card key={widget.id} className="hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                              <CardTitle className="text-base font-semibold text-gray-900 dark:text-white">
                                {widget.title}
                              </CardTitle>
                              <div className={`p-2.5 rounded-lg ${widget.color || 'bg-gradient-to-br from-blue-500 to-blue-600'} shadow-sm`}>
                                <IconComponent className="h-5 w-5 text-white" />
                              </div>
                            </CardHeader>
                            <CardContent className="pt-0">
                              {widget.description && (
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                  {widget.description}
                                </p>
                              )}
                              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                {widget.value || '—'}
                              </div>
                              {widget.change && (
                                <div className="flex items-center text-sm font-medium mt-2">
                                  <TrendingUp className={`h-4 w-4 mr-1 ${
                                    widget.trend === 'up' ? 'text-green-500' : 
                                    widget.trend === 'down' ? 'text-red-500' : 'text-gray-500'
                                  }`} />
                                  <span className={
                                    widget.trend === 'up' ? 'text-green-600 dark:text-green-400' : 
                                    widget.trend === 'down' ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'
                                  }>
                                    {widget.change}
                                  </span>
                                </div>
                              )}
                              {widget.action && (
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="mt-3 w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:text-blue-300 dark:hover:bg-blue-900/20"
                                >
                                  {widget.action.label} →
                                </Button>
                              )}
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  </div>
                ))
              })()}

              {/* Notifications */}
              {notifications.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Bell className="h-5 w-5 mr-2" />
                      Recent Notifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {notifications.map((notification, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className={`p-1 rounded-full ${notification.type === 'success' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                            {notification.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {notification.title}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                              {notification.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="analytics">
              <Card>
                <CardHeader>
                  <CardTitle>Analytics Dashboard</CardTitle>
                  <CardDescription>
                    Detailed analytics and insights for your role
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Analytics charts will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports">
              <Card>
                <CardHeader>
                  <CardTitle>Reports Center</CardTitle>
                  <CardDescription>
                    Generate and download reports based on your permissions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Report generation interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>Settings & Preferences</CardTitle>
                  <CardDescription>
                    Configure your dashboard and system preferences
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Settings interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
      </div>
    </div>
  );
}

// Navigation Item Component
function NavigationItem({ item, user }: { item: any; user: User }) {
  const [isOpen, setIsOpen] = useState(false);

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
        >
          <span className="flex items-center">
            {item.icon && <item.icon className="h-4 w-4 mr-2" />}
            {item.label}
          </span>
          <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        {isOpen && (
          <div className="ml-4 mt-1 space-y-1">
            {item.children.map((child: any, index: number) => (
              <NavigationItem key={index} item={child} user={user} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <a
      href={item.path}
      className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
    >
      {item.icon && <item.icon className="h-4 w-4 mr-2" />}
      {item.label}
    </a>
  );
}

// Helper functions
function getRoleTitle(role: UserRole): string {
  const titles: Record<UserRole, string> = {
    'super-admin': 'Super Admin',
    admin: 'Admin',
    'tenant-admin': 'Tenant Admin',
    'hr-head': 'HR Head',
    'finance-head': 'Finance Head',
    'sales-head': 'Sales Head',
    'inventory-head': 'Inventory Head',
    'manager': 'Manager',
    'hr-manager': 'HR Manager',
    'finance-manager': 'Finance Manager',
    'sales-manager': 'Sales Manager',
    'store-manager': 'Store Manager',
    'hr-staff': 'HR Staff',
    'finance-staff': 'Finance Staff',
    'sales-staff': 'Sales Staff',
    'store-staff': 'Store Staff',
    'employee': 'Employee',
    'customer': 'Customer',
  };
  return titles[role] || 'User';
}

function getRoleWidgets(user: User): DashboardWidget[] {
  // This function is kept for backward compatibility
  // Widgets are now provided via props from WidgetRegistry
  return [];
}

function getRoleQuickActions(user: User): QuickAction[] {
  // This would return role-specific quick actions
  // Implementation based on the detailed requirements
  return [];
}

function getRoleNotifications(user: User): any[] {
  // This would return role-specific notifications
  return [];
}

function getRoleNavigation(user: User): any[] {
  // This would return role-specific navigation
  return [];
}

// Helper function to get icon component by name
function getIconComponent(iconName: string): React.ComponentType<any> {
  const iconMap: Record<string, React.ComponentType<any>> = {
    Briefcase,
    Clock,
    Calendar,
    Users,
    UserCheck,
    Award,
    GraduationCap,
    DollarSign,
    TrendingUp,
    TrendingDown,
    AlertCircle,
    PieChart,
    Package,
    ShoppingCart,
    BarChart3,
    FileText,
    Activity,
    Target,
    AlertTriangle,
    CheckCircle,
    Building2,
    Store,
    UserPlus,
    UserMinus,
    Shield,
    Crown,
    Zap,
    Star,
    Plus,
    Eye,
    Edit,
    Trash2,
    Download,
    Upload,
    Filter,
    MoreHorizontal,
    Menu,
    X,
    Home: Building2,
    Settings,
    Bell,
    Search,
    Calculator,
    CreditCard,
    Banknote,
    Receipt,
    Warehouse,
    Truck,
    RefreshCw
  }
  
  return iconMap[iconName] || Activity
}

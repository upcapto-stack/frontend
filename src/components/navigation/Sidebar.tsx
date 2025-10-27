'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  DollarSign,
  ShoppingCart,
  Package,
  BarChart3,
  Settings,
  Bell,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Building2,
  Calendar,
  FileText,
  CreditCard,
  TrendingUp,
  Shield,
  Database,
  Globe,
  MessageSquare,
  Camera,
  MapPin,
  Clock,
  Award,
  Heart,
  Wallet,
  Gift,
  Phone,
  Mail,
  Search,
  Filter,
  Download,
  Upload,
  Plus,
  Edit,
  Trash2,
  Eye,
  MoreHorizontal,
  Calculator,
  AlertTriangle
} from 'lucide-react';

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  badge?: string | number;
  children?: MenuItem[];
  roles?: string[];
}

const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard className="h-5 w-5" />,
    href: '/dashboard',
  },
  {
    id: 'hr',
    label: 'HR Management',
    icon: <Users className="h-5 w-5" />,
    children: [
      {
        id: 'employees',
        label: 'Employees',
        icon: <Users className="h-4 w-4" />,
        href: '/hr/employees',
      },
      {
        id: 'attendance',
        label: 'Attendance',
        icon: <Clock className="h-4 w-4" />,
        href: '/hr/attendance',
      },
      {
        id: 'payroll',
        label: 'Payroll',
        icon: <DollarSign className="h-4 w-4" />,
        href: '/hr/payroll',
      },
      {
        id: 'leaves',
        label: 'Leaves',
        icon: <Calendar className="h-4 w-4" />,
        href: '/hr/leaves',
      },
      {
        id: 'performance',
        label: 'Performance',
        icon: <Award className="h-4 w-4" />,
        href: '/hr/performance',
      },
    ],
  },
  {
    id: 'crm',
    label: 'CRM',
    icon: <Heart className="h-5 w-5" />,
    children: [
      {
        id: 'customers',
        label: 'Customers',
        icon: <Users className="h-4 w-4" />,
        href: '/crm/customers',
      },
      {
        id: 'loyalty',
        label: 'Loyalty',
        icon: <Gift className="h-4 w-4" />,
        href: '/crm/loyalty',
      },
      {
        id: 'wallet',
        label: 'Wallet',
        icon: <Wallet className="h-4 w-4" />,
        href: '/crm/wallet',
      },
      {
        id: 'appointments',
        label: 'Appointments',
        icon: <Calendar className="h-4 w-4" />,
        href: '/crm/appointments',
      },
      {
        id: 'communications',
        label: 'Communications',
        icon: <MessageSquare className="h-4 w-4" />,
        href: '/crm/communications',
      },
    ],
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: <Package className="h-5 w-5" />,
    children: [
      {
        id: 'products',
        label: 'Products',
        icon: <Package className="h-4 w-4" />,
        href: '/inventory/products',
      },
      {
        id: 'stock',
        label: 'Stock',
        icon: <Database className="h-4 w-4" />,
        href: '/inventory/stock',
      },
      {
        id: 'transfers',
        label: 'Transfers',
        icon: <Globe className="h-4 w-4" />,
        href: '/inventory/transfers',
      },
      {
        id: 'suppliers',
        label: 'Suppliers',
        icon: <Building2 className="h-4 w-4" />,
        href: '/inventory/suppliers',
      },
    ],
  },
  {
    id: 'sales',
    label: 'Sales',
    icon: <ShoppingCart className="h-5 w-5" />,
    children: [
      {
        id: 'orders',
        label: 'Orders',
        icon: <ShoppingCart className="h-4 w-4" />,
        href: '/sales/orders',
      },
      {
        id: 'pos',
        label: 'POS',
        icon: <CreditCard className="h-4 w-4" />,
        href: '/sales/pos',
      },
      {
        id: 'invoices',
        label: 'Invoices',
        icon: <FileText className="h-4 w-4" />,
        href: '/sales/invoices',
      },
      {
        id: 'returns',
        label: 'Returns',
        icon: <Package className="h-4 w-4" />,
        href: '/sales/returns',
      },
    ],
  },
  {
    id: 'financial',
    label: 'Financial',
    icon: <DollarSign className="h-5 w-5" />,
    children: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: <BarChart3 className="h-4 w-4" />,
        href: '/finance/dashboard',
      },
      {
        id: 'pl',
        label: 'P&L Statement',
        icon: <TrendingUp className="h-4 w-4" />,
        href: '/finance/pl',
      },
      {
        id: 'expenses',
        label: 'Expenses',
        icon: <DollarSign className="h-4 w-4" />,
        href: '/finance/expenses',
      },
      {
        id: 'budget',
        label: 'Budget',
        icon: <BarChart3 className="h-4 w-4" />,
        href: '/finance/budget',
      },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: <BarChart3 className="h-5 w-5" />,
    href: '/analytics',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: <Settings className="h-5 w-5" />,
    children: [
      {
        id: 'users',
        label: 'Users',
        icon: <Users className="h-4 w-4" />,
        href: '/admin/users',
      },
      {
        id: 'roles',
        label: 'Roles',
        icon: <Shield className="h-4 w-4" />,
        href: '/admin/roles',
      },
      {
        id: 'permissions',
        label: 'Permissions',
        icon: <Shield className="h-4 w-4" />,
        href: '/admin/permissions',
      },
    ],
  },
];

export function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const handleSettings = () => {
    // Navigate to settings
    window.location.href = '/settings';
  };

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  const renderMenuItem = (item: MenuItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const isActiveItem = item.href ? isActive(item.href) : false;

    return (
      <div key={item.id}>
        {item.href ? (
          <Link
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
              isActiveItem
                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800',
              level > 0 && 'ml-4',
              collapsed && 'justify-center'
            )}
          >
            {item.icon}
            {!collapsed && (
              <>
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <Badge variant="secondary" className="text-xs">
                    {item.badge}
                  </Badge>
                )}
              </>
            )}
          </Link>
        ) : (
          <button
            onClick={() => hasChildren && toggleExpanded(item.id)}
            className={cn(
              'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors w-full text-left',
              'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800',
              level > 0 && 'ml-4',
              collapsed && 'justify-center'
            )}
          >
            {item.icon}
            {!collapsed && (
              <>
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <Badge variant="secondary" className="text-xs">
                    {item.badge}
                  </Badge>
                )}
                {hasChildren && (
                  <ChevronRight
                    className={cn(
                      'h-4 w-4 transition-transform',
                      isExpanded && 'rotate-90'
                    )}
                  />
                )}
              </>
            )}
          </button>
        )}

        {hasChildren && isExpanded && !collapsed && (
          <div className="mt-1 space-y-1">
            {item.children?.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={cn(
        'flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Etelios</h1>
              <p className="text-xs text-gray-500">ERP System</p>
            </div>
          </div>
        )}
        {onToggle && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="p-1"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map(item => renderMenuItem(item))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-gray-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">John Doe</p>
              <p className="text-xs text-gray-500 truncate">Admin</p>
            </div>
            <Button variant="ghost" size="sm" onClick={handleSettings}>
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

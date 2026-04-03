'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, Home, Search, Package, ShoppingCart, Users, DollarSign, Clock, BarChart3, Settings, Eye, Zap, Star, User, Wallet, Info, Settings as SettingsIcon, Eye as EyeIcon, Search as SearchIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Clock as ClockIcon, Zap as ZapIcon, Star as StarIcon, Wallet as WalletIcon, Home as HomeIcon, Info as InfoIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

interface BreadcrumbItem {
  label: string
  href: string
  icon?: React.ComponentType<any>
  isActive?: boolean
}

// Route mapping for beautiful breadcrumbs
const routeMap: Record<string, { label: string; icon: React.ComponentType<any> }> = {
  // Core Business
  'catalog': { label: 'Catalog', icon: Package },
  'products': { label: 'Products', icon: Package },
  'orders': { label: 'Orders', icon: ShoppingCart },
  'inventory': { label: 'Inventory', icon: Package },
  'stock': { label: 'Stock', icon: Package },
  'crm': { label: 'CRM', icon: Users },
  'customers': { label: 'Customers', icon: Users },
  'loyalty': { label: 'Loyalty', icon: Star },
  'finance': { label: 'Finance', icon: DollarSign },
  'invoices': { label: 'Invoices', icon: DollarSign },
  'hr': { label: 'HR', icon: Users },
  'attendance': { label: 'Attendance', icon: Clock },
  'procurement': { label: 'Procurement', icon: Package },
  'purchase-orders': { label: 'Purchase Orders', icon: Package },
  
  // POS & E-commerce
  'pos': { label: 'POS', icon: ShoppingCart },
  'shift-management': { label: 'Shift Management', icon: Clock },
  'storefront': { label: 'Storefront', icon: Eye },
  'cart': { label: 'Cart', icon: ShoppingCart },
  
  // Customer Portal
  'customer': { label: 'Customer', icon: Users },
  'wallet': { label: 'Wallet', icon: DollarSign },
  
  // Vertical Packs
  'optical': { label: 'Optical', icon: Eye },
  'rx-capture': { label: 'Rx Capture', icon: Eye },
  'lens-wizard': { label: 'Lens Wizard', icon: Eye },
  'lims': { label: 'LIMS', icon: Package },
  'grocery': { label: 'Grocery', icon: Package },
  'batch-expiry': { label: 'Batch/Expiry', icon: Clock },
  'weighted-items': { label: 'Weighted Items', icon: Package },
  'qsr': { label: 'QSR', icon: Zap },
  'kitchen-display': { label: 'Kitchen Display', icon: Eye },
  'table-service': { label: 'Table Service', icon: Users },
  'combos': { label: 'Combos', icon: Package },
  
  // Dashboards
  'dashboard': { label: 'Dashboard', icon: BarChart3 },
  'admin': { label: 'Admin', icon: Settings },
  'manager': { label: 'Manager', icon: Users },
  'employee': { label: 'Employee', icon: Users },
  'superadmin': { label: 'Super Admin', icon: Settings },
  'tenant-admin': { label: 'Admin Dashboard', icon: Settings },
  
  // Analytics
  'analytics': { label: 'Analytics', icon: BarChart3 },
  'reports': { label: 'Reports', icon: BarChart3 },
  'metrics': { label: 'Metrics', icon: BarChart3 },
  'kpi': { label: 'KPI', icon: BarChart3 },
  'statistics': { label: 'Statistics', icon: BarChart3 },
  'bi': { label: 'Business Intelligence', icon: BarChart3 },
  'predictive': { label: 'Predictive Analytics', icon: BarChart3 },
  'real-time': { label: 'Real-time Analytics', icon: BarChart3 },
  'mining': { label: 'Data Mining', icon: Search },
  'etl': { label: 'ETL', icon: Package },
  'quality': { label: 'Data Quality', icon: Star },
  'governance': { label: 'Data Governance', icon: Settings },
  'lineage': { label: 'Data Lineage', icon: BarChart3 },
  'mdm': { label: 'Master Data Management', icon: Package },
  'privacy': { label: 'Data Privacy', icon: Settings },
  'visualization': { label: 'Visualization', icon: Eye },
  'dashboard-builder': { label: 'Dashboard Builder', icon: BarChart3 },
  'report-builder': { label: 'Report Builder', icon: BarChart3 },
  'trends': { label: 'Trends', icon: BarChart3 },
  'insights': { label: 'Insights', icon: Eye },
  'integration': { label: 'Integration', icon: Package },
  'export': { label: 'Export', icon: Package },
  'scheduling': { label: 'Scheduling', icon: Clock },
  'alerting': { label: 'Alerting', icon: Zap },
  'benchmarking': { label: 'Benchmarking', icon: BarChart3 },
  
  // Admin
  'admin-god': { label: 'Super Admin', icon: Settings },
  'users': { label: 'Users', icon: Users },
  'tenants': { label: 'Tenants', icon: Users },
  'theme-customizer': { label: 'Theme Customizer', icon: Settings },
  'theme-manager': { label: 'Theme Manager', icon: Settings },
  'domain-mapping': { label: 'Domain Mapping', icon: Settings },
  'tenant-branding': { label: 'Tenant Branding', icon: Settings },
  'super-admin': { label: 'Super Admin', icon: Settings },
  
  // Auth
  'login': { label: 'Login', icon: Settings },
  'register': { label: 'Register', icon: Settings },
  'forgot-password': { label: 'Forgot Password', icon: Settings },
  'reset-password': { label: 'Reset Password', icon: Settings },
  'profile': { label: 'Profile', icon: Users },
  'settings': { label: 'Settings', icon: Settings }
}

export default function SmartBreadcrumbs() {
  const pathname = usePathname()
  
  // Generate breadcrumb items from pathname
  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const segments = (pathname ?? '').split('/').filter(Boolean)
    const breadcrumbs: BreadcrumbItem[] = []
    
    // Always start with home
    breadcrumbs.push({
      label: 'Home',
      href: '/',
      icon: Home,
      isActive: (pathname ?? '') === '/'
    })
    
    // Build breadcrumbs from segments
    let currentPath = ''
    segments.forEach((segment, index) => {
      currentPath += `/${segment}`
      const isLast = index === segments.length - 1
      
      // Get route info from mapping
      const routeInfo = routeMap[segment]
      const label = routeInfo?.label || segment.charAt(0).toUpperCase() + segment.slice(1)
      const icon = routeInfo?.icon
      
      breadcrumbs.push({
        label,
        href: currentPath,
        icon,
        isActive: isLast
      })
    })
    
    return breadcrumbs
  }
  
  const breadcrumbs = generateBreadcrumbs()
  
  if (breadcrumbs.length <= 1) return null
  
  return (
    <nav className="flex items-center space-x-1 text-sm text-gray-200 bg-white dark:bg-gray-900 border-b border-white/20 px-4 py-2">
      {breadcrumbs.map((item, index) => (
        <div key={item.href} className="flex items-center">
          {index > 0 && (
            <ChevronRight className="h-4 w-4 text-gray-200 mx-1" />
          )}
          
          {item.isActive ? (
            <div className="flex items-center space-x-1 text-white font-medium">
              {item.icon && <item.icon className="h-4 w-4" />}
              <span>{item.label}</span>
            </div>
          ) : (
            <Link 
              href={item.href}
              className="flex items-center space-x-1 hover:text-blue-400 dark:hover:text-blue-400 transition-colors"
            >
              {item.icon && <item.icon className="h-4 w-4" />}
              <span>{item.label}</span>
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}

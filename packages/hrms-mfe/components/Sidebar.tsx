'use client'

import { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { LucideIcon } from 'lucide-react'
import { coalesceEffectivePermissionStrings, useAuthStore } from '@etelios/shared'
import { getDisplayName } from '@/lib/auth-helpers'
import { getNavTier, canSeeNavItem, type NavTier } from '@etelios/shared/lib/hrms-nav-access'
import { 
  Home,
  Users,
  Clock,
  DollarSign,
  Heart,
  BarChart3,
  Building2,
  Building,
  ArrowRightLeft,
  Package,
  FileText,
  Shield,
  UserPlus,
  Calendar,
  Award,
  Settings,
  ChevronDown,
  ChevronRight,
  LogIn,
  MinusCircle,
  Timer,
  Store,
  Gift,
  ScrollText,
  Target,
  CheckCircle,
  Activity,
  TrendingUp,
  AlertTriangle,
  ListTodo,
  PlusCircle,
  ClipboardCheck,
  Crown,
  BookMarked,
  Briefcase,
  History,
} from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

type NavChild = {
  name: string
  href: string
  icon: LucideIcon
  minTier: NavTier
}

type NavItem =
  | {
      name: string
      href: string
      icon: LucideIcon
      badge: string | null
      minTier: NavTier
    }
  | {
      name: string
      icon: LucideIcon
      badge: string | null
      minTier: NavTier
      children: NavChild[]
    }

/** Employee-facing task links open with `view=employee` so pages use the lighter layout. */
function withEmployeeTaskView(href: string, tier: NavTier): string {
  if (tier !== 'employee' || !href.startsWith('/tasks')) return href
  if (href.includes('view=employee')) return href
  return href.includes('?') ? `${href}&view=employee` : `${href}?view=employee`
}

const SIDEBAR_SOURCE: NavItem[] = [
  {
    name: 'Dashboard',
    href: '/',
    icon: Home,
    badge: null,
    minTier: 'employee',
  },
  {
    name: 'Employee Management',
    href: '/employees',
    icon: Users,
    badge: 'New',
    minTier: 'manager',
  },
  {
    name: 'JTS - Jobs & Performance',
    icon: Target,
    badge: 'New',
    minTier: 'employee',
    children: [
      { name: 'My Tasks', href: '/tasks', icon: ListTodo, minTier: 'employee' },
      { name: 'Create Task', href: '/tasks/create', icon: PlusCircle, minTier: 'employee' },
      { name: 'Task Board', href: '/tasks/board', icon: Activity, minTier: 'employee' },
      { name: 'My Workday', href: '/my-workday', icon: Briefcase, minTier: 'employee' },
      { name: 'Performance Reviews', href: '/tasks/reviews', icon: FileText, minTier: 'employee' },
      { name: 'Review Queue', href: '/tasks/review-queue', icon: ClipboardCheck, minTier: 'employee' },
      { name: 'Task Approvals', href: '/tasks/approvals', icon: CheckCircle, minTier: 'manager' },
      { name: 'SLA Alerts', href: '/sla/alerts', icon: AlertTriangle, minTier: 'employee' },
      { name: 'Performance Analytics', href: '/tasks/analytics', icon: BarChart3, minTier: 'manager' },
      { name: 'Unified Workforce', href: '/workforce/workday', icon: Activity, minTier: 'manager' },
      { name: 'SLA Configuration', href: '/sla/config', icon: Settings, minTier: 'hr' },
      { name: 'JTS Policy', href: '/tasks/policy', icon: BookMarked, minTier: 'manager' },
      { name: 'Founder Console', href: '/tasks/founder-console', icon: Crown, minTier: 'admin' },
    ],
  },
  {
    name: 'Departments',
    href: '/hr/departments',
    icon: Building2,
    badge: null,
    minTier: 'hr',
  },
  {
    name: 'Org Chart',
    href: '/hr/org-chart',
    icon: Building,
    badge: null,
    minTier: 'manager',
  },
  {
    name: 'Attendance',
    icon: Clock,
    badge: null,
    minTier: 'employee',
    children: [
      { name: 'Overview', href: '/attendance', icon: Clock, minTier: 'employee' },
      { name: 'History & summary', href: '/attendance/history', icon: History, minTier: 'employee' },
    ],
  },
  {
    name: 'Time Tracking',
    href: '/hr/time-tracking',
    icon: Timer,
    badge: null,
    minTier: 'employee',
  },
  {
    name: 'Leave Management',
    href: '/hr/leave/dashboard',
    icon: Calendar,
    badge: null,
    minTier: 'employee',
  },
  {
    name: 'Payroll',
    href: '/payroll',
    icon: DollarSign,
    badge: null,
    minTier: 'employee',
  },
  {
    name: 'Deductions',
    href: '/payroll/deductions/manage',
    icon: MinusCircle,
    badge: null,
    minTier: 'hr',
  },
  {
    name: 'Benefits',
    href: '/benefits',
    icon: Heart,
    badge: null,
    minTier: 'employee',
  },
  {
    name: 'Performance',
    href: '/performance',
    icon: Award,
    badge: null,
    minTier: 'employee',
  },
  {
    name: 'Recruitment',
    href: '/recruitment',
    icon: UserPlus,
    badge: null,
    minTier: 'hr',
  },
  {
    name: 'Onboarding',
    href: '/employees/onboarding',
    icon: LogIn,
    badge: null,
    minTier: 'hr',
  },
  {
    name: 'Training',
    href: '/training',
    icon: Award,
    badge: null,
    minTier: 'employee',
  },
  {
    name: 'Stores',
    href: '/stores',
    icon: Store,
    badge: null,
    minTier: 'manager',
  },
  {
    name: 'Transfers',
    href: '/transfers',
    icon: ArrowRightLeft,
    badge: null,
    minTier: 'hr',
  },
  {
    name: 'Roster',
    href: '/roster',
    icon: Calendar,
    badge: null,
    minTier: 'manager',
  },
  {
    name: 'F&F (Full & Final)',
    href: '/fnf',
    icon: FileText,
    badge: null,
    minTier: 'hr',
  },
  {
    name: 'Incentive',
    href: '/incentive',
    icon: Gift,
    badge: null,
    minTier: 'hr',
  },
  {
    name: 'Statutory',
    href: '/statutory',
    icon: Shield,
    badge: null,
    minTier: 'employee',
  },
  {
    name: 'Compliance',
    href: '/compliance',
    icon: Shield,
    badge: null,
    minTier: 'hr',
  },
  {
    name: 'HR Letters',
    href: '/letters',
    icon: ScrollText,
    badge: null,
    minTier: 'hr',
  },
  {
    name: 'Reports',
    href: '/reports',
    icon: BarChart3,
    badge: null,
    minTier: 'manager',
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
    badge: null,
    minTier: 'employee',
  },
  {
    name: 'Permission matrix',
    href: '/settings/permission-matrix',
    icon: Shield,
    badge: null,
    minTier: 'hr',
  },
]

function filterNavForTier(source: NavItem[], tier: NavTier): NavItem[] {
  const out: NavItem[] = []
  for (const item of source) {
    if ('children' in item) {
      const children = item.children
        .filter((c) => canSeeNavItem(tier, c.minTier))
        .map((c) => ({
          ...c,
          href: withEmployeeTaskView(c.href, tier),
        }))
      if (children.length === 0) continue
      out.push({ ...item, children })
      continue
    }
    if (!canSeeNavItem(tier, item.minTier)) continue
    out.push({
      ...item,
      href: withEmployeeTaskView(item.href, tier),
    })
  }
  return out
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useAuthStore()
  const [expandedSections, setExpandedSections] = useState<string[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setHydrated(true)
  }, [])

  // Keep SSR and first client render identical to avoid hydration mismatch.
  const displayName = hydrated ? getDisplayName(user ?? null) : 'User'
  const displayEmail = hydrated ? user?.email || '' : ''

  const navTier = hydrated
    ? getNavTier({ permissions: coalesceEffectivePermissionStrings(user ?? null) })
    : 'employee'
  // Render a deterministic placeholder nav until hydration completes.
  const navigationItems = useMemo((): NavItem[] => {
    return hydrated ? filterNavForTier(SIDEBAR_SOURCE, navTier) : []
  }, [hydrated, navTier])

  const toggleSection = (sectionName: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionName)
        ? prev.filter(name => name !== sectionName)
        : [...prev, sectionName]
    )
  }

  /** Highlight only when path equals link base (ignore query), so /tasks ≠ /tasks/board. */
  const isActive = (href: string) => pathname === href.split('?')[0]

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 lg:flex-shrink-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">HR</span>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white">HRMS</span>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-1 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-2">
            <div className="px-3 space-y-0.5">
              {!hydrated && (
                <>
                  <div className="h-8 rounded-md bg-gray-100 dark:bg-gray-700 animate-pulse" />
                  <div className="h-8 rounded-md bg-gray-100 dark:bg-gray-700 animate-pulse" />
                  <div className="h-8 rounded-md bg-gray-100 dark:bg-gray-700 animate-pulse" />
                </>
              )}
              {navigationItems.map((item) => {
                if ('children' in item) {
                  const isExpanded = expandedSections.includes(item.name.toLowerCase().replace(' ', '-'))
                  return (
                    <div key={item.name}>
                      <button
                        onClick={() => toggleSection(item.name.toLowerCase().replace(' ', '-'))}
                        className={`flex items-center justify-between w-full px-2 py-1.5 text-sm font-medium rounded-md transition-colors ${
                          isExpanded || item.children.some((child) => isActive(child.href))
                            ? 'bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <item.icon className="h-4 w-4" />
                          <span className="text-sm">{item.name}</span>
                          {item.badge && (
                            <span className="px-1.5 py-0.5 text-xs font-medium bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300 rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </button>
                      {isExpanded && (
                        <div className="ml-6 mt-1 space-y-0.5 border-l-2 border-gray-200 dark:border-gray-700 pl-3">
                          {item.children.map((child: NavChild) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={`flex items-center space-x-2 px-2 py-1.5 text-sm rounded-md transition-colors ${
                                isActive(child.href)
                                  ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 font-medium'
                                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                              }`}
                            >
                              <child.icon className="h-4 w-4" />
                              <span>{child.name}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                }

                const isExternal = item.href?.startsWith('http://') || item.href?.startsWith('https://')
                
                if (isExternal) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between px-2 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        isActive(item.href)
                          ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <item.icon className="h-4 w-4" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 text-xs font-medium bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </a>
                  )
                }
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-2 py-1.5 text-sm font-medium rounded-md transition-colors ${
                      isActive(item.href)
                        ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <item.icon className="h-4 w-4" />
                      <span className="text-sm">{item.name}</span>
                    </div>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-xs font-medium bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>
          </nav>

          {/* Sidebar footer */}
          <div className="p-3 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-medium">
                  {(displayName || 'U').charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-900 dark:text-white truncate">
                  {displayName}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {displayEmail || '—'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

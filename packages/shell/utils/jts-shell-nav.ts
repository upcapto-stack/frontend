import type { NavTier } from '@etelios/shared/lib/hrms-nav-access'
import { canSeeNavItem } from '@etelios/shared/lib/hrms-nav-access'
import type { LucideIcon } from 'lucide-react'
import {
  Activity,
  AlertTriangle,
  BarChart3,
  BookMarked,
  Briefcase,
  CheckCircle,
  ClipboardCheck,
  Crown,
  FileText,
  PlusCircle,
  Settings,
} from 'lucide-react'
import { buildMicroserviceUrlWithToken } from '../lib/microservice-urls-with-token'

/** Mirrors HRMS `Sidebar` JTS children order and `minTier` (packages/hrms-mfe/components/Sidebar.tsx). */
export type JtsShellNavLeaf = {
  id: string
  label: string
  icon: LucideIcon
  path: string
  minTier: NavTier
}

export const JTS_SHELL_NAV_LEAVES: JtsShellNavLeaf[] = [
  { id: 'jts-tasks', label: 'My Tasks', icon: CheckCircle, path: '/tasks', minTier: 'employee' },
  { id: 'jts-create', label: 'Create Task', icon: PlusCircle, path: '/tasks/create', minTier: 'employee' },
  { id: 'jts-tasks-board', label: 'Task Board', icon: Activity, path: '/tasks/board', minTier: 'employee' },
  { id: 'jts-workday', label: 'My Workday', icon: Briefcase, path: '/my-workday', minTier: 'employee' },
  { id: 'jts-reviews', label: 'Performance Reviews', icon: FileText, path: '/tasks/reviews', minTier: 'employee' },
  { id: 'jts-review-queue', label: 'Review Queue', icon: ClipboardCheck, path: '/tasks/review-queue', minTier: 'manager' },
  { id: 'jts-approvals', label: 'Task Approvals', icon: CheckCircle, path: '/tasks/approvals', minTier: 'manager' },
  { id: 'jts-sla-alerts', label: 'SLA Alerts', icon: AlertTriangle, path: '/sla/alerts', minTier: 'employee' },
  { id: 'jts-analytics', label: 'Performance Analytics', icon: BarChart3, path: '/tasks/analytics', minTier: 'manager' },
  { id: 'jts-workforce', label: 'Unified Workforce', icon: Activity, path: '/workforce/workday', minTier: 'manager' },
  { id: 'jts-sla-config', label: 'SLA Configuration', icon: Settings, path: '/sla/config', minTier: 'hr' },
  { id: 'jts-policy', label: 'JTS Policy', icon: BookMarked, path: '/tasks/policy', minTier: 'manager' },
  { id: 'jts-founder', label: 'Founder Console', icon: Crown, path: '/tasks/founder-console', minTier: 'admin' },
]

export type ShellJtsMenuLeaf = {
  id: string
  label: string
  icon: LucideIcon
  href: string
  mfeRoute: string
}

export function buildShellJtsMenuItems(
  HRMS_URL: string,
  tier: NavTier,
  viewEmployee: boolean
): ShellJtsMenuLeaf[] {
  const suffix = viewEmployee ? '?view=employee' : ''
  return JTS_SHELL_NAV_LEAVES.filter((l) => canSeeNavItem(tier, l.minTier)).map((l) => ({
    id: l.id,
    label: l.label,
    icon: l.icon,
    href: buildMicroserviceUrlWithToken(HRMS_URL, `${l.path}${suffix}`),
    mfeRoute: `${l.path}${suffix}`,
  }))
}

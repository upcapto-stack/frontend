'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  LayoutGrid,
  ListTodo,
  PlusCircle,
  Activity,
  ClipboardCheck,
  CheckCircle,
  FileText,
  BarChart3,
  Crown,
  BookMarked,
  CalendarDays,
  Briefcase,
  AlertTriangle,
  Settings,
} from 'lucide-react'
import type { NavTier } from '@etelios/shared/lib/hrms-nav-access'
import { canSeeNavItem } from '@etelios/shared/lib/hrms-nav-access'

type LinkDef = {
  href: string
  label: string
  Icon: typeof ListTodo
  minTier: NavTier
}

/** Same visibility rules as HRMS sidebar → JTS subsection. */
const JTS_HUB_LINKS: LinkDef[] = [
  { href: '/tasks', label: 'My tasks', Icon: ListTodo, minTier: 'employee' },
  { href: '/tasks/create', label: 'Create task', Icon: PlusCircle, minTier: 'employee' },
  { href: '/tasks/board', label: 'Task board', Icon: Activity, minTier: 'employee' },
  { href: '/my-workday', label: 'My workday', Icon: Briefcase, minTier: 'employee' },
  { href: '/tasks/reviews', label: 'Performance reviews', Icon: FileText, minTier: 'employee' },
  { href: '/tasks/review-queue', label: 'Review queue', Icon: ClipboardCheck, minTier: 'employee' },
  { href: '/tasks/approvals', label: 'Approvals', Icon: CheckCircle, minTier: 'manager' },
  { href: '/sla/alerts', label: 'SLA alerts', Icon: AlertTriangle, minTier: 'employee' },
  { href: '/tasks/analytics', label: 'Analytics', Icon: BarChart3, minTier: 'manager' },
  { href: '/workforce/workday', label: 'Workforce workday', Icon: CalendarDays, minTier: 'manager' },
  { href: '/sla/config', label: 'SLA configuration', Icon: Settings, minTier: 'hr' },
  { href: '/tasks/policy', label: 'JTS policy', Icon: BookMarked, minTier: 'manager' },
  { href: '/tasks/founder-console', label: 'Founder console', Icon: Crown, minTier: 'admin' },
]

function withEmployeeTaskView(href: string, tier: NavTier): string {
  if (tier !== 'employee' || !href.startsWith('/tasks')) return href
  if (href.includes('view=employee')) return href
  return href.includes('?') ? `${href}&view=employee` : `${href}?view=employee`
}

export function JtsHubNav({ tier }: { tier: NavTier }) {
  const links = JTS_HUB_LINKS.filter((l) => canSeeNavItem(tier, l.minTier))

  return (
    <Card className="mb-6 border-dashed">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <LayoutGrid className="h-4 w-4" />
          JTS shortcuts
        </CardTitle>
        <p className="text-xs text-muted-foreground font-normal">
          Links match your role in the sidebar. Task pages use the employee layout when needed.
        </p>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm">
          {links.map(({ href, label, Icon }) => (
            <li key={href + label}>
              <Link
                href={withEmployeeTaskView(href, tier)}
                className="flex items-center gap-2 rounded-md border border-border px-3 py-2 hover:bg-muted/60 transition-colors"
              >
                <Icon className="h-4 w-4 shrink-0 opacity-80" />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

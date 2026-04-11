'use client'

import * as React from 'react'
import { cn } from '../../utils/cn'
import { statusColorMap } from '../../design/tokens'

export type TaskStatus =
  | 'DRAFT'
  | 'PENDING_APPROVAL'
  | 'ASSIGNED'
  | 'ACCEPTED'
  | 'IN_PROGRESS'
  | 'ON_HOLD'
  | 'BLOCKED'
  | 'PENDING_REVIEW'
  | 'COMPLETED'
  | 'REOPENED'
  | 'REJECTED'
  | 'CANCELLED'
  | 'ARCHIVED'

export interface StatusBadgeProps {
  status: TaskStatus
  size?: 'sm' | 'md'
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'sm',
}) => {
  const { bg, text, darkBg, darkText } = getStatusColors(status)
  const label = status.replace(/_/g, ' ')

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        bg,
        text,
        darkBg,
        darkText
      )}
    >
      {label}
    </span>
  )
}

function getStatusColors(status: TaskStatus): { bg: string; text: string; darkBg: string; darkText: string } {
  const darkMap: Partial<Record<TaskStatus, { darkBg: string; darkText: string }>> = {
    DRAFT: { darkBg: 'dark:bg-gray-700', darkText: 'dark:text-gray-100' },
    PENDING_APPROVAL: { darkBg: 'dark:bg-amber-900/50', darkText: 'dark:text-amber-200' },
    ASSIGNED: { darkBg: 'dark:bg-blue-900/50', darkText: 'dark:text-blue-200' },
    ACCEPTED: { darkBg: 'dark:bg-violet-900/50', darkText: 'dark:text-violet-200' },
    IN_PROGRESS: { darkBg: 'dark:bg-emerald-900/50', darkText: 'dark:text-emerald-200' },
    ON_HOLD: { darkBg: 'dark:bg-amber-900/50', darkText: 'dark:text-amber-200' },
    BLOCKED: { darkBg: 'dark:bg-rose-900/50', darkText: 'dark:text-rose-200' },
    PENDING_REVIEW: { darkBg: 'dark:bg-sky-900/50', darkText: 'dark:text-sky-200' },
    COMPLETED: { darkBg: 'dark:bg-emerald-900/50', darkText: 'dark:text-emerald-200' },
    REOPENED: { darkBg: 'dark:bg-orange-900/50', darkText: 'dark:text-orange-200' },
    REJECTED: { darkBg: 'dark:bg-red-900/50', darkText: 'dark:text-red-200' },
    CANCELLED: { darkBg: 'dark:bg-gray-800', darkText: 'dark:text-gray-200' },
    ARCHIVED: { darkBg: 'dark:bg-slate-800', darkText: 'dark:text-slate-200' },
  }
  const base = statusColorMap[status] || { bg: 'bg-gray-100', text: 'text-gray-700' }
  const dark = darkMap[status] || { darkBg: 'dark:bg-gray-700', darkText: 'dark:text-gray-100' }
  return { ...base, ...dark }
}


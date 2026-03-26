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
  | 'REJECTED'

export interface StatusBadgeProps {
  status: TaskStatus
  size?: 'sm' | 'md'
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'sm',
}) => {
  const { bg, text } = getStatusColors(status)
  const label = status.replace(/_/g, ' ')

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        bg,
        text
      )}
    >
      {label}
    </span>
  )
}

function getStatusColors(status: TaskStatus): { bg: string; text: string } {
  return statusColorMap[status] || { bg: 'bg-gray-100', text: 'text-gray-700' }
}


'use client'

import * as React from 'react'
import { cn } from '../../utils/cn'

export type EscalationLevel = 'PRE_SLA' | 'SLA_BREACH' | 'EXTRA_DELAY'

export interface EscalationBadgeProps {
  level: EscalationLevel
  size?: 'sm' | 'md'
}

export const EscalationBadge: React.FC<EscalationBadgeProps> = ({
  level,
  size = 'sm',
}) => {
  const { label, icon, classes } = getEscalationUi(level)

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
        size === 'md' && 'px-3 py-1 text-sm',
        classes
      )}
    >
      {icon}
      {label}
    </span>
  )
}

function getEscalationUi(level: EscalationLevel) {
  switch (level) {
    case 'PRE_SLA':
      return {
        label: 'Pre-SLA',
        icon: '⚠️',
        classes: 'bg-amber-100 text-amber-800',
      }
    case 'SLA_BREACH':
      return {
        label: 'SLA Breach',
        icon: '🚨',
        classes: 'bg-red-100 text-red-800',
      }
    case 'EXTRA_DELAY':
      return {
        label: 'Extra Delay',
        icon: '🔥',
        classes: 'bg-red-100 text-red-900 border border-red-300',
      }
    default:
      return {
        label: 'Unknown',
        icon: '',
        classes: 'bg-gray-100 text-gray-800',
      }
  }
}


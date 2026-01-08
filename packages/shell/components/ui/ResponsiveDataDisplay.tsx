'use client'

import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Responsive Data List
interface ResponsiveDataListProps {
  items: Array<{
    label: string
    value: ReactNode
    className?: string
  }>
  className?: string
  columns?: 1 | 2 | 3
  gap?: 'sm' | 'md' | 'lg'
}

export function ResponsiveDataList({ 
  items, 
  className = '',
  columns = 1,
  gap = 'md'
}: ResponsiveDataListProps) {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
  }

  const gapClasses = {
    sm: 'gap-3',
    md: 'gap-4',
    lg: 'gap-6'
  }

  return (
    <div className={cn('grid', gridClasses[columns], gapClasses[gap], className)}>
      {items.map((item, index) => (
        <div key={index} className={cn('space-y-1', item.className)}>
          <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {item.label}
          </dt>
          <dd className="text-sm text-gray-900 dark:text-white">
            {item.value}
          </dd>
        </div>
      ))}
    </div>
  )
}

// Responsive Stats Grid
interface ResponsiveStatsGridProps {
  stats: Array<{
    label: string
    value: string | number
    change?: {
      value: string | number
      type: 'positive' | 'negative' | 'neutral'
    }
    icon?: ReactNode
    className?: string
  }>
  className?: string
  columns?: 1 | 2 | 3 | 4
}

export function ResponsiveStatsGrid({ 
  stats, 
  className = '',
  columns = 4
}: ResponsiveStatsGridProps) {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  }

  const changeClasses = {
    positive: 'text-green-600 dark:text-green-400',
    negative: 'text-red-600 dark:text-red-400',
    neutral: 'text-gray-600 dark:text-gray-400'
  }

  return (
    <div className={cn('grid gap-4 sm:gap-6', gridClasses[columns], className)}>
      {stats.map((stat, index) => (
        <div key={index} className={cn('bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg border border-gray-200 dark:border-gray-700', stat.className)}>
          <div className="flex items-center">
            {stat.icon && (
              <div className="flex-shrink-0 mr-4">
                {stat.icon}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                {stat.label}
              </p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {stat.value}
              </p>
              {stat.change && (
                <p className={cn('text-sm font-medium', changeClasses[stat.change.type])}>
                  {stat.change.value}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

// Responsive Timeline
interface ResponsiveTimelineProps {
  items: Array<{
    title: string
    description?: string
    time: string
    status?: 'completed' | 'current' | 'upcoming'
    icon?: ReactNode
    className?: string
  }>
  className?: string
}

export function ResponsiveTimeline({ 
  items, 
  className = '' 
}: ResponsiveTimelineProps) {
  const statusClasses = {
    completed: 'bg-green-500 text-white',
    current: 'bg-blue-500 text-white',
    upcoming: 'bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
  }

  return (
    <div className={cn('space-y-4', className)}>
      {items.map((item, index) => (
        <div key={index} className="flex items-start space-x-4">
          <div className={cn(
            'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
            statusClasses[item.status || 'upcoming']
          )}>
            {item.icon || (index + 1)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                {item.title}
              </h4>
              <time className="text-xs text-gray-500 dark:text-gray-400">
                {item.time}
              </time>
            </div>
            {item.description && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {item.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

// Responsive Progress Bar
interface ResponsiveProgressBarProps {
  value: number
  max?: number
  label?: string
  showValue?: boolean
  size?: 'sm' | 'md' | 'lg'
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple'
  className?: string
}

export function ResponsiveProgressBar({ 
  value, 
  max = 100,
  label,
  showValue = true,
  size = 'md',
  color = 'blue',
  className = '' 
}: ResponsiveProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100)

  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  }

  const colorClasses = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    yellow: 'bg-yellow-600',
    red: 'bg-red-600',
    purple: 'bg-purple-600'
  }

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </span>
          {showValue && (
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {value}/{max}
            </span>
          )}
        </div>
      )}
      <div className={cn('w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden', sizeClasses[size])}>
        <div 
          className={cn('h-full transition-all duration-300 ease-in-out', colorClasses[color])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

// Responsive Badge
interface ResponsiveBadgeProps {
  children: ReactNode
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function ResponsiveBadge({ 
  children, 
  variant = 'default',
  size = 'md',
  className = '' 
}: ResponsiveBadgeProps) {
  const variantClasses = {
    default: 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200',
    success: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
    warning: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
    error: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
    info: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
  }

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  }

  return (
    <span className={cn(
      'inline-flex items-center rounded-full font-medium',
      variantClasses[variant],
      sizeClasses[size],
      className
    )}>
      {children}
    </span>
  )
}

// Responsive Avatar
interface ResponsiveAvatarProps {
  src?: string
  alt?: string
  name?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

export function ResponsiveAvatar({ 
  src, 
  alt, 
  name,
  size = 'md',
  className = '' 
}: ResponsiveAvatarProps) {
  const sizeClasses = {
    sm: 'h-8 w-8 text-sm',
    md: 'h-10 w-10 text-base',
    lg: 'h-12 w-12 text-lg',
    xl: 'h-16 w-16 text-xl'
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className={cn(
      'inline-flex items-center justify-center rounded-full bg-gray-500 text-white font-medium',
      sizeClasses[size],
      className
    )}>
      {src ? (
        <img
          src={src}
          alt={alt || name}
          className="h-full w-full rounded-full object-cover"
        />
      ) : (
        <span>{name ? getInitials(name) : '?'}</span>
      )}
    </div>
  )
}

// Responsive Status Indicator
interface ResponsiveStatusIndicatorProps {
  status: 'online' | 'offline' | 'away' | 'busy'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function ResponsiveStatusIndicator({ 
  status, 
  size = 'md',
  className = '' 
}: ResponsiveStatusIndicatorProps) {
  const sizeClasses = {
    sm: 'h-2 w-2',
    md: 'h-3 w-3',
    lg: 'h-4 w-4'
  }

  const statusClasses = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500'
  }

  return (
    <div className={cn(
      'rounded-full',
      sizeClasses[size],
      statusClasses[status],
      className
    )} />
  )
}

// Responsive Loading Spinner
interface ResponsiveLoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: 'blue' | 'gray' | 'white'
  className?: string
}

export function ResponsiveLoadingSpinner({ 
  size = 'md',
  color = 'blue',
  className = '' 
}: ResponsiveLoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
    xl: 'h-12 w-12'
  }

  const colorClasses = {
    blue: 'border-blue-600',
    gray: 'border-gray-600',
    white: 'border-white'
  }

  return (
    <div className={cn(
      'animate-spin rounded-full border-b-2',
      sizeClasses[size],
      colorClasses[color],
      className
    )} />
  )
}

// Responsive Empty State
interface ResponsiveEmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export function ResponsiveEmptyState({ 
  title, 
  description,
  icon,
  action,
  className = '' 
}: ResponsiveEmptyStateProps) {
  return (
    <div className={cn('text-center py-12', className)}>
      {icon && (
        <div className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500 mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {description}
        </p>
      )}
      {action && (
        <div>
          {action}
        </div>
      )}
    </div>
  )
}

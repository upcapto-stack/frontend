'use client'

import { ReactNode, forwardRef } from 'react'
import { cn } from '@/lib/utils'

// Responsive Card Container
interface ResponsiveCardProps {
  children: ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
  border?: boolean
  hover?: boolean
  onClick?: () => void
}

export function ResponsiveCard({ 
  children, 
  className = '',
  padding = 'md',
  shadow = 'sm',
  rounded = 'lg',
  border = true,
  hover = false,
  onClick
}: ResponsiveCardProps) {
  const paddingClasses = {
    none: '',
    sm: 'p-3 sm:p-4',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
    xl: 'p-8 sm:p-12'
  }

  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    '2xl': 'shadow-2xl'
  }

  const roundedClasses = {
    none: '',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
    '3xl': 'rounded-3xl'
  }

  return (
    <div 
      className={cn(
        'bg-white dark:bg-gray-800',
        paddingClasses[padding],
        shadowClasses[shadow],
        roundedClasses[rounded],
        border && 'border border-gray-200 dark:border-gray-700',
        hover && 'hover:shadow-lg transition-shadow duration-200',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

// Responsive Card Header
interface ResponsiveCardHeaderProps {
  children: ReactNode
  className?: string
  title?: string
  subtitle?: string
  action?: ReactNode
}

export function ResponsiveCardHeader({ 
  children, 
  className = '',
  title,
  subtitle,
  action
}: ResponsiveCardHeaderProps) {
  return (
    <div className={cn('flex items-center justify-between mb-4', className)}>
      <div className="flex-1">
        {title && (
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
        )}
        {subtitle && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {subtitle}
          </p>
        )}
        {children}
      </div>
      {action && (
        <div className="ml-4">
          {action}
        </div>
      )}
    </div>
  )
}

// Responsive Card Content
interface ResponsiveCardContentProps {
  children: ReactNode
  className?: string
}

export function ResponsiveCardContent({ 
  children, 
  className = '' 
}: ResponsiveCardContentProps) {
  return (
    <div className={cn('text-gray-700 dark:text-gray-300', className)}>
      {children}
    </div>
  )
}

// Responsive Card Footer
interface ResponsiveCardFooterProps {
  children: ReactNode
  className?: string
}

export function ResponsiveCardFooter({ 
  children, 
  className = '' 
}: ResponsiveCardFooterProps) {
  return (
    <div className={cn('mt-4 pt-4 border-t border-gray-200 dark:border-gray-700', className)}>
      {children}
    </div>
  )
}

// Responsive Card Grid
interface ResponsiveCardGridProps {
  children: ReactNode
  className?: string
  cols?: 1 | 2 | 3 | 4 | 5 | 6
  gap?: 'sm' | 'md' | 'lg' | 'xl'
}

export function ResponsiveCardGrid({ 
  children, 
  className = '',
  cols = 3,
  gap = 'md'
}: ResponsiveCardGridProps) {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
    6: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6'
  }

  const gapClasses = {
    sm: 'gap-3 sm:gap-4',
    md: 'gap-4 sm:gap-6',
    lg: 'gap-6 sm:gap-8',
    xl: 'gap-8 sm:gap-12'
  }

  return (
    <div className={cn('grid', gridClasses[cols], gapClasses[gap], className)}>
      {children}
    </div>
  )
}

// Responsive Card List
interface ResponsiveCardListProps {
  children: ReactNode
  className?: string
  gap?: 'sm' | 'md' | 'lg' | 'xl'
}

export function ResponsiveCardList({ 
  children, 
  className = '',
  gap = 'md'
}: ResponsiveCardListProps) {
  const gapClasses = {
    sm: 'space-y-2 sm:space-y-3',
    md: 'space-y-3 sm:space-y-4',
    lg: 'space-y-4 sm:space-y-6',
    xl: 'space-y-6 sm:space-y-8'
  }

  return (
    <div className={cn('flex flex-col', gapClasses[gap], className)}>
      {children}
    </div>
  )
}

// Responsive Card Item
interface ResponsiveCardItemProps {
  children: ReactNode
  className?: string
  title?: string
  subtitle?: string
  icon?: ReactNode
  action?: ReactNode
  onClick?: () => void
}

export function ResponsiveCardItem({ 
  children, 
  className = '',
  title,
  subtitle,
  icon,
  action,
  onClick
}: ResponsiveCardItemProps) {
  return (
    <div 
      className={cn(
        'flex items-center space-x-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800',
        onClick && 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors',
        className
      )}
      onClick={onClick}
    >
      {icon && (
        <div className="flex-shrink-0">
          {icon}
        </div>
      )}
      <div className="flex-1 min-w-0">
        {title && (
          <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">
            {title}
          </h4>
        )}
        {subtitle && (
          <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
            {subtitle}
          </p>
        )}
        {children}
      </div>
      {action && (
        <div className="flex-shrink-0">
          {action}
        </div>
      )}
    </div>
  )
}

// Responsive Card Stats
interface ResponsiveCardStatsProps {
  title: string
  value: string | number
  change?: {
    value: string | number
    type: 'positive' | 'negative' | 'neutral'
  }
  icon?: ReactNode
  className?: string
}

export function ResponsiveCardStats({ 
  title, 
  value, 
  change,
  icon,
  className = '' 
}: ResponsiveCardStatsProps) {
  const changeClasses = {
    positive: 'text-green-600 dark:text-green-400',
    negative: 'text-red-600 dark:text-red-400',
    neutral: 'text-gray-600 dark:text-gray-400'
  }

  return (
    <div className={cn('p-6', className)}>
      <div className="flex items-center">
        <div className="flex-shrink-0">
          {icon}
        </div>
        <div className="ml-4 w-0 flex-1">
          <dl>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
              {title}
            </dt>
            <dd className="flex items-baseline">
              <div className="text-2xl font-semibold text-gray-900 dark:text-white">
                {value}
              </div>
              {change && (
                <div className={cn('ml-2 flex items-baseline text-sm font-semibold', changeClasses[change.type])}>
                  {change.value}
                </div>
              )}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  )
}

// Responsive Card Chart
interface ResponsiveCardChartProps {
  title: string
  children: ReactNode
  className?: string
  height?: string
}

export function ResponsiveCardChart({ 
  title, 
  children, 
  className = '',
  height = 'h-64'
}: ResponsiveCardChartProps) {
  return (
    <div className={cn('p-6', className)}>
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
        {title}
      </h3>
      <div className={cn('w-full', height)}>
        {children}
      </div>
    </div>
  )
}

// Responsive Card Loading
interface ResponsiveCardLoadingProps {
  className?: string
  lines?: number
}

export function ResponsiveCardLoading({ 
  className = '',
  lines = 3
}: ResponsiveCardLoadingProps) {
  return (
    <div className={cn('p-6', className)}>
      <div className="animate-pulse">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
        {Array.from({ length: lines }).map((_, index) => (
          <div key={index} className="h-3 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
        ))}
      </div>
    </div>
  )
}

// Responsive Card Empty
interface ResponsiveCardEmptyProps {
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function ResponsiveCardEmpty({ 
  title, 
  description,
  action,
  className = '' 
}: ResponsiveCardEmptyProps) {
  return (
    <div className={cn('p-6 text-center', className)}>
      <div className="text-gray-400 dark:text-gray-500 mb-4">
        <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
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

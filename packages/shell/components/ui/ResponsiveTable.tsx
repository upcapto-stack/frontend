'use client'

import { ReactNode, forwardRef } from 'react'
import { cn } from '@/lib/utils'

// Responsive Table Container
interface ResponsiveTableProps {
  children: ReactNode
  className?: string
  striped?: boolean
  hover?: boolean
  bordered?: boolean
}

export function ResponsiveTable({ 
  children, 
  className = '',
  striped = false,
  hover = true,
  bordered = false
}: ResponsiveTableProps) {
  return (
    <div className="overflow-x-auto">
      <table 
        className={cn(
          'min-w-full divide-y divide-gray-200 dark:divide-gray-700',
          striped && 'striped',
          hover && 'hover',
          bordered && 'border border-gray-200 dark:border-gray-700',
          className
        )}
      >
        {children}
      </table>
    </div>
  )
}

// Responsive Table Header
interface ResponsiveTableHeaderProps {
  children: ReactNode
  className?: string
}

export function ResponsiveTableHeader({ 
  children, 
  className = '' 
}: ResponsiveTableHeaderProps) {
  return (
    <thead className={cn('bg-gray-50 dark:bg-gray-800', className)}>
      {children}
    </thead>
  )
}

// Responsive Table Body
interface ResponsiveTableBodyProps {
  children: ReactNode
  className?: string
}

export function ResponsiveTableBody({ 
  children, 
  className = '' 
}: ResponsiveTableBodyProps) {
  return (
    <tbody className={cn('bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700', className)}>
      {children}
    </tbody>
  )
}

// Responsive Table Row
interface ResponsiveTableRowProps {
  children: ReactNode
  className?: string
  hover?: boolean
  selected?: boolean
  onClick?: () => void
}

export function ResponsiveTableRow({ 
  children, 
  className = '',
  hover = true,
  selected = false,
  onClick
}: ResponsiveTableRowProps) {
  return (
    <tr 
      className={cn(
        'transition-colors',
        hover && 'hover:bg-gray-50 dark:hover:bg-gray-800',
        selected && 'bg-blue-50 dark:bg-blue-900/20',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </tr>
  )
}

// Responsive Table Header Cell
interface ResponsiveTableHeaderCellProps {
  children: ReactNode
  className?: string
  sortable?: boolean
  sortDirection?: 'asc' | 'desc' | null
  onSort?: () => void
  width?: string
}

export function ResponsiveTableHeaderCell({ 
  children, 
  className = '',
  sortable = false,
  sortDirection = null,
  onSort,
  width
}: ResponsiveTableHeaderCellProps) {
  return (
    <th 
      className={cn(
        'px-3 py-3 sm:px-6 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider',
        sortable && 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700',
        className
      )}
      style={{ width }}
      onClick={sortable ? onSort : undefined}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        {sortable && (
          <div className="flex flex-col">
            <svg 
              className={cn(
                'w-3 h-3',
                sortDirection === 'asc' ? 'text-blue-600' : 'text-gray-400'
              )}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
            <svg 
              className={cn(
                'w-3 h-3 -mt-1',
                sortDirection === 'desc' ? 'text-blue-600' : 'text-gray-400'
              )}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" />
            </svg>
          </div>
        )}
      </div>
    </th>
  )
}

// Responsive Table Cell
interface ResponsiveTableCellProps {
  children: ReactNode
  className?: string
  align?: 'left' | 'center' | 'right'
  truncate?: boolean
}

export function ResponsiveTableCell({ 
  children, 
  className = '',
  align = 'left',
  truncate = false
}: ResponsiveTableCellProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }

  return (
    <td 
      className={cn(
        'px-3 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white',
        alignClasses[align],
        truncate && 'max-w-xs truncate',
        className
      )}
    >
      {children}
    </td>
  )
}

// Responsive Table Footer
interface ResponsiveTableFooterProps {
  children: ReactNode
  className?: string
}

export function ResponsiveTableFooter({ 
  children, 
  className = '' 
}: ResponsiveTableFooterProps) {
  return (
    <tfoot className={cn('bg-gray-50 dark:bg-gray-800', className)}>
      {children}
    </tfoot>
  )
}

// Responsive Table Pagination
interface ResponsiveTablePaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
  showPageNumbers?: boolean
  maxVisiblePages?: number
}

export function ResponsiveTablePagination({ 
  currentPage,
  totalPages,
  onPageChange,
  className = '',
  showPageNumbers = true,
  maxVisiblePages = 5
}: ResponsiveTablePaginationProps) {
  const getVisiblePages = () => {
    const pages: (number | string)[] = []
    const half = Math.floor(maxVisiblePages / 2)
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= half) {
        for (let i = 1; i <= maxVisiblePages; i++) {
          pages.push(i)
        }
        if (totalPages > maxVisiblePages) {
          pages.push('...')
          pages.push(totalPages)
        }
      } else if (currentPage >= totalPages - half) {
        pages.push(1)
        pages.push('...')
        for (let i = totalPages - maxVisiblePages + 1; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        pages.push(1)
        pages.push('...')
        for (let i = currentPage - half; i <= currentPage + half; i++) {
          pages.push(i)
        }
        pages.push('...')
        pages.push(totalPages)
      }
    }
    
    return pages
  }

  return (
    <div className={cn('flex items-center justify-between px-4 py-3 sm:px-6', className)}>
      <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
        <span>
          Page {currentPage} of {totalPages}
        </span>
      </div>
      
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-2 text-sm font-medium text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        
        {showPageNumbers && (
          <div className="flex items-center space-x-1">
            {getVisiblePages().map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === 'number' && onPageChange(page)}
                disabled={page === '...'}
                className={cn(
                  'px-3 py-2 text-sm font-medium rounded-md',
                  page === currentPage
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700',
                  page === '...' && 'cursor-default'
                )}
              >
                {page}
              </button>
            ))}
          </div>
        )}
        
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-2 text-sm font-medium text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  )
}

// Responsive Table Actions
interface ResponsiveTableActionsProps {
  children: ReactNode
  className?: string
}

export function ResponsiveTableActions({ 
  children, 
  className = '' 
}: ResponsiveTableActionsProps) {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      {children}
    </div>
  )
}

// Responsive Table Search
interface ResponsiveTableSearchProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export function ResponsiveTableSearch({ 
  value, 
  onChange, 
  placeholder = 'Search...',
  className = '' 
}: ResponsiveTableSearchProps) {
  return (
    <div className={cn('relative', className)}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 pl-10 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>
  )
}

// Responsive Table Filter
interface ResponsiveTableFilterProps {
  children: ReactNode
  className?: string
}

export function ResponsiveTableFilter({ 
  children, 
  className = '' 
}: ResponsiveTableFilterProps) {
  return (
    <div className={cn('flex items-center space-x-4', className)}>
      {children}
    </div>
  )
}

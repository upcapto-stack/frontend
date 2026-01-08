'use client'

import { ReactNode, useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'

// Responsive Navigation Container
interface ResponsiveNavigationProps {
  children: ReactNode
  className?: string
  brand?: ReactNode
  mobileMenuOpen?: boolean
  onMobileMenuToggle?: () => void
}

export function ResponsiveNavigation({ 
  children, 
  className = '',
  brand,
  mobileMenuOpen = false,
  onMobileMenuToggle
}: ResponsiveNavigationProps) {
  return (
    <nav className={cn('bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700', className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          {brand && (
            <div className="flex-shrink-0">
              {brand}
            </div>
          )}
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {children}
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={onMobileMenuToggle}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              {mobileMenuOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
            {children}
          </div>
        </div>
      )}
    </nav>
  )
}

// Responsive Navigation Item
interface ResponsiveNavigationItemProps {
  children: ReactNode
  href?: string
  active?: boolean
  className?: string
  onClick?: () => void
}

export function ResponsiveNavigationItem({ 
  children, 
  href,
  active = false,
  className = '',
  onClick
}: ResponsiveNavigationItemProps) {
  const baseClasses = 'px-3 py-2 rounded-md text-sm font-medium transition-colors'
  const activeClasses = 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
  const inactiveClasses = 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'

  if (href) {
    return (
      <a
        href={href}
        className={cn(
          baseClasses,
          active ? activeClasses : inactiveClasses,
          className
        )}
        onClick={onClick}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      className={cn(
        baseClasses,
        active ? activeClasses : inactiveClasses,
        className
      )}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

// Responsive Dropdown Menu
interface ResponsiveDropdownMenuProps {
  children: ReactNode
  trigger: ReactNode
  className?: string
  align?: 'left' | 'right'
}

export function ResponsiveDropdownMenu({ 
  children, 
  trigger,
  className = '',
  align = 'left'
}: ResponsiveDropdownMenuProps) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen) {
        const dropdown = document.getElementById('dropdown-menu')
        if (dropdown && !dropdown.contains(event.target as Node)) {
          setIsOpen(false)
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const alignClasses = {
    left: 'left-0',
    right: 'right-0'
  }

  return (
    <div className="relative" id="dropdown-menu">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
      >
        {trigger}
        <ChevronDown className="h-4 w-4" />
      </button>
      
      {isOpen && (
        <div className={cn(
          'absolute mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-50',
          alignClasses[align],
          className
        )}>
          <div className="py-1">
            {children}
          </div>
        </div>
      )}
    </div>
  )
}

// Responsive Dropdown Item
interface ResponsiveDropdownItemProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  className?: string
  disabled?: boolean
}

export function ResponsiveDropdownItem({ 
  children, 
  href,
  onClick,
  className = '',
  disabled = false
}: ResponsiveDropdownItemProps) {
  const baseClasses = 'block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors'
  const disabledClasses = 'opacity-50 cursor-not-allowed'

  if (href) {
    return (
      <a
        href={href}
        className={cn(
          baseClasses,
          disabled && disabledClasses,
          className
        )}
        onClick={onClick}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      className={cn(
        baseClasses,
        disabled && disabledClasses,
        className
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

// Responsive Breadcrumb
interface ResponsiveBreadcrumbProps {
  items: Array<{
    label: string
    href?: string
    current?: boolean
  }>
  className?: string
}

export function ResponsiveBreadcrumb({ 
  items, 
  className = '' 
}: ResponsiveBreadcrumbProps) {
  return (
    <nav className={cn('flex', className)} aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && (
              <span className="mx-2 text-gray-400 dark:text-gray-500">/</span>
            )}
            {item.href && !item.current ? (
              <a
                href={item.href}
                className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <span className={cn(
                'text-sm font-medium',
                item.current 
                  ? 'text-gray-900 dark:text-white' 
                  : 'text-gray-500 dark:text-gray-400'
              )}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

// Responsive Tabs
interface ResponsiveTabsProps {
  tabs: Array<{
    id: string
    label: string
    content: ReactNode
    disabled?: boolean
  }>
  activeTab: string
  onTabChange: (tabId: string) => void
  className?: string
  variant?: 'default' | 'pills' | 'underline'
}

export function ResponsiveTabs({ 
  tabs, 
  activeTab, 
  onTabChange,
  className = '',
  variant = 'default'
}: ResponsiveTabsProps) {
  const variantClasses = {
    default: 'border-b border-gray-200 dark:border-gray-700',
    pills: 'bg-gray-100 dark:bg-gray-800 rounded-lg p-1',
    underline: 'border-b border-gray-200 dark:border-gray-700'
  }

  const tabClasses = {
    default: 'border-b-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600',
    pills: 'rounded-md px-3 py-2 text-sm font-medium',
    underline: 'border-b-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600'
  }

  const activeTabClasses = {
    default: 'border-blue-500 text-blue-600 dark:text-blue-400',
    pills: 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm',
    underline: 'border-blue-500 text-blue-600 dark:text-blue-400'
  }

  return (
    <div className={cn('w-full', className)}>
      <div className={cn('flex space-x-8', variantClasses[variant])}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => !tab.disabled && onTabChange(tab.id)}
            disabled={tab.disabled}
            className={cn(
              'whitespace-nowrap py-2 px-1 text-sm font-medium transition-colors',
              tabClasses[variant],
              activeTab === tab.id ? activeTabClasses[variant] : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300',
              tab.disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div className="mt-6">
        {tabs.find(tab => tab.id === activeTab)?.content}
      </div>
    </div>
  )
}

// Responsive Pagination
interface ResponsivePaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
  showPageNumbers?: boolean
  maxVisiblePages?: number
}

export function ResponsivePagination({ 
  currentPage,
  totalPages,
  onPageChange,
  className = '',
  showPageNumbers = true,
  maxVisiblePages = 5
}: ResponsivePaginationProps) {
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
    <div className={cn('flex items-center justify-between', className)}>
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

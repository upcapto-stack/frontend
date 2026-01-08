'use client'

import { ReactNode, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'

// Responsive Modal Container
interface ResponsiveModalProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closeOnOverlayClick?: boolean
  closeOnEscape?: boolean
}

export function ResponsiveModal({ 
  isOpen, 
  onClose, 
  children, 
  className = '',
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEscape = true
}: ResponsiveModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (closeOnEscape && event.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, closeOnEscape, onClose])

  if (!isOpen) return null

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    full: 'max-w-full mx-4'
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Overlay */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={closeOnOverlayClick ? onClose : undefined}
        />
        
        {/* Modal */}
        <div 
          ref={modalRef}
          className={cn(
            'relative bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full',
            sizeClasses[size],
            className
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

// Responsive Modal Header
interface ResponsiveModalHeaderProps {
  children: ReactNode
  className?: string
  title?: string
  subtitle?: string
  onClose?: () => void
  showCloseButton?: boolean
}

export function ResponsiveModalHeader({ 
  children, 
  className = '',
  title,
  subtitle,
  onClose,
  showCloseButton = true
}: ResponsiveModalHeaderProps) {
  return (
    <div className={cn('flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700', className)}>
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
      {showCloseButton && onClose && (
        <button
          onClick={onClose}
          className="ml-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}

// Responsive Modal Content
interface ResponsiveModalContentProps {
  children: ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
}

export function ResponsiveModalContent({ 
  children, 
  className = '',
  padding = 'md'
}: ResponsiveModalContentProps) {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
    xl: 'p-8 sm:p-12'
  }

  return (
    <div className={cn(paddingClasses[padding], className)}>
      {children}
    </div>
  )
}

// Responsive Modal Footer
interface ResponsiveModalFooterProps {
  children: ReactNode
  className?: string
  align?: 'left' | 'center' | 'right' | 'between'
}

export function ResponsiveModalFooter({ 
  children, 
  className = '',
  align = 'right'
}: ResponsiveModalFooterProps) {
  const alignClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    between: 'justify-between'
  }

  return (
    <div className={cn(
      'flex items-center p-4 sm:p-6 border-t border-gray-200 dark:border-gray-700',
      alignClasses[align],
      className
    )}>
      {children}
    </div>
  )
}

// Responsive Modal Actions
interface ResponsiveModalActionsProps {
  children: ReactNode
  className?: string
  direction?: 'row' | 'col'
  gap?: 'sm' | 'md' | 'lg'
}

export function ResponsiveModalActions({ 
  children, 
  className = '',
  direction = 'row',
  gap = 'md'
}: ResponsiveModalActionsProps) {
  const directionClasses = {
    row: 'flex-row',
    col: 'flex-col'
  }

  const gapClasses = {
    sm: 'gap-2',
    md: 'gap-3',
    lg: 'gap-4'
  }

  return (
    <div className={cn(
      'flex',
      directionClasses[direction],
      gapClasses[gap],
      className
    )}>
      {children}
    </div>
  )
}

// Responsive Modal Loading
interface ResponsiveModalLoadingProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function ResponsiveModalLoading({ 
  className = '',
  size = 'md'
}: ResponsiveModalLoadingProps) {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  }

  return (
    <div className={cn('flex items-center justify-center p-8', className)}>
      <div className={cn('animate-spin rounded-full border-b-2 border-blue-600', sizeClasses[size])} />
    </div>
  )
}

// Responsive Modal Error
interface ResponsiveModalErrorProps {
  title: string
  message: string
  onRetry?: () => void
  className?: string
}

export function ResponsiveModalError({ 
  title, 
  message, 
  onRetry,
  className = '' 
}: ResponsiveModalErrorProps) {
  return (
    <div className={cn('p-8 text-center', className)}>
      <div className="text-red-500 mb-4">
        <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  )
}

// Responsive Modal Success
interface ResponsiveModalSuccessProps {
  title: string
  message: string
  onClose?: () => void
  className?: string
}

export function ResponsiveModalSuccess({ 
  title, 
  message, 
  onClose,
  className = '' 
}: ResponsiveModalSuccessProps) {
  return (
    <div className={cn('p-8 text-center', className)}>
      <div className="text-green-500 mb-4">
        <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        {message}
      </p>
      {onClose && (
        <button
          onClick={onClose}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Close
        </button>
      )}
    </div>
  )
}

// Responsive Modal Confirm
interface ResponsiveModalConfirmProps {
  title: string
  message: string
  onConfirm: () => void
  onCancel: () => void
  confirmText?: string
  cancelText?: string
  confirmVariant?: 'primary' | 'danger'
  className?: string
}

export function ResponsiveModalConfirm({ 
  title, 
  message, 
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  confirmVariant = 'primary',
  className = '' 
}: ResponsiveModalConfirmProps) {
  const confirmClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white'
  }

  return (
    <div className={cn('p-8', className)}>
      <div className="text-center mb-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          {message}
        </p>
      </div>
      <div className="flex justify-center space-x-4">
        <button
          onClick={onCancel}
          className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
        >
          {cancelText}
        </button>
        <button
          onClick={onConfirm}
          className={cn(
            'px-4 py-2 rounded-md transition-colors',
            confirmClasses[confirmVariant]
          )}
        >
          {confirmText}
        </button>
      </div>
    </div>
  )
}

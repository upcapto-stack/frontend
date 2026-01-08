'use client'

import { ReactNode, forwardRef } from 'react'
import { cn } from '@/lib/utils'

// Responsive Form Container
interface ResponsiveFormProps {
  children: ReactNode
  className?: string
  onSubmit?: (e: React.FormEvent) => void
}

export function ResponsiveForm({ 
  children, 
  className = '',
  onSubmit 
}: ResponsiveFormProps) {
  return (
    <form 
      className={cn('space-y-4 sm:space-y-6', className)}
      onSubmit={onSubmit}
    >
      {children}
    </form>
  )
}

// Responsive Form Group
interface ResponsiveFormGroupProps {
  children: ReactNode
  className?: string
  columns?: 1 | 2 | 3
}

export function ResponsiveFormGroup({ 
  children, 
  className = '',
  columns = 1
}: ResponsiveFormGroupProps) {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
  }

  return (
    <div className={cn('grid gap-4 sm:gap-6', gridClasses[columns], className)}>
      {children}
    </div>
  )
}

// Responsive Input
interface ResponsiveInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  required?: boolean
  fullWidth?: boolean
}

export const ResponsiveInput = forwardRef<HTMLInputElement, ResponsiveInputProps>(
  ({ 
    label, 
    error, 
    helperText, 
    required, 
    fullWidth = true,
    className = '',
    ...props 
  }, ref) => {
    return (
      <div className={cn('space-y-2', fullWidth && 'w-full')}>
        {label && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full px-3 py-2 text-sm sm:px-4 sm:py-3 sm:text-base',
            'border border-gray-300 dark:border-gray-600 rounded-md',
            'bg-white dark:bg-gray-800 text-gray-900 dark:text-white',
            'placeholder-gray-500 dark:placeholder-gray-400',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
        )}
      </div>
    )
  }
)

ResponsiveInput.displayName = 'ResponsiveInput'

// Responsive Textarea
interface ResponsiveTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
  required?: boolean
  fullWidth?: boolean
  rows?: number
}

export const ResponsiveTextarea = forwardRef<HTMLTextAreaElement, ResponsiveTextareaProps>(
  ({ 
    label, 
    error, 
    helperText, 
    required, 
    fullWidth = true,
    rows = 4,
    className = '',
    ...props 
  }, ref) => {
    return (
      <div className={cn('space-y-2', fullWidth && 'w-full')}>
        {label && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          rows={rows}
          className={cn(
            'w-full px-3 py-2 text-sm sm:px-4 sm:py-3 sm:text-base',
            'border border-gray-300 dark:border-gray-600 rounded-md',
            'bg-white dark:bg-gray-800 text-gray-900 dark:text-white',
            'placeholder-gray-500 dark:placeholder-gray-400',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            'resize-vertical',
            error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
        )}
      </div>
    )
  }
)

ResponsiveTextarea.displayName = 'ResponsiveTextarea'

// Responsive Select
interface ResponsiveSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  helperText?: string
  required?: boolean
  fullWidth?: boolean
  options: Array<{ value: string; label: string; disabled?: boolean }>
  placeholder?: string
}

export const ResponsiveSelect = forwardRef<HTMLSelectElement, ResponsiveSelectProps>(
  ({ 
    label, 
    error, 
    helperText, 
    required, 
    fullWidth = true,
    options,
    placeholder,
    className = '',
    ...props 
  }, ref) => {
    return (
      <div className={cn('space-y-2', fullWidth && 'w-full')}>
        {label && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <select
          ref={ref}
          className={cn(
            'w-full px-3 py-2 text-sm sm:px-4 sm:py-3 sm:text-base',
            'border border-gray-300 dark:border-gray-600 rounded-md',
            'bg-white dark:bg-gray-800 text-gray-900 dark:text-white',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option 
              key={option.value} 
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
        )}
      </div>
    )
  }
)

ResponsiveSelect.displayName = 'ResponsiveSelect'

// Responsive Checkbox
interface ResponsiveCheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  fullWidth?: boolean
}

export const ResponsiveCheckbox = forwardRef<HTMLInputElement, ResponsiveCheckboxProps>(
  ({ 
    label, 
    error, 
    helperText, 
    fullWidth = true,
    className = '',
    ...props 
  }, ref) => {
    return (
      <div className={cn('space-y-2', fullWidth && 'w-full')}>
        <div className="flex items-center space-x-3">
          <input
            ref={ref}
            type="checkbox"
            className={cn(
              'h-4 w-4 text-blue-600 border-gray-300 dark:border-gray-600 rounded',
              'focus:ring-blue-500 focus:ring-2',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              error && 'border-red-500 focus:ring-red-500',
              className
            )}
            {...props}
          />
          {label && (
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {label}
            </label>
          )}
        </div>
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
        )}
      </div>
    )
  }
)

ResponsiveCheckbox.displayName = 'ResponsiveCheckbox'

// Responsive Radio Group
interface ResponsiveRadioGroupProps {
  label?: string
  error?: string
  helperText?: string
  required?: boolean
  fullWidth?: boolean
  options: Array<{ value: string; label: string; disabled?: boolean }>
  value?: string
  onChange?: (value: string) => void
  name: string
}

export function ResponsiveRadioGroup({ 
  label, 
  error, 
  helperText, 
  required, 
  fullWidth = true,
  options,
  value,
  onChange,
  name
}: ResponsiveRadioGroupProps) {
  return (
    <div className={cn('space-y-2', fullWidth && 'w-full')}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="space-y-2">
        {options.map((option) => (
          <div key={option.value} className="flex items-center space-x-3">
            <input
              type="radio"
              id={`${name}-${option.value}`}
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange?.(option.value)}
              disabled={option.disabled}
              className={cn(
                'h-4 w-4 text-blue-600 border-gray-300 dark:border-gray-600',
                'focus:ring-blue-500 focus:ring-2',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                error && 'border-red-500 focus:ring-red-500'
              )}
            />
            <label 
              htmlFor={`${name}-${option.value}`}
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              {option.label}
            </label>
          </div>
        ))}
      </div>
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
      {helperText && !error && (
        <p className="text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
      )}
    </div>
  )
}

// Responsive Button Group
interface ResponsiveButtonGroupProps {
  children: ReactNode
  className?: string
  orientation?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md' | 'lg'
}

export function ResponsiveButtonGroup({ 
  children, 
  className = '',
  orientation = 'horizontal',
  size = 'md'
}: ResponsiveButtonGroupProps) {
  const orientationClasses = {
    horizontal: 'flex-row',
    vertical: 'flex-col'
  }

  const sizeClasses = {
    sm: 'gap-2',
    md: 'gap-3',
    lg: 'gap-4'
  }

  return (
    <div className={cn(
      'flex',
      orientationClasses[orientation],
      sizeClasses[size],
      className
    )}>
      {children}
    </div>
  )
}

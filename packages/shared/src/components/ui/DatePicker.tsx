/**
 * Unified Date Picker Component
 * Consistent date picker across all modules
 */

'use client'

import React from 'react'
import { Calendar } from 'lucide-react'
import { Input } from './input'
import { Label } from './label'
import { cn } from '../../utils/cn'

export interface DatePickerProps {
  value?: string
  onChange?: (value: string) => void
  label?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  min?: string
  max?: string
  className?: string
  error?: string
}

export function DatePicker({
  value,
  onChange,
  label,
  placeholder = 'Select date',
  required = false,
  disabled = false,
  min,
  max,
  className,
  error
}: DatePickerProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value)
    }
  }

  const handleCalendarClick = () => {
    if (!disabled && inputRef.current) {
      if (typeof inputRef.current.showPicker === 'function') {
        inputRef.current.showPicker()
      } else {
        inputRef.current.focus()
      }
    }
  }

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}
      <div className="relative">
        <Calendar 
          className={cn(
            "absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500",
            !disabled && "cursor-pointer hover:text-gray-600 dark:hover:text-gray-300"
          )}
          onClick={handleCalendarClick}
        />
        <Input
          ref={inputRef}
          type="date"
          value={value || ''}
          onChange={handleChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          min={min}
          max={max}
          className={cn(
            'pl-10 cursor-pointer date-input-light dark:date-input-dark',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500'
          )}
        />
      </div>
      {error && (
        <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
      )}
    </div>
  )
}


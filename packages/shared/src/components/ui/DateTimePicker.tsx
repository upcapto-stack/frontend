/**
 * Unified DateTime Picker Component
 * Combines date and time pickers
 */

'use client'

import React from 'react'
import { DatePicker, DatePickerProps } from './DatePicker'
import { TimePicker, TimePickerProps } from './TimePicker'
import { cn } from '../../utils/cn'

export interface DateTimePickerProps {
  dateValue?: string
  timeValue?: string
  onDateChange?: (value: string) => void
  onTimeChange?: (value: string) => void
  label?: string
  required?: boolean
  disabled?: boolean
  dateMin?: string
  dateMax?: string
  timeMin?: string
  timeMax?: string
  className?: string
  error?: string
  dateError?: string
  timeError?: string
}

export function DateTimePicker({
  dateValue,
  timeValue,
  onDateChange,
  onTimeChange,
  label,
  required = false,
  disabled = false,
  dateMin,
  dateMax,
  timeMin,
  timeMax,
  className,
  error,
  dateError,
  timeError
}: DateTimePickerProps) {
  return (
    <div className={cn('space-y-4', className)}>
      {label && (
        <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </div>
      )}
      {error && (
        <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DatePicker
          value={dateValue}
          onChange={onDateChange}
          label="Date"
          required={required}
          disabled={disabled}
          min={dateMin}
          max={dateMax}
          error={dateError}
        />
        <TimePicker
          value={timeValue}
          onChange={onTimeChange}
          label="Time"
          required={required}
          disabled={disabled}
          min={timeMin}
          max={timeMax}
          error={timeError}
        />
      </div>
    </div>
  )
}


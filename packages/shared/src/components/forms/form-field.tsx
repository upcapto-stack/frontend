'use client'

import * as React from 'react'
import { Controller, Control, FieldValues, Path } from 'react-hook-form'
import { cn } from '../../utils/cn'

interface BaseFieldProps<T extends FieldValues> {
  control: Control<T>
  name: Path<T>
  label: string
  description?: string
  required?: boolean
}

export interface TextFieldProps<T extends FieldValues>
  extends BaseFieldProps<T>,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name'> {}

export interface TextareaFieldProps<T extends FieldValues>
  extends BaseFieldProps<T>,
    Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'name'> {}

/**
 * TextField component with React Hook Form integration
 */
export function TextField<T extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  className,
  ...props
}: TextFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-800">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <input
            {...field}
            {...props}
            className={cn(
              'block w-full rounded-md border px-3 py-2 text-sm',
              'border-gray-300 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-etelios-primary focus-visible:ring-offset-1',
              fieldState.error && 'border-red-500 focus-visible:ring-red-500',
              className
            )}
          />
          {description && !fieldState.error && (
            <p className="text-xs text-gray-500">{description}</p>
          )}
          {fieldState.error && (
            <p className="text-xs text-red-600">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  )
}

/**
 * TextareaField component with React Hook Form integration
 */
export function TextareaField<T extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  className,
  ...props
}: TextareaFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-800">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <textarea
            {...field}
            {...props}
            className={cn(
              'block w-full rounded-md border px-3 py-2 text-sm',
              'border-gray-300 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-etelios-primary focus-visible:ring-offset-1',
              'min-h-[80px] resize-y',
              fieldState.error && 'border-red-500 focus-visible:ring-red-500',
              className
            )}
          />
          {description && !fieldState.error && (
            <p className="text-xs text-gray-500">{description}</p>
          )}
          {fieldState.error && (
            <p className="text-xs text-red-600">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  )
}


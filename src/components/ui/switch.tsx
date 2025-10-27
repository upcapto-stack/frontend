'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
  error?: string;
}

export function Switch({ 
  className, 
  label, 
  description, 
  error, 
  id,
  ...props 
}: SwitchProps) {
  const switchId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="space-y-2">
      <div className="flex items-center space-x-3">
        <div className="relative">
          <input
            id={switchId}
            type="checkbox"
            className="sr-only"
            {...props}
          />
          <label
            htmlFor={switchId}
            className={cn(
              'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
              props.checked 
                ? 'bg-blue-600' 
                : 'bg-gray-200 dark:bg-gray-700',
              error && 'ring-2 ring-red-500',
              className
            )}
          >
            <span
              className={cn(
                'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                props.checked ? 'translate-x-6' : 'translate-x-1'
              )}
            />
          </label>
        </div>
        <div className="flex-1">
          {label && (
            <label htmlFor={switchId} className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {label}
            </label>
          )}
          {description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {description}
            </p>
          )}
          {error && (
            <p className="text-sm text-red-600 mt-1">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}

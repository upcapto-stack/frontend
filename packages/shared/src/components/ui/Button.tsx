'use client'

import React from 'react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link' | 'glass'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  asChild?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'default', size = 'default', asChild = false, leftIcon, rightIcon, fullWidth = false, loading = false, children, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-opacity-50 disabled:pointer-events-none disabled:opacity-50 hover:scale-105'
    
    const variantClasses = {
      default: 'glass-button bg-primary text-white hover:bg-primary/90 border border-primary/20 shadow-lg',
      destructive: 'glass-button bg-red-400 text-white hover:bg-red-600 border border-red-500/20 shadow-lg',
      outline: 'glass-button border border-gray-300 bg-white hover:bg-gray-50 hover:text-gray-900 shadow-md',
      secondary: 'glass-button bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-200 shadow-md',
      ghost: 'glass-button hover:bg-gray-100 hover:text-gray-900',
      link: 'text-primary underline-offset-4 hover:underline',
      glass: 'glass-button bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 shadow-lg'
    }
    
    const sizeClasses = {
      default: 'h-10 px-4 py-2',
      sm: 'h-8 px-3 text-xs',
      lg: 'h-12 px-6 text-base',
      icon: 'h-10 w-10'
    }
    
    const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`
    
    return (
      <button 
        className={classes}
        ref={ref}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
            Loading...
          </>
        ) : (
          <>
            {leftIcon && <span className="mr-2 flex items-center">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="ml-2 flex items-center">{rightIcon}</span>}
          </>
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
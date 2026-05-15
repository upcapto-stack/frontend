/**
 * @file BackButton Component - Intent-Based Navigation
 * @purpose Smart back navigation using Navigation SDK
 * 
 * FORENSIC ANALYSIS FIX:
 * - Section 4.4: BackButton component unaware of Shell
 * - Section 11 Bug #4: Returns HRMS root instead of Shell
 * 
 * NEW BEHAVIOR:
 * - Internal HRMS navigation: Uses pathname manipulation
 * - At HRMS root: Navigates back to Shell source using Navigation SDK
 * - NEVER uses router.back() (blind browser history)
 */

'use client'

import { useRouter, usePathname } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Button } from './ui/button'
import Link from 'next/link'
import { createMFENavigator } from '@etelios/shared/lib/navigation-sdk'

interface BackButtonProps {
  href?: string
  label?: string
  className?: string
  variant?: 'default' | 'outline' | 'ghost'
  /** `md` maps to the Button `default` size (Button has no `md`). */
  size?: 'sm' | 'md' | 'lg' | 'default' | 'icon'
  showIcon?: boolean
}

export default function BackButton({ 
  href, 
  label = 'Back', 
  className = '',
  variant = 'outline',
  size = 'sm',
  showIcon = true
}: BackButtonProps) {
  const router = useRouter()
  const pathname = usePathname() ?? ''
  const buttonSize: 'default' | 'sm' | 'lg' | 'icon' =
    size === 'md' || size === 'default'
      ? 'default'
      : size === 'lg'
        ? 'lg'
        : size === 'icon'
          ? 'icon'
          : 'sm'

  // If href is provided, use Link component
  if (href) {
    return (
      <Link href={href}>
        <Button 
          variant={variant} 
          size={buttonSize}
          className={`flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 ${className}`}
        >
          {showIcon && <ArrowLeft className="w-4 h-4" />}
          <span className="hidden sm:inline">{label}</span>
          <span className="sm:hidden">Back</span>
        </Button>
      </Link>
    )
  }

  // FORENSIC ANALYSIS FIX: Use Navigation SDK for intelligent back navigation
  const handleBack = () => {
    const segments = pathname.split('/').filter(Boolean)
    
    // If we're deep in HRMS, navigate to parent route (internal navigation)
    if (segments.length > 1) {
      segments.pop()
      const parentRoute = '/' + segments.join('/')
      router.push(parentRoute)
      return
    }
    
    // If we're at HRMS root, navigate back to Shell using Navigation SDK
    // This preserves the actual source URL from navigation context
    const navigator = createMFENavigator('hrms')
    navigator.backToSource()
  }

  return (
    <Button 
      variant={variant} 
      size={buttonSize}
      onClick={handleBack}
      className={`flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 ${className}`}
    >
      {showIcon && <ArrowLeft className="w-4 h-4" />}
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">Back</span>
    </Button>
  )
}







'use client'

import { useRouter, usePathname } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Button } from './ui/button'
import Link from 'next/link'

interface BackButtonProps {
  href?: string
  label?: string
  className?: string
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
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
  const pathname = usePathname()

  // If href is provided, use Link component
  if (href) {
    return (
      <Link href={href}>
        <Button 
          variant={variant} 
          size={size}
          className={`flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 ${className}`}
        >
          {showIcon && <ArrowLeft className="w-4 h-4" />}
          <span className="hidden sm:inline">{label}</span>
          <span className="sm:hidden">Back</span>
        </Button>
      </Link>
    )
  }

  // Auto-detect parent route based on current path
  const getParentRoute = () => {
    const segments = pathname.split('/').filter(Boolean)
    
    // Remove last segment to get parent
    if (segments.length > 1) {
      segments.pop()
      return '/' + segments.join('/')
    }
    
    // Default to HRMS dashboard if at root or single segment
    return '/'
  }

  const handleBack = () => {
    const parentRoute = getParentRoute()
    router.push(parentRoute)
  }

  return (
    <Button 
      variant={variant} 
      size={size}
      onClick={handleBack}
      className={`flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 ${className}`}
    >
      {showIcon && <ArrowLeft className="w-4 h-4" />}
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">Back</span>
    </Button>
  )
}







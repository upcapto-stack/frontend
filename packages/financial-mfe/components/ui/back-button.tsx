'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

interface BackButtonProps {
  href?: string
  onClick?: () => void
  label?: string
  className?: string
  backToShell?: boolean
}

export default function BackButton({ 
  href, 
  onClick, 
  label = 'Back',
  className = '',
  backToShell = false
}: BackButtonProps) {
  const router = useRouter()

  const handleClick = () => {
    if (onClick) {
      onClick()
    } else if (backToShell) {
      // Check sessionStorage for stored referrer
      const storedReferrer = sessionStorage.getItem('financial_referrer')
      if (storedReferrer) {
        sessionStorage.removeItem('financial_referrer')
        window.location.href = storedReferrer
        return
      }
      
      // Check document.referrer
      const SHELL_URL = process.env.NEXT_PUBLIC_SHELL_URL || (typeof window !== 'undefined' ? window.location.origin.replace(/:\d+$/, ':3000') : 'http://localhost:3000')
      if (document.referrer && (document.referrer.includes(SHELL_URL) || document.referrer.includes('shell'))) {
        window.location.href = document.referrer
        return
      }
      
      // Fallback to tenant-admin dashboard
      window.location.href = `${SHELL_URL}/tenant-admin`
    } else if (href) {
      router.push(href)
    } else {
      router.back()
    }
  }

  const buttonClasses = `w-full sm:w-auto flex items-center justify-center sm:justify-start gap-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 shadow-sm dark:shadow-none ${className}`

  if (href) {
    return (
      <Link href={href}>
        <Button variant="outline" className={buttonClasses}>
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">{label}</span>
          <span className="sm:hidden">Back</span>
        </Button>
      </Link>
    )
  }

  return (
    <Button variant="outline" onClick={handleClick} className={buttonClasses}>
      <ArrowLeft className="h-4 w-4" />
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">Back</span>
    </Button>
  )
}

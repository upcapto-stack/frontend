'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { mergePermissionsFromJwtPayload, resolvePostLoginShellPath } from '@etelios/shared'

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

  const getShellUrl = (): string => {
    if (typeof window === 'undefined') {
      // Production: require environment variable
      if (process.env.NODE_ENV === 'production') {
        if (!process.env.NEXT_PUBLIC_SHELL_URL) {
          console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
        }
        return process.env.NEXT_PUBLIC_SHELL_URL || ''
      }
      // Development fallback
      return process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
    }

    // Check if env variable is set and valid (not a literal string like $(NEXT_PUBLIC_SHELL_URL))
    const envShellUrl = process.env.NEXT_PUBLIC_SHELL_URL
    if (envShellUrl && !envShellUrl.includes('$(') && !envShellUrl.includes('${')) {
      return envShellUrl
    }

    // Try to get shell URL from document.referrer if available
    if (document.referrer) {
      try {
        const referrerUrl = new URL(document.referrer)
        // If referrer is from shell, use it
        if (referrerUrl.hostname.includes('shell') || referrerUrl.pathname.includes('tenant-admin')) {
          return referrerUrl.origin
        }
      } catch {
        // Invalid referrer, continue
      }
    }

    const envShell = process.env.NEXT_PUBLIC_SHELL_URL
    if (envShell && (envShell.startsWith('http://') || envShell.startsWith('https://'))) {
      return envShell.replace(/\/$/, '')
    }
    const currentHost = window.location.hostname
    if (currentHost.includes('localhost') || currentHost.includes('127.0.0.1')) {
      return window.location.origin.replace(/:\d+$/, ':3000')
    }

    return window.location.origin
  }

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
      if (document.referrer) {
        try {
          const referrerUrl = new URL(document.referrer)
          if (referrerUrl.hostname.includes('shell') || referrerUrl.pathname.includes('tenant-admin')) {
            window.location.href = document.referrer
            return
          }
        } catch {
          // Invalid referrer, continue
        }
      }
      
      try {
        const SHELL_URL = getShellUrl()
        if (SHELL_URL && !SHELL_URL.includes('$(') && !SHELL_URL.includes('${')) {
          const shellUrlObj = new URL(SHELL_URL)
          let u: { role?: string | null; permissions?: string[] } | null = null
          try {
            const userStr = localStorage.getItem('user') || sessionStorage.getItem('user')
            const token = localStorage.getItem('access_token')
            if (userStr) {
              const raw = JSON.parse(userStr) as { role?: string; permissions?: unknown }
              const perms = Array.isArray(raw.permissions) ? (raw.permissions as string[]) : []
              u = mergePermissionsFromJwtPayload({ ...raw, permissions: perms }, token)
            }
          } catch {
            /* ignore */
          }
          const path = resolvePostLoginShellPath(u)
          window.location.href = `${shellUrlObj.origin}${path}`
          return
        }
      } catch (error) {
        console.error('Error constructing shell URL:', error)
      }

      try {
        window.location.href = '/dashboard'
      } catch (error) {
        console.error('Error navigating back to dashboard:', error)
      }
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

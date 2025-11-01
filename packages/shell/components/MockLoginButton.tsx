'use client'

import { Button } from '@/components/ui/button'
import { LogIn } from 'lucide-react'
import { mockLogin, getRoleFromPath } from '@/lib/mock-auth'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

interface MockLoginButtonProps {
  role?: string
  className?: string
  variant?: 'default' | 'outline' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  showIcon?: boolean
}

export function MockLoginButton({ 
  role, 
  className = '',
  variant = 'outline',
  size = 'sm',
  showIcon = true
}: MockLoginButtonProps) {
  const pathname = usePathname()
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  
  // Determine role from path if not provided
  const userRole = role || getRoleFromPath(pathname || '') || 'employee'

  const handleMockLogin = async () => {
    setIsLoggingIn(true)
    
    try {
      // Perform mock login
      mockLogin(userRole)
      
      // Wait a bit for localStorage to be set
      await new Promise(resolve => setTimeout(resolve, 200))
      
      // Dispatch event for components listening to auth changes
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('auth:mock-login', { 
          detail: { role: userRole }
        }))
      }
      
      // Reload page after a short delay to apply auth state
      setTimeout(() => {
        window.location.href = window.location.pathname
      }, 100)
    } catch (error) {
      console.error('Mock login error:', error)
      setIsLoggingIn(false)
    }
  }

  return (
    <Button
      onClick={handleMockLogin}
      variant={variant}
      size={size}
      className={`${className} relative`}
      disabled={isLoggingIn}
    >
      {isLoggingIn ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2" />
          Logging in...
        </>
      ) : (
        <>
          {showIcon && <LogIn className="h-4 w-4 mr-2" />}
          Mock Login
        </>
      )}
    </Button>
  )
}


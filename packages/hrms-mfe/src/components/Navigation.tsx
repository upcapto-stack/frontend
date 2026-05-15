'use client'

import { useRouter } from 'next/navigation'
import { handleBackToShell } from '@/lib/navigation-helpers'

interface NavigationProps {
  showBackButton?: boolean
  backButtonText?: string
  className?: string
}

export default function Navigation({ 
  showBackButton = true, 
  backButtonText = "← Back",
  className = ""
}: NavigationProps) {
  const router = useRouter()

  const handleBackNavigation = () => {
    handleBackToShell('hrms_referrer')
  }

  const handleInternalNavigation = (path: string) => {
    router.push(path)
  }

  if (!showBackButton) return null

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <button 
        onClick={handleBackNavigation}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-blue-700 hover:scale-105"
      >
        {backButtonText}
      </button>
    </div>
  )
}

export { Navigation }
'use client'

import { ReactNode } from 'react'
import Navigation from './Navigation'

interface HRMSLayoutProps {
  children: ReactNode
  title?: string
  subtitle?: string
  showBackButton?: boolean
  backButtonText?: string
}

export default function HRMSLayout({ 
  children, 
  title = "HRMS Dashboard",
  subtitle = "Human Resource Management System",
  showBackButton = true,
  backButtonText = "← Back"
}: HRMSLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 font-inter">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">👥</span>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-green-600">HRMS</span>
                  <div className="w-2 h-2 bg-teal-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium">{subtitle}</p>
              </div>
            </div>
            <Navigation 
              showBackButton={showBackButton}
              backButtonText={backButtonText}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {title && (
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {title}
            </h1>
            <p className="text-lg text-gray-600">
              {subtitle}
            </p>
          </div>
        )}
        {children}
      </div>
    </div>
  )
}

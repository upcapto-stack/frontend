'use client'

import Link from 'next/link'
import { Building2, LogIn, Settings, BarChart3, Settings as SettingsIcon, BarChart3 as BarChartIcon } from 'lucide-react'

export default function Navigation() {
  return (
    <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Etelios ERP</h1>
                <p className="text-xs text-gray-200">Multi-Tenant System</p>
              </div>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href="/dashboard" 
              className="text-gray-200 hover:text-blue-400 dark:hover:text-blue-400 transition-colors"
            >
              Dashboard
            </Link>
            <Link 
              href="/analytics" 
              className="text-gray-200 hover:text-blue-400 dark:hover:text-blue-400 transition-colors"
            >
              Analytics
            </Link>
            <Link 
              href="/tenant-admin" 
              className="text-gray-200 hover:text-blue-400 dark:hover:text-blue-400 transition-colors"
            >
              Admin Panel
            </Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Link 
              href="/auth/login" 
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </Link>
            <Link 
              href="/tenant-admin" 
              className="hidden sm:flex items-center space-x-2 px-6 py-2 border border-blue-600 text-blue-400 dark:text-blue-400 dark:border-blue-400 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
            >
              <Settings className="w-4 h-4" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

'use client'

import { useEffect, useState } from 'react'

export default function SalesDashboard() {
  const [userRole, setUserRole] = useState('super-admin')
  // Initialize with environment variable or safe default - this ensures server and client match
  const defaultShellUrl = process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
  const [dashboardUrl, setDashboardUrl] = useState(`${defaultShellUrl}/admin/super-admin`)

  useEffect(() => {
    // Get Shell URL - use window.location.origin only on client side if env var not set
    // This ensures we use the correct origin when env var is not set
    const SHELL_URL = process.env.NEXT_PUBLIC_SHELL_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000')
    
    // Get user role from localStorage or session
    const role = localStorage.getItem('userRole') || 'super-admin'
    setUserRole(role)
    
    // Build the dashboard URL
    let newDashboardUrl: string
    switch (role) {
      case 'super-admin':
        newDashboardUrl = `${SHELL_URL}/admin/super-admin`
        break
      case 'admin':
        newDashboardUrl = `${SHELL_URL}/admin/dashboard`
        break
      case 'hr-manager':
        newDashboardUrl = `${SHELL_URL}/hr/dashboard`
        break
      case 'employee':
        newDashboardUrl = `${SHELL_URL}/employee/dashboard`
        break
      default:
        newDashboardUrl = `${SHELL_URL}/admin/super-admin`
    }
    
    // Only update if the URL actually changed (to avoid unnecessary re-renders)
    setDashboardUrl(prevUrl => {
      if (prevUrl !== newDashboardUrl) {
        return newDashboardUrl
      }
      return prevUrl
    })
  }, []) // Empty dependency array - only run once on mount

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 font-inter">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">🛒</span>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-purple-600">SALES</span>
                  <div className="w-2 h-2 bg-pink-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium">Sales & POS Management</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a 
                href={dashboardUrl}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold no-underline transition-all duration-300 shadow-lg hover:bg-blue-700 hover:scale-105"
              >
                ← Back
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Sales Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Complete Sales and Point of Sale System
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Total Sales</h3>
              <span className="text-lg text-gray-600">💰</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">$45.2K</div>
              <p className="text-xs text-gray-600">+15% from last month</p>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Orders Today</h3>
              <span className="text-lg text-gray-600">📦</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">127</div>
              <p className="text-xs text-gray-600">+8 new this hour</p>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Conversion Rate</h3>
              <span className="text-lg text-gray-600">📈</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">23.4%</div>
              <p className="text-xs text-gray-600">+3.2% from last month</p>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Active POS</h3>
              <span className="text-lg text-gray-600">💳</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">12</div>
              <p className="text-xs text-gray-600">Terminals online</p>
            </div>
          </div>
        </div>

        {/* Quick Access */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sales Management</h3>
              <p className="text-sm text-gray-600">Manage sales orders and transactions</p>
            </div>
            <div className="flex flex-col gap-3">
              <a href="/orders" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                📦 Sales Orders
              </a>
              <a href="/pos" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                💳 POS System
              </a>
              <a href="/customers" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                👥 Customers
              </a>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Product Catalog</h3>
              <p className="text-sm text-gray-600">Manage products and inventory</p>
            </div>
            <div className="flex flex-col gap-3">
              <a href="/products" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                📦 Products
              </a>
              <a href="/categories" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                📂 Categories
              </a>
              <a href="/pricing" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                💰 Pricing
              </a>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Analytics & Reports</h3>
              <p className="text-sm text-gray-600">Sales analytics and performance reports</p>
            </div>
            <div className="flex flex-col gap-3">
              <a href="/analytics" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                📊 Sales Analytics
              </a>
              <a href="/reports" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                📈 Sales Reports
              </a>
              <a href="/performance" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                🎯 Performance
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
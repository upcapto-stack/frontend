'use client'

import { useState, useEffect } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { usePlatformMetrics } from '@/hooks/useApi'

export default function SuperAdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false)
  const [loading, setLoading] = useState(true)
  const { data: platformMetrics, loading: metricsLoading, error: metricsError } = usePlatformMetrics()

  // Authentication check
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('auth-token') || localStorage.getItem('access_token')
      // Normalize role naming: use 'super-admin' (with hyphen) consistently
      const userRole = localStorage.getItem('userRole') || localStorage.getItem('user_role')
      const normalizedRole = userRole?.toLowerCase().replace('_', '-')
      
      if (!token || normalizedRole !== 'super-admin') {
        console.log('🔒 Admin MFE: Unauthorized access, redirecting to login')
        let shellUrl = process.env.NEXT_PUBLIC_SHELL_URL
        if (!shellUrl) {
          if (process.env.NODE_ENV === 'production') {
            console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
            shellUrl = window.location.origin // Fallback to current origin
          } else {
            shellUrl = 'http://localhost:3000' // Development fallback
          }
        }
        window.location.href = `${shellUrl}/auth/login`
        return
      }
      
      console.log('✅ Admin MFE: Authentication verified', { userRole: normalizedRole })
      setAuthChecked(true)
      setLoading(false)
    }
    
    checkAuth()
  }, [])

  if (!authChecked || loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">
              {!authChecked ? 'Verifying authentication...' : 'Loading Super Admin Dashboard...'}
            </p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Super Admin Dashboard
            </h1>
            <p className="text-gray-600">
              Complete platform control and management
            </p>
          </div>

          {/* Simple Stats Grid */}
          {metricsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-20 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-32"></div>
                </div>
              ))}
            </div>
          ) : metricsError ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
              <p className="text-red-800">Failed to load metrics: {metricsError}</p>
            </div>
          ) : platformMetrics ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-2xl font-bold text-blue-600">{platformMetrics.activeTenants || 0}</div>
                <div className="text-gray-600">Total Tenants</div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-2xl font-bold text-green-600">{platformMetrics.totalUsers?.toLocaleString() || 0}</div>
                <div className="text-gray-600">Total Users</div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-2xl font-bold text-purple-600">
                  ${((platformMetrics.totalRevenue || 0) / 1000000).toFixed(1)}M
                </div>
                <div className="text-gray-600">Total Revenue</div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-2xl font-bold text-orange-600">{platformMetrics.systemUptime || 0}%</div>
                <div className="text-gray-600">System Uptime</div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
              <p className="text-gray-600">No metrics data available</p>
            </div>
          )}

          {/* Simple Navigation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Tenant Management</h3>
              <p className="text-gray-600 mb-4">Manage all tenant companies and their settings</p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Manage Tenants
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">User Management</h3>
              <p className="text-gray-600 mb-4">Control user access and permissions</p>
              <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                Manage Users
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">System Settings</h3>
              <p className="text-gray-600 mb-4">Configure platform settings and features</p>
              <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
                System Settings
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Analytics</h3>
              <p className="text-gray-600 mb-4">View platform analytics and reports</p>
              <button className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700">
                View Analytics
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibant mb-4">Security</h3>
              <p className="text-gray-600 mb-4">Monitor security and compliance</p>
              <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                Security Center
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Billing</h3>
              <p className="text-gray-600 mb-4">Manage billing and revenue</p>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
                Billing Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

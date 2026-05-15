'use client'

import React from 'react'
import AdminLayout from '@/components/layout/AdminLayout'

export default function HRSimplePage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">HR Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Human Resources Management System</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Employees</h3>
            <p className="text-gray-600 dark:text-gray-400">Manage employee records</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Attendance</h3>
            <p className="text-gray-600 dark:text-gray-400">Track employee attendance</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Payroll</h3>
            <p className="text-gray-600 dark:text-gray-400">Manage payroll processing</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

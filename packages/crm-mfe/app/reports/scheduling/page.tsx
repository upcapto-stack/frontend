'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Calendar } from 'lucide-react'

export default function ReportScheduling() {
  const router = useRouter()
  const [showScheduleForm, setShowScheduleForm] = useState(false)

  const schedules = [
    { id: 'SCHED-001', report: 'Sales Report', frequency: 'Daily', nextRun: '2024-01-16', status: 'Active', recipients: '5 People' },
    { id: 'SCHED-002', report: 'Customer Report', frequency: 'Weekly', nextRun: '2024-01-20', status: 'Active', recipients: '3 People' },
    { id: 'SCHED-003', report: 'Inventory Report', frequency: 'Monthly', nextRun: '2024-02-01', status: 'Active', recipients: '2 People' },
    { id: 'SCHED-004', report: 'Marketing Report', frequency: 'Weekly', nextRun: '2024-01-18', status: 'Active', recipients: '4 People' },
    { id: 'SCHED-005', report: 'Performance Report', frequency: 'Daily', nextRun: '2024-01-16', status: 'Active', recipients: '6 People' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Calendar className="h-7 w-7 text-blue-600" />
                ⏰ Report Scheduling
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Automated Report Generation & Delivery
              </p>
            </div>
            <div className="flex items-center gap-3">
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
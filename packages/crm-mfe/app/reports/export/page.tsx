'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Download,
  Upload,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Trash2,
  Plus,
  RefreshCw,
  Filter,
  File,
  FileSpreadsheet,
  Database,
  Activity
} from 'lucide-react'

export default function DataExport() {
  const router = useRouter()
  const [showExportForm, setShowExportForm] = useState(false)

  const exports = [
    { id: 'EXP-001', name: 'Sales Data', type: 'Data', format: 'CSV', size: '25 MB', date: '2024-01-15', status: 'Completed' },
    { id: 'EXP-002', name: 'Customer Data', type: 'Data', format: 'Excel', size: '15 MB', date: '2024-01-14', status: 'Completed' },
    { id: 'EXP-003', name: 'Report Data', type: 'Report', format: 'PDF', size: '5 MB', date: '2024-01-13', status: 'Completed' },
    { id: 'EXP-004', name: 'Analytics Data', type: 'Analytics', format: 'CSV', size: '30 MB', date: '2024-01-12', status: 'Processing' },
    { id: 'EXP-005', name: 'Performance Data', type: 'Performance', format: 'Excel', size: '20 MB', date: '2024-01-11', status: 'Failed' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Download className="h-7 w-7 text-blue-600" />
                📤 Data Export
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Export Data in Multiple Formats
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
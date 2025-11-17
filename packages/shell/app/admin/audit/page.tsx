'use client'

import { useRouter } from 'next/navigation'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Shield, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AdminAuditPage() {
  const router = useRouter()

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6">
        <div className="mb-6 flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/tenant-admin')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Audit Logs</h1>
            <p className="text-gray-600 dark:text-gray-400">View system audit logs and security events</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-4">Audit logs are available in Audit page</p>
              <Button
                onClick={() => router.push('/audit')}
                className="mt-4"
              >
                Go to Audit
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}


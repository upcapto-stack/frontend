'use client'

import { useRouter } from 'next/navigation'
import AdminLayout from '../../../components/layout/AdminLayout'
import { FileText, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getAdminUrl, buildMicroserviceUrl } from '@/lib/microservice-urls'

export default function AdminBackupPage() {
  const router = useRouter()

  const handleNavigateToAdmin = () => {
    const ADMIN_URL = getAdminUrl()
    if (ADMIN_URL) {
      const adminBackupUrl = buildMicroserviceUrl(ADMIN_URL, '/system/backup')
      sessionStorage.setItem('admin_referrer', window.location.href)
      window.location.href = adminBackupUrl
    } else {
      router.push('/tenant-admin')
    }
  }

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
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Backup & Recovery</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage system backups and recovery</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-4">Backup & Recovery is available in Admin MFE</p>
              <Button
                onClick={handleNavigateToAdmin}
                className="mt-4"
              >
                Go to Admin MFE
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}


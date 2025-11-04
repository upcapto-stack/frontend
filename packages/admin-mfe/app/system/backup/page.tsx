'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Settings, TrendingUp, DollarSign, Calendar, DollarSign as DollarIcon, Calendar as CalendarIcon } from 'lucide-react'

export default function BackupPage() {
  return (
    <Layout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-black dark:text-white">Backup Management</h1>
            <p className="text-gray-600 dark:text-gray-400">System backup and recovery management</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            Create Backup
          </Button>
        </div>

        {/* Backup Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Backups</CardTitle>
              <CardDescription>View recent backup operations</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">No recent backups</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Backup Schedule</CardTitle>
              <CardDescription>Configure automated backups</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Configure Schedule
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recovery Options</CardTitle>
              <CardDescription>Restore from backup</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Restore Backup
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
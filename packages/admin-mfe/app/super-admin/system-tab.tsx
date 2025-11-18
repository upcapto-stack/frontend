'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Server, Database, Monitor, Settings } from 'lucide-react'

export default function SystemTab() {
  return (
    <div className="space-y-6">
      <div className="text-center py-12">
        <Server className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          System Management & Monitoring
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
          Complete system administration with monitoring, backups, updates, and performance optimization.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-blue-500 to-purple-600">
            <Monitor className="h-6 w-6" />
            <span className="text-sm">System Monitor</span>
          </Button>
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-green-500 to-emerald-600">
            <Database className="h-6 w-6" />
            <span className="text-sm">Database Management</span>
          </Button>
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-orange-500 to-red-600">
            <Server className="h-6 w-6" />
            <span className="text-sm">Server Status</span>
          </Button>
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-purple-500 to-pink-600">
            <Settings className="h-6 w-6" />
            <span className="text-sm">System Config</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

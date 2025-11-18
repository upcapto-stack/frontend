'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Server, 
  Database, 
  Shield, 
  Activity, 
  Settings, 
  HardDrive, 
  Cpu, 
  BarChart3,
  Clock,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Monitor,
  Archive,
  FileText,
  Wrench,
  Zap,
  Globe,
  Lock,
  Download,
  Upload
} from 'lucide-react'

export default function SystemManagement() {
  const router = useRouter()

  const systemModules = [
    {
      id: 'monitoring',
      title: 'System Monitoring',
      description: 'Real-time system health and performance monitoring',
      icon: <Monitor className="h-6 w-6" />,
      status: 'active',
      path: '/system/monitoring',
      color: 'bg-blue-500'
    },
    {
      id: 'performance',
      title: 'Performance Analytics',
      description: 'System performance metrics and optimization',
      icon: <BarChart3 className="h-6 w-6" />,
      status: 'active',
      path: '/system/performance',
      color: 'bg-green-500'
    },
    {
      id: 'backup',
      title: 'Backup Management',
      description: 'System backup and restore operations',
      icon: <Archive className="h-6 w-6" />,
      status: 'active',
      path: '/system/backup',
      color: 'bg-purple-500'
    },
    {
      id: 'logs',
      title: 'System Logs',
      description: 'View and analyze system logs and events',
      icon: <FileText className="h-6 w-6" />,
      status: 'active',
      path: '/system/logs',
      color: 'bg-orange-500'
    },
    {
      id: 'maintenance',
      title: 'System Maintenance',
      description: 'Scheduled maintenance and system updates',
      icon: <Wrench className="h-6 w-6" />,
      status: 'active',
      path: '/system/maintenance',
      color: 'bg-red-500'
    },
    {
      id: 'health-check',
      title: 'Health Check',
      description: 'System health diagnostics and status',
      icon: <Activity className="h-6 w-6" />,
      status: 'active',
      path: '/system/health-check',
      color: 'bg-emerald-500'
    },
    {
      id: 'security',
      title: 'System Security',
      description: 'Security configurations and monitoring',
      icon: <Lock className="h-6 w-6" />,
      status: 'active',
      path: '/system/security',
      color: 'bg-indigo-500'
    },
    {
      id: 'integrations',
      title: 'System Integrations',
      description: 'Third-party integrations and APIs',
      icon: <Globe className="h-6 w-6" />,
      status: 'active',
      path: '/system/integrations',
      color: 'bg-cyan-500'
    },
    {
      id: 'updates',
      title: 'System Updates',
      description: 'Software updates and patch management',
      icon: <Download className="h-6 w-6" />,
      status: 'active',
      path: '/system/updates',
      color: 'bg-pink-500'
    },
    {
      id: 'configuration',
      title: 'System Configuration',
      description: 'System settings and configuration management',
      icon: <Settings className="h-6 w-6" />,
      status: 'active',
      path: '/system/configuration',
      color: 'bg-yellow-500'
    },
    {
      id: 'licensing',
      title: 'License Management',
      description: 'Software licenses and compliance tracking',
      icon: <Shield className="h-6 w-6" />,
      status: 'active',
      path: '/system/licensing',
      color: 'bg-teal-500'
    },
    {
      id: 'audit',
      title: 'System Audit',
      description: 'System audit trails and compliance reports',
      icon: <FileText className="h-6 w-6" />,
      status: 'active',
      path: '/system/audit',
      color: 'bg-violet-500'
    }
  ]

  const systemStats = [
    { label: 'System Uptime', value: '99.9%', icon: <Activity className="h-5 w-5 text-green-500" /> },
    { label: 'CPU Usage', value: '45%', icon: <Cpu className="h-5 w-5 text-blue-500" /> },
    { label: 'Memory Usage', value: '67%', icon: <Database className="h-5 w-5 text-purple-500" /> },
    { label: 'Disk Usage', value: '34%', icon: <HardDrive className="h-5 w-5 text-orange-500" /> }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
              <Server className="h-8 w-8 mr-3 text-blue-600" />
              System Management
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Monitor and manage system infrastructure, performance, and security
            </p>
          </div>
          <Button
            onClick={() => router.back()}
            variant="outline"
            className="flex items-center space-x-2"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            <span>Back to Dashboard</span>
          </Button>
        </div>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {systemStats.map((stat, index) => (
          <Card key={index} className="bg-white/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
                {stat.icon}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* System Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {systemModules.map((module) => (
          <Card 
            key={module.id} 
            className="bg-white/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 cursor-pointer group"
            onClick={() => router.push(module.path)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-xl ${module.color} flex items-center justify-center text-white shadow-lg`}>
                  {module.icon}
                </div>
                <Badge 
                  variant={module.status === 'active' ? 'default' : 'secondary'}
                  className={module.status === 'active' ? 'bg-green-100 text-green-800' : ''}
                >
                  {module.status === 'active' ? 'Active' : 'Inactive'}
                </Badge>
              </div>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                {module.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600 dark:text-gray-400 mb-4">
                {module.description}
              </CardDescription>
              <Button 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                onClick={(e) => {
                  e.stopPropagation()
                  router.push(module.path)
                }}
              >
                Access Module
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

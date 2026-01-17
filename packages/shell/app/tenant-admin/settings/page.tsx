'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Settings, 
  Users, 
  Shield, 
  Store, 
  Building2, 
  BarChart3, 
  Database, 
  Heart, 
  FileCheck, 
  Lock, 
  TrendingUp, 
  ArrowLeft,
  Server,
  Globe,
  Activity,
  CreditCard
} from 'lucide-react'
import Link from 'next/link'

export default function TenantSettingsPage() {
  const router = useRouter()

  const settingsCategories = [
    {
      id: 'users',
      title: 'User Management',
      description: 'Manage tenant users, permissions, and access',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      items: [
        { name: 'All Users', path: '/tenant-admin/settings/users', icon: Users },
        { name: 'Create User', path: '/tenant-admin/settings/users/new', icon: Users },
        { name: 'User Roles', path: '/tenant-admin/settings/roles', icon: Shield },
        { name: 'Permissions', path: '/tenant-admin/settings/permissions', icon: Lock }
      ]
    },
    {
      id: 'branches',
      title: 'Branch Management',
      description: 'Manage stores, branches, and locations',
      icon: Store,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      items: [
        { name: 'All Branches', path: '/tenant-admin/settings/branches', icon: Store },
        { name: 'Create Branch', path: '/tenant-admin/settings/branches/new', icon: Store },
        { name: 'Branch Analytics', path: '/tenant-admin/settings/branches/analytics', icon: BarChart3 }
      ]
    },
    {
      id: 'company',
      title: 'Company Settings',
      description: 'Configure company details, branding, and preferences',
      icon: Building2,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      items: [
        { name: 'Company Details', path: '/tenant-admin/settings/company', icon: Building2 },
        { name: 'Branding', path: '/tenant-admin/settings/branding', icon: Heart },
        { name: 'Organizations', path: '/tenant-admin/settings/organizations', icon: Globe },
        { name: 'Billing', path: '/tenant-admin/settings/billing', icon: CreditCard }
      ]
    },
    {
      id: 'security',
      title: 'Security & Compliance',
      description: 'Manage security policies, compliance, and data protection',
      icon: Shield,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      items: [
        { name: 'Security Settings', path: '/tenant-admin/settings/security', icon: Shield },
        { name: 'Compliance', path: '/tenant-admin/settings/compliance', icon: FileCheck },
        { name: 'Data Isolation', path: '/tenant-admin/settings/isolation', icon: Lock }
      ]
    },
    {
      id: 'operations',
      title: 'Operations & Analytics',
      description: 'Monitor usage, analytics, and operational metrics',
      icon: Activity,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      items: [
        { name: 'Analytics', path: '/tenant-admin/settings/analytics', icon: BarChart3 },
        { name: 'Usage & Limits', path: '/tenant-admin/settings/usage', icon: TrendingUp },
        { name: 'Scaling', path: '/tenant-admin/settings/scaling', icon: TrendingUp }
      ]
    },
    {
      id: 'data',
      title: 'Data Management',
      description: 'Backup, restore, migration, and data operations',
      icon: Database,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      items: [
        { name: 'Backup', path: '/tenant-admin/settings/backup', icon: Database },
        { name: 'Restore', path: '/tenant-admin/settings/restore', icon: Server },
        { name: 'Migration', path: '/tenant-admin/settings/migration', icon: Activity }
      ]
    },
    {
      id: 'onboarding',
      title: 'Onboarding',
      description: 'Manage tenant onboarding and setup',
      icon: Globe,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      items: [
        { name: 'Onboarding Setup', path: '/tenant-admin/settings/onboarding', icon: Globe }
      ]
    }
  ]

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
        {/* Header */}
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
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Tenant Settings
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your company settings, users, branches, and more
            </p>
          </div>
        </div>

        {/* Settings Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {settingsCategories.map((category) => {
            const Icon = category.icon
            return (
              <Card key={category.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className={`p-2 rounded-lg ${category.bgColor}`}>
                      <Icon className={`h-6 w-6 ${category.color}`} />
                    </div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                  </div>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {category.items.map((item) => {
                      const ItemIcon = item.icon
                      return (
                        <Link key={item.path} href={item.path}>
                          <Button
                            variant="ghost"
                            className="w-full justify-start text-left"
                          >
                            <ItemIcon className="h-4 w-4 mr-2" />
                            {item.name}
                          </Button>
                        </Link>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </AdminLayout>
  )
}

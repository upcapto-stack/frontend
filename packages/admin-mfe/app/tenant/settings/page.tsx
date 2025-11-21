'use client'

import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useRouter } from 'next/navigation'
import { Globe, Plus, Eye, Edit, Trash2, ArrowLeft, Settings, Building2 } from 'lucide-react'
import Link from 'next/link'

export default function TenantSettingsPage() {
  const router = useRouter()

  const handleBack = () => {
    router.back()
  }

  const handleAdd = () => {
    }

  const handleView = (id: string) => {
    }

  const handleEdit = (id: string) => {
    }

  const handleDelete = (id: string) => {
    }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={handleBack}
              className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-black dark:text-white">Tenant Settings</h1>
              <p className="text-black dark:text-white">tenant settings management and tracking</p>
            </div>
          </div>
          <Button 
            className="bg-orange-400 hover:bg-orange-600 text-white"
            onClick={handleAdd}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Tenant
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Total Tenant</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">1,234</div>
              <p className="text-xs text-black dark:text-white">+12% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Active</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">856</div>
              <p className="text-xs text-black dark:text-white">69% of total</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Pending</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">89</div>
              <p className="text-xs text-black dark:text-white">Awaiting processing</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Completed</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">1,145</div>
              <p className="text-xs text-black dark:text-white">93% completion rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/tenant/branches">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black dark:text-white">Manage Branches</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Add and manage stores/branches</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Recent Tenant Settings</CardTitle>
            <CardDescription className="text-black dark:text-white">Latest tenant settings entries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <Globe className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-black dark:text-white">Sample Entry 1</h3>
                  <p className="text-sm text-black dark:text-white">Description of the entry</p>
                  <p className="text-sm text-black dark:text-white">Created 2 hours ago</p>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
                    onClick={() => handleView('1')}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
                    onClick={() => handleEdit('1')}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-red-500 text-red-400 hover:bg-red-50 dark:hover:bg-red-900"
                    onClick={() => handleDelete('1')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Active</Badge>
              </div>
              
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <Globe className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-black dark:text-white">Sample Entry 2</h3>
                  <p className="text-sm text-black dark:text-white">Another description</p>
                  <p className="text-sm text-black dark:text-white">Created 1 day ago</p>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
                    onClick={() => handleView('2')}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
                    onClick={() => handleEdit('2')}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-red-500 text-red-400 hover:bg-red-50 dark:hover:bg-red-900"
                    onClick={() => handleDelete('2')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <Badge variant="outline">Pending</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
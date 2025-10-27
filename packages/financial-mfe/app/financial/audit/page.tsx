'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useRouter } from 'next/navigation'
import { DollarSign, Plus, Eye, Edit, Trash2, ArrowLeft, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon } from 'lucide-react'

export default function FinancialAuditPage() {
  const router = useRouter()

  const handleBack = () => {
    router.back()
  }

  const handleAdd = () => {
    console.log('Adding new financial audit...')
  }

  const handleView = (id: string) => {
    console.log('Viewing financial audit:', id)
  }

  const handleEdit = (id: string) => {
    console.log('Editing financial audit:', id)
  }

  const handleDelete = (id: string) => {
    console.log('Deleting financial audit:', id)
  }

  return (
    <Layout>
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Financial Audit</h1>
              <p className="text-gray-600 dark:text-gray-400">Financial audit management and tracking</p>
            </div>
          </div>
          <Button 
            className="bg-orange-400 hover:bg-orange-600 text-white"
            onClick={handleAdd}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Financial
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Total Financial</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">1,234</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">+12% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Active</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">856</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">69% of total</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Pending</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">89</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Awaiting processing</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Completed</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">1,145</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">93% completion rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Financial Audit</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Latest financial audit entries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white">Sample Entry 1</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Description of the entry</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">Created 2 hours ago</p>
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
                  <DollarSign className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white">Sample Entry 2</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Another description</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">Created 1 day ago</p>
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
    </Layout>
  )
}
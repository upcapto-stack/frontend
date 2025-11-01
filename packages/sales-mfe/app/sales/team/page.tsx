'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useRouter } from 'next/navigation'
import { Users, Plus, Eye, Edit, Trash2, ArrowLeft } from 'lucide-react'

export default function SalesTeamPage() {
  const router = useRouter()

  const handleBack = () => {
    router.back()
  }

  const handleAdd = () => {
    router.push('/sales/team/create')
  }

  const handleView = (id: string) => {
    router.push(`/sales/team/${id}`)
  }

  const handleEdit = (id: string) => {
    router.push(`/sales/team/${id}/edit`)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this team member? This action cannot be undone.')) {
      // TODO: Implement actual delete API call
      console.log('Deleting team member:', id)
      // After successful deletion, you might want to refresh the list or show a notification
    }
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
              <h1 className="text-3xl font-bold text-black dark:text-white">Sales Team</h1>
              <p className="text-black dark:text-white">sales team management and tracking</p>
            </div>
          </div>
          <Button 
            className="bg-orange-400 hover:bg-orange-600 text-white"
            onClick={handleAdd}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Team Member
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Total Team Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">24</div>
              <p className="text-xs text-black dark:text-white">+2 from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Active</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">18</div>
              <p className="text-xs text-black dark:text-white">75% of total</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">On Leave</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">3</div>
              <p className="text-xs text-black dark:text-white">Currently unavailable</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">New This Month</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">2</div>
              <p className="text-xs text-black dark:text-white">Recently joined</p>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Recent Sales Team</CardTitle>
            <CardDescription className="text-black dark:text-white">Latest sales team entries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-orange-400" />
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
                  <Users className="w-5 h-5 text-orange-400" />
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
    </Layout>
  )
}
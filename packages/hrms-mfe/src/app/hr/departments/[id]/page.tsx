'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { 
  Building2,
  Users,
  ArrowLeft,
  Edit,
  MapPin,
  Phone,
  Mail,
  Calendar,
  User,
  BarChart3,
  Loader2
} from 'lucide-react'
import Link from 'next/link'
import { fetchHrDepartmentById, fetchHrDepartmentsList } from '@/core/api'


export default function DepartmentDetailPage() {
  const router = useRouter()
  const params = useParams()
  const deptId = (params?.id ?? '') as string
  const [department, setDepartment] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (deptId && deptId !== 'undefined') {
      fetchDepartment()
    } else {
      setLoading(false)
      setDepartment(null)
    }
  }, [deptId])

  const fetchDepartment = async () => {
    try {
      setLoading(true)
      
      // Try direct API first
      try {
        const response = ({ data: await fetchHrDepartmentById(String(deptId) as any) } as any)
        const result = response.data
        
        if (result) {
          setDepartment(result)
          return
        }
      } catch (error: any) {
        // If 404, try fallback method
        if (error.response?.status === 404) {
          console.warn('⚠️ Department detail endpoint not available, fetching from list')
          
          // Fallback: Fetch all departments and find the one we need
          const listResponse = ({ data: await fetchHrDepartmentsList({ limit: 200 } as any) } as any)
          const departments = listResponse.data.data || listResponse.data || []
          const department = departments.find((d: any) => 
            d.id === deptId || d._id === deptId
          )
          
          if (department) {
            console.log('✅ Found department from list:', department.name)
            setDepartment(department)
            return
          }
        }
        // Re-throw if not 404 or department not found in list
        throw error
      }
      
      setDepartment(null)
    } catch (error) {
      console.error('Error fetching department:', error)
      setDepartment(null)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-screen">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        </div>
      </AppLayout>
    )
  }

  if (!department) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-gray-500">Department not found</p>
            <Button onClick={() => router.push('/hr/departments')} className="mt-4">
              Back to Departments
            </Button>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push('/hr/departments')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{department.name}</h1>
              <p className="text-gray-600 dark:text-gray-400">{department.code}</p>
            </div>
          </div>
          {department.id && department.id !== 'undefined' ? (
            <Link href={`/hr/departments/${department.id}/edit`}>
              <Button>
                <Edit className="h-4 w-4 mr-2" />
                Edit Department
              </Button>
            </Link>
          ) : (
            <Button disabled>
              <Edit className="h-4 w-4 mr-2" />
              Edit Department
            </Button>
          )}
        </div>

        {/* Department Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Department Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Description</p>
                <p className="text-gray-900 dark:text-white">{department.description || 'No description available'}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Manager</p>
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-gray-500" />
                    <p className="font-medium text-gray-900 dark:text-white">{department.manager || 'Not assigned'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Status</p>
                  <Badge className={department.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                    {department.status || 'Unknown'}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Location</p>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-900 dark:text-white">{department.location || 'Not specified'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Established</p>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-900 dark:text-white">{department.established || 'Not specified'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Phone</p>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-900 dark:text-white">{department.phone || 'Not specified'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Email</p>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-900 dark:text-white">{department.email || 'Not specified'}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Employees</p>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{department.employees || 0}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Budget</p>
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-green-600" />
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{department.budget || 'Not set'}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}


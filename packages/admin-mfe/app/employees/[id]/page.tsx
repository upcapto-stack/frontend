'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Edit, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Building2, 
  DollarSign, 
  User, 
  Clock,
  TrendingUp,
  Activity
} from 'lucide-react'

export default function EmployeeView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [employee, setEmployee] = useState<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    [key: string]: unknown;
  } | null>(null)

  // Mock employee data
  const mockEmployee = {
    id: params.id,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, City, State 12345',
    department: 'Engineering',
    position: 'Senior Developer',
    startDate: '2022-01-15',
    salary: '$85,000',
    status: 'active',
    emergencyContact: 'Jane Doe',
    emergencyPhone: '+1 (555) 987-6543',
    performance: {
      score: 8.7,
      rating: 'Excellent',
      lastReview: '2024-01-10'
    },
    attendance: {
      totalDays: 245,
      presentDays: 240,
      absentDays: 5,
      attendanceRate: 98.0
    },
    recentActivity: [
      { action: 'Completed project milestone', date: '2024-01-15', type: 'achievement' },
      { action: 'Attended team meeting', date: '2024-01-14', type: 'meeting' },
      { action: 'Submitted timesheet', date: '2024-01-13', type: 'admin' },
      { action: 'Completed training module', date: '2024-01-12', type: 'training' }
    ]
  }

  useEffect(() => {
    const loadEmployee = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      setEmployee(mockEmployee)
      setIsLoading(false)
    }
    loadEmployee()
  }, [params.id, mockEmployee])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-200">Loading employee data...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!employee) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <User className="h-16 w-16 text-gray-400 dark:text-gray-200 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Employee Not Found</h2>
          <p className="text-gray-600 dark:text-gray-200 mb-4">The requested employee could not be found.</p>
          <Button onClick={() => router.push('/employees')}>
            Back to Employees
          </Button>
        </div>
      </AdminLayout>
    )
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
                onClick={() => router.back()}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                  <User className="h-8 w-8 mr-3 text-blue-600" />
                  {employee.firstName} {employee.lastName}
                </h1>
                <p className="text-gray-600 dark:text-gray-200">{employee.position} • {employee.department}</p>
              </div>
            </div>
            <Button 
              onClick={() => router.push(`/employees/${employee.id}/edit`)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Employee
          </Button>
        </div>

        {/* Employee Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Basic Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">
                    {employee.firstName[0]}{employee.lastName[0]}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-white">
                    {employee.firstName} {employee.lastName}
                  </p>
                  <p className="text-sm text-gray-200">{employee.position}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-200">
                  <Mail className="h-4 w-4" />
                  <span>{employee.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-200">
                  <Phone className="h-4 w-4" />
                  <span>{employee.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-200">
                  <MapPin className="h-4 w-4" />
                  <span>{employee.address}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-200">
                  <Building2 className="h-4 w-4" />
                  <span>{employee.department}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-200">
                  <Calendar className="h-4 w-4" />
                  <span>Started: {new Date(employee.startDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-200">
                  <DollarSign className="h-4 w-4" />
                  <span>{employee.salary}</span>
                </div>
              </div>
              <Badge variant="secondary" className="bg-green-400/20 text-green-300 border-green-400/30">
                {employee.status}
              </Badge>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Performance</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">
                  {employee.performance.score}/10
                </div>
                <p className="text-sm text-gray-200">Performance Score</p>
                <Badge variant="secondary" className="mt-2 bg-blue-400/20 text-blue-300 border-blue-400/30">
                  {employee.performance.rating}
                </Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-200">Last Review:</span>
                  <span className="font-medium">{new Date(employee.performance.lastReview).toLocaleDateString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Attendance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Attendance</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">
                  {employee.attendance.attendanceRate}%
                </div>
                <p className="text-sm text-gray-200">Attendance Rate</p>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-200">Total Days:</span>
                  <span className="font-medium">{employee.attendance.totalDays}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-200">Present:</span>
                  <span className="font-medium text-green-400">{employee.attendance.presentDays}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-200">Absent:</span>
                  <span className="font-medium text-red-400">{employee.attendance.absentDays}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Emergency Contact */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Phone className="h-5 w-5" />
              <span>Emergency Contact</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-200">Contact Name</p>
                <p className="font-semibold text-white">{employee.emergencyContact}</p>
              </div>
              <div>
                <p className="text-sm text-gray-200">Phone Number</p>
                <p className="font-semibold text-white">{employee.emergencyPhone}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Recent Activity</span>
            </CardTitle>
            <CardDescription>Latest activities and updates for this employee</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {employee.recentActivity.map((activity: { type: string; description: string; date: string }, index: number) => (
                <div key={index} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/10 transition-colors">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'achievement' ? 'bg-green-400' :
                    activity.type === 'meeting' ? 'bg-blue-400' :
                    activity.type === 'admin' ? 'bg-purple-500' :
                    'bg-orange-400'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{activity.action}</p>
                    <p className="text-xs text-gray-200">{new Date(activity.date).toLocaleDateString()}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {activity.type}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

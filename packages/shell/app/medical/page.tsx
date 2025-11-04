'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Stethoscope, Eye, UserCircle, Users, FileText, Calendar, ActivitySquare, ArrowRight } from 'lucide-react'

export default function MedicalDashboard() {
  const router = useRouter()
  const [loading] = useState(false)

  const modules = [
    {
      id: 'prescription-management',
      title: 'Prescription Management',
      description: 'Manage and track all prescriptions',
      icon: FileText,
      path: '/sales/prescriptions',
      color: 'bg-blue-500',
      stats: { total: 1250, pending: 45, completed: 1205 }
    },
    {
      id: 'prescriptions',
      title: 'Prescriptions',
      description: 'View and manage prescription records',
      icon: FileText,
      path: '/prescriptions',
      color: 'bg-purple-500',
      stats: { total: 1250, pending: 45, completed: 1205 }
    },
    {
      id: 'rx-capture',
      title: 'RX Capture',
      description: 'Digital prescription entry system',
      icon: Eye,
      path: '/optical/rx-capture',
      color: 'bg-indigo-500',
      stats: { total: 850, today: 23, pending: 12 }
    },
    {
      id: 'doctor-appointments',
      title: 'Doctor Appointments',
      description: 'Schedule and manage doctor appointments',
      icon: Calendar,
      path: '/crm/appointments',
      color: 'bg-green-500',
      stats: { total: 320, today: 8, upcoming: 45 }
    },
    {
      id: 'appointment-calendar',
      title: 'Appointment Calendar',
      description: 'View appointments in calendar format',
      icon: Calendar,
      path: '/crm/appointments/calendar',
      color: 'bg-teal-500',
      stats: { total: 320, today: 8, upcoming: 45 }
    },
    {
      id: 'optical-dashboard',
      title: 'Optical Dashboard',
      description: 'Overview of optical operations',
      icon: Eye,
      path: '/optical',
      color: 'bg-cyan-500',
      stats: { total: 450, today: 15, revenue: '₹125K' }
    },
    {
      id: 'lens-wizard',
      title: 'Lens Wizard',
      description: 'Smart lens selection and configuration',
      icon: Eye,
      path: '/optical/lens-wizard',
      color: 'bg-violet-500',
      stats: { total: 320, today: 5, recommendations: 45 }
    },
    {
      id: 'lims-integration',
      title: 'LIMS Integration',
      description: 'Laboratory Information Management System',
      icon: ActivitySquare,
      path: '/optical/lims',
      color: 'bg-pink-500',
      stats: { total: 250, active: 12, pending: 8 }
    },
    {
      id: 'doctor-management',
      title: 'Doctor Management',
      description: 'Manage doctor profiles and schedules',
      icon: UserCircle,
      path: '/medical/doctors',
      color: 'bg-orange-500',
      stats: { total: 35, active: 28, available: 12 }
    },
    {
      id: 'patient-records',
      title: 'Patient Records',
      description: 'Complete patient history and records',
      icon: Users,
      path: '/medical/patients',
      color: 'bg-red-500',
      stats: { total: 2450, active: 450, new: 23 }
    }
  ]

  return (
    <AdminLayout>
      <div className="p-3 sm:p-4 md:p-6 lg:p-8 min-h-screen w-full">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Stethoscope className="h-6 w-6 sm:h-8 sm:w-8 text-violet-600 dark:text-violet-400" />
                Medical & Optical Dashboard
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-1 sm:mt-2">
                Manage all medical and optical operations from one place
              </p>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400">Total Prescriptions</p>
                  <p className="text-2xl sm:text-3xl font-bold text-blue-900 dark:text-blue-100 mt-2">1,250</p>
                </div>
                <FileText className="h-8 w-8 sm:h-10 sm:w-10 text-blue-500 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-green-600 dark:text-green-400">Today's Appointments</p>
                  <p className="text-2xl sm:text-3xl font-bold text-green-900 dark:text-green-100 mt-2">8</p>
                </div>
                <Calendar className="h-8 w-8 sm:h-10 sm:w-10 text-green-500 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-purple-600 dark:text-purple-400">Active Doctors</p>
                  <p className="text-2xl sm:text-3xl font-bold text-purple-900 dark:text-purple-100 mt-2">28</p>
                </div>
                <UserCircle className="h-8 w-8 sm:h-10 sm:w-10 text-purple-500 dark:text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-orange-600 dark:text-orange-400">Total Patients</p>
                  <p className="text-2xl sm:text-3xl font-bold text-orange-900 dark:text-orange-100 mt-2">2,450</p>
                </div>
                <Users className="h-8 w-8 sm:h-10 sm:w-10 text-orange-500 dark:text-orange-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {modules.map((module) => {
            const IconComponent = module.icon
            return (
              <Card
                key={module.id}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-gray-200 dark:border-gray-700 hover:border-violet-300 dark:hover:border-violet-700"
                onClick={() => router.push(module.path)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-lg ${module.color} bg-opacity-10 dark:bg-opacity-20 group-hover:scale-110 transition-transform`}>
                      <IconComponent className={`h-6 w-6 ${module.color.replace('bg-', 'text-')}`} />
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors" />
                  </div>
                  <CardTitle className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mt-3">
                    {module.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {module.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(module.stats).map(([key, value]) => (
                      <Badge key={key} variant="outline" className="text-xs">
                        {key}: {value}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Quick Actions */}
        <Card className="mt-6 sm:mt-8">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <Button
                onClick={() => router.push('/sales/prescriptions')}
                variant="outline"
                className="w-full justify-start"
              >
                <FileText className="h-4 w-4 mr-2" />
                New Prescription
              </Button>
              <Button
                onClick={() => router.push('/crm/appointments')}
                variant="outline"
                className="w-full justify-start"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Appointment
              </Button>
              <Button
                onClick={() => router.push('/medical/patients')}
                variant="outline"
                className="w-full justify-start"
              >
                <Users className="h-4 w-4 mr-2" />
                Add Patient
              </Button>
              <Button
                onClick={() => router.push('/medical/doctors')}
                variant="outline"
                className="w-full justify-start"
              >
                <UserCircle className="h-4 w-4 mr-2" />
                Add Doctor
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
















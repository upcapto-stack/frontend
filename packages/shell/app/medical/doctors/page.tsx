'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { UserCircle, Plus, Search, Phone, Mail, Calendar, Clock, MapPin, Edit, Trash2, Eye } from 'lucide-react'

export default function DoctorManagement() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [loading] = useState(false)

  // Demo data
  const [doctors] = useState([
    {
      id: '1',
      name: 'Dr. Rajesh Kumar',
      specialty: 'Ophthalmology',
      email: 'rajesh.kumar@example.com',
      phone: '+91 98765 43210',
      experience: '15 years',
      qualification: 'MD, MS',
      status: 'active',
      location: 'New Delhi',
      schedule: 'Mon-Fri, 9 AM - 6 PM',
      appointmentsToday: 12,
      totalPatients: 1250
    },
    {
      id: '2',
      name: 'Dr. Priya Sharma',
      specialty: 'Optometry',
      email: 'priya.sharma@example.com',
      phone: '+91 98765 43211',
      experience: '10 years',
      qualification: 'B.Optom, M.Optom',
      status: 'active',
      location: 'Mumbai',
      schedule: 'Mon-Sat, 10 AM - 7 PM',
      appointmentsToday: 8,
      totalPatients: 890
    },
    {
      id: '3',
      name: 'Dr. Amit Patel',
      specialty: 'Retina Specialist',
      email: 'amit.patel@example.com',
      phone: '+91 98765 43212',
      experience: '12 years',
      qualification: 'MD, FRCS',
      status: 'active',
      location: 'Bangalore',
      schedule: 'Mon-Fri, 11 AM - 8 PM',
      appointmentsToday: 6,
      totalPatients: 650
    },
    {
      id: '4',
      name: 'Dr. Sneha Reddy',
      specialty: 'Pediatric Ophthalmology',
      email: 'sneha.reddy@example.com',
      phone: '+91 98765 43213',
      experience: '8 years',
      qualification: 'MD, DNB',
      status: 'active',
      location: 'Hyderabad',
      schedule: 'Mon-Sat, 9 AM - 6 PM',
      appointmentsToday: 10,
      totalPatients: 420
    },
    {
      id: '5',
      name: 'Dr. Vikram Singh',
      specialty: 'Cornea Specialist',
      email: 'vikram.singh@example.com',
      phone: '+91 98765 43214',
      experience: '18 years',
      qualification: 'MD, MS, FICO',
      status: 'on-leave',
      location: 'Pune',
      schedule: 'Mon-Fri, 9 AM - 5 PM',
      appointmentsToday: 0,
      totalPatients: 1100
    }
  ])

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <AdminLayout>
      <div className="p-3 sm:p-4 md:p-6 lg:p-8 min-h-screen w-full">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <UserCircle className="h-6 w-6 sm:h-8 sm:w-8 text-violet-600 dark:text-violet-400" />
                Doctor Management
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-1 sm:mt-2">
                Manage doctor profiles, schedules, and availability
              </p>
            </div>
            <Button
              onClick={() => router.push('/medical/doctors/new')}
              className="bg-violet-600 hover:bg-violet-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Doctor
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-4 sm:mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search doctors by name, specialty, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Doctors</p>
                  <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2">{doctors.length}</p>
                </div>
                <UserCircle className="h-8 w-8 sm:h-10 sm:w-10 text-violet-500 dark:text-violet-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Active Doctors</p>
                  <p className="text-2xl sm:text-3xl font-bold text-green-600 dark:text-green-400 mt-2">
                    {doctors.filter(d => d.status === 'active').length}
                  </p>
                </div>
                <Clock className="h-8 w-8 sm:h-10 sm:w-10 text-green-500 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Today's Appointments</p>
                  <p className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">
                    {doctors.reduce((sum, d) => sum + d.appointmentsToday, 0)}
                  </p>
                </div>
                <Calendar className="h-8 w-8 sm:h-10 sm:w-10 text-blue-500 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Patients</p>
                  <p className="text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">
                    {doctors.reduce((sum, d) => sum + d.totalPatients, 0).toLocaleString()}
                  </p>
                </div>
                <UserCircle className="h-8 w-8 sm:h-10 sm:w-10 text-purple-500 dark:text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Doctors List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {filteredDoctors.map((doctor) => (
            <Card key={doctor.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <UserCircle className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {doctor.name}
                      </CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{doctor.specialty}</p>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge variant={doctor.status === 'active' ? 'default' : 'secondary'}>
                          {doctor.status === 'active' ? 'Active' : 'On Leave'}
                        </Badge>
                        <Badge variant="outline">{doctor.qualification}</Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Mail className="h-4 w-4 flex-shrink-0" />
                    <span className="truncate">{doctor.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Phone className="h-4 w-4 flex-shrink-0" />
                    <span>{doctor.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <MapPin className="h-4 w-4 flex-shrink-0" />
                    <span>{doctor.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Clock className="h-4 w-4 flex-shrink-0" />
                    <span>{doctor.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Calendar className="h-4 w-4 flex-shrink-0" />
                    <span>{doctor.experience} experience</span>
                  </div>
                  <div className="pt-3 border-t border-gray-200 dark:border-gray-700 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Today's Appointments</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{doctor.appointmentsToday}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Patients</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{doctor.totalPatients}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <UserCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">No doctors found matching your search</p>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}
















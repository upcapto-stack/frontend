'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, Plus, Search, Phone, Mail, Calendar, FileText, Eye, Edit, MapPin, UserCircle } from 'lucide-react'

export default function PatientRecords() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [loading] = useState(false)

  // Demo data
  const [patients] = useState([
    {
      id: '1',
      name: 'Ramesh Kumar',
      age: 45,
      gender: 'Male',
      email: 'ramesh.kumar@example.com',
      phone: '+91 98765 43210',
      address: '123, Sector 5, Noida',
      lastVisit: '2024-01-15',
      nextAppointment: '2024-02-10',
      totalVisits: 12,
      prescriptions: 8,
      status: 'active'
    },
    {
      id: '2',
      name: 'Priya Sharma',
      age: 32,
      gender: 'Female',
      email: 'priya.sharma@example.com',
      phone: '+91 98765 43211',
      address: '456, MG Road, Bangalore',
      lastVisit: '2024-01-20',
      nextAppointment: '2024-02-15',
      totalVisits: 6,
      prescriptions: 4,
      status: 'active'
    },
    {
      id: '3',
      name: 'Amit Patel',
      age: 28,
      gender: 'Male',
      email: 'amit.patel@example.com',
      phone: '+91 98765 43212',
      address: '789, Andheri West, Mumbai',
      lastVisit: '2023-12-10',
      nextAppointment: null,
      totalVisits: 3,
      prescriptions: 2,
      status: 'inactive'
    },
    {
      id: '4',
      name: 'Sneha Reddy',
      age: 35,
      gender: 'Female',
      email: 'sneha.reddy@example.com',
      phone: '+91 98765 43213',
      address: '321, Hitech City, Hyderabad',
      lastVisit: '2024-01-18',
      nextAppointment: '2024-02-20',
      totalVisits: 15,
      prescriptions: 10,
      status: 'active'
    },
    {
      id: '5',
      name: 'Vikram Singh',
      age: 52,
      gender: 'Male',
      email: 'vikram.singh@example.com',
      phone: '+91 98765 43214',
      address: '654, Koregaon Park, Pune',
      lastVisit: '2024-01-12',
      nextAppointment: '2024-02-05',
      totalVisits: 20,
      prescriptions: 14,
      status: 'active'
    },
    {
      id: '6',
      name: 'Anita Desai',
      age: 40,
      gender: 'Female',
      email: 'anita.desai@example.com',
      phone: '+91 98765 43215',
      address: '987, Banjara Hills, Hyderabad',
      lastVisit: '2024-01-25',
      nextAppointment: '2024-02-25',
      totalVisits: 8,
      prescriptions: 6,
      status: 'active'
    }
  ])

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  )

  return (
    <AdminLayout>
      <div className="p-3 sm:p-4 md:p-6 lg:p-8 min-h-screen w-full">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-violet-600 dark:text-violet-400" />
                Patient Records
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-1 sm:mt-2">
                Manage patient records, history, and medical information
              </p>
            </div>
            <Button
              onClick={() => router.push('/medical/patients/new')}
              className="bg-violet-600 hover:bg-violet-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Patient
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-4 sm:mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search patients by name, email, or phone..."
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
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Patients</p>
                  <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2">{patients.length}</p>
                </div>
                <Users className="h-8 w-8 sm:h-10 sm:w-10 text-violet-500 dark:text-violet-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Active Patients</p>
                  <p className="text-2xl sm:text-3xl font-bold text-green-600 dark:text-green-400 mt-2">
                    {patients.filter(p => p.status === 'active').length}
                  </p>
                </div>
                <UserCircle className="h-8 w-8 sm:h-10 sm:w-10 text-green-500 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Visits</p>
                  <p className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">
                    {patients.reduce((sum, p) => sum + p.totalVisits, 0)}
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
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Prescriptions</p>
                  <p className="text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">
                    {patients.reduce((sum, p) => sum + p.prescriptions, 0)}
                  </p>
                </div>
                <FileText className="h-8 w-8 sm:h-10 sm:w-10 text-purple-500 dark:text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patients List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {filteredPatients.map((patient) => (
            <Card key={patient.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {patient.name}
                      </CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {patient.age} years, {patient.gender}
                      </p>
                      <Badge variant={patient.status === 'active' ? 'default' : 'secondary'}>
                        {patient.status === 'active' ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => router.push(`/medical/patients/${patient.id}`)}>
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
                    <span className="truncate">{patient.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Phone className="h-4 w-4 flex-shrink-0" />
                    <span>{patient.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <MapPin className="h-4 w-4 flex-shrink-0" />
                    <span className="truncate">{patient.address}</span>
                  </div>
                  <div className="pt-3 border-t border-gray-200 dark:border-gray-700 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Visits</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{patient.totalVisits}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Prescriptions</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{patient.prescriptions}</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-gray-200 dark:border-gray-700 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Last Visit</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {new Date(patient.lastVisit).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Next Appointment</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {patient.nextAppointment ? new Date(patient.nextAppointment).toLocaleDateString() : 'None'}
                      </p>
                    </div>
                  </div>
                  <div className="pt-3">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => router.push(`/medical/patients/${patient.id}/records`)}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      View Full Record
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPatients.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">No patients found matching your search</p>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}
















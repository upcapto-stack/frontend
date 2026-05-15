'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, ChevronLeft, ChevronRight, Plus, Clock, User, MapPin, Phone, Mail } from 'lucide-react'

export default function AppointmentCalendar() {
  const router = useRouter()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState<'month' | 'week' | 'day'>('month')

  // Demo data
  const [appointments] = useState([
    {
      id: '1',
      patientName: 'Ramesh Kumar',
      doctorName: 'Dr. Rajesh Kumar',
      date: '2024-01-15',
      time: '10:00 AM',
      duration: 30,
      type: 'Consultation',
      status: 'confirmed',
      phone: '+91 98765 43210',
      email: 'ramesh.kumar@example.com',
      notes: 'Follow-up appointment'
    },
    {
      id: '2',
      patientName: 'Priya Sharma',
      doctorName: 'Dr. Priya Sharma',
      date: '2024-01-15',
      time: '11:00 AM',
      duration: 45,
      type: 'Eye Exam',
      status: 'confirmed',
      phone: '+91 98765 43211',
      email: 'priya.sharma@example.com',
      notes: 'New patient'
    },
    {
      id: '3',
      patientName: 'Amit Patel',
      doctorName: 'Dr. Amit Patel',
      date: '2024-01-15',
      time: '02:00 PM',
      duration: 30,
      type: 'Consultation',
      status: 'pending',
      phone: '+91 98765 43212',
      email: 'amit.patel@example.com',
      notes: ''
    },
    {
      id: '4',
      patientName: 'Sneha Reddy',
      doctorName: 'Dr. Sneha Reddy',
      date: '2024-01-16',
      time: '10:00 AM',
      duration: 30,
      type: 'Follow-up',
      status: 'confirmed',
      phone: '+91 98765 43213',
      email: 'sneha.reddy@example.com',
      notes: 'Prescription review'
    },
    {
      id: '5',
      patientName: 'Vikram Singh',
      doctorName: 'Dr. Rajesh Kumar',
      date: '2024-01-16',
      time: '03:00 PM',
      duration: 45,
      type: 'Eye Exam',
      status: 'confirmed',
      phone: '+91 98765 43214',
      email: 'vikram.singh@example.com',
      notes: ''
    }
  ])

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }
    
    return days
  }

  const getAppointmentsForDate = (date: Date | null) => {
    if (!date) return []
    const dateStr = date.toISOString().split('T')[0]
    return appointments.filter(apt => apt.date === dateStr)
  }

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const today = new Date()
  const isToday = (date: Date | null) => {
    if (!date) return false
    return date.toDateString() === today.toDateString()
  }

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })
  const days = getDaysInMonth(currentDate)
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-500 text-white">Confirmed</Badge>
      case 'pending':
        return <Badge className="bg-yellow-500 text-white">Pending</Badge>
      case 'cancelled':
        return <Badge variant="destructive">Cancelled</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <AdminLayout>
      <div className="p-3 sm:p-4 md:p-6 lg:p-8 min-h-screen w-full">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-teal-600 dark:text-teal-400" />
                Appointment Calendar
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-1 sm:mt-2">
                View and manage all appointments in calendar format
              </p>
            </div>
            <Button
              onClick={() => router.push('/crm/appointments')}
              variant="outline"
            >
              <Calendar className="h-4 w-4 mr-2" />
              List View
            </Button>
            <Button
              onClick={() => router.push('/crm/appointments/new')}
              className="bg-teal-600 hover:bg-teal-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Appointment
            </Button>
          </div>
        </div>

        {/* Calendar Controls */}
        <Card className="mb-4 sm:mb-6">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" onClick={previousMonth}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{monthName}</h2>
                <Button variant="outline" size="sm" onClick={nextMonth}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentDate(new Date())}
                  className="ml-4"
                >
                  Today
                </Button>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={view === 'month' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setView('month')}
                >
                  Month
                </Button>
                <Button
                  variant={view === 'week' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setView('week')}
                >
                  Week
                </Button>
                <Button
                  variant={view === 'day' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setView('day')}
                >
                  Day
                </Button>
              </div>
            </div>

            {/* Calendar Grid */}
            {view === 'month' && (
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                {/* Week Day Headers */}
                <div className="grid grid-cols-7 bg-gray-100 dark:bg-gray-800">
                  {weekDays.map((day) => (
                    <div
                      key={day}
                      className="p-3 text-center text-sm font-semibold text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-gray-700 last:border-r-0"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7">
                  {days.map((date, index) => {
                    const dayAppointments = getAppointmentsForDate(date)
                    const isCurrentMonth = date && date.getMonth() === currentDate.getMonth()
                    
                    return (
                      <div
                        key={index}
                        className={`min-h-[100px] sm:min-h-[120px] border-r border-b border-gray-200 dark:border-gray-700 last:border-r-0 p-2 ${
                          !isCurrentMonth ? 'bg-gray-50 dark:bg-gray-900/50' : 'bg-white dark:bg-gray-800'
                        } ${isToday(date) ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700' : ''}`}
                      >
                        {date && (
                          <>
                            <div className={`text-sm font-semibold mb-1 ${
                              isToday(date)
                                ? 'text-blue-600 dark:text-blue-400'
                                : isCurrentMonth
                                ? 'text-gray-900 dark:text-white'
                                : 'text-gray-400 dark:text-gray-500'
                            }`}>
                              {date.getDate()}
                            </div>
                            <div className="space-y-1">
                              {dayAppointments.slice(0, 3).map((apt) => (
                                <div
                                  key={apt.id}
                                  className="text-xs p-1 bg-violet-100 dark:bg-violet-900/30 text-violet-900 dark:text-violet-100 rounded cursor-pointer hover:bg-violet-200 dark:hover:bg-violet-900/50"
                                  onClick={() => router.push(`/crm/appointments/${apt.id}`)}
                                >
                                  <div className="font-semibold truncate">{apt.time}</div>
                                  <div className="truncate">{apt.patientName}</div>
                                </div>
                              ))}
                              {dayAppointments.length > 3 && (
                                <div className="text-xs text-gray-500 dark:text-gray-400 p-1">
                                  +{dayAppointments.length - 3} more
                                </div>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Today's Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl font-semibold">Today&apos;s Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {appointments
                .filter(apt => apt.date === today.toISOString().split('T')[0])
                .sort((a, b) => a.time.localeCompare(b.time))
                .map((appointment) => (
                  <Card key={appointment.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                              {appointment.patientName}
                            </h3>
                            {getStatusBadge(appointment.status)}
                            <Badge variant="outline">{appointment.type}</Badge>
                          </div>
                          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span>{appointment.time} ({appointment.duration} mins)</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4" />
                              <span>{appointment.doctorName}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              <span>{appointment.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Mail className="h-4 w-4" />
                              <span>{appointment.email}</span>
                            </div>
                            {appointment.notes && (
                              <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-800 rounded text-sm">
                                <span className="font-semibold">Notes:</span> {appointment.notes}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2 ml-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => router.push(`/crm/appointments/${appointment.id}`)}
                          >
                            View
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              {appointments.filter(apt => apt.date === today.toISOString().split('T')[0]).length === 0 && (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No appointments scheduled for today
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}



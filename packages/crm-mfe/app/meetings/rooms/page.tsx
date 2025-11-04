'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Building2,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings,
  MapPin,
  Bell,
  Monitor,
  Wifi,
  Coffee
} from 'lucide-react'

export default function MeetingRoomBooking() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState({
    room: '',
    date: '',
    time: '',
    duration: '',
    participants: '',
    equipment: '',
    notes: ''
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleBookRoom = () => {
    // Handle room booking logic
    console.log('Booking room:', formData)
    // Add your booking logic here
  }

  // Mock room data
  const roomStats = {
    totalRooms: 5,
    availableRooms: 3,
    bookedRooms: 2,
    maintenanceRooms: 0,
    roomCapacity: '2-20 People',
    equipment: 'Projector, TV',
    bookingRate: 80,
    utilization: 75
  }

  const rooms = [
    { 
      id: 'ROOM-001', 
      name: 'Conference Room A', 
      capacity: 10, 
      equipment: ['Projector', 'TV'], 
      status: 'Available', 
      nextBooking: '2:00 PM' 
    },
    { 
      id: 'ROOM-002', 
      name: 'Conference Room B', 
      capacity: 15, 
      equipment: ['Projector', 'Whiteboard'], 
      status: 'Booked', 
      nextBooking: '3:00 PM' 
    },
    { 
      id: 'ROOM-003', 
      name: 'Meeting Room C', 
      capacity: 6, 
      equipment: ['TV', 'Whiteboard'], 
      status: 'Available', 
      nextBooking: '4:00 PM' 
    },
    { 
      id: 'ROOM-004', 
      name: 'Board Room', 
      capacity: 20, 
      equipment: ['Projector', 'TV', 'Whiteboard'], 
      status: 'Booked', 
      nextBooking: '5:00 PM' 
    },
    { 
      id: 'ROOM-005', 
      name: 'Small Meeting', 
      capacity: 4, 
      equipment: ['TV'], 
      status: 'Available', 
      nextBooking: '6:00 PM' 
    }
  ]

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                🏢 Meeting Room Booking
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Room booking and resource management
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Room Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Rooms</h3>
                  <Building2 className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{roomStats.totalRooms} Rooms</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

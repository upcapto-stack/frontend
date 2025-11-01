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

  
  const handleViewAll = () => {
    console.log('View All clicked');
    // TODO: Implement View All functionality
  };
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
                <Buttonvariant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={handleViewAll}>
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Available
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Booked
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
                <Button variant="link" className="p-0 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300">
                  View Maintenance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
                          disabled={room.status !== 'Available'}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
                  <Button
                    variant="outline"
                    className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                  >
                    Check Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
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

  
  const handleViewAvailable = () => {
    console.log('View Available clicked');
    // TODO: Implement View Available functionality
  };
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
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
                <Buttonvariant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={handleViewAvailable}>
                  View Available
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Booked
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
                <Button variant="link" className="p-0 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300">
                  View Maintenance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
                          disabled={room.status !== 'Available'}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
                  <Button
                    variant="outline"
                    className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                  >
                    Check Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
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

  
  const handleViewBooked = () => {
    console.log('View Booked clicked');
    // TODO: Implement View Booked functionality
  };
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
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Available
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
                <Buttonvariant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={handleViewBooked}>
                  View Booked
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
                <Button variant="link" className="p-0 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300">
                  View Maintenance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
                          disabled={room.status !== 'Available'}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
                  <Button
                    variant="outline"
                    className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                  >
                    Check Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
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

  
  const handleViewMaintenance = () => {
    console.log('View Maintenance clicked');
    // TODO: Implement View Maintenance functionality
  };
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
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Available
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Booked
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
                <Buttonvariant="link" className="p-0 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300" onClick={handleViewMaintenance}>
                  View Maintenance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
                          disabled={room.status !== 'Available'}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
                  <Button
                    variant="outline"
                    className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                  >
                    Check Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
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

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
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
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Available
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Booked
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
                <Button variant="link" className="p-0 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300">
                  View Maintenance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
                <Buttonvariant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
                          disabled={room.status !== 'Available'}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
                  <Button
                    variant="outline"
                    className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                  >
                    Check Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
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

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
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
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Available
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Booked
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
                <Button variant="link" className="p-0 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300">
                  View Maintenance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
                <Buttonvariant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
                          disabled={room.status !== 'Available'}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
                  <Button
                    variant="outline"
                    className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                  >
                    Check Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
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

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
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
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Available
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Booked
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
                <Button variant="link" className="p-0 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300">
                  View Maintenance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
                <Buttonvariant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
                          disabled={room.status !== 'Available'}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
                  <Button
                    variant="outline"
                    className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                  >
                    Check Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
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

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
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
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Available
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Booked
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
                <Button variant="link" className="p-0 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300">
                  View Maintenance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
                <Buttonvariant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
                          disabled={room.status !== 'Available'}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
                  <Button
                    variant="outline"
                    className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                  >
                    Check Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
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

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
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
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Available
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Booked
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
                <Button variant="link" className="p-0 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300">
                  View Maintenance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Buttonvariant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`} onClick={handleEyeclassNameh3w3}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
                          disabled={room.status !== 'Available'}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
                  <Button
                    variant="outline"
                    className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                  >
                    Check Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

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

  
  const handlePlusclassNameh3w3 = () => {
    console.log('<Plus className="h-3 w-3" /> clicked');
    // TODO: Implement <Plus className="h-3 w-3" /> functionality
  };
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
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Available
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Booked
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
                <Button variant="link" className="p-0 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300">
                  View Maintenance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Buttonvariant="outline" 
                          size="sm" 
                          className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
                          disabled={room.status !== 'Available'} onClick={handlePlusclassNameh3w3}>
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
                  <Button
                    variant="outline"
                    className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                  >
                    Check Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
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

  
  const handleCheckAvailability = () => {
    console.log('Check Availability clicked');
    // TODO: Implement Check Availability functionality
  };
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
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Available Rooms</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{roomStats.availableRooms} Rooms</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300">
                  View Available
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>Booked Rooms</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{roomStats.bookedRooms} Rooms</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300">
                  View Booked
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-red-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-red-900'}`}>Maintenance</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-red-900'}`}>{roomStats.maintenanceRooms} Rooms</div>
                <Button variant="link" className="p-0 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300">
                  View Maintenance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Room Capacity</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>{roomStats.roomCapacity}</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Equipment</h3>
                  <Monitor className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{roomStats.equipment}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Booking Rate</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{roomStats.bookingRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Utilization</h3>
                  <Clock className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{roomStats.utilization}%</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room List */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Rooms</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a room for your meeting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      room.status === 'Available' 
                        ? `${darkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'}`
                        : `${darkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200'}`
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        room.status === 'Available' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        <Building2 className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          room.status === 'Available' ? (darkMode ? 'text-green-300' : 'text-green-900') :
                          (darkMode ? 'text-red-300' : 'text-red-900')
                        }`}>
                          {room.name}
                        </h3>
                        <p className={`text-sm ${
                          room.status === 'Available' ? (darkMode ? 'text-green-400' : 'text-green-700') :
                          (darkMode ? 'text-red-400' : 'text-red-700')
                        }`}>
                          {room.capacity} People • {room.equipment.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={room.status === 'Available' ? 'default' : 'destructive'}>
                        {room.status}
                      </Badge>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
                          disabled={room.status !== 'Available'}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Room Booking Form */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <CardHeader>
              <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Room Booking Details</CardTitle>
              <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill in the booking information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="room" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Room</Label>
                  <select
                    id="room"
                    value={formData.room}
                    onChange={(e) => handleInputChange('room', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select room</option>
                    {rooms.filter(room => room.status === 'Available').map(room => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Duration</Label>
                    <select
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="">Select duration</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3 hours</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="participants" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      placeholder="Number of participants"
                      value={formData.participants}
                      onChange={(e) => handleInputChange('participants', e.target.value)}
                      className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="equipment" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Equipment</Label>
                  <select
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange('equipment', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Select equipment</option>
                    <option value="projector">Projector</option>
                    <option value="tv">TV</option>
                    <option value="whiteboard">Whiteboard</option>
                    <option value="video-conference">Video Conference</option>
                    <option value="all">All Equipment</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes" className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes</Label>
                  <textarea
                    id="notes"
                    placeholder="Enter booking notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleBookRoom}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Building2 className="h-4 w-4 mr-2" />
                    Book Room
                  </Button>
                  <Buttonvariant="outline"
                    className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`} onClick={handleCheckAvailability}>
                    Check Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

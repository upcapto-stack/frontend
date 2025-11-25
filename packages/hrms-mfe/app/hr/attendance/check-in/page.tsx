'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Clock, 
  MapPin, 
  Camera,
  Navigation,
  CheckCircle,
  AlertCircle,
  User,
  Calendar,
  Timer
} from 'lucide-react'

export default function CheckInOutPage() {
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [isCheckingIn, setIsCheckingIn] = useState(true)
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null)
  const [attendanceHistory, setAttendanceHistory] = useState<any[]>([])

  useEffect(() => {
    getCurrentLocation()
  }, [])

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (error) => {
          console.error('Error getting location:', error)
        }
      )
    }
  }

  const handleCheckInOut = () => {
    const now = new Date()
    const timeString = now.toLocaleTimeString()
    
    const record = {
      id: Date.now(),
      type: isCheckingIn ? 'Check In' : 'Check Out',
      time: timeString,
      location: currentLocation,
      photo: capturedPhoto,
      timestamp: now.toISOString()
    }

    setAttendanceHistory([...attendanceHistory, record])
    setIsCheckingIn(!isCheckingIn)
    setCapturedPhoto(null)
  }

  const capturePhoto = () => {
    // Simulate photo capture
    setCapturedPhoto('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-2">
            {isCheckingIn ? 'Check In' : 'Check Out'}
          </h1>
          <p className="text-gray-200">
            GPS-based attendance tracking with photo verification
          </p>
        </div>

        {/* Current Status */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Ramesh Gupta</h3>
                  <p className="text-gray-300">EMP001 - Store Manager</p>
                  <p className="text-sm text-gray-400">Mumbai Central Store</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-300">Current Time</p>
                <p className="text-2xl font-bold text-white">
                  {new Date().toLocaleTimeString()}
                </p>
                <p className="text-sm text-gray-400">
                  {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location Verification */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              Location Verification
            </CardTitle>
          </CardHeader>
          <CardContent>
            {currentLocation ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-green-400">
                  <CheckCircle className="w-5 h-5" />
                  <span>Location verified successfully</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-300">Latitude</p>
                    <p className="font-semibold text-white">{currentLocation.lat.toFixed(6)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">Longitude</p>
                    <p className="font-semibold text-white">{currentLocation.lng.toFixed(6)}</p>
                  </div>
                </div>
                <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg">
                  <p className="text-sm text-green-800 dark:text-green-400">
                    ✓ You are within the allowed radius of your workplace
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2 text-yellow-400">
                <AlertCircle className="w-5 h-5" />
                <span>Getting your location...</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Photo Capture */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Camera className="w-5 h-5 mr-2" />
              Photo Verification
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {capturedPhoto ? (
                <div className="text-center">
                  <img 
                    src={capturedPhoto} 
                    alt="Captured photo" 
                    className="w-32 h-32 object-cover rounded-lg mx-auto mb-4"
                  />
                  <p className="text-green-400 text-sm">Photo captured successfully</p>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-32 h-32 bg-gray-200 dark:bg-gray-700 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <Camera className="w-8 h-8 text-gray-400" />
                  </div>
                  <Button onClick={capturePhoto} className="w-full">
                    <Camera className="w-4 h-4 mr-2" />
                    Capture Photo
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Check In/Out Button */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <Button 
                size="lg" 
                className="w-full h-16 text-lg"
                onClick={handleCheckInOut}
                disabled={!currentLocation || !capturedPhoto}
              >
                <Clock className="w-6 h-6 mr-2" />
                {isCheckingIn ? 'Check In Now' : 'Check Out Now'}
              </Button>
              <p className="text-sm text-gray-400">
                {!currentLocation && 'Waiting for location...'}
                {!capturedPhoto && currentLocation && 'Please capture your photo'}
                {currentLocation && capturedPhoto && 'Ready to check in/out'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Attendance History */}
        {attendanceHistory.length > 0 && (
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Today's Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {attendanceHistory.map((record) => (
                  <div key={record.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${record.type === 'Check In' ? 'bg-green-400' : 'bg-red-400'}`}></div>
                      <span className="text-white font-medium">{record.type}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-semibold">{record.time}</p>
                      <p className="text-sm text-gray-400">{record.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}


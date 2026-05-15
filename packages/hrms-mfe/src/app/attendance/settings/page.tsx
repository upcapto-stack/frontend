'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { apiUtils } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Save, RotateCcw, Clock, MapPin, Shield, Bell, Settings as SettingsIcon, UserCheck, UserX, Eye, Edit, Trash2, Download, Mail } from 'lucide-react'

export default function AttendanceSettingsPage() {
  const [workingHours, setWorkingHours] = useState({
    start: '09:00',
    end: '18:00',
    breakStart: '13:00',
    breakEnd: '14:00',
    overtimeThreshold: '8.5'
  })

  const [locationSettings, setLocationSettings] = useState({
    gpsTracking: false,
    locationAccuracy: '10',
    geofencing: false
  })

  const [hrPermissions, setHrPermissions] = useState({
    editAnyAttendance: true,
    markAttendance: true,
    approveRejectRequests: true,
    overrideLocation: true,
    accessAllReports: true,
    manageSettings: true,
    sendNotifications: true,
    exportData: true
  })

  const [loading, setLoading] = useState(false)

  const handleSaveSettings = async () => {
    try {
      setLoading(true)
      
      const response = (await apiUtils.post('/api/attendance/settings', {
        workingHours,
        locationSettings,
        hrPermissions
      })) as { data: unknown }
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success) {
        alert('Settings saved successfully!')
      } else {
        alert('Error saving settings')
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handleResetDefaults = async () => {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      try {
        setLoading(true)
        
        const response = (await apiUtils.put('/api/attendance/settings', { resetType: 'all' })) as { data: unknown }
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        
        if (result.success) {
          alert('Settings reset to defaults!')
          // Reset local state
          setWorkingHours({
            start: '09:00',
            end: '18:00',
            breakStart: '13:00',
            breakEnd: '14:00',
            overtimeThreshold: '8.5'
          })
          setLocationSettings({
            gpsTracking: false,
            locationAccuracy: '10',
            geofencing: false
          })
          setHrPermissions({
            editAnyAttendance: true,
            markAttendance: true,
            approveRejectRequests: true,
            overrideLocation: true,
            accessAllReports: true,
            manageSettings: true,
            sendNotifications: true,
            exportData: true
          })
        } else {
          alert(result.error || result.message || 'Error resetting settings')
        }
      } catch (error) {
        console.error('Error resetting settings:', error)
        alert(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
  }

  const handleCancel = () => {
    // Reset form or navigate back
    window.location.href = '/'
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/attendance">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
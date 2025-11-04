'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Settings, Save, RotateCcw, Bell, Mail, MessageSquare, Smartphone, Laptop, Shield, DollarSign, Calendar, User, Building, CreditCard, FileText, Download, Upload, X, CheckCircle } from 'lucide-react'

export default function PayrollSettingsPage() {
  const [settings, setSettings] = useState({
    // Training Configuration
    defaultProgramDuration: 8,
    defaultAssignmentPeriod: 30,
    passScoreThreshold: 70,
    
    // Notification Settings
    emailNotifications: {
      assignment: true,
      reminder: true,
      completion: true,
      overdue: true,
      progress: true,
      hrTeam: true
    },
    smsNotifications: {
      assignment: true,
      reminder: true,
      completion: true,
      overdue: true
    },
    
    // Automation Settings
    autoAssignment: {
      newEmployees: true,
      basedOnRole: true,
      basedOnDepartment: true
    },
    autoCompletion: {
      afterDueDate: true,
      afterPassingScore: true,
      afterAttendance: true
    }
  })
  const [loading, setLoading] = useState(false)

  const handleSaveSettings = () => {
    setLoading(true)
    alert('Saving payroll settings...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleResetDefaults = () => {
    alert('Resetting to default settings...')
  }

  const handleCancel = () => {
    alert('Cancelling changes...')
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Payroll
              </Button>
            </Link>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Payroll Settings</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Configure payroll settings and preferences</p>
          </div>
        </div>

        {/* Settings Content */}
        <Card>
          <CardHeader>
            <CardTitle>Payroll Settings</CardTitle>
            <CardDescription>Manage payroll configuration</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Payroll settings functionality coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
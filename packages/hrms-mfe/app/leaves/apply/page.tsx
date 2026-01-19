'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Calendar, Upload, X, FileText, Phone, Mail, User, Plus } from 'lucide-react'
import { handleBackToShell } from '@/lib/navigation-helpers'

export default function ApplyLeavePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [totalDays, setTotalDays] = useState(0)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  
  const [formData, setFormData] = useState({
    leaveType: '',
    leaveDuration: 'single',
    startDate: '',
    endDate: '',
    halfDayOption: 'first',
    reason: '',
    phoneNumber: '',
    email: '',
    emergencyContact: '',
    handoverTo: '',
    workNotes: '',
    importantDeadlines: '',
    assignSubstitute: false,
    substituteEmployee: ''
  })

  // Calculate total days when dates change
  useEffect(() => {
    if (formData.startDate && formData.endDate && formData.leaveDuration === 'multiple') {
      const start = new Date(formData.startDate)
      const end = new Date(formData.endDate)
      const diffTime = Math.abs(end.getTime() - start.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
      setTotalDays(diffDays)
    } else if (formData.startDate && formData.leaveDuration === 'single') {
      setTotalDays(1)
    } else if (formData.startDate && formData.leaveDuration === 'half') {
      setTotalDays(0.5)
    } else {
      setTotalDays(0)
    }
  }, [formData.startDate, formData.endDate, formData.leaveDuration])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setSelectedFiles(prev => [...prev, ...files])
    }
  }

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const formDataToSend = new FormData()
      formDataToSend.append('leaveType', formData.leaveType)
      formDataToSend.append('startDate', formData.startDate)
      formDataToSend.append('endDate', formData.endDate || formData.startDate)
      formDataToSend.append('leaveDuration', formData.leaveDuration)
      formDataToSend.append('halfDayOption', formData.halfDayOption)
      formDataToSend.append('reason', formData.reason)
      formDataToSend.append('phoneNumber', formData.phoneNumber)
      formDataToSend.append('email', formData.email)
      formDataToSend.append('emergencyContact', formData.emergencyContact)
      formDataToSend.append('handoverTo', formData.handoverTo)
      formDataToSend.append('workNotes', formData.workNotes)
      formDataToSend.append('importantDeadlines', formData.importantDeadlines)
      formDataToSend.append('totalDays', totalDays.toString())
      
      selectedFiles.forEach((file, index) => {
        formDataToSend.append(`attachment_${index}`, file)
      })

      const { getBackendUrl } = await import('@/lib/api-utils')
      const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null
      const response = await fetch(getBackendUrl('/api/attendance/leave'), {
        method: 'POST',
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
        body: formDataToSend,
      })
      
      if (response.ok) {
        // Redirect back to shell dashboard after successful submission
        handleBackToShell('hrms_referrer')
      }
    } catch (error) {
      console.error('Error submitting leave request:', error)
    } finally {
      setLoading(false)
    }
  }

  const leaveTypes = [
    { value: 'EL', label: 'Earned Leave (EL)', available: 12 },
    { value: 'CL', label: 'Casual Leave (CL)', available: 8 },
    { value: 'SL', label: 'Sick Leave (SL)', available: 5 },
    { value: 'CO', label: 'Compensatory Off (CO)', available: 2 },
    { value: 'ML', label: 'Maternity Leave (ML)', available: 90 },
    { value: 'PL', label: 'Paternity Leave (PL)', available: 7 },
    { value: 'WFH', label: 'Work from Home (WFH)', available: 0 }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Simple Header - No Navbar/Sidebar */}
      <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  // Go back to shell dashboard
                  handleBackToShell('hrms_referrer')
                }}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600" />
              <div>
                <h1 className="text-lg font-semibold text-gray-900 dark:text-white">Apply for Leave</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Fill in the details below to submit your leave application</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="space-y-6">

        {/* Form Header */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Plus className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">Apply Leave Request</CardTitle>
            </div>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Fill in the details below to submit your leave application
            </CardDescription>
          </CardHeader>
        </Card>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Leave Type */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                LEAVE TYPE <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.leaveType}
                onValueChange={(value) => setFormData({ ...formData, leaveType: value })}
                required
              >
                <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                  <SelectValue placeholder="Select Leave Type" />
                </SelectTrigger>
                <SelectContent>
                  {leaveTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label} - Available: {type.available} days
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Leave Duration */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                LEAVE DURATION <span className="text-red-500">*</span>
              </Label>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="single"
                    name="duration"
                    value="single"
                    checked={formData.leaveDuration === 'single'}
                    onChange={(e) => setFormData({ ...formData, leaveDuration: e.target.value })}
                    className="h-4 w-4 text-blue-600"
                  />
                  <Label htmlFor="single" className="text-gray-700 dark:text-gray-300">Single Day</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="multiple"
                    name="duration"
                    value="multiple"
                    checked={formData.leaveDuration === 'multiple'}
                    onChange={(e) => setFormData({ ...formData, leaveDuration: e.target.value })}
                    className="h-4 w-4 text-blue-600"
                  />
                  <Label htmlFor="multiple" className="text-gray-700 dark:text-gray-300">Multiple Days</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="half"
                    name="duration"
                    value="half"
                    checked={formData.leaveDuration === 'half'}
                    onChange={(e) => setFormData({ ...formData, leaveDuration: e.target.value })}
                    className="h-4 w-4 text-blue-600"
                  />
                  <Label htmlFor="half" className="text-gray-700 dark:text-gray-300">Half Day (First Half / Second Half)</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Date Selection */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6 space-y-4">
              <div>
                <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                  START DATE <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  required
                  min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>

              {formData.leaveDuration === 'multiple' && (
                <div>
                  <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                    END DATE <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    required
                    min={formData.startDate}
                    className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                  />
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    Calculated Days: {totalDays} day{totalDays !== 1 ? 's' : ''}
                  </p>
                </div>
              )}

              {formData.leaveDuration === 'half' && (
                <div>
                  <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                    HALF DAY OPTION
                  </Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="first"
                        name="halfDay"
                        value="first"
                        checked={formData.halfDayOption === 'first'}
                        onChange={(e) => setFormData({ ...formData, halfDayOption: e.target.value })}
                        className="h-4 w-4 text-blue-600"
                      />
                      <Label htmlFor="first" className="text-gray-700 dark:text-gray-300">First Half (Morning)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="second"
                        name="halfDay"
                        value="second"
                        checked={formData.halfDayOption === 'second'}
                        onChange={(e) => setFormData({ ...formData, halfDayOption: e.target.value })}
                        className="h-4 w-4 text-blue-600"
                      />
                      <Label htmlFor="second" className="text-gray-700 dark:text-gray-300">Second Half (Afternoon)</Label>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Total Days */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                TOTAL DAYS
              </Label>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Total Working Days: <span className="font-semibold text-gray-900 dark:text-white">{totalDays} day(s)</span>
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  (Excluding weekends and holidays)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Reason */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                REASON FOR LEAVE <span className="text-red-500">*</span>
              </Label>
              <Textarea
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                required
                minLength={20}
                rows={4}
                placeholder="Enter detailed reason..."
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                Character Count: {formData.reason.length}/500
              </p>
            </CardContent>
          </Card>

          {/* Contact Details */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                CONTACT DETAILS DURING LEAVE
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">
                  <Phone className="h-4 w-4 inline mr-2" />
                  Phone Number
                </Label>
                <Input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder="+91 ___________"
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">
                  <Mail className="h-4 w-4 inline mr-2" />
                  Email
                </Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@company.com"
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">
                  <User className="h-4 w-4 inline mr-2" />
                  Emergency Contact
                </Label>
                <Input
                  type="text"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  placeholder="Name, Phone"
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
            </CardContent>
          </Card>

          {/* Handover / Work Arrangements */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                HANDOVER / WORK ARRANGEMENTS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">Handover To</Label>
                <Select
                  value={formData.handoverTo}
                  onValueChange={(value) => setFormData({ ...formData, handoverTo: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                    <SelectValue placeholder="Select Colleague" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="colleague1">Rajesh Kumar</SelectItem>
                    <SelectItem value="colleague2">Priya Sharma</SelectItem>
                    <SelectItem value="colleague3">Amit R</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">Work Notes</Label>
                <Textarea
                  value={formData.workNotes}
                  onChange={(e) => setFormData({ ...formData, workNotes: e.target.value })}
                  rows={3}
                  placeholder="Describe pending work/tasks"
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">Important Deadlines</Label>
                <Textarea
                  value={formData.importantDeadlines}
                  onChange={(e) => setFormData({ ...formData, importantDeadlines: e.target.value })}
                  rows={2}
                  placeholder="Any critical deadlines"
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
            </CardContent>
          </Card>

          {/* Attachments */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                ATTACHMENTS (Optional)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <Label htmlFor="file-upload" className="cursor-pointer">
                  <span className="text-blue-600 dark:text-blue-400 hover:underline">Upload Files</span>
                </Label>
                <input
                  id="file-upload"
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                  Supported: PDF, JPG, PNG (Max 5MB per file)
                </p>
              </div>
              
              {selectedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  {selectedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-900/50 rounded">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{file.name}</span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Leave Balance Preview */}
          <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-6">
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                LEAVE BALANCE PREVIEW
              </Label>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Current Balance:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">12 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Applied Days:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{totalDays} days</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-blue-200 dark:border-blue-800">
                  <span className="text-gray-900 dark:text-white font-semibold">Remaining After Approval:</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    {12 - totalDays} days
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleBackToShell('hrms_referrer')}
              className="dark:bg-gray-700 dark:text-white dark:border-gray-600"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                // Save as draft functionality
                }}
              className="dark:bg-gray-700 dark:text-white dark:border-gray-600"
            >
              Save as Draft
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              {loading ? 'Submitting...' : 'Submit Application'}
            </Button>
          </div>
        </form>
        </div>
      </main>
    </div>
  )
}

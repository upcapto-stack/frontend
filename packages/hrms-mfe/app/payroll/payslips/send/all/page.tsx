'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { 
  ArrowLeft, 
  Send, 
  Mail, 
  MessageSquare, 
  Smartphone, 
  Users, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Eye, 
  Calendar,
  FileText,
  Download
} from 'lucide-react'

interface Employee {
  id: string
  name: string
  email: string
  phone: string
  department: string
  designation: string
  location: string
  payslipStatus: string
  lastSent: string | null
}

export default function SendAllPayslipsPage() {
  const [distributionMethod, setDistributionMethod] = useState('email')
  const [emailTemplate, setEmailTemplate] = useState('standard')
  const [smsTemplate, setSmsTemplate] = useState('standard')
  const [whatsappTemplate, setWhatsappTemplate] = useState('standard')
  const [customMessage, setCustomMessage] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  const [loading, setLoading] = useState(false)
  const [employees, setEmployees] = useState<Employee[]>([])
  const [isLoadingEmployees, setIsLoadingEmployees] = useState(true)
  const [sendToOptions, setSendToOptions] = useState({
    employeeEmail: true,
    managerEmail: false,
    hrEmail: false
  })

  useEffect(() => {
    // Fetch all employees with generated payslips
    const fetchEmployees = async () => {
      setIsLoadingEmployees(true)
      // Mock data - replace with actual API call
      const mockEmployees: Employee[] = [
        {
          id: 'emp-001',
          name: 'Dr. Priya Sharma',
          email: 'priya.sharma@lenstrack.com',
          phone: '+91 98765 43210',
          department: 'Optometry',
          designation: 'Senior Optometrist',
          location: 'Mumbai Central',
          payslipStatus: 'Generated',
          lastSent: '2024-01-15'
        },
        {
          id: 'emp-002',
          name: 'Rajesh Kumar',
          email: 'rajesh.kumar@lenstrack.com',
          phone: '+91 98765 43211',
          department: 'Sales',
          designation: 'Sales Manager',
          location: 'Delhi',
          payslipStatus: 'Generated',
          lastSent: '2024-01-15'
        },
        {
          id: 'emp-003',
          name: 'Anita Patel',
          email: 'anita.patel@lenstrack.com',
          phone: '+91 98765 43212',
          department: 'HR',
          designation: 'HR Manager',
          location: 'Mumbai Central',
          payslipStatus: 'Generated',
          lastSent: '2024-01-15'
        },
        {
          id: 'emp-004',
          name: 'Vikram Singh',
          email: 'vikram.singh@lenstrack.com',
          phone: '+91 98765 43213',
          department: 'Finance',
          designation: 'Finance Manager',
          location: 'Mumbai Central',
          payslipStatus: 'Generated',
          lastSent: '2024-01-15'
        },
        {
          id: 'emp-005',
          name: 'Sneha Gupta',
          email: 'sneha.gupta@lenstrack.com',
          phone: '+91 98765 43214',
          department: 'Optometry',
          designation: 'Optometrist',
          location: 'Bangalore',
          payslipStatus: 'Generated',
          lastSent: '2024-01-15'
        },
        {
          id: 'emp-006',
          name: 'Rahul Mehta',
          email: 'rahul.mehta@lenstrack.com',
          phone: '+91 98765 43215',
          department: 'Sales',
          designation: 'Sales Executive',
          location: 'Chennai',
          payslipStatus: 'Generated',
          lastSent: null
        },
        {
          id: 'emp-007',
          name: 'Kavita Desai',
          email: 'kavita.desai@lenstrack.com',
          phone: '+91 98765 43216',
          department: 'IT',
          designation: 'Software Developer',
          location: 'Pune',
          payslipStatus: 'Generated',
          lastSent: '2024-01-15'
        },
        {
          id: 'emp-008',
          name: 'Amit Joshi',
          email: 'amit.joshi@lenstrack.com',
          phone: '+91 98765 43217',
          department: 'Operations',
          designation: 'Operations Manager',
          location: 'Hyderabad',
          payslipStatus: 'Generated',
          lastSent: null
        }
      ]
      
      setTimeout(() => {
        setEmployees(mockEmployees)
        setIsLoadingEmployees(false)
      }, 500)
    }

    fetchEmployees()
  }, [])

  const handleSendAll = () => {
    if (employees.length === 0) {
      alert('No employees with generated payslips found')
      return
    }

    setLoading(true)
    console.log('Sending payslips to all employees:', employees.length)
    console.log('Distribution method:', distributionMethod)
    console.log('Send to options:', sendToOptions)
    console.log('Custom message:', customMessage)
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      alert(`Payslips sent successfully to all ${employees.length} employees!`)
    }, 2000)
  }

  const handleScheduleSend = () => {
    if (!scheduledTime) {
      alert('Please select a scheduled time')
      return
    }
    
    if (employees.length === 0) {
      alert('No employees with generated payslips found')
      return
    }
    
    setLoading(true)
    console.log('Scheduling payslips for all employees:', scheduledTime)
    console.log('Distribution method:', distributionMethod)
    
    setTimeout(() => {
      setLoading(false)
      alert(`Payslips scheduled for ${scheduledTime} to ${employees.length} employees`)
    }, 1000)
  }

  const handlePreviewMessage = () => {
    alert('Preview message functionality would open here')
  }

  const readyToSendCount = employees.filter(emp => emp.payslipStatus === 'Generated').length

  if (isLoadingEmployees) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading employees...</p>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <div className="flex items-center gap-3">
              <Link href="/payroll/payslips">
                <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Send All Payslips
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Send payslips to all {readyToSendCount} employees with generated payslips
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-sm">
                {readyToSendCount} Ready
              </Badge>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <Card className="mb-6 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-900 dark:text-blue-100">
              <Users className="h-5 w-5" />
              Bulk Send Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Employees</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {employees.length}
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400">Ready to Send</div>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                  {readyToSendCount}
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400">Distribution Method</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white mt-1 capitalize">
                  {distributionMethod}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Configuration */}
          <div className="lg:col-span-2 space-y-6">
            {/* Distribution Method */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Distribution Method</CardTitle>
                <CardDescription>Choose how to send payslips to employees</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select value={distributionMethod} onValueChange={setDistributionMethod}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="sms">SMS</SelectItem>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                    <SelectItem value="multiple">Multiple Channels</SelectItem>
                  </SelectContent>
                </Select>

                {/* Email Options */}
                {distributionMethod === 'email' && (
                  <div className="space-y-4 pt-2">
                    <div>
                      <Label className="text-sm font-medium mb-3 block">Send To:</Label>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="allEmployeeEmail"
                            checked={sendToOptions.employeeEmail}
                            onCheckedChange={(checked) => setSendToOptions({ ...sendToOptions, employeeEmail: !!checked })}
                          />
                          <Label htmlFor="allEmployeeEmail" className="cursor-pointer text-sm">
                            Employee Email
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="allManagerEmail"
                            checked={sendToOptions.managerEmail}
                            onCheckedChange={(checked) => setSendToOptions({ ...sendToOptions, managerEmail: !!checked })}
                          />
                          <Label htmlFor="allManagerEmail" className="cursor-pointer text-sm">
                            Manager Email (CC)
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="allHrEmail"
                            checked={sendToOptions.hrEmail}
                            onCheckedChange={(checked) => setSendToOptions({ ...sendToOptions, hrEmail: !!checked })}
                          />
                          <Label htmlFor="allHrEmail" className="cursor-pointer text-sm">
                            HR Email (BCC)
                          </Label>
                        </div>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium mb-2 block">Email Template:</Label>
                      <Select value={emailTemplate} onValueChange={setEmailTemplate}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">Standard Payslip Email</SelectItem>
                          <SelectItem value="detailed">Detailed Payslip Email</SelectItem>
                          <SelectItem value="simple">Simple Payslip Email</SelectItem>
                          <SelectItem value="custom">Custom Template</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {/* SMS Options */}
                {distributionMethod === 'sms' && (
                  <div className="pt-2">
                    <Label className="text-sm font-medium mb-2 block">SMS Template:</Label>
                    <Select value={smsTemplate} onValueChange={setSmsTemplate}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard SMS Template</SelectItem>
                        <SelectItem value="short">Short SMS Template</SelectItem>
                        <SelectItem value="custom">Custom Template</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* WhatsApp Options */}
                {distributionMethod === 'whatsapp' && (
                  <div className="pt-2">
                    <Label className="text-sm font-medium mb-2 block">WhatsApp Template:</Label>
                    <Select value={whatsappTemplate} onValueChange={setWhatsappTemplate}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard WhatsApp Template</SelectItem>
                        <SelectItem value="interactive">Interactive Template</SelectItem>
                        <SelectItem value="custom">Custom Template</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Custom Message */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Custom Message</CardTitle>
                <CardDescription>Add a personalized message to the payslip</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Enter your custom message here..."
                  rows={6}
                  className="font-mono text-sm"
                />
                <div className="mt-2 text-xs text-gray-500">
                  {customMessage.length} characters
                </div>
              </CardContent>
            </Card>

            {/* Schedule Send */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Schedule Send
                </CardTitle>
                <CardDescription>Send payslips at a specific date and time</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Scheduled Date & Time:</Label>
                  <Input
                    type="datetime-local"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full"
                  />
                </div>
                {scheduledTime && (
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-sm text-blue-900 dark:text-blue-100">
                      Payslips will be sent on: {new Date(scheduledTime).toLocaleString('en-IN')}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Action Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={handleSendAll}
                  disabled={loading || readyToSendCount === 0}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send All Now
                    </>
                  )}
                </Button>
                
                <Button
                  onClick={handleScheduleSend}
                  disabled={loading || !scheduledTime || readyToSendCount === 0}
                  variant="outline"
                  className="w-full border-gray-300 dark:border-gray-700"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Send
                </Button>

                <Button
                  onClick={handlePreviewMessage}
                  variant="outline"
                  className="w-full border-gray-300 dark:border-gray-700"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Message
                </Button>
              </CardContent>
            </Card>

            {/* Employee List Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Recipients ({employees.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="max-h-96 overflow-y-auto space-y-2">
                  {employees.map((emp) => (
                    <div
                      key={emp.id}
                      className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-800"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {emp.name}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                          {emp.email}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          {emp.department} • {emp.designation}
                        </p>
                      </div>
                      <Badge
                        variant={emp.payslipStatus === 'Generated' ? 'default' : 'secondary'}
                        className="ml-2"
                      >
                        {emp.payslipStatus}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Information */}
            <Card className="bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
              <CardContent className="pt-6">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5" />
                  <div className="text-sm text-amber-900 dark:text-amber-100">
                    <p className="font-medium mb-1">Important:</p>
                    <ul className="list-disc list-inside space-y-1 text-xs">
                      <li>All employees with generated payslips will receive the message</li>
                      <li>Review the distribution method and message before sending</li>
                      <li>You can schedule sends for later if needed</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}


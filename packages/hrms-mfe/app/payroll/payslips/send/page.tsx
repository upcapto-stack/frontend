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
  Download, 
  Printer, 
  Users, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Eye, 
  Settings, 
  FileText,
  Bell,
  Calendar,
  Filter,
  Search
} from 'lucide-react'

export default function SendPayslipsPage() {
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [distributionMethod, setDistributionMethod] = useState('email')
  const [emailTemplate, setEmailTemplate] = useState('standard')
  const [smsTemplate, setSmsTemplate] = useState('standard')
  const [whatsappTemplate, setWhatsappTemplate] = useState('standard')
  const [customMessage, setCustomMessage] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')

  const employees = [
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
    }
  ]

  const departments = ['All', 'Optometry', 'Sales', 'HR', 'Finance', 'IT', 'Marketing']

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        emp.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = departmentFilter === 'all' || emp.department === departmentFilter
    return matchesSearch && matchesDepartment
  })

  const handleSelectAll = () => {
    if (selectedEmployees.length === filteredEmployees.length) {
      setSelectedEmployees([])
    } else {
      setSelectedEmployees(filteredEmployees.map(emp => emp.id))
    }
  }

  const handleSelectEmployee = (employeeId: string) => {
    setSelectedEmployees(prev => 
      prev.includes(employeeId) 
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId]
    )
  }

  const handleSendPayslips = () => {
    setLoading(true)
    console.log('Sending payslips to:', selectedEmployees)
    console.log('Distribution method:', distributionMethod)
    console.log('Custom message:', customMessage)
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      alert(`Payslips sent successfully to ${selectedEmployees.length} employees!`)
    }, 2000)
  }

  const handleScheduleSend = () => {
    if (!scheduledTime) {
      alert('Please select a scheduled time')
      return
    }
    
    setLoading(true)
    console.log('Scheduling payslips for:', scheduledTime)
    
    setTimeout(() => {
      setLoading(false)
      alert(`Payslips scheduled for ${scheduledTime}`)
    }, 1000)
  }

  const handlePreviewMessage = () => {
    alert('Preview message functionality would open here')
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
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
  Download, 
  Printer, 
  Users, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Eye, 
  Settings, 
  FileText,
  Bell,
  Calendar,
  Filter,
  Search
} from 'lucide-react'

export default function SendPayslipsPage() {
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [distributionMethod, setDistributionMethod] = useState('email')
  const [emailTemplate, setEmailTemplate] = useState('standard')
  const [smsTemplate, setSmsTemplate] = useState('standard')
  const [whatsappTemplate, setWhatsappTemplate] = useState('standard')
  const [customMessage, setCustomMessage] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')

  const employees = [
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
    }
  ]

  const departments = ['All', 'Optometry', 'Sales', 'HR', 'Finance', 'IT', 'Marketing']

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        emp.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = departmentFilter === 'all' || emp.department === departmentFilter
    return matchesSearch && matchesDepartment
  })

  const handleSelectAll = () => {
    if (selectedEmployees.length === filteredEmployees.length) {
      setSelectedEmployees([])
    } else {
      setSelectedEmployees(filteredEmployees.map(emp => emp.id))
    }
  }

  const handleSelectEmployee = (employeeId: string) => {
    setSelectedEmployees(prev => 
      prev.includes(employeeId) 
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId]
    )
  }

  const handleSendPayslips = () => {
    setLoading(true)
    console.log('Sending payslips to:', selectedEmployees)
    console.log('Distribution method:', distributionMethod)
    console.log('Custom message:', customMessage)
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      alert(`Payslips sent successfully to ${selectedEmployees.length} employees!`)
    }, 2000)
  }

  const handleScheduleSend = () => {
    if (!scheduledTime) {
      alert('Please select a scheduled time')
      return
    }
    
    setLoading(true)
    console.log('Scheduling payslips for:', scheduledTime)
    
    setTimeout(() => {
      setLoading(false)
      alert(`Payslips scheduled for ${scheduledTime}`)
    }, 1000)
  }

  const handlePreviewMessage = () => {
    alert('Preview message functionality would open here')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Send className="h-6 w-6 sm:h-8 sm:w-8 text-teal-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📤 Send Payslips to Employees</span>
                <span className="sm:hidden">📤 Send Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handlePreviewMessage}
                variant="outline" 
                className="text-sm"
              >
                <Eye className="w-4 h-4 mr-1" />
                Preview
              </Button>
              <Button 
                onClick={handleScheduleSend}
                variant="outline" 
                className="text-sm"
              >
                <Clock className="w-4 h-4 mr-1" />
                Schedule
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Send payslips to employees via email, SMS, or WhatsApp
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Employee Selection */}
          <div className="lg:col-span-2">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Select Employees
                </CardTitle>
                <CardDescription>
                  Choose employees to send payslips to
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Search and Filters */}
                <div className="mb-4 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <Label htmlFor="search">Search Employees</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="search"
                          placeholder="Search by name or email..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="sm:w-48">
                      <Label htmlFor="department">Department</Label>
                      <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                        <SelectTrigger>
                          <SelectValue placeholder="All Departments" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map(dept => (
                            <SelectItem key={dept} value={dept.toLowerCase()}>
                              {dept}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all"
                        checked={selectedEmployees.length === filteredEmployees.length && filteredEmployees.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                      <Label htmlFor="select-all" className="text-sm">
                        Select All ({filteredEmployees.length} employees)
                      </Label>
                    </div>
                    <Badge variant="outline">
                      {selectedEmployees.length} selected
                    </Badge>
                  </div>
                </div>

                {/* Employee List */}
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {filteredEmployees.map((employee) => (
                    <div
                      key={employee.id}
                      className={`p-3 rounded-lg border transition-all cursor-pointer ${
                        selectedEmployees.includes(employee.id)
                          ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700'
                          : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700/50'
                      }`}
                      onClick={() => handleSelectEmployee(employee.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Checkbox
                            checked={selectedEmployees.includes(employee.id)}
                            onChange={() => handleSelectEmployee(employee.id)}
                          />
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-white">
                              {employee.name}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {employee.designation} • {employee.department}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-500">
                              {employee.email} • {employee.phone}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge 
                            variant={employee.payslipStatus === 'Generated' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {employee.payslipStatus}
                          </Badge>
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                            Last sent: {employee.lastSent}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Distribution Settings */}
          <div className="space-y-6">
            {/* Distribution Method */}
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="w-5 h-5 text-teal-600" />
                  Distribution Method
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="email"
                      name="distribution"
                      value="email"
                      checked={distributionMethod === 'email'}
                      onChange={(e) => setDistributionMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="sms"
                      name="distribution"
                      value="sms"
                      checked={distributionMethod === 'sms'}
                      onChange={(e) => setDistributionMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="sms" className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      SMS
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="whatsapp"
                      name="distribution"
                      value="whatsapp"
                      checked={distributionMethod === 'whatsapp'}
                      onChange={(e) => setDistributionMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="whatsapp" className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4" />
                      WhatsApp
                    </Label>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Message Template */}
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-600" />
                  Message Template
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="template">Template</Label>
                  <Select value={emailTemplate} onValueChange={setEmailTemplate}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard Template</SelectItem>
                      <SelectItem value="detailed">Detailed Template</SelectItem>
                      <SelectItem value="simple">Simple Template</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="custom-message">Custom Message (Optional)</Label>
                  <Textarea
                    id="custom-message"
                    placeholder="Add a personal message..."
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Schedule */}
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-orange-600" />
                  Schedule (Optional)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="scheduled-time">Send at specific time</Label>
                  <Input
                    id="scheduled-time"
                    type="datetime-local"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Send Button */}
            <Button
              onClick={handleSendPayslips}
              disabled={selectedEmployees.length === 0 || loading}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send to {selectedEmployees.length} Employees
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Send className="h-6 w-6 sm:h-8 sm:w-8 text-teal-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📤 Send Payslips to Employees</span>
                <span className="sm:hidden">📤 Send Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handlePreviewMessage}
                variant="outline" 
                className="text-sm"
              >
                <Eye className="w-4 h-4 mr-1" />
                Preview
              </Button>
              <Button 
                onClick={handleScheduleSend}
                variant="outline" 
                className="text-sm"
              >
                <Clock className="w-4 h-4 mr-1" />
                Schedule
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Send payslips to employees via email, SMS, or WhatsApp
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Employee Selection */}
          <div className="lg:col-span-2">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Select Employees
                </CardTitle>
                <CardDescription>
                  Choose employees to send payslips to
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Search and Filters */}
                <div className="mb-4 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <Label htmlFor="search">Search Employees</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="search"
                          placeholder="Search by name or email..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="sm:w-48">
                      <Label htmlFor="department">Department</Label>
                      <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                        <SelectTrigger>
                          <SelectValue placeholder="All Departments" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map(dept => (
                            <SelectItem key={dept} value={dept.toLowerCase()}>
                              {dept}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all"
                        checked={selectedEmployees.length === filteredEmployees.length && filteredEmployees.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                      <Label htmlFor="select-all" className="text-sm">
                        Select All ({filteredEmployees.length} employees)
                      </Label>
                    </div>
                    <Badge variant="outline">
                      {selectedEmployees.length} selected
                    </Badge>
                  </div>
                </div>

                {/* Employee List */}
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {filteredEmployees.map((employee) => (
                    <div
                      key={employee.id}
                      className={`p-3 rounded-lg border transition-all cursor-pointer ${
                        selectedEmployees.includes(employee.id)
                          ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700'
                          : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700/50'
                      }`}
                      onClick={() => handleSelectEmployee(employee.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Checkbox
                            checked={selectedEmployees.includes(employee.id)}
                            onChange={() => handleSelectEmployee(employee.id)}
                          />
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-white">
                              {employee.name}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {employee.designation} • {employee.department}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-500">
                              {employee.email} • {employee.phone}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge 
                            variant={employee.payslipStatus === 'Generated' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {employee.payslipStatus}
                          </Badge>
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                            Last sent: {employee.lastSent}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Distribution Settings */}
          <div className="space-y-6">
            {/* Distribution Method */}
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="w-5 h-5 text-teal-600" />
                  Distribution Method
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="email"
                      name="distribution"
                      value="email"
                      checked={distributionMethod === 'email'}
                      onChange={(e) => setDistributionMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="sms"
                      name="distribution"
                      value="sms"
                      checked={distributionMethod === 'sms'}
                      onChange={(e) => setDistributionMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="sms" className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      SMS
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="whatsapp"
                      name="distribution"
                      value="whatsapp"
                      checked={distributionMethod === 'whatsapp'}
                      onChange={(e) => setDistributionMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="whatsapp" className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4" />
                      WhatsApp
                    </Label>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Message Template */}
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-600" />
                  Message Template
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="template">Template</Label>
                  <Select value={emailTemplate} onValueChange={setEmailTemplate}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard Template</SelectItem>
                      <SelectItem value="detailed">Detailed Template</SelectItem>
                      <SelectItem value="simple">Simple Template</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="custom-message">Custom Message (Optional)</Label>
                  <Textarea
                    id="custom-message"
                    placeholder="Add a personal message..."
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Schedule */}
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-orange-600" />
                  Schedule (Optional)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="scheduled-time">Send at specific time</Label>
                  <Input
                    id="scheduled-time"
                    type="datetime-local"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Send Button */}
            <Button
              onClick={handleSendPayslips}
              disabled={selectedEmployees.length === 0 || loading}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send to {selectedEmployees.length} Employees
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

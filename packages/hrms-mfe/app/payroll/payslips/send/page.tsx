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
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Payroll
              </Button>
            </Link>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Send Payslips</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Send payslips to employees via email, SMS, or WhatsApp</p>
          </div>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle>Send Payslips</CardTitle>
            <CardDescription>Select employees and distribution method</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Payslip sending functionality coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
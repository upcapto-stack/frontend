'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleDownloadclassNamew4h4mr2DownloadTemplate = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                      Download Template clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                      Download Template functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Buttontype="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2DownloadTemplate}>
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleDownloadclassNamew4h4mr2DownloadTemplate = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                      Download Template clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                      Download Template functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Buttontype="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2DownloadTemplate}>
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining = () => {
    console.log('<UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} clicked');
    // TODO: Implement <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Buttontype="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining}>
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining = () => {
    console.log('<UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} clicked');
    // TODO: Implement <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Buttontype="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining}>
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleDownloadclassNamew4h4mr2DownloadTemplate = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                      Download Template clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                      Download Template functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Buttontype="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2DownloadTemplate}>
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining = () => {
    console.log('<UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} clicked');
    // TODO: Implement <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Buttontype="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining}>
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleDownloadclassNamew4h4mr2DownloadTemplate = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                      Download Template clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                      Download Template functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleDownloadclassNamew4h4mr2DownloadTemplate = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                      Download Template clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                      Download Template functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Buttontype="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2DownloadTemplate}>
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining = () => {
    console.log('<UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} clicked');
    // TODO: Implement <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Buttontype="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining}>
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Buttontype="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2DownloadTemplate}>
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining = () => {
    console.log('<UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} clicked');
    // TODO: Implement <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Buttontype="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining}>
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleDownloadclassNamew4h4mr2DownloadTemplate = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                      Download Template clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                      Download Template functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Buttontype="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2DownloadTemplate}>
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining = () => {
    console.log('<UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} clicked');
    // TODO: Implement <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Buttontype="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining}>
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining = () => {
    console.log('<UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} clicked');
    // TODO: Implement <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleDownloadclassNamew4h4mr2DownloadTemplate = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                      Download Template clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                      Download Template functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Buttontype="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2DownloadTemplate}>
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining = () => {
    console.log('<UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} clicked');
    // TODO: Implement <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Buttontype="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining}>
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleDownloadclassNamew4h4mr2DownloadTemplate = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                      Download Template clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                      Download Template functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Buttontype="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2DownloadTemplate}>
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleDownloadclassNamew4h4mr2DownloadTemplate = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                      Download Template clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                      Download Template functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Buttontype="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2DownloadTemplate}>
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, UserPlus, Users, Calendar, Clock, Mail, Bell, CheckSquare, X, Eye, Download } from 'lucide-react'

export default function TrainingAssignmentPage() {
  const [formData, setFormData] = useState({
    program: '',
    selectionMethod: '',
    department: '',
    role: '',
    employees: [] as string[],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    notifications: {
      emailEmployees: false,
      smsEmployees: false,
      systemEmployees: false,
      emailManagers: false,
      emailHR: false
    }
  })

  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState([])
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch programs
        const programsResult = await safeFetch('/api/training/programs')
        if (programsResult.success) {
          setPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available:', programsResult.error || programsResult.message)
        }

        // Fetch employees
        const employeesResult = await safeFetch('/api/employees')
        if (employeesResult.success) {
          setEmployees(employeesResult.data)
        } else {
          console.log('Employees API not available:', employeesResult.error || employeesResult.message)
        }

        // Fetch departments
        const departmentsResult = await safeFetch('/api/departments')
        if (departmentsResult.success) {
          setDepartments(departmentsResult.data)
        } else {
          console.log('Departments API not available:', departmentsResult.error || departmentsResult.message)
        }

        // Fetch roles
        const rolesResult = await safeFetch('/api/roles')
        if (rolesResult.success) {
          setRoles(rolesResult.data)
        } else {
          console.log('Roles API not available:', rolesResult.error || rolesResult.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const selectionMethods = ['Individual', 'Department', 'Role', 'Bulk Import']
  const priorities = ['Low', 'Medium', 'High', 'Critical']

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: checked
      }
    }))
  }

  const handleEmployeeSelection = (employeeId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        employees: [...prev.employees, employeeId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        employees: prev.employees.filter(id => id !== employeeId)
      }))
    }
  }

  const handleSelectAllFromDepartment = () => {
    if (formData.department) {
      const deptEmployees = employees.filter((emp: any) => emp.department === formData.department)
      setFormData(prev => ({
        ...prev,
        employees: deptEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSelectAllFromRole = () => {
    if (formData.role) {
      const roleEmployees = employees.filter((emp: any) => emp.role === formData.role)
      setFormData(prev => ({
        ...prev,
        employees: roleEmployees.map((emp: any) => emp.id)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/assignments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (result.success) {
        alert(`Training assigned successfully to ${formData.employees.length} employees!`)
        // Redirect to assignments list
        window.location.href = '/training/assignments'
      } else {
        alert(result.error || result.message || 'Error assigning training')
      }
    } catch (error) {
      console.error('Error assigning training:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handlePreview = () => {
    alert(`Preview: Assigning ${formData.program} to ${formData.employees.length} employees`)
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining = () => {
    console.log('<UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} clicked');
    // TODO: Implement <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'} functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Assign Training to Employees</span>
                <span className="sm:hidden">👥 Assign</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Assign training programs to employees with flexible selection options
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Training Program */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Select Training Program
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose the training program to assign
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select training program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program: any) => (
                      <SelectItem key={program.id} value={program.id}>
                        {program.name} - {program.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose how to select employees for training
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selection Method *</Label>
                <Select value={formData.selectionMethod} onValueChange={(value) => handleInputChange('selectionMethod', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectionMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept: any) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromDepartment}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Department
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role: any) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    onClick={handleSelectAllFromRole}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Select All from Role
                  </Button>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Individual Employees</Label>
                  <div className="mt-2 max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                    {employees.map((employee: any) => (
                      <div key={employee.id} className="flex items-center space-x-2 py-2">
                        <Checkbox
                          id={employee.id}
                          checked={formData.employees.includes(employee.id)}
                          onCheckedChange={(checked) => handleEmployeeSelection(employee.id, checked as boolean)}
                          className="w-4 h-4"
                        />
                        <Label htmlFor={employee.id} className="text-sm text-gray-700 dark:text-gray-300">
                          {employee.name} - {employee.department} - {employee.role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Bulk Import' && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulk Import</Label>
                  <div className="mt-2 space-y-3">
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Template
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Buttontype="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining}>
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Assignment Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set assignment dates and priority
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Assignment Date *</Label>
                  <Input
                    type="date"
                    value={formData.assignmentDate}
                    onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date *</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailEmployees"
                    checked={formData.notifications.emailEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('emailEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsEmployees"
                    checked={formData.notifications.smsEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('smsEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    SMS notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="systemEmployees"
                    checked={formData.notifications.systemEmployees}
                    onCheckedChange={(checked) => handleNotificationChange('systemEmployees', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="systemEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    System notification to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailManagers"
                    checked={formData.notifications.emailManagers}
                    onCheckedChange={(checked) => handleNotificationChange('emailManagers', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailHR"
                    checked={formData.notifications.emailHR}
                    onCheckedChange={(checked) => handleNotificationChange('emailHR', checked as boolean)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email notification to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Buttontype="submit" 
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleUserPlusclassNamew4h4mr2loadingAssigningAssignTraining}>
              <UserPlus className="w-4 h-4 mr-2" />
              {loading ? 'Assigning...' : 'Assign Training'}
            </Button>
            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

            <Button 
              type="button"
              onClick={handlePreview}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Assignment
            </Button>
            <Button 
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

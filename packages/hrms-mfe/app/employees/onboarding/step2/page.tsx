'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Briefcase, Building, DollarSign, Calendar, MapPin, Clock } from 'lucide-react'

export default function OnboardingStep2Page() {
  const [formData, setFormData] = useState({
    employeeId: '',
    department: '',
    designation: '',
    store: '',
    manager: '',
    joiningDate: '',
    workLocation: '',
    workSchedule: '',
    basicSalary: '',
    allowances: '',
    deductions: ''
  })

  useEffect(() => {
    // Load data from previous step
    const step1Data = localStorage.getItem('onboarding-step1')
    if (step1Data) {
      const data = JSON.parse(step1Data)
      // Auto-generate employee ID
      const employeeId = `EMP${Date.now().toString().slice(-6)}`
      setFormData(prev => ({
        ...prev,
        employeeId
      }))
    }
  }, [])

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNext = () => {
    // Validate required fields
    const requiredFields = ['employeeId', 'department', 'designation', 'store', 'manager', 'joiningDate', 'workLocation', 'workSchedule', 'basicSalary']
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData])
    
    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(', ')}`)
      return
    }
    
    // Save data and navigate to next step
    localStorage.setItem('onboarding-step2', JSON.stringify(formData))
    window.location.href = '/employees/onboarding/step3'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step1'
  }

  const progressPercentage = 40 // Step 2 is 40% of total process

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step1">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Briefcase, Building, DollarSign, Calendar, MapPin, Clock } from 'lucide-react'

export default function OnboardingStep2Page() {
  const [formData, setFormData] = useState({
    employeeId: '',
    department: '',
    designation: '',
    store: '',
    manager: '',
    joiningDate: '',
    workLocation: '',
    workSchedule: '',
    basicSalary: '',
    allowances: '',
    deductions: ''
  })

  useEffect(() => {
    // Load data from previous step
    const step1Data = localStorage.getItem('onboarding-step1')
    if (step1Data) {
      const data = JSON.parse(step1Data)
      // Auto-generate employee ID
      const employeeId = `EMP${Date.now().toString().slice(-6)}`
      setFormData(prev => ({
        ...prev,
        employeeId
      }))
    }
  }, [])

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNext = () => {
    // Validate required fields
    const requiredFields = ['employeeId', 'department', 'designation', 'store', 'manager', 'joiningDate', 'workLocation', 'workSchedule', 'basicSalary']
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData])
    
    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(', ')}`)
      return
    }
    
    // Save data and navigate to next step
    localStorage.setItem('onboarding-step2', JSON.stringify(formData))
    window.location.href = '/employees/onboarding/step3'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step1'
  }

  const progressPercentage = 40 // Step 2 is 40% of total process

  
  const handleArrowLeftclassNamew4h4spanBacktoStep1span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 1</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 1</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step1">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep1span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 1</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 2: Work Details
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Enter job information and department assignment
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-blue-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Work Information */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Briefcase className="w-5 h-5" />
              <span>Work Information</span>
            </CardTitle>
            <CardDescription>
              Job details and organizational assignment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="employeeId">Employee ID *</Label>
                <Input
                  id="employeeId"
                  value={formData.employeeId}
                  onChange={(e) => handleInputChange('employeeId', e.target.value)}
                  placeholder="Enter employee ID"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="department">Department *</Label>
                <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="hr">Human Resources</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="it">Information Technology</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="operations">Operations</SelectItem>
                    <SelectItem value="customer-service">Customer Service</SelectItem>
                    <SelectItem value="admin">Administration</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="designation">Designation *</Label>
                <Input
                  id="designation"
                  value={formData.designation}
                  onChange={(e) => handleInputChange('designation', e.target.value)}
                  placeholder="Enter designation"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="store">Store *</Label>
                <Select value={formData.store} onValueChange={(value) => handleInputChange('store', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select store" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="store-a-mumbai">Store A - Mumbai</SelectItem>
                    <SelectItem value="store-b-delhi">Store B - Delhi</SelectItem>
                    <SelectItem value="store-c-bangalore">Store C - Bangalore</SelectItem>
                    <SelectItem value="store-d-chennai">Store D - Chennai</SelectItem>
                    <SelectItem value="store-e-kolkata">Store E - Kolkata</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="manager">Manager *</Label>
                <Select value={formData.manager} onValueChange={(value) => handleInputChange('manager', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select manager" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="john-doe">John Doe</SelectItem>
                    <SelectItem value="jane-smith">Jane Smith</SelectItem>
                    <SelectItem value="bob-wilson">Bob Wilson</SelectItem>
                    <SelectItem value="alice-martin">Alice Martin</SelectItem>
                    <SelectItem value="mike-johnson">Mike Johnson</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="joiningDate">Joining Date *</Label>
                <Input
                  id="joiningDate"
                  type="date"
                  value={formData.joiningDate}
                  onChange={(e) => handleInputChange('joiningDate', e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="workLocation">Work Location *</Label>
                <Input
                  id="workLocation"
                  value={formData.workLocation}
                  onChange={(e) => handleInputChange('workLocation', e.target.value)}
                  placeholder="Enter work location"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="workSchedule">Work Schedule *</Label>
                <Select value={formData.workSchedule} onValueChange={(value) => handleInputChange('workSchedule', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select work schedule" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-time">Full Time (9 AM - 6 PM)</SelectItem>
                    <SelectItem value="part-time">Part Time (9 AM - 2 PM)</SelectItem>
                    <SelectItem value="flexible">Flexible Hours</SelectItem>
                    <SelectItem value="shift-1">Shift 1 (6 AM - 2 PM)</SelectItem>
                    <SelectItem value="shift-2">Shift 2 (2 PM - 10 PM)</SelectItem>
                    <SelectItem value="night-shift">Night Shift (10 PM - 6 AM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Salary Information */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5" />
              <span>Salary Information</span>
            </CardTitle>
            <CardDescription>
              Compensation details for the employee
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="basicSalary">Basic Salary *</Label>
                <Input
                  id="basicSalary"
                  type="number"
                  value={formData.basicSalary}
                  onChange={(e) => handleInputChange('basicSalary', e.target.value)}
                  placeholder="Enter basic salary"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="allowances">Allowances</Label>
                <Input
                  id="allowances"
                  type="number"
                  value={formData.allowances}
                  onChange={(e) => handleInputChange('allowances', e.target.value)}
                  placeholder="Enter allowances"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="deductions">Deductions</Label>
                <Input
                  id="deductions"
                  type="number"
                  value={formData.deductions}
                  onChange={(e) => handleInputChange('deductions', e.target.value)}
                  placeholder="Enter deductions"
                  className="mt-1"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: Basic Info
          </Button>
          <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 px-6 py-3">
            Next: Documents
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 2: Work Details
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Enter job information and department assignment
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-blue-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Work Information */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Briefcase className="w-5 h-5" />
              <span>Work Information</span>
            </CardTitle>
            <CardDescription>
              Job details and organizational assignment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="employeeId">Employee ID *</Label>
                <Input
                  id="employeeId"
                  value={formData.employeeId}
                  onChange={(e) => handleInputChange('employeeId', e.target.value)}
                  placeholder="Enter employee ID"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="department">Department *</Label>
                <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="hr">Human Resources</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="it">Information Technology</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="operations">Operations</SelectItem>
                    <SelectItem value="customer-service">Customer Service</SelectItem>
                    <SelectItem value="admin">Administration</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="designation">Designation *</Label>
                <Input
                  id="designation"
                  value={formData.designation}
                  onChange={(e) => handleInputChange('designation', e.target.value)}
                  placeholder="Enter designation"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="store">Store *</Label>
                <Select value={formData.store} onValueChange={(value) => handleInputChange('store', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select store" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="store-a-mumbai">Store A - Mumbai</SelectItem>
                    <SelectItem value="store-b-delhi">Store B - Delhi</SelectItem>
                    <SelectItem value="store-c-bangalore">Store C - Bangalore</SelectItem>
                    <SelectItem value="store-d-chennai">Store D - Chennai</SelectItem>
                    <SelectItem value="store-e-kolkata">Store E - Kolkata</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="manager">Manager *</Label>
                <Select value={formData.manager} onValueChange={(value) => handleInputChange('manager', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select manager" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="john-doe">John Doe</SelectItem>
                    <SelectItem value="jane-smith">Jane Smith</SelectItem>
                    <SelectItem value="bob-wilson">Bob Wilson</SelectItem>
                    <SelectItem value="alice-martin">Alice Martin</SelectItem>
                    <SelectItem value="mike-johnson">Mike Johnson</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="joiningDate">Joining Date *</Label>
                <Input
                  id="joiningDate"
                  type="date"
                  value={formData.joiningDate}
                  onChange={(e) => handleInputChange('joiningDate', e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="workLocation">Work Location *</Label>
                <Input
                  id="workLocation"
                  value={formData.workLocation}
                  onChange={(e) => handleInputChange('workLocation', e.target.value)}
                  placeholder="Enter work location"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="workSchedule">Work Schedule *</Label>
                <Select value={formData.workSchedule} onValueChange={(value) => handleInputChange('workSchedule', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select work schedule" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-time">Full Time (9 AM - 6 PM)</SelectItem>
                    <SelectItem value="part-time">Part Time (9 AM - 2 PM)</SelectItem>
                    <SelectItem value="flexible">Flexible Hours</SelectItem>
                    <SelectItem value="shift-1">Shift 1 (6 AM - 2 PM)</SelectItem>
                    <SelectItem value="shift-2">Shift 2 (2 PM - 10 PM)</SelectItem>
                    <SelectItem value="night-shift">Night Shift (10 PM - 6 AM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Salary Information */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5" />
              <span>Salary Information</span>
            </CardTitle>
            <CardDescription>
              Compensation details for the employee
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="basicSalary">Basic Salary *</Label>
                <Input
                  id="basicSalary"
                  type="number"
                  value={formData.basicSalary}
                  onChange={(e) => handleInputChange('basicSalary', e.target.value)}
                  placeholder="Enter basic salary"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="allowances">Allowances</Label>
                <Input
                  id="allowances"
                  type="number"
                  value={formData.allowances}
                  onChange={(e) => handleInputChange('allowances', e.target.value)}
                  placeholder="Enter allowances"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="deductions">Deductions</Label>
                <Input
                  id="deductions"
                  type="number"
                  value={formData.deductions}
                  onChange={(e) => handleInputChange('deductions', e.target.value)}
                  placeholder="Enter deductions"
                  className="mt-1"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: Basic Info
          </Button>
          <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 px-6 py-3">
            Next: Documents
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}

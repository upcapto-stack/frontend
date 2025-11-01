'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleArrowLeftclassNamew4h4spanBacktoStep4span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep4span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleSaveDraft = () => {
    console.log('Save Draft clicked');
    // TODO: Implement Save Draft functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleArrowLeftclassNamew4h4spanBacktoStep4span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep4span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Buttonvariant="outline" className="px-6 py-3" onClick={handleSaveDraft}>
              Save Draft
            </Button>
            <Button variant="outline" className="px-6 py-3">
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleSaveDraft = () => {
    console.log('Save Draft clicked');
    // TODO: Implement Save Draft functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Buttonvariant="outline" className="px-6 py-3" onClick={handleSaveDraft}>
              Save Draft
            </Button>
            <Button variant="outline" className="px-6 py-3">
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handlePreview = () => {
    console.log('Preview clicked');
    // TODO: Implement Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Button variant="outline" className="px-6 py-3">
              Save Draft
            </Button>
            <Buttonvariant="outline" className="px-6 py-3" onClick={handlePreview}>
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handlePreview = () => {
    console.log('Preview clicked');
    // TODO: Implement Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleArrowLeftclassNamew4h4spanBacktoStep4span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep4span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Button variant="outline" className="px-6 py-3">
              Save Draft
            </Button>
            <Buttonvariant="outline" className="px-6 py-3" onClick={handlePreview}>
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleSaveDraft = () => {
    console.log('Save Draft clicked');
    // TODO: Implement Save Draft functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Buttonvariant="outline" className="px-6 py-3" onClick={handleSaveDraft}>
              Save Draft
            </Button>
            <Button variant="outline" className="px-6 py-3">
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handlePreview = () => {
    console.log('Preview clicked');
    // TODO: Implement Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Button variant="outline" className="px-6 py-3">
              Save Draft
            </Button>
            <Buttonvariant="outline" className="px-6 py-3" onClick={handlePreview}>
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleSaveDraft = () => {
    console.log('Save Draft clicked');
    // TODO: Implement Save Draft functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleArrowLeftclassNamew4h4spanBacktoStep4span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleArrowLeftclassNamew4h4spanBacktoStep4span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep4span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Button variant="outline" className="px-6 py-3">
              Save Draft
            </Button>
            <Button variant="outline" className="px-6 py-3">
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleSaveDraft = () => {
    console.log('Save Draft clicked');
    // TODO: Implement Save Draft functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep4span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Buttonvariant="outline" className="px-6 py-3" onClick={handleSaveDraft}>
              Save Draft
            </Button>
            <Button variant="outline" className="px-6 py-3">
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handlePreview = () => {
    console.log('Preview clicked');
    // TODO: Implement Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Button variant="outline" className="px-6 py-3">
              Save Draft
            </Button>
            <Buttonvariant="outline" className="px-6 py-3" onClick={handlePreview}>
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Buttonvariant="outline" className="px-6 py-3" onClick={handleSaveDraft}>
              Save Draft
            </Button>
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handlePreview = () => {
    console.log('Preview clicked');
    // TODO: Implement Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleArrowLeftclassNamew4h4spanBacktoStep4span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep4span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Button variant="outline" className="px-6 py-3">
              Save Draft
            </Button>
            <Buttonvariant="outline" className="px-6 py-3" onClick={handlePreview}>
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleSaveDraft = () => {
    console.log('Save Draft clicked');
    // TODO: Implement Save Draft functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Buttonvariant="outline" className="px-6 py-3" onClick={handleSaveDraft}>
              Save Draft
            </Button>
            <Button variant="outline" className="px-6 py-3">
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handlePreview = () => {
    console.log('Preview clicked');
    // TODO: Implement Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Button variant="outline" className="px-6 py-3">
              Save Draft
            </Button>
            <Buttonvariant="outline" className="px-6 py-3" onClick={handlePreview}>
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handlePreview = () => {
    console.log('Preview clicked');
    // TODO: Implement Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleArrowLeftclassNamew4h4spanBacktoStep4span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleArrowLeftclassNamew4h4spanBacktoStep4span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep4span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Button variant="outline" className="px-6 py-3">
              Save Draft
            </Button>
            <Button variant="outline" className="px-6 py-3">
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleSaveDraft = () => {
    console.log('Save Draft clicked');
    // TODO: Implement Save Draft functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep4span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Buttonvariant="outline" className="px-6 py-3" onClick={handleSaveDraft}>
              Save Draft
            </Button>
            <Button variant="outline" className="px-6 py-3">
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handlePreview = () => {
    console.log('Preview clicked');
    // TODO: Implement Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Button variant="outline" className="px-6 py-3">
              Save Draft
            </Button>
            <Buttonvariant="outline" className="px-6 py-3" onClick={handlePreview}>
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleSaveDraft = () => {
    console.log('Save Draft clicked');
    // TODO: Implement Save Draft functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleArrowLeftclassNamew4h4spanBacktoStep4span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep4span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Buttonvariant="outline" className="px-6 py-3" onClick={handleSaveDraft}>
              Save Draft
            </Button>
            <Button variant="outline" className="px-6 py-3">
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handleSaveDraft = () => {
    console.log('Save Draft clicked');
    // TODO: Implement Save Draft functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Buttonvariant="outline" className="px-6 py-3" onClick={handleSaveDraft}>
              Save Draft
            </Button>
            <Button variant="outline" className="px-6 py-3">
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle, User, Briefcase, FileText, Settings, Mail, Smartphone, Clock, AlertCircle } from 'lucide-react'

export default function OnboardingStep5Page() {
  const [onboardingData, setOnboardingData] = useState({
    step1: null as any,
    step2: null as any,
    step3: null as any,
    step4: null as any
  })

  const [onboardingChecklist, setOnboardingChecklist] = useState({
    accountCreated: false,
    systemAccessConfigured: false,
    documentsUploaded: false,
    managerAssigned: false,
    storeAssigned: false,
    payrollSetup: false,
    trainingMaterialsSent: false,
    welcomeEmailSent: false,
    welcomeSMSSent: false,
    systemAccessDetailsSent: false
  })

  useEffect(() => {
    // Load data from all previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    const step4Data = localStorage.getItem('onboarding-step4')

    if (step1Data && step2Data && step3Data && step4Data) {
      setOnboardingData({
        step1: JSON.parse(step1Data),
        step2: JSON.parse(step2Data),
        step3: JSON.parse(step3Data),
        step4: JSON.parse(step4Data)
      })
    }
  }, [])

  const handleChecklistChange = (item: string, checked: boolean) => {
    setOnboardingChecklist(prev => ({
      ...prev,
      [item]: checked
    }))
  }

  const handleCompleteOnboarding = () => {
    // Validate checklist
    const requiredItems = ['accountCreated', 'systemAccessConfigured', 'documentsUploaded', 'managerAssigned', 'storeAssigned', 'payrollSetup']
    const missingItems = requiredItems.filter(item => !onboardingChecklist[item as keyof typeof onboardingChecklist])
    
    if (missingItems.length > 0) {
      alert(`Please complete all required checklist items: ${missingItems.join(', ')}`)
      return
    }
    
    // Complete onboarding
    alert('Employee onboarding completed successfully!')
    // Redirect to employees page
    window.location.href = '/employees'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step4'
  }

  const progressPercentage = 100 // Step 5 is 100% of total process

  const checklistItems = [
    { key: 'accountCreated', name: 'Employee account created', required: true },
    { key: 'systemAccessConfigured', name: 'System access configured', required: true },
    { key: 'documentsUploaded', name: 'Documents uploaded and verified', required: true },
    { key: 'managerAssigned', name: 'Manager assigned', required: true },
    { key: 'storeAssigned', name: 'Store assignment completed', required: true },
    { key: 'payrollSetup', name: 'Payroll setup completed', required: true },
    { key: 'trainingMaterialsSent', name: 'Training materials sent', required: false },
    { key: 'welcomeEmailSent', name: 'Welcome email sent', required: false },
    { key: 'welcomeSMSSent', name: 'Welcome SMS sent', required: false },
    { key: 'systemAccessDetailsSent', name: 'System access details sent', required: false }
  ]

  
  const handlePreview = () => {
    console.log('Preview clicked');
    // TODO: Implement Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step4">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 4</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 5: Final Review
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Review all information and complete the onboarding process
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-green-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Employee Summary */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Employee Summary</span>
            </CardTitle>
            <CardDescription>
              Review all employee information before completion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {onboardingData.step1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h4>
                  <p><strong>Name:</strong> {onboardingData.step1.firstName} {onboardingData.step1.lastName}</p>
                  <p><strong>Email:</strong> {onboardingData.step1.email}</p>
                  <p><strong>Phone:</strong> {onboardingData.step1.phone}</p>
                  <p><strong>Date of Birth:</strong> {onboardingData.step1.dateOfBirth}</p>
                  <p><strong>Gender:</strong> {onboardingData.step1.gender}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p><strong>Address:</strong> {onboardingData.step1.addressLine1}</p>
                  {onboardingData.step1.addressLine2 && <p>{onboardingData.step1.addressLine2}</p>}
                  <p><strong>City:</strong> {onboardingData.step1.city}</p>
                  <p><strong>State:</strong> {onboardingData.step1.state}</p>
                  <p><strong>Pincode:</strong> {onboardingData.step1.pincode}</p>
                </div>
              </div>
            )}

            {onboardingData.step2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Work Information</h4>
                  <p><strong>Employee ID:</strong> {onboardingData.step2.employeeId}</p>
                  <p><strong>Department:</strong> {onboardingData.step2.department}</p>
                  <p><strong>Designation:</strong> {onboardingData.step2.designation}</p>
                  <p><strong>Store:</strong> {onboardingData.step2.store}</p>
                  <p><strong>Manager:</strong> {onboardingData.step2.manager}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Details</h4>
                  <p><strong>Joining Date:</strong> {onboardingData.step2.joiningDate}</p>
                  <p><strong>Work Location:</strong> {onboardingData.step2.workLocation}</p>
                  <p><strong>Work Schedule:</strong> {onboardingData.step2.workSchedule}</p>
                  <p><strong>Basic Salary:</strong> ₹{onboardingData.step2.basicSalary}</p>
                </div>
              </div>
            )}

            {onboardingData.step4 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">System Access</h4>
                <p><strong>Role:</strong> {onboardingData.step4.role}</p>
                <p><strong>Permissions:</strong> {onboardingData.step4.permissions.length} permissions assigned</p>
                <p><strong>Email Notifications:</strong> {onboardingData.step4.emailNotifications.length} enabled</p>
                <p><strong>SMS Notifications:</strong> {onboardingData.step4.smsNotifications.length} enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Onboarding Checklist */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Onboarding Checklist</span>
            </CardTitle>
            <CardDescription>
              Complete all required tasks before finalizing onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {checklistItems.map((item) => (
                <div key={item.key} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    id={item.key}
                    checked={onboardingChecklist[item.key as keyof typeof onboardingChecklist]}
                    onChange={(e) => handleChecklistChange(item.key, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <label htmlFor={item.key} className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                      {item.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Next Steps</span>
            </CardTitle>
            <CardDescription>
              What happens after onboarding completion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Employee will receive welcome email with login credentials</span>
              </div>
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <span className="text-sm">Employee will receive SMS with system access details</span>
              </div>
              <div className="flex items-center space-x-3">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Employee will be required to change password on first login</span>
              </div>
              <div className="flex items-center space-x-3">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span className="text-sm">Employee will be assigned to training programs</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-red-600" />
                <span className="text-sm">Employee will be added to relevant teams and groups</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: System Access
          </Button>
          <div className="flex space-x-4">
            <Button variant="outline" className="px-6 py-3">
              Save Draft
            </Button>
            <Buttonvariant="outline" className="px-6 py-3" onClick={handlePreview}>
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            <Buttonvariant="outline" className="px-6 py-3" onClick={handlePreview}>
              Preview
            </Button>
            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            <Button onClick={handleCompleteOnboarding} className="bg-green-600 hover:bg-green-700 px-6 py-3">
              Complete Onboarding
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

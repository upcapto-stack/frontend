'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, UserPlus, Users, FileText, Settings, CheckCircle, Clock, AlertCircle } from 'lucide-react'

export default function EmployeeOnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [onboardingData, setOnboardingData] = useState({
    basicInfo: {},
    workDetails: {},
    documents: {},
    systemAccess: {},
    finalReview: {}
  })

  const steps = [
    { id: 1, name: 'Basic Information', description: 'Personal details and contact information', icon: UserPlus, completed: true },
    { id: 2, name: 'Work Details', description: 'Job information and department assignment', icon: Users, completed: true },
    { id: 3, name: 'Documents', description: 'Required documents and file uploads', icon: FileText, completed: true },
    { id: 4, name: 'System Access', description: 'User account and permissions setup', icon: Settings, completed: true },
    { id: 5, name: 'Final Review', description: 'Review and complete onboarding process', icon: CheckCircle, completed: false }
  ]

  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return 'completed'
    if (stepId === currentStep) return 'current'
    return 'pending'
  }

  const getStepIcon = (stepId: number) => {
    const status = getStepStatus(stepId)
    if (status === 'completed') return <CheckCircle className="w-5 h-5 text-green-600" />
    if (status === 'current') return <Clock className="w-5 h-5 text-blue-600" />
    return <AlertCircle className="w-5 h-5 text-gray-400" />
  }

  const progressPercentage = ((currentStep - 1) / steps.length) * 100

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees">
              'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, UserPlus, Users, FileText, Settings, CheckCircle, Clock, AlertCircle } from 'lucide-react'

export default function EmployeeOnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [onboardingData, setOnboardingData] = useState({
    basicInfo: {},
    workDetails: {},
    documents: {},
    systemAccess: {},
    finalReview: {}
  })

  const steps = [
    { id: 1, name: 'Basic Information', description: 'Personal details and contact information', icon: UserPlus, completed: true },
    { id: 2, name: 'Work Details', description: 'Job information and department assignment', icon: Users, completed: true },
    { id: 3, name: 'Documents', description: 'Required documents and file uploads', icon: FileText, completed: true },
    { id: 4, name: 'System Access', description: 'User account and permissions setup', icon: Settings, completed: true },
    { id: 5, name: 'Final Review', description: 'Review and complete onboarding process', icon: CheckCircle, completed: false }
  ]

  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return 'completed'
    if (stepId === currentStep) return 'current'
    return 'pending'
  }

  const getStepIcon = (stepId: number) => {
    const status = getStepStatus(stepId)
    if (status === 'completed') return <CheckCircle className="w-5 h-5 text-green-600" />
    if (status === 'current') return <Clock className="w-5 h-5 text-blue-600" />
    return <AlertCircle className="w-5 h-5 text-gray-400" />
  }

  const progressPercentage = ((currentStep - 1) / steps.length) * 100

  
  const handleArrowLeftclassNamew4h4spanBacktoEmployeesspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Employees</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Employees</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoEmployeesspan}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Employees</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              👤 Employee Onboarding
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Complete employee onboarding process with step-by-step guidance
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📊 Onboarding Progress
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Track your progress through the onboarding process
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Overall Progress
                </span>
                <span className="text-sm font-bold text-blue-600">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
                {steps.map((step) => (
                  <div key={step.id} className="flex flex-col items-center space-y-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {step.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Link href="/employees/onboarding/step1">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <UserPlus className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Add New Employee
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start individual onboarding process
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/employees/onboarding/bulk">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Bulk Upload
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Upload multiple employees at once
                </p>
              </CardContent>
            </Card>
          </Link>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Templates feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <FileText className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Templates
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Manage onboarding templates
              </p>
            </CardContent>
          </Card>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Settings feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <Settings className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Settings
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Configure onboarding process
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Onboarding Steps */}
        <div className="space-y-6">
          {steps.map((step) => (
            <Card key={step.id} className={`bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg transition-all duration-300 ${
              getStepStatus(step.id) === 'current' ? 'ring-2 ring-blue-500' : ''
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                        Step {step.id}: {step.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-300">
                        {step.description}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {getStepStatus(step.id) === 'completed' && (
                      <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Completed
                      </Button>
                    )}
                    {getStepStatus(step.id) === 'current' && (
                      <Link href={`/employees/onboarding/step${step.id}`}>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Continue
                        </Button>
                      </Link>
                    )}
                    {getStepStatus(step.id) === 'pending' && (
                      <Button variant="outline" size="sm" disabled>
                        Pending
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {getStepStatus(step.id) === 'completed' && (
                  <div className="text-green-600 text-sm">
                    ✅ This step has been completed successfully
                  </div>
                )}
                {getStepStatus(step.id) === 'current' && (
                  <div className="text-blue-600 text-sm">
                    🔄 This step is currently in progress
                  </div>
                )}
                {getStepStatus(step.id) === 'pending' && (
                  <div className="text-gray-500 text-sm">
                    ⏳ This step is pending completion of previous steps
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <Button variant="outline" className="px-6 py-3" onClick={() => alert('Draft saved successfully!')}>
            Save Draft
          </Button>
          <Link href="/employees/onboarding/step1">
            <Button className="bg-blue-600 hover:bg-blue-700 px-6 py-3">
              Start Onboarding
            </Button>
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              👤 Employee Onboarding
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Complete employee onboarding process with step-by-step guidance
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📊 Onboarding Progress
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Track your progress through the onboarding process
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Overall Progress
                </span>
                <span className="text-sm font-bold text-blue-600">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
                {steps.map((step) => (
                  <div key={step.id} className="flex flex-col items-center space-y-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {step.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Link href="/employees/onboarding/step1">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <UserPlus className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Add New Employee
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start individual onboarding process
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/employees/onboarding/bulk">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Bulk Upload
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Upload multiple employees at once
                </p>
              </CardContent>
            </Card>
          </Link>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Templates feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <FileText className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Templates
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Manage onboarding templates
              </p>
            </CardContent>
          </Card>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Settings feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <Settings className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Settings
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Configure onboarding process
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Onboarding Steps */}
        <div className="space-y-6">
          {steps.map((step) => (
            <Card key={step.id} className={`bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg transition-all duration-300 ${
              getStepStatus(step.id) === 'current' ? 'ring-2 ring-blue-500' : ''
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                        Step {step.id}: {step.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-300">
                        {step.description}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {getStepStatus(step.id) === 'completed' && (
                      'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, UserPlus, Users, FileText, Settings, CheckCircle, Clock, AlertCircle } from 'lucide-react'

export default function EmployeeOnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [onboardingData, setOnboardingData] = useState({
    basicInfo: {},
    workDetails: {},
    documents: {},
    systemAccess: {},
    finalReview: {}
  })

  const steps = [
    { id: 1, name: 'Basic Information', description: 'Personal details and contact information', icon: UserPlus, completed: true },
    { id: 2, name: 'Work Details', description: 'Job information and department assignment', icon: Users, completed: true },
    { id: 3, name: 'Documents', description: 'Required documents and file uploads', icon: FileText, completed: true },
    { id: 4, name: 'System Access', description: 'User account and permissions setup', icon: Settings, completed: true },
    { id: 5, name: 'Final Review', description: 'Review and complete onboarding process', icon: CheckCircle, completed: false }
  ]

  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return 'completed'
    if (stepId === currentStep) return 'current'
    return 'pending'
  }

  const getStepIcon = (stepId: number) => {
    const status = getStepStatus(stepId)
    if (status === 'completed') return <CheckCircle className="w-5 h-5 text-green-600" />
    if (status === 'current') return <Clock className="w-5 h-5 text-blue-600" />
    return <AlertCircle className="w-5 h-5 text-gray-400" />
  }

  const progressPercentage = ((currentStep - 1) / steps.length) * 100

  
  const handleCheckCircleclassNamew4h4mr1Completed = () => {
    console.log('<CheckCircle className="w-4 h-4 mr-1" />
                        Completed clicked');
    // TODO: Implement <CheckCircle className="w-4 h-4 mr-1" />
                        Completed functionality
  };
return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Employees</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              👤 Employee Onboarding
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Complete employee onboarding process with step-by-step guidance
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📊 Onboarding Progress
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Track your progress through the onboarding process
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Overall Progress
                </span>
                <span className="text-sm font-bold text-blue-600">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
                {steps.map((step) => (
                  <div key={step.id} className="flex flex-col items-center space-y-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {step.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Link href="/employees/onboarding/step1">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <UserPlus className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Add New Employee
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start individual onboarding process
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/employees/onboarding/bulk">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Bulk Upload
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Upload multiple employees at once
                </p>
              </CardContent>
            </Card>
          </Link>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Templates feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <FileText className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Templates
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Manage onboarding templates
              </p>
            </CardContent>
          </Card>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Settings feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <Settings className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Settings
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Configure onboarding process
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Onboarding Steps */}
        <div className="space-y-6">
          {steps.map((step) => (
            <Card key={step.id} className={`bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg transition-all duration-300 ${
              getStepStatus(step.id) === 'current' ? 'ring-2 ring-blue-500' : ''
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                        Step {step.id}: {step.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-300">
                        {step.description}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {getStepStatus(step.id) === 'completed' && (
                      <Buttonvariant="outline" size="sm" className="text-green-600 hover:text-green-700" onClick={handleCheckCircleclassNamew4h4mr1Completed}>
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Completed
                      </Button>
                    )}
                    {getStepStatus(step.id) === 'current' && (
                      <Link href={`/employees/onboarding/step${step.id}`}>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Continue
                        </Button>
                      </Link>
                    )}
                    {getStepStatus(step.id) === 'pending' && (
                      <Button variant="outline" size="sm" disabled>
                        Pending
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {getStepStatus(step.id) === 'completed' && (
                  <div className="text-green-600 text-sm">
                    ✅ This step has been completed successfully
                  </div>
                )}
                {getStepStatus(step.id) === 'current' && (
                  <div className="text-blue-600 text-sm">
                    🔄 This step is currently in progress
                  </div>
                )}
                {getStepStatus(step.id) === 'pending' && (
                  <div className="text-gray-500 text-sm">
                    ⏳ This step is pending completion of previous steps
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <Button variant="outline" className="px-6 py-3" onClick={() => alert('Draft saved successfully!')}>
            Save Draft
          </Button>
          <Link href="/employees/onboarding/step1">
            <Button className="bg-blue-600 hover:bg-blue-700 px-6 py-3">
              Start Onboarding
            </Button>
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}

                    )}
                    {getStepStatus(step.id) === 'current' && (
                      <Link href={`/employees/onboarding/step${step.id}`}>
                        'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, UserPlus, Users, FileText, Settings, CheckCircle, Clock, AlertCircle } from 'lucide-react'

export default function EmployeeOnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [onboardingData, setOnboardingData] = useState({
    basicInfo: {},
    workDetails: {},
    documents: {},
    systemAccess: {},
    finalReview: {}
  })

  const steps = [
    { id: 1, name: 'Basic Information', description: 'Personal details and contact information', icon: UserPlus, completed: true },
    { id: 2, name: 'Work Details', description: 'Job information and department assignment', icon: Users, completed: true },
    { id: 3, name: 'Documents', description: 'Required documents and file uploads', icon: FileText, completed: true },
    { id: 4, name: 'System Access', description: 'User account and permissions setup', icon: Settings, completed: true },
    { id: 5, name: 'Final Review', description: 'Review and complete onboarding process', icon: CheckCircle, completed: false }
  ]

  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return 'completed'
    if (stepId === currentStep) return 'current'
    return 'pending'
  }

  const getStepIcon = (stepId: number) => {
    const status = getStepStatus(stepId)
    if (status === 'completed') return <CheckCircle className="w-5 h-5 text-green-600" />
    if (status === 'current') return <Clock className="w-5 h-5 text-blue-600" />
    return <AlertCircle className="w-5 h-5 text-gray-400" />
  }

  const progressPercentage = ((currentStep - 1) / steps.length) * 100

  
  const handleContinue = () => {
    console.log('Continue clicked');
    // TODO: Implement Continue functionality
  };
return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Employees</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              👤 Employee Onboarding
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Complete employee onboarding process with step-by-step guidance
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📊 Onboarding Progress
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Track your progress through the onboarding process
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Overall Progress
                </span>
                <span className="text-sm font-bold text-blue-600">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
                {steps.map((step) => (
                  <div key={step.id} className="flex flex-col items-center space-y-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {step.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Link href="/employees/onboarding/step1">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <UserPlus className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Add New Employee
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start individual onboarding process
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/employees/onboarding/bulk">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Bulk Upload
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Upload multiple employees at once
                </p>
              </CardContent>
            </Card>
          </Link>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Templates feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <FileText className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Templates
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Manage onboarding templates
              </p>
            </CardContent>
          </Card>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Settings feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <Settings className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Settings
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Configure onboarding process
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Onboarding Steps */}
        <div className="space-y-6">
          {steps.map((step) => (
            <Card key={step.id} className={`bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg transition-all duration-300 ${
              getStepStatus(step.id) === 'current' ? 'ring-2 ring-blue-500' : ''
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                        Step {step.id}: {step.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-300">
                        {step.description}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {getStepStatus(step.id) === 'completed' && (
                      <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Completed
                      </Button>
                    )}
                    {getStepStatus(step.id) === 'current' && (
                      <Link href={`/employees/onboarding/step${step.id}`}>
                        <Buttonsize="sm" className="bg-blue-600 hover:bg-blue-700" onClick={handleContinue}>
                          Continue
                        </Button>
                      </Link>
                    )}
                    {getStepStatus(step.id) === 'pending' && (
                      <Button variant="outline" size="sm" disabled>
                        Pending
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {getStepStatus(step.id) === 'completed' && (
                  <div className="text-green-600 text-sm">
                    ✅ This step has been completed successfully
                  </div>
                )}
                {getStepStatus(step.id) === 'current' && (
                  <div className="text-blue-600 text-sm">
                    🔄 This step is currently in progress
                  </div>
                )}
                {getStepStatus(step.id) === 'pending' && (
                  <div className="text-gray-500 text-sm">
                    ⏳ This step is pending completion of previous steps
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <Button variant="outline" className="px-6 py-3" onClick={() => alert('Draft saved successfully!')}>
            Save Draft
          </Button>
          <Link href="/employees/onboarding/step1">
            <Button className="bg-blue-600 hover:bg-blue-700 px-6 py-3">
              Start Onboarding
            </Button>
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}

                      </Link>
                    )}
                    {getStepStatus(step.id) === 'pending' && (
                      'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, UserPlus, Users, FileText, Settings, CheckCircle, Clock, AlertCircle } from 'lucide-react'

export default function EmployeeOnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [onboardingData, setOnboardingData] = useState({
    basicInfo: {},
    workDetails: {},
    documents: {},
    systemAccess: {},
    finalReview: {}
  })

  const steps = [
    { id: 1, name: 'Basic Information', description: 'Personal details and contact information', icon: UserPlus, completed: true },
    { id: 2, name: 'Work Details', description: 'Job information and department assignment', icon: Users, completed: true },
    { id: 3, name: 'Documents', description: 'Required documents and file uploads', icon: FileText, completed: true },
    { id: 4, name: 'System Access', description: 'User account and permissions setup', icon: Settings, completed: true },
    { id: 5, name: 'Final Review', description: 'Review and complete onboarding process', icon: CheckCircle, completed: false }
  ]

  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return 'completed'
    if (stepId === currentStep) return 'current'
    return 'pending'
  }

  const getStepIcon = (stepId: number) => {
    const status = getStepStatus(stepId)
    if (status === 'completed') return <CheckCircle className="w-5 h-5 text-green-600" />
    if (status === 'current') return <Clock className="w-5 h-5 text-blue-600" />
    return <AlertCircle className="w-5 h-5 text-gray-400" />
  }

  const progressPercentage = ((currentStep - 1) / steps.length) * 100

  
  const handlePending = () => {
    console.log('Pending clicked');
    // TODO: Implement Pending functionality
  };
return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Employees</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              👤 Employee Onboarding
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Complete employee onboarding process with step-by-step guidance
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📊 Onboarding Progress
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Track your progress through the onboarding process
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Overall Progress
                </span>
                <span className="text-sm font-bold text-blue-600">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
                {steps.map((step) => (
                  <div key={step.id} className="flex flex-col items-center space-y-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {step.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Link href="/employees/onboarding/step1">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <UserPlus className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Add New Employee
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start individual onboarding process
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/employees/onboarding/bulk">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Bulk Upload
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Upload multiple employees at once
                </p>
              </CardContent>
            </Card>
          </Link>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Templates feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <FileText className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Templates
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Manage onboarding templates
              </p>
            </CardContent>
          </Card>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Settings feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <Settings className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Settings
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Configure onboarding process
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Onboarding Steps */}
        <div className="space-y-6">
          {steps.map((step) => (
            <Card key={step.id} className={`bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg transition-all duration-300 ${
              getStepStatus(step.id) === 'current' ? 'ring-2 ring-blue-500' : ''
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                        Step {step.id}: {step.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-300">
                        {step.description}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {getStepStatus(step.id) === 'completed' && (
                      <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Completed
                      </Button>
                    )}
                    {getStepStatus(step.id) === 'current' && (
                      <Link href={`/employees/onboarding/step${step.id}`}>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Continue
                        </Button>
                      </Link>
                    )}
                    {getStepStatus(step.id) === 'pending' && (
                      <Buttonvariant="outline" size="sm" disabled onClick={handlePending}>
                        Pending
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {getStepStatus(step.id) === 'completed' && (
                  <div className="text-green-600 text-sm">
                    ✅ This step has been completed successfully
                  </div>
                )}
                {getStepStatus(step.id) === 'current' && (
                  <div className="text-blue-600 text-sm">
                    🔄 This step is currently in progress
                  </div>
                )}
                {getStepStatus(step.id) === 'pending' && (
                  <div className="text-gray-500 text-sm">
                    ⏳ This step is pending completion of previous steps
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <Button variant="outline" className="px-6 py-3" onClick={() => alert('Draft saved successfully!')}>
            Save Draft
          </Button>
          <Link href="/employees/onboarding/step1">
            <Button className="bg-blue-600 hover:bg-blue-700 px-6 py-3">
              Start Onboarding
            </Button>
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}

                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {getStepStatus(step.id) === 'completed' && (
                  <div className="text-green-600 text-sm">
                    ✅ This step has been completed successfully
                  </div>
                )}
                {getStepStatus(step.id) === 'current' && (
                  <div className="text-blue-600 text-sm">
                    🔄 This step is currently in progress
                  </div>
                )}
                {getStepStatus(step.id) === 'pending' && (
                  <div className="text-gray-500 text-sm">
                    ⏳ This step is pending completion of previous steps
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <Button variant="outline" className="px-6 py-3" onClick={() => alert('Draft saved successfully!')}>
            Save Draft
          </Button>
          <Link href="/employees/onboarding/step1">
            'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, UserPlus, Users, FileText, Settings, CheckCircle, Clock, AlertCircle } from 'lucide-react'

export default function EmployeeOnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [onboardingData, setOnboardingData] = useState({
    basicInfo: {},
    workDetails: {},
    documents: {},
    systemAccess: {},
    finalReview: {}
  })

  const steps = [
    { id: 1, name: 'Basic Information', description: 'Personal details and contact information', icon: UserPlus, completed: true },
    { id: 2, name: 'Work Details', description: 'Job information and department assignment', icon: Users, completed: true },
    { id: 3, name: 'Documents', description: 'Required documents and file uploads', icon: FileText, completed: true },
    { id: 4, name: 'System Access', description: 'User account and permissions setup', icon: Settings, completed: true },
    { id: 5, name: 'Final Review', description: 'Review and complete onboarding process', icon: CheckCircle, completed: false }
  ]

  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return 'completed'
    if (stepId === currentStep) return 'current'
    return 'pending'
  }

  const getStepIcon = (stepId: number) => {
    const status = getStepStatus(stepId)
    if (status === 'completed') return <CheckCircle className="w-5 h-5 text-green-600" />
    if (status === 'current') return <Clock className="w-5 h-5 text-blue-600" />
    return <AlertCircle className="w-5 h-5 text-gray-400" />
  }

  const progressPercentage = ((currentStep - 1) / steps.length) * 100

  
  const handleStartOnboarding = () => {
    console.log('Start Onboarding clicked');
    // TODO: Implement Start Onboarding functionality
  };
return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Employees</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              👤 Employee Onboarding
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Complete employee onboarding process with step-by-step guidance
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📊 Onboarding Progress
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Track your progress through the onboarding process
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Overall Progress
                </span>
                <span className="text-sm font-bold text-blue-600">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
                {steps.map((step) => (
                  <div key={step.id} className="flex flex-col items-center space-y-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {step.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Link href="/employees/onboarding/step1">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <UserPlus className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Add New Employee
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start individual onboarding process
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/employees/onboarding/bulk">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Bulk Upload
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Upload multiple employees at once
                </p>
              </CardContent>
            </Card>
          </Link>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Templates feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <FileText className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Templates
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Manage onboarding templates
              </p>
            </CardContent>
          </Card>

          <Card 
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => alert('Settings feature coming soon!')}
          >
            <CardContent className="p-6 text-center">
              <Settings className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Settings
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Configure onboarding process
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Onboarding Steps */}
        <div className="space-y-6">
          {steps.map((step) => (
            <Card key={step.id} className={`bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg transition-all duration-300 ${
              getStepStatus(step.id) === 'current' ? 'ring-2 ring-blue-500' : ''
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      getStepStatus(step.id) === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      getStepStatus(step.id) === 'current' ? 'bg-blue-100 dark:bg-blue-900/20' :
                      'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                        Step {step.id}: {step.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-300">
                        {step.description}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {getStepStatus(step.id) === 'completed' && (
                      <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Completed
                      </Button>
                    )}
                    {getStepStatus(step.id) === 'current' && (
                      <Link href={`/employees/onboarding/step${step.id}`}>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Continue
                        </Button>
                      </Link>
                    )}
                    {getStepStatus(step.id) === 'pending' && (
                      <Button variant="outline" size="sm" disabled>
                        Pending
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {getStepStatus(step.id) === 'completed' && (
                  <div className="text-green-600 text-sm">
                    ✅ This step has been completed successfully
                  </div>
                )}
                {getStepStatus(step.id) === 'current' && (
                  <div className="text-blue-600 text-sm">
                    🔄 This step is currently in progress
                  </div>
                )}
                {getStepStatus(step.id) === 'pending' && (
                  <div className="text-gray-500 text-sm">
                    ⏳ This step is pending completion of previous steps
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <Button variant="outline" className="px-6 py-3" onClick={() => alert('Draft saved successfully!')}>
            Save Draft
          </Button>
          <Link href="/employees/onboarding/step1">
            <ButtonclassName="bg-blue-600 hover:bg-blue-700 px-6 py-3" onClick={handleStartOnboarding}>
              Start Onboarding
            </Button>
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}

          </Link>
        </div>
      </div>
    </AppLayout>
  )
}

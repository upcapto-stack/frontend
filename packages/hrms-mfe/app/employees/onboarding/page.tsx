'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { 
  UserPlus, 
  Briefcase, 
  FileText, 
  Shield, 
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Save,
  User,
  Building,
  MapPin,
  Phone,
  Mail,
  Calendar,
  CreditCard,
  Upload
} from 'lucide-react'
import Link from 'next/link'

interface Step {
  id: number
  name: string
  description: string
  icon: React.ElementType
  completed: boolean
}

export default function EmployeeOnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [onboardingData, setOnboardingData] = useState<any>({
    basicInfo: {},
    workDetails: {},
    statutoryInfo: {},
    documents: {},
    systemAccess: {}
  })
  const [progress, setProgress] = useState({
    step1: 0,
    step2: 0,
    step3: 0,
    step4: 0,
    step5: 0
  })

  const steps: Step[] = [
    { 
      id: 1, 
      name: 'Basic Info', 
      description: 'Personal details and contact information', 
      icon: User,
      completed: progress.step1 > 0
    },
    { 
      id: 2, 
      name: 'Work Details', 
      description: 'Job information and department assignment', 
      icon: Briefcase,
      completed: progress.step2 > 0
    },
    { 
      id: 3, 
      name: 'Statutory Info', 
      description: 'UAN, ESI, PAN, Bank details', 
      icon: Shield,
      completed: progress.step3 > 0
    },
    { 
      id: 4, 
      name: 'Documents', 
      description: 'Required documents and file uploads', 
      icon: FileText,
      completed: progress.step4 > 0
    },
    { 
      id: 5, 
      name: 'Review & Submit', 
      description: 'Review and complete onboarding process', 
      icon: CheckCircle2,
      completed: progress.step5 > 0
    }
  ]

  useEffect(() => {
    // Load saved data from localStorage
    const savedData = localStorage.getItem('onboarding-data')
    if (savedData) {
      try {
        const data = JSON.parse(savedData)
        setOnboardingData(data)
        
        // Calculate progress
        const step1Progress = calculateStepProgress(data.basicInfo || {})
        const step2Progress = calculateStepProgress(data.workDetails || {})
        const step3Progress = calculateStepProgress(data.statutoryInfo || {})
        const step4Progress = calculateStepProgress(data.documents || {})
        const step5Progress = calculateStepProgress(data.systemAccess || {})
        
        setProgress({
          step1: step1Progress,
          step2: step2Progress,
          step3: step3Progress,
          step4: step4Progress,
          step5: step5Progress
        })
      } catch (e) {
        console.error('Error loading saved data:', e)
      }
    }
  }, [])

  const calculateStepProgress = (stepData: any): number => {
    if (!stepData || Object.keys(stepData).length === 0) return 0
    
    const requiredFields: { [key: number]: string[] } = {
      1: ['name', 'email', 'phone', 'date_of_birth', 'current_address'],
      2: ['designation', 'department', 'role_family', 'joining_date', 'store_id', 'reporting_manager_id'],
      3: ['bank_account'],
      4: ['documents'],
      5: ['system_access']
    }
    
    const fields = requiredFields[currentStep] || []
    if (fields.length === 0) return 0
    
    const filledFields = fields.filter(field => {
      if (field === 'current_address') {
        return stepData[field]?.address_line_1 && stepData[field]?.city && stepData[field]?.state && stepData[field]?.pincode
      }
      if (field === 'bank_account') {
        return stepData[field]?.account_number && stepData[field]?.ifsc_code && stepData[field]?.bank_name
      }
      return stepData[field] !== undefined && stepData[field] !== '' && stepData[field] !== null
    })
    
    return Math.round((filledFields.length / fields.length) * 100)
  }

  const handleStepClick = (stepId: number) => {
    if (stepId <= currentStep || (stepId === currentStep + 1 && progress[`step${currentStep}` as keyof typeof progress] === 100)) {
      setCurrentStep(stepId)
      router.push(`/employees/onboarding/step${stepId}`)
    }
  }

  const overallProgress = Math.round(
    (progress.step1 + progress.step2 + progress.step3 + progress.step4 + progress.step5) / 5
  )

  const LayoutWrapper = typeof AppLayout === 'function' ? AppLayout : 'div'

  return (
    <LayoutWrapper>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-800 dark:bg-gray-900 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Header */}
          <div className="mb-6 lg:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <Link href="/employees">
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">Back</span>
                  </Button>
                </Link>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 dark:text-white flex items-center gap-2">
                    <UserPlus className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" />
                    Employee Onboarding
                  </h1>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 dark:text-gray-400 mt-1">
                    Complete the onboarding process for new employees
                  </p>
                </div>
              </div>
              <Button 
                className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white"
                onClick={() => router.push('/employees/onboarding/step1')}
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Add New Employee
              </Button>
            </div>

            {/* Progress Indicator */}
            <Card className="border-gray-200 dark:border-gray-700 dark:border-gray-700 dark:bg-gray-800 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-3 sm:space-y-4">
                  {steps.map((step, index) => {
                    const stepProgress = progress[`step${step.id}` as keyof typeof progress] || 0
                    const isCompleted = stepProgress === 100
                    const isCurrent = currentStep === step.id
                    const StepIcon = step.icon ?? User
                    
                    return (
                      <div key={step.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${
                              isCompleted 
                                ? 'bg-[#10B981] text-white' 
                                : isCurrent 
                                ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                                : 'bg-[#E5E7EB] dark:bg-gray-700 text-gray-600 dark:text-gray-400 dark:text-gray-400'
                            }`}>
                              {isCompleted ? (
                                <CheckCircle2 className="w-5 h-5" />
                              ) : typeof StepIcon === 'function' ? (
                                <StepIcon className="w-5 h-5" />
                              ) : (
                                <User className="w-5 h-5" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 dark:text-white">
                                  Step {step.id}: {step.name}
                                </span>
                                {isCompleted && (
                                  <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                                )}
                              </div>
                              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 dark:text-gray-400 truncate">{step.description}</p>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0 ml-4">
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100 dark:text-gray-300">{stepProgress}%</span>
                          </div>
                        </div>
                        <div className="h-2 bg-[#E5E7EB] dark:bg-gray-700 rounded-full overflow-hidden ml-11 sm:ml-14">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isCompleted 
                                ? 'bg-[#10B981]' 
                                : isCurrent 
                                ? 'bg-blue-600 dark:bg-blue-500' 
                                : 'bg-[#E5E7EB]'
                            }`}
                            style={{ width: `${stepProgress}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
                
                {/* Overall Progress */}
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100 dark:text-white">Overall Progress</span>
                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 dark:text-blue-400">{overallProgress}%</span>
                  </div>
                  <Progress value={overallProgress} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Step Navigation Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map((step) => {
              const stepProgress = progress[`step${step.id}` as keyof typeof progress] || 0
              const isCompleted = stepProgress === 100
              const isCurrent = currentStep === step.id
              const StepIcon = step.icon ?? User
              const canNavigate = step.id <= currentStep || (step.id === currentStep + 1 && progress[`step${currentStep}` as keyof typeof progress] === 100)
              
              return (
                <Card
                  key={step.id}
                  className={`cursor-pointer transition-all hover:shadow-md dark:bg-gray-800 ${
                    isCurrent 
                      ? 'border-[#2563EB] border-2 shadow-md' 
                      : isCompleted 
                      ? 'border-[#10B981] border-2' 
                      : 'border-gray-200 dark:border-gray-700 dark:border-gray-700'
                  } ${!canNavigate ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={() => canNavigate && handleStepClick(step.id)}
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center ${
                        isCompleted 
                          ? 'bg-[#10B981]' 
                          : isCurrent 
                          ? 'bg-blue-600 dark:bg-blue-500' 
                          : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}>
                        {typeof StepIcon === 'function' ? (
                          <StepIcon className={`w-6 h-6 sm:w-7 sm:h-7 ${
                            isCompleted || isCurrent ? 'text-white' : 'text-gray-600 dark:text-gray-400 dark:text-gray-400'
                          }`} />
                        ) : (
                          <User className={`w-6 h-6 sm:w-7 sm:h-7 ${
                            isCompleted || isCurrent ? 'text-white' : 'text-gray-600 dark:text-gray-400 dark:text-gray-400'
                          }`} />
                        )}
                      </div>
                      <div>
                        <h3 className={`text-sm sm:text-base font-semibold mb-1 ${
                          isCurrent ? 'text-blue-600 dark:text-blue-400 dark:text-blue-400' : isCompleted ? 'text-[#10B981] dark:text-green-400' : 'text-gray-900 dark:text-gray-100 dark:text-white'
                        }`}>
                          {step.name}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 dark:text-gray-400 hidden sm:block">{step.description}</p>
                        <div className="mt-2">
                          <div className="h-1.5 bg-[#E5E7EB] dark:bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                isCompleted ? 'bg-[#10B981]' : isCurrent ? 'bg-blue-600 dark:bg-blue-500' : 'bg-transparent'
                              }`}
                              style={{ width: `${stepProgress}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-600 dark:text-gray-400 dark:text-gray-400 mt-1 block">{stepProgress}%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Quick Start Section */}
          <Card className="mt-6 border-gray-200 dark:border-gray-700 dark:border-gray-700 dark:bg-gray-800 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl text-gray-900 dark:text-gray-100 dark:text-white">Get Started</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400 dark:text-gray-400">
                Click on Step 1 to begin the onboarding process or continue from where you left off.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => handleStepClick(1)}
                  className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white"
                  size="lg"
                >
                  Start Step 1: Basic Information
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    localStorage.removeItem('onboarding-data')
                    router.push('/employees/onboarding/step1')
                  }}
                  size="lg"
                >
                  Start Fresh
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </LayoutWrapper>
  )
}

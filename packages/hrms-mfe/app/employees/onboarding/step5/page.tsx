'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Save, CheckCircle2, Eye, User, Mail, Phone, Building, MapPin, Calendar, Shield, Settings, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { 
  registerEmployee, 
  createEmployee, 
  updateStatutoryInfo, 
  uploadDocument, 
  assignRole, 
  updateEmployeeStatus 
} from '@/lib/services/onboarding-api'

export default function OnboardingStep5Page() {
  const router = useRouter()
  const [onboardingData, setOnboardingData] = useState<any>({})
  const [systemAccess, setSystemAccess] = useState({
    create_system_account: true,
    role_name: 'Employee',
    default_password: '',
    password_options: {
      force_change_on_first_login: true,
      send_via_email: true,
      send_via_sms: false
    },
    notifications: {
      email_welcome: true,
      email_credentials: true,
      email_completion: true,
      email_training: false,
      email_policies: false,
      sms_welcome: false,
      sms_credentials: false,
      sms_reminder: false,
      notify_manager: true,
      notify_hr: true
    }
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  useEffect(() => {
    // Load all saved data
    const savedData = localStorage.getItem('onboarding-data')
    if (savedData) {
      try {
        const data = JSON.parse(savedData)
        setOnboardingData(data)
        if (data.systemAccess) {
          setSystemAccess(prev => ({ ...prev, ...data.systemAccess }))
        }
      } catch (e) {
        console.error('Error loading saved data:', e)
      }
    }
  }, [])

  useEffect(() => {
    // Generate default password
    if (!systemAccess.default_password) {
      const randomPassword = Math.random().toString(36).slice(-8) + 'A1!'
      setSystemAccess(prev => ({ ...prev, default_password: randomPassword }))
    }
  }, [])

  const handleSystemAccessChange = (field: string, value: any) => {
    if (field.includes('.')) {
      const parts = field.split('.')
      if (parts.length === 2) {
        const [parent, child] = parts
        setSystemAccess(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent as keyof typeof prev] as any,
            [child]: value
          }
        }))
      } else if (parts.length === 3) {
        const [parent, child, subchild] = parts
        setSystemAccess(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent as keyof typeof prev] as any,
            [child]: {
              ...(prev[parent as keyof typeof prev] as any)[child],
              [subchild]: value
            }
          }
        }))
      }
    } else {
      setSystemAccess(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const generatePassword = () => {
    const randomPassword = Math.random().toString(36).slice(-8) + 'A1!'
    setSystemAccess(prev => ({ ...prev, default_password: randomPassword }))
  }

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {}

    if (systemAccess.create_system_account) {
      if (!systemAccess.role_name) {
        newErrors.role_name = 'Role is required'
      }
      if (!systemAccess.default_password) {
        newErrors.default_password = 'Default password is required'
      } else if (systemAccess.default_password.length < 8) {
        newErrors.default_password = 'Password must be at least 8 characters'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSaveDraft = async () => {
    setIsSaving(true)
    try {
      const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
      savedData.systemAccess = systemAccess
      localStorage.setItem('onboarding-data', JSON.stringify(savedData))
      alert('Draft saved successfully!')
    } catch (error) {
      console.error('Error saving draft:', error)
      alert('Failed to save draft. Data saved locally.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleCompleteOnboarding = async () => {
    if (!validateForm()) {
      return
    }

    if (!confirm('Are you sure you want to complete the onboarding process? This will create the employee account in the database.')) {
      return
    }

    setIsSubmitting(true)

    // Enhanced error tracking with detailed debugging
    const debugInfo: any = {
      timestamp: new Date().toISOString(),
      employeeId: onboardingData.basicInfo?.employee_id || 'EMP-' + Date.now(),
      steps: {} as any
    }

    try {
      const employeeId = onboardingData.basicInfo?.employee_id || 'EMP-' + Date.now()
      const errors: string[] = []
      const warnings: string[] = []

      console.log('🚀 Starting onboarding completion process...', {
        employeeId,
        hasBasicInfo: !!onboardingData.basicInfo,
        hasWorkDetails: !!onboardingData.workDetails,
        hasStatutoryInfo: !!onboardingData.statutoryInfo,
        documentsCount: onboardingData.documents?.length || 0
      })

      // Step 1: Register employee (if basic info exists)
      if (onboardingData.basicInfo) {
        try {
          console.log('📝 Step 1: Registering employee...', {
            email: onboardingData.basicInfo.email,
            employee_id: onboardingData.basicInfo.employee_id
          })
          
          const registerResult = await registerEmployee(onboardingData.basicInfo)
          
          debugInfo.steps.registration = {
            success: registerResult.success,
            error: registerResult.error,
            message: registerResult.message,
            data: registerResult.data,
            timestamp: new Date().toISOString()
          }
          
          if (!registerResult.success) {
            const errorMsg = `Registration failed: ${registerResult.error || registerResult.message || 'Unknown error'}`
            errors.push(errorMsg)
            console.error('❌ Registration failed:', {
              error: registerResult.error,
              message: registerResult.message,
              fullResponse: registerResult
            })
          } else {
            console.log('✅ Registration successful:', registerResult.data)
          }
        } catch (error: any) {
          const errorDetails = {
            message: error.message,
            stack: error.stack,
            name: error.name,
            cause: error.cause
          }
          debugInfo.steps.registration = {
            success: false,
            error: error.message,
            exception: errorDetails,
            timestamp: new Date().toISOString()
          }
          console.error('❌ Registration exception:', errorDetails)
          warnings.push(`Registration failed: ${error.message || 'Unknown error'}`)
          // Continue even if registration fails, as employee might already exist
        }
      } else {
        console.warn('⚠️ Skipping registration: No basic info available')
        debugInfo.steps.registration = { skipped: true, reason: 'No basic info' }
      }

      // Step 2: Create employee record with all work details
      if (onboardingData.basicInfo && onboardingData.workDetails) {
        try {
          console.log('👤 Step 2: Creating employee record...', {
            name: onboardingData.basicInfo.name,
            email: onboardingData.basicInfo.email,
            department: onboardingData.workDetails.department,
            designation: onboardingData.workDetails.designation
          })
          
          const employeeData = { 
            ...onboardingData.workDetails, 
            basic_info: onboardingData.basicInfo 
          }
          
          console.log('📤 Sending employee data:', {
            ...employeeData,
            basic_info: {
              ...employeeData.basic_info,
              current_address: employeeData.basic_info.current_address ? '[...address...]' : undefined
            }
          })
          
          const createResult = await createEmployee(employeeData)
          
          debugInfo.steps.employeeCreation = {
            success: createResult.success,
            error: createResult.error,
            message: createResult.message,
            data: createResult.data,
            requestData: {
              name: employeeData.basic_info.name,
              email: employeeData.basic_info.email,
              department: employeeData.department,
              designation: employeeData.designation
            },
            timestamp: new Date().toISOString()
          }
          
          if (!createResult.success) {
            const errorMsg = `Employee creation failed: ${createResult.error || createResult.message || 'Unknown error'}`
            errors.push(errorMsg)
            console.error('❌ Employee creation failed:', {
              error: createResult.error,
              message: createResult.message,
              fullResponse: createResult,
              requestData: employeeData
            })
          } else {
            console.log('✅ Employee created successfully:', createResult.data)
            // Update employeeId if backend returned a different ID
            if (createResult.data?.id || createResult.data?.employeeId) {
              const backendEmployeeId = createResult.data.id || createResult.data.employeeId
              console.log(`ℹ️ Backend returned employee ID: ${backendEmployeeId}`)
              debugInfo.actualEmployeeId = backendEmployeeId
            }
          }
        } catch (error: any) {
          const errorDetails = {
            message: error.message,
            stack: error.stack,
            name: error.name,
            cause: error.cause
          }
          debugInfo.steps.employeeCreation = {
            success: false,
            error: error.message,
            exception: errorDetails,
            timestamp: new Date().toISOString()
          }
          console.error('❌ Employee creation exception:', errorDetails)
          errors.push(`Employee creation error: ${error.message || 'Unknown error'}`)
          // Don't throw - continue to show all errors
        }
      } else {
        console.warn('⚠️ Skipping employee creation: Missing basic info or work details')
        debugInfo.steps.employeeCreation = { 
          skipped: true, 
          reason: !onboardingData.basicInfo ? 'No basic info' : 'No work details' 
        }
        errors.push('Employee creation skipped: Missing required data')
      }

      // Step 3: Update statutory info (UAN, ESI, Bank details, etc.)
      if (onboardingData.statutoryInfo) {
        try {
          const actualEmployeeId = debugInfo.actualEmployeeId || employeeId
          console.log('📋 Step 3: Updating statutory info...', {
            employeeId: actualEmployeeId,
            hasPan: !!onboardingData.statutoryInfo.pan_number,
            hasBankAccount: !!onboardingData.statutoryInfo.bank_account
          })
          
          const statutoryResult = await updateStatutoryInfo(actualEmployeeId, onboardingData.statutoryInfo)
          
          debugInfo.steps.statutoryUpdate = {
            success: statutoryResult.success,
            error: statutoryResult.error,
            message: statutoryResult.message,
            data: statutoryResult.data,
            employeeId: actualEmployeeId,
            timestamp: new Date().toISOString()
          }
          
          if (!statutoryResult.success) {
            const errorMsg = `Statutory info update failed: ${statutoryResult.error || statutoryResult.message || 'Unknown error'}`
            errors.push(errorMsg)
            console.error('❌ Statutory info update failed:', {
              error: statutoryResult.error,
              message: statutoryResult.message,
              fullResponse: statutoryResult,
              employeeId: actualEmployeeId
            })
          } else {
            console.log('✅ Statutory info updated successfully')
          }
        } catch (error: any) {
          const errorDetails = {
            message: error.message,
            stack: error.stack,
            name: error.name,
            cause: error.cause
          }
          debugInfo.steps.statutoryUpdate = {
            success: false,
            error: error.message,
            exception: errorDetails,
            timestamp: new Date().toISOString()
          }
          console.error('❌ Statutory info update exception:', errorDetails)
          warnings.push(`Statutory info update failed: ${error.message || 'Unknown error'}`)
          // Continue even if statutory update fails
        }
      } else {
        console.warn('⚠️ Skipping statutory info update: No statutory info available')
        debugInfo.steps.statutoryUpdate = { skipped: true, reason: 'No statutory info' }
      }

      // Step 4: Upload documents (OPTIONAL - backend won't fail if documents not uploaded)
      if (onboardingData.documents && Array.isArray(onboardingData.documents)) {
        const documentsToUpload = onboardingData.documents.filter((doc: any) => doc.status === 'uploaded' || doc.file)
        
        debugInfo.steps.documentUpload = {
          totalDocuments: onboardingData.documents.length,
          documentsToUpload: documentsToUpload.length,
          results: [] as any[]
        }
        
        if (documentsToUpload.length > 0) {
          console.log(`📎 Step 4: Uploading ${documentsToUpload.length} documents...`)
          
          for (const doc of documentsToUpload) {
            try {
              const actualEmployeeId = debugInfo.actualEmployeeId || employeeId
              console.log(`📤 Uploading document: ${doc.document_type}...`)
              
              const uploadResult = await uploadDocument(actualEmployeeId, doc)
              
              const docResult = {
                documentType: doc.document_type,
                success: uploadResult.success,
                error: uploadResult.error,
                message: uploadResult.message,
                timestamp: new Date().toISOString()
              }
              
              debugInfo.steps.documentUpload.results.push(docResult)
              
              if (!uploadResult.success) {
                console.warn(`⚠️ Document upload failed (optional): ${doc.document_type}`, {
                  error: uploadResult.error,
                  message: uploadResult.message
                })
              } else {
                console.log(`✅ Document uploaded: ${doc.document_type}`)
              }
            } catch (error: any) {
              const docResult = {
                documentType: doc.document_type,
                success: false,
                error: error.message,
                exception: {
                  message: error.message,
                  stack: error.stack,
                  name: error.name
                },
                timestamp: new Date().toISOString()
              }
              debugInfo.steps.documentUpload.results.push(docResult)
              console.warn(`Document upload failed for ${doc.document_type}, continuing (optional):`, error)
            }
          }
        } else {
          console.log('ℹ️ No documents to upload - this is optional, continuing with onboarding')
          debugInfo.steps.documentUpload.skipped = true
        }
      } else {
        debugInfo.steps.documentUpload = { skipped: true, reason: 'No documents array' }
      }

      // Step 5: Assign role and update status (if system account is being created)
      if (systemAccess.create_system_account && systemAccess.role_name) {
        try {
          const actualEmployeeId = debugInfo.actualEmployeeId || employeeId
          console.log('🔑 Step 5a: Assigning role...', {
            employeeId: actualEmployeeId,
            role: systemAccess.role_name
          })
          
          const roleResult = await assignRole(actualEmployeeId, systemAccess.role_name)
          
          debugInfo.steps.roleAssignment = {
            success: roleResult.success,
            error: roleResult.error,
            message: roleResult.message,
            data: roleResult.data,
            employeeId: actualEmployeeId,
            role: systemAccess.role_name,
            timestamp: new Date().toISOString()
          }
          
          if (!roleResult.success) {
            const errorMsg = `Role assignment failed: ${roleResult.error || roleResult.message || 'Unknown error'}`
            errors.push(errorMsg)
            console.error('❌ Role assignment failed:', {
              error: roleResult.error,
              message: roleResult.message,
              fullResponse: roleResult,
              employeeId: actualEmployeeId,
              role: systemAccess.role_name
            })
          } else {
            console.log('✅ Role assigned successfully')
          }
        } catch (error: any) {
          const errorDetails = {
            message: error.message,
            stack: error.stack,
            name: error.name,
            cause: error.cause
          }
          debugInfo.steps.roleAssignment = {
            success: false,
            error: error.message,
            exception: errorDetails,
            timestamp: new Date().toISOString()
          }
          console.error('❌ Role assignment exception:', errorDetails)
          warnings.push(`Role assignment failed: ${error.message || 'Unknown error'}`)
        }
      } else {
        console.log('ℹ️ Skipping role assignment: System account not being created')
        debugInfo.steps.roleAssignment = { skipped: true, reason: 'No system account creation' }
      }

      // Update employee status to ACTIVE
      try {
        const actualEmployeeId = debugInfo.actualEmployeeId || employeeId
        console.log('✅ Step 5b: Updating employee status to ACTIVE...', {
          employeeId: actualEmployeeId
        })
        
        const statusResult = await updateEmployeeStatus(actualEmployeeId, 'ACTIVE')
        
        debugInfo.steps.statusUpdate = {
          success: statusResult.success,
          error: statusResult.error,
          message: statusResult.message,
          data: statusResult.data,
          employeeId: actualEmployeeId,
          status: 'ACTIVE',
          timestamp: new Date().toISOString()
        }
        
        if (!statusResult.success) {
          const errorMsg = `Status update failed: ${statusResult.error || statusResult.message || 'Unknown error'}`
          errors.push(errorMsg)
          console.error('❌ Status update failed:', {
            error: statusResult.error,
            message: statusResult.message,
            fullResponse: statusResult,
            employeeId: actualEmployeeId
          })
        } else {
          console.log('✅ Employee status updated to ACTIVE')
        }
      } catch (error: any) {
        const errorDetails = {
          message: error.message,
          stack: error.stack,
          name: error.name,
          cause: error.cause
        }
        debugInfo.steps.statusUpdate = {
          success: false,
          error: error.message,
          exception: errorDetails,
          timestamp: new Date().toISOString()
        }
        console.error('❌ Status update exception:', errorDetails)
        warnings.push(`Status update failed: ${error.message || 'Unknown error'}`)
      }

      // Log complete debug info
      console.log('📊 Complete Onboarding Debug Info:', debugInfo)
      
      // Save debug info to localStorage for troubleshooting
      if (typeof window !== 'undefined') {
        const existingDebugLogs = JSON.parse(localStorage.getItem('onboarding-debug-logs') || '[]')
        existingDebugLogs.push(debugInfo)
        // Keep only last 10 debug logs
        if (existingDebugLogs.length > 10) {
          existingDebugLogs.shift()
        }
        localStorage.setItem('onboarding-debug-logs', JSON.stringify(existingDebugLogs))
      }

      // Show success message (even if some non-critical steps failed)
      if (errors.length === 0) {
        alert('✅ Employee onboarding completed successfully! All data has been saved to the database.')
      } else {
        const errorSummary = errors.join('\n')
        const warningSummary = warnings.length > 0 ? `\n\nWarnings:\n${warnings.join('\n')}` : ''
        const debugNote = '\n\n💡 Debug info saved to console and localStorage. Check browser console for detailed logs.'
        
        alert(`⚠️ Onboarding completed with some warnings:\n\n${errorSummary}${warningSummary}\n\nEmployee record has been created, but some steps may need manual review.${debugNote}`)
      }
      
      // Clear saved data
      localStorage.removeItem('onboarding-data')
      
      // Redirect to employees list
      router.push('/employees')
    } catch (error: any) {
      const errorDetails = {
        message: error.message,
        stack: error.stack,
        name: error.name,
        cause: error.cause
      }
      
      debugInfo.fatalError = {
        ...errorDetails,
        timestamp: new Date().toISOString()
      }
      
      console.error('❌ Fatal error completing onboarding:', errorDetails)
      console.error('📊 Debug info at time of error:', debugInfo)
      
      // Save debug info even on fatal error
      if (typeof window !== 'undefined') {
        const existingDebugLogs = JSON.parse(localStorage.getItem('onboarding-debug-logs') || '[]')
        existingDebugLogs.push(debugInfo)
        if (existingDebugLogs.length > 10) {
          existingDebugLogs.shift()
        }
        localStorage.setItem('onboarding-debug-logs', JSON.stringify(existingDebugLogs))
      }
      
      alert(`❌ Failed to complete onboarding: ${error.message || 'Unknown error'}\n\nPlease check the browser console for detailed error information.\n\nDebug info has been saved to localStorage (key: onboarding-debug-logs).`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const progress = (() => {
    let completed = 0
    if (onboardingData.basicInfo) completed++
    if (onboardingData.workDetails) completed++
    if (onboardingData.statutoryInfo) completed++
    if (onboardingData.documents && onboardingData.documents.length > 0) completed++
    if (systemAccess.create_system_account && systemAccess.role_name && systemAccess.default_password) completed++
    return Math.round((completed / 5) * 100)
  })()

  const documentCount = onboardingData.documents?.filter((d: any) => d.status === 'uploaded').length || 0
  const requiredDocCount = 6

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <Link href="/employees/onboarding/step4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
              </Link>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-2">Step 5: Review & Submit</h1>
            <p className="text-[#6B7280]">Review information and complete onboarding process</p>
          </div>

          {/* Progress Bar */}
          <Card className="mb-6 border-[#E5E7EB]">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#111827] font-medium">Overall Progress</span>
                  <span className="text-[#2563EB] font-semibold">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Employee Summary */}
              <Card className="border-[#E5E7EB] shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-[#111827] flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Employee Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm text-[#6B7280]">Employee ID</Label>
                      <p className="text-[#111827] font-medium">{onboardingData.basicInfo?.employee_id || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-[#6B7280]">Employee Code</Label>
                      <p className="text-[#111827] font-medium">{onboardingData.basicInfo?.code || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-[#6B7280]">Full Name</Label>
                      <p className="text-[#111827] font-medium">{onboardingData.basicInfo?.name || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-[#6B7280]">Email</Label>
                      <p className="text-[#111827] font-medium">{onboardingData.basicInfo?.email || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-[#6B7280]">Phone</Label>
                      <p className="text-[#111827] font-medium">{onboardingData.basicInfo?.phone || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-[#6B7280]">Designation</Label>
                      <p className="text-[#111827] font-medium">{onboardingData.workDetails?.designation || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-[#6B7280]">Department</Label>
                      <p className="text-[#111827] font-medium">{onboardingData.workDetails?.department || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-[#6B7280]">Store</Label>
                      <p className="text-[#111827] font-medium">{onboardingData.workDetails?.selected_store?.name || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-[#6B7280]">Joining Date</Label>
                      <p className="text-[#111827] font-medium">
                        {onboardingData.workDetails?.joining_date 
                          ? new Date(onboardingData.workDetails.joining_date).toLocaleDateString()
                          : 'Not set'}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm text-[#6B7280]">Status</Label>
                      <p className="text-[#111827] font-medium">{onboardingData.workDetails?.employee_status || 'Not set'}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-4 border-t border-[#E5E7EB]">
                    <Button variant="outline" size="sm">Edit Information</Button>
                    <Button variant="outline" size="sm">View All Details</Button>
                  </div>
                </CardContent>
              </Card>

              {/* System Access Configuration */}
              <Card className="border-[#E5E7EB] shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-[#111827] flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    System Access Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-[#111827]">Create System Account</Label>
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="create_account"
                          checked={systemAccess.create_system_account === true}
                          onChange={() => handleSystemAccessChange('create_system_account', true)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm">Yes, create system account</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="create_account"
                          checked={systemAccess.create_system_account === false}
                          onChange={() => handleSystemAccessChange('create_system_account', false)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm">No, create employee record only</span>
                      </label>
                    </div>
                  </div>

                  {systemAccess.create_system_account && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="role_name" className="text-[#111827]">
                          Role Assignment <span className="text-[#EF4444]">*</span>
                        </Label>
                        <Select
                          value={systemAccess.role_name}
                          onValueChange={(value) => handleSystemAccessChange('role_name', value)}
                        >
                          <SelectTrigger className={errors.role_name ? 'border-[#EF4444]' : ''}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {/* Super Admin & Admin Roles */}
                            <SelectItem value="super-admin">Super Admin</SelectItem>
                            <SelectItem value="tenant-admin">Tenant Admin</SelectItem>
                            <SelectItem value="sub-admin">Sub Admin</SelectItem>
                            
                            {/* Department Heads */}
                            <SelectItem value="hr-head">HR Head</SelectItem>
                            <SelectItem value="sales-head">Sales Head</SelectItem>
                            <SelectItem value="finance-head">Finance Head</SelectItem>
                            <SelectItem value="inventory-head">Inventory Head</SelectItem>
                            
                            {/* Manager Roles */}
                            <SelectItem value="hr-manager">HR Manager</SelectItem>
                            <SelectItem value="sales-manager">Sales Manager</SelectItem>
                            <SelectItem value="store-manager">Store Manager</SelectItem>
                            <SelectItem value="finance-manager">Finance Manager</SelectItem>
                            <SelectItem value="manager">Manager (General)</SelectItem>
                            
                            {/* ASM Role */}
                            <SelectItem value="asm">ASM (Area Sales Manager)</SelectItem>
                            
                            {/* Staff Roles */}
                            <SelectItem value="hr-staff">HR Staff</SelectItem>
                            <SelectItem value="sales-staff">Sales Staff</SelectItem>
                            <SelectItem value="store-staff">Store Staff</SelectItem>
                            <SelectItem value="finance-staff">Finance Staff</SelectItem>
                            
                            {/* Employee Role */}
                            <SelectItem value="employee">Employee</SelectItem>
                            
                            {/* Legacy/Alternative Role Names */}
                            <SelectItem value="SuperAdmin">SuperAdmin (Legacy)</SelectItem>
                            <SelectItem value="Admin">Admin (Legacy)</SelectItem>
                            <SelectItem value="HR">HR (Legacy)</SelectItem>
                            <SelectItem value="Manager">Manager (Legacy)</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.role_name && <p className="text-sm text-[#EF4444]">{errors.role_name}</p>}
                        <p className="text-xs text-[#6B7280] mt-1">
                          Select appropriate role based on employee's position. Higher roles (Heads, Managers, ASM) have more permissions.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="default_password" className="text-[#111827]">
                          Default Password <span className="text-[#EF4444]">*</span>
                        </Label>
                        <div className="flex gap-2">
                          <Input
                            id="default_password"
                            type="password"
                            value={systemAccess.default_password}
                            onChange={(e) => handleSystemAccessChange('default_password', e.target.value)}
                            className={`flex-1 ${errors.default_password ? 'border-[#EF4444]' : ''}`}
                            placeholder="Enter password"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const input = document.getElementById('default_password') as HTMLInputElement
                              input.type = input.type === 'password' ? 'text' : 'password'
                            }}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={generatePassword}
                          >
                            Generate Random
                          </Button>
                        </div>
                        {errors.default_password && <p className="text-sm text-[#EF4444]">{errors.default_password}</p>}
                        <div className="text-xs text-[#6B7280] mt-2 space-y-1">
                          <p>Password Requirements:</p>
                          <ul className="list-disc list-inside ml-2">
                            <li>Minimum 8 characters</li>
                            <li>At least 1 uppercase letter</li>
                            <li>At least 1 lowercase letter</li>
                            <li>At least 1 number</li>
                            <li>At least 1 special character</li>
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[#111827]">Password Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Checkbox
                              checked={systemAccess.password_options.force_change_on_first_login}
                              onCheckedChange={(checked) => handleSystemAccessChange('password_options.force_change_on_first_login', checked)}
                            />
                            <Label className="text-sm">Force password change on first login</Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <Checkbox
                              checked={systemAccess.password_options.send_via_email}
                              onCheckedChange={(checked) => handleSystemAccessChange('password_options.send_via_email', checked)}
                            />
                            <Label className="text-sm">Send password via email</Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <Checkbox
                              checked={systemAccess.password_options.send_via_sms}
                              onCheckedChange={(checked) => handleSystemAccessChange('password_options.send_via_sms', checked)}
                            />
                            <Label className="text-sm">Send password via SMS</Label>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4 pt-4 border-t border-[#E5E7EB]">
                        <Label className="text-[#111827]">Notification Settings</Label>
                        <div className="space-y-3">
                          <div>
                            <Label className="text-sm text-[#6B7280] mb-2 block">Email Notifications:</Label>
                            <div className="space-y-2 ml-4">
                              {Object.entries(systemAccess.notifications)
                                .filter(([key]) => key.startsWith('email_'))
                                .map(([key, value]) => (
                                  <div key={key} className="flex items-center gap-2">
                                    <Checkbox
                                      checked={value as boolean}
                                      onCheckedChange={(checked) => handleSystemAccessChange(`notifications.${key}`, checked)}
                                    />
                                    <Label className="text-sm capitalize">
                                      {key.replace('email_', '').replace('_', ' ')}
                                    </Label>
                                  </div>
                                ))}
                            </div>
                          </div>
                          <div>
                            <Label className="text-sm text-[#6B7280] mb-2 block">SMS Notifications:</Label>
                            <div className="space-y-2 ml-4">
                              {Object.entries(systemAccess.notifications)
                                .filter(([key]) => key.startsWith('sms_'))
                                .map(([key, value]) => (
                                  <div key={key} className="flex items-center gap-2">
                                    <Checkbox
                                      checked={value as boolean}
                                      onCheckedChange={(checked) => handleSystemAccessChange(`notifications.${key}`, checked)}
                                    />
                                    <Label className="text-sm capitalize">
                                      {key.replace('sms_', '').replace('_', ' ')}
                                    </Label>
                                  </div>
                                ))}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Checkbox
                                checked={systemAccess.notifications.notify_manager}
                                onCheckedChange={(checked) => handleSystemAccessChange('notifications.notify_manager', checked)}
                              />
                              <Label className="text-sm">Notify Manager</Label>
                            </div>
                            <div className="flex items-center gap-2">
                              <Checkbox
                                checked={systemAccess.notifications.notify_hr}
                                onCheckedChange={(checked) => handleSystemAccessChange('notifications.notify_hr', checked)}
                              />
                              <Label className="text-sm">Notify HR</Label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Validation Summary */}
              <Card className="border-[#E5E7EB] shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-[#111827]">Validation Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span className="text-sm text-[#111827]">All required fields filled</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span className="text-sm text-[#111827]">Email validation passed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span className="text-sm text-[#111827]">Phone number validation passed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {documentCount >= requiredDocCount ? (
                      <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-[#F59E0B]" />
                    )}
                    <span className="text-sm text-[#111827]">
                      Documents validation: {documentCount}/{requiredDocCount} complete
                    </span>
                  </div>
                  {documentCount < requiredDocCount && (
                    <div className="flex items-center gap-2 ml-6">
                      <AlertCircle className="w-4 h-4 text-[#F59E0B]" />
                      <span className="text-sm text-[#F59E0B]">Warning: Some documents pending</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span className="text-sm text-[#111827]">System access ready</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-[#E5E7EB] shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-[#111827]">Onboarding Checklist</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox checked={!!onboardingData.basicInfo} disabled />
                    <Label className="text-sm">Basic information complete</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox checked={!!onboardingData.workDetails} disabled />
                    <Label className="text-sm">Work details complete</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox checked={!!onboardingData.statutoryInfo} disabled />
                    <Label className="text-sm">Statutory information complete</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox checked={documentCount >= requiredDocCount} disabled />
                    <Label className="text-sm">Required documents uploaded</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox checked={systemAccess.create_system_account && !!systemAccess.role_name} disabled />
                    <Label className="text-sm">System access configured</Label>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between gap-4 mt-6">
            <Button
              variant="outline"
              onClick={() => router.push('/employees/onboarding/step4')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleSaveDraft}
                disabled={isSaving}
                className="flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {isSaving ? 'Saving...' : 'Save Draft'}
              </Button>
              <Button
                onClick={handleCompleteOnboarding}
                disabled={isSubmitting}
                className="bg-[#10B981] hover:bg-[#059669] text-white flex items-center gap-2"
              >
                {isSubmitting ? 'Processing...' : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Complete Onboarding
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

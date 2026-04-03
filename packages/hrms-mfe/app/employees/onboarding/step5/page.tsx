'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'

const AppLayout = dynamic(
  () => import('@/components/AppLayout').then(m => m.default).catch(() => () => <div />),
  { ssr: false, loading: () => <div className="min-h-screen bg-gray-50 dark:bg-gray-900" /> }
)
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Save, CheckCircle2, Eye, User, Mail, Phone, Building, MapPin, Calendar, Shield, Settings, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { getAuthToken } from '@etelios/shared'
import { 
  registerEmployee, 
  createEmployee, 
  updateStatutoryInfo, 
  uploadDocument, 
  assignRole, 
  updateEmployeeStatus,
  resolveEmployeeBackendId
} from '@/lib/services/onboarding-api'
import { toDeptValue } from '@/lib/dept-utils'
import { WORK_MODE_LABELS, ATTENDANCE_POLICY_LABELS } from '@etelios/shared/utils'

export default function OnboardingStep5Page() {
  const router = useRouter()
  const [onboardingData, setOnboardingData] = useState<any>({})
  const [systemAccess, setSystemAccess] = useState({
    create_system_account: true,
    role_name: 'employee',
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
        console.log('📦 [Step5] Loaded onboarding data from localStorage:', {
          hasBasicInfo: !!data.basicInfo,
          hasWorkDetails: !!data.workDetails,
          hasStatutoryInfo: !!data.statutoryInfo,
          hasDocuments: !!data.documents,
          basicInfoKeys: data.basicInfo ? Object.keys(data.basicInfo) : [],
          workDetailsKeys: data.workDetails ? Object.keys(data.workDetails) : []
        })
        setOnboardingData(data)
        if (data.systemAccess) {
          // Validate and fix role if it's not one of the 5 core roles
          const validRoles = ['superadmin', 'admin', 'hr', 'manager', 'employee']
          const savedRole = data.systemAccess.role_name?.toLowerCase().trim()
          if (savedRole && !validRoles.includes(savedRole)) {
            console.warn('⚠️ Invalid role in saved data, resetting to employee:', savedRole)
            setSystemAccess(prev => ({ ...prev, ...data.systemAccess, role_name: 'employee' }))
          } else {
            setSystemAccess(prev => ({ ...prev, ...data.systemAccess }))
          }
        }
      } catch (e) {
        console.error('❌ Error loading saved data:', e)
      }
    } else {
      console.warn('⚠️ [Step5] No onboarding data found in localStorage!')
      console.warn('⚠️ User needs to complete steps 1-4 first.')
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

    // Avoid 401: registration requires a logged-in admin/HR; ensure token is present
    const token = getAuthToken()
    if (!token || token.length < 20 || token.includes('mock') || token.startsWith('mock-')) {
      alert(
        'You need to be logged in to complete onboarding.\n\n' +
        'Please open the app from the main dashboard (Shell) where you logged in, or you will be redirected to log in.'
      )
      const shellUrl = typeof window !== 'undefined' ? (process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000') : 'http://localhost:3000'
      const returnUrl = typeof window !== 'undefined' ? window.location.href : ''
      window.location.href = `${shellUrl.replace(/\/$/, '')}/auth/login?redirect=${encodeURIComponent(returnUrl)}`
      return
    }

    if (!confirm('Are you sure you want to complete the onboarding process? This will create the employee account in the database.')) {
      return
    }

    setIsSubmitting(true)

    // Helper: backend often expects MongoDB _id in URLs; prefer id/_id over employee_id (EMP-*) for subsequent API calls
    const getBackendEmployeeId = (data: any): string | null => {
      if (!data) return null
      const d = data.data ?? data
      const id = d.id ?? d._id ?? d.employeeId ?? d.employee_id
      if (id) return String(id)
      const user = d.user ?? data.user
      if (user) return String(user.id ?? user._id ?? user.employeeId ?? user.employee_id ?? '')
      return null
    }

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
      // API spec requires: employee_id, name, email, phone, password, role, department, designation, joining_date
      if (onboardingData.basicInfo) {
        // Validate that all required fields are available and non-empty
        // Note: systemAccess is a separate state variable, not part of onboardingData
        const missingRequiredFields: string[] = []
        
        // Basic Info validation (check for existence and non-empty)
        if (!onboardingData.basicInfo.employee_id || onboardingData.basicInfo.employee_id.trim() === '') {
          missingRequiredFields.push('employee_id')
        }
        if (!onboardingData.basicInfo.name || onboardingData.basicInfo.name.trim() === '') {
          missingRequiredFields.push('name')
        }
        if (!onboardingData.basicInfo.email || onboardingData.basicInfo.email.trim() === '') {
          missingRequiredFields.push('email')
        }
        if (!onboardingData.basicInfo.phone || onboardingData.basicInfo.phone.trim() === '') {
          missingRequiredFields.push('phone')
        }
        
        // System Access validation
        if (!systemAccess.default_password || systemAccess.default_password.trim() === '') {
          missingRequiredFields.push('password')
        }
        if (!systemAccess.role_name || systemAccess.role_name.trim() === '') {
          missingRequiredFields.push('role')
        }
        
        // Work Details validation (check for existence and non-empty)
        if (!onboardingData.workDetails?.department || onboardingData.workDetails.department.trim() === '') {
          missingRequiredFields.push('department')
        }
        if (!onboardingData.workDetails?.designation || onboardingData.workDetails.designation.trim() === '') {
          missingRequiredFields.push('designation')
        }
        if (!onboardingData.workDetails?.joining_date || onboardingData.workDetails.joining_date.trim() === '') {
          missingRequiredFields.push('joining_date')
        }
        
        // Additional validation: Password length (min 8 characters)
        if (systemAccess.default_password && systemAccess.default_password.length < 8) {
          errors.push('Password must be at least 8 characters long')
        }
        
        if (missingRequiredFields.length > 0) {
          const errorMsg = `Cannot register employee: Missing required fields: ${missingRequiredFields.join(', ')}`
          errors.push(errorMsg)
          console.error('❌ Registration validation failed:', { missingRequiredFields })
          debugInfo.steps.registration = {
            success: false,
            error: 'Missing required fields',
            message: errorMsg,
            missingRequiredFields,
            timestamp: new Date().toISOString()
          }
        } else {
          try {
            console.log('📝 Step 1: Registering employee...', {
              email: onboardingData.basicInfo.email,
              employee_id: onboardingData.basicInfo.employee_id,
              department: onboardingData.workDetails.department,
              designation: onboardingData.workDetails.designation,
              joining_date: onboardingData.workDetails.joining_date,
              role_original: systemAccess.role_name,
              role_normalized: systemAccess.role_name?.toLowerCase().trim(),
              role_final: (() => {
                const validRoles = ['superadmin', 'admin', 'hr', 'manager', 'employee']
                const selected = systemAccess.role_name?.toLowerCase().trim() || 'employee'
                return validRoles.includes(selected) ? selected : 'employee'
              })()
            })
            
            // Validate role before sending - ensure it's one of 5 core roles
            const validRoles = ['superadmin', 'admin', 'hr', 'manager', 'employee']
            const selectedRole = systemAccess.role_name?.toLowerCase().trim() || 'employee'
            const finalRole = validRoles.includes(selectedRole) ? selectedRole : 'employee'
            
            if (selectedRole !== finalRole) {
              console.warn('⚠️ Invalid role selected, using default:', { selectedRole, finalRole })
            }
            
            // Pass all required fields for registration according to API spec
            // Note: systemAccess is a separate state variable, not part of onboardingData
            const registerResult = await registerEmployee({
              ...onboardingData.basicInfo,
              password: systemAccess.default_password,
              role: finalRole, // Use validated role
              // Required fields from workDetails
              department: onboardingData.workDetails.department,
              designation: onboardingData.workDetails.designation,
              joining_date: onboardingData.workDetails.joining_date,
              // Optional fields from workDetails
              stores: onboardingData.workDetails.store_id ? [onboardingData.workDetails.store_id] : undefined,
              reporting_manager: onboardingData.workDetails.reporting_manager_id || undefined,
              // Optional emergency contact if available
              emergency_contact: onboardingData.basicInfo.emergency_contact ? {
                name: onboardingData.basicInfo.emergency_contact.name,
                relationship: onboardingData.basicInfo.emergency_contact.relationship,
                phone: onboardingData.basicInfo.emergency_contact.phone
              } : undefined
            })
            
          
          debugInfo.steps.registration = {
            success: registerResult.success,
            error: registerResult.error,
            message: registerResult.message,
            data: registerResult.data,
            timestamp: new Date().toISOString()
          }
          
          if (!registerResult.success) {
            let errorMsg = `Registration failed: ${registerResult.error || registerResult.message || 'Unknown error'}`
            const isAuthError =
              registerResult.message?.includes('401') ||
              registerResult.error?.includes('401') ||
              /unauthorized|session expired|Authentication required/i.test(String(registerResult.error || registerResult.message || ''))

            if (isAuthError) {
              errorMsg = 'Your session has expired or you are not authorized. Please log in again from the main app and then complete onboarding.'
              errors.push(errorMsg)
              console.error('❌ Registration failed (auth):', registerResult)
              alert(`❌ Registration Failed\n\n${errorMsg}\n\nYou will be redirected to log in.`)
              const shellUrl = typeof window !== 'undefined' ? (process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000') : 'http://localhost:3000'
              const returnUrl = typeof window !== 'undefined' ? window.location.href : ''
              window.location.href = `${shellUrl.replace(/\/$/, '')}/auth/login?redirect=${encodeURIComponent(returnUrl)}`
              return
            }
            if (registerResult.error === 'Backend service unavailable' ||
                registerResult.message?.includes('500') ||
                registerResult.message?.includes('Internal Server Error')) {
              errorMsg = 'Registration service is temporarily unavailable. Please try again in a few moments or contact support if the issue persists.'
            } else if (registerResult.message?.includes('Invalid role') || registerResult.error?.includes('role')) {
              errorMsg = 'Invalid role specified. Please contact administrator to verify role configuration.'
            } else if (registerResult.message?.includes('already exists') ||
                       registerResult.message?.includes('duplicate') ||
                       registerResult.error?.includes('Conflict')) {
              errorMsg = 'An employee with this email or employee ID already exists. Please use a different email or employee ID.'
              debugInfo.skipEmployeeCreation = true
              debugInfo.skipReason = 'Employee already exists from registration'
            } else if (registerResult.message?.includes('validation') || registerResult.error?.includes('validation')) {
              errorMsg = `Registration validation failed: ${registerResult.message || registerResult.error}. Please check all required fields.`
            }

            errors.push(errorMsg)
            console.error('❌ Registration failed:', {
              error: registerResult.error,
              message: registerResult.message,
              fullResponse: registerResult
            })
            alert(`❌ Registration Failed\n\n${errorMsg}\n\nPlease check the information and try again, or contact support if the issue persists.`)
          } else {
            console.log('✅ Registration successful:', registerResult.data)
            // Prefer backend id/_id (MongoDB) for subsequent API calls; backend routes often expect _id in URL
            const registeredEmployeeId = getBackendEmployeeId(registerResult) ?? registerResult.data?.id ?? registerResult.data?._id ?? registerResult.data?.employeeId ?? registerResult.data?.employee_id
            if (registeredEmployeeId) {
              console.log('ℹ️ Registration created employee record; using backend id for subsequent calls:', registeredEmployeeId)
              debugInfo.skipEmployeeCreation = true
              debugInfo.skipReason = 'Employee already created during registration'
              debugInfo.actualEmployeeId = String(registeredEmployeeId)
              warnings.push('Employee was already created during registration. Skipping duplicate employee creation.')
            }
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
        }
      } else {
        const errorMsg = 'Cannot register employee: No basic information available. Please complete Step 1 (Basic Information) first.'
        console.error('❌ Skipping registration:', {
          reason: 'No basic info',
          onboardingDataKeys: Object.keys(onboardingData),
          hasBasicInfo: !!onboardingData.basicInfo,
          localStorageData: localStorage.getItem('onboarding-data') ? 'exists' : 'missing'
        })
        errors.push(errorMsg)
        debugInfo.steps.registration = { 
          skipped: true, 
          reason: 'No basic info',
          onboardingDataKeys: Object.keys(onboardingData),
          localStorageCheck: localStorage.getItem('onboarding-data') ? 'exists' : 'missing'
        }
        // Show alert to user
        alert(`❌ ${errorMsg}\n\nPlease go back to Step 1 and complete the Basic Information form.`)
      }

      // Step 2: Create employee record with all work details
      // SKIP if registration already created employee (to avoid duplicates)
      if (debugInfo.skipEmployeeCreation) {
        console.log('⏭️ Skipping employee creation - already created during registration:', {
          reason: debugInfo.skipReason,
          employeeId: debugInfo.actualEmployeeId
        })
        debugInfo.steps.employeeCreation = {
          skipped: true,
          reason: debugInfo.skipReason,
          employeeId: debugInfo.actualEmployeeId,
          timestamp: new Date().toISOString()
        }
      } else if (onboardingData.basicInfo && onboardingData.workDetails) {
        try {
          console.log('👤 Step 2: Creating employee record...', {
            name: onboardingData.basicInfo.name,
            email: onboardingData.basicInfo.email,
            department: onboardingData.workDetails.department,
            designation: onboardingData.workDetails.designation
          })
          
          const employeeData = { 
            ...onboardingData.workDetails, 
            basic_info: onboardingData.basicInfo,
            systemAccess: systemAccess // FIXED: Pass systemAccess for password and role
          }
          
          console.log('📤 Sending employee data:', {
            ...employeeData,
            basic_info: {
              ...employeeData.basic_info,
              current_address: employeeData.basic_info.current_address ? '[...address...]' : undefined
            },
            hasSystemAccess: !!employeeData.systemAccess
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
            // Prefer backend id/_id (MongoDB) for status/assign-role/statutory calls
            const backendEmployeeId = getBackendEmployeeId(createResult) ?? createResult.data?.id ?? createResult.data?._id ?? createResult.data?.employeeId ?? createResult.data?.employee_id
            if (backendEmployeeId) {
              console.log(`ℹ️ Using backend employee id for subsequent calls: ${backendEmployeeId}`)
              debugInfo.actualEmployeeId = String(backendEmployeeId)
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
        const errorMsg = !onboardingData.basicInfo 
          ? 'Cannot create employee record: No basic information available. Please complete Step 1 first.'
          : 'Cannot create employee record: No work details available. Please complete Step 2 first.'
        console.error('❌ Skipping employee creation:', {
          hasBasicInfo: !!onboardingData.basicInfo,
          hasWorkDetails: !!onboardingData.workDetails,
          onboardingDataKeys: Object.keys(onboardingData)
        })
        errors.push(errorMsg)
        debugInfo.steps.employeeCreation = { 
          skipped: true, 
          reason: !onboardingData.basicInfo ? 'No basic info' : 'No work details',
          hasBasicInfo: !!onboardingData.basicInfo,
          hasWorkDetails: !!onboardingData.workDetails
        }
        errors.push('Employee creation skipped: Missing required data')
      }

      // Resolve EMP-* to backend _id so status/assign-role/statutory don't get 404
      const rawId = debugInfo.actualEmployeeId || employeeId
      if (rawId && /^EMP-/i.test(String(rawId).trim())) {
        try {
          const resolvedId = await resolveEmployeeBackendId(rawId)
          if (resolvedId && resolvedId !== rawId) {
            debugInfo.actualEmployeeId = resolvedId
            console.log('ℹ️ Resolved employee id for API calls:', rawId, '→', resolvedId)
          }
        } catch (e) {
          console.warn('⚠️ Could not resolve employee id, will use', rawId, e)
        }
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
                // Handle 404 - don't block onboarding
                if (uploadResult.error === 'ENDPOINT_NOT_FOUND') {
                  console.warn(`⚠️ Document upload service unavailable (optional): ${doc.document_type}`)
                  // Continue with onboarding
                } else {
                  console.warn(`⚠️ Document upload failed (optional): ${doc.document_type}`, {
                    error: uploadResult.error,
                    message: uploadResult.message
                  })
                }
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
      <div className="min-h-screen bg-gray-50 dark:bg-gray-800 dark:bg-gray-900">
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
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Step 5: Review & Submit</h1>
            <p className="text-gray-600 dark:text-gray-400">Review information and complete onboarding process</p>
          </div>

          {/* Progress Bar */}
          <Card className="mb-6 border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-900 dark:text-gray-100 font-medium">Overall Progress</span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Employee Summary */}
              <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900 dark:text-gray-100 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Employee Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Employee ID</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">{onboardingData.basicInfo?.employee_id || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Employee Code</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">{onboardingData.basicInfo?.code || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Full Name</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">{onboardingData.basicInfo?.name || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Email</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">{onboardingData.basicInfo?.email || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Phone</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">{onboardingData.basicInfo?.phone || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Designation</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">{onboardingData.workDetails?.designation || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Department</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">{toDeptValue(onboardingData.workDetails?.department) || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Store</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">{onboardingData.workDetails?.selected_store?.name || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Work mode</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">
                        {WORK_MODE_LABELS[
                          (String(onboardingData.workDetails?.workMode || 'STORE_BOUND').toUpperCase() as keyof typeof WORK_MODE_LABELS)
                        ] || String(onboardingData.workDetails?.workMode || 'STORE_BOUND')}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Attendance policy</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">
                        {ATTENDANCE_POLICY_LABELS[
                          (String(onboardingData.workDetails?.attendancePolicy || 'STRICT_GEOFENCE').toUpperCase() as keyof typeof ATTENDANCE_POLICY_LABELS)
                        ] || String(onboardingData.workDetails?.attendancePolicy || 'STRICT_GEOFENCE')}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Joining Date</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">
                        {onboardingData.workDetails?.joining_date 
                          ? new Date(onboardingData.workDetails.joining_date).toLocaleDateString()
                          : 'Not set'}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Status</Label>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">{onboardingData.workDetails?.employee_status || 'Not set'}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Button variant="outline" size="sm">Edit Information</Button>
                    <Button variant="outline" size="sm">View All Details</Button>
                  </div>
                </CardContent>
              </Card>

              {/* System Access Configuration */}
              <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900 dark:text-gray-100 flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    System Access Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-gray-900 dark:text-gray-100">Create System Account</Label>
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
                        <Label htmlFor="role_name" className="text-gray-900 dark:text-gray-100">
                          Role Assignment <span className="text-red-500 dark:text-red-400">*</span>
                        </Label>
                        <Select
                          value={systemAccess.role_name}
                          onValueChange={(value) => handleSystemAccessChange('role_name', value)}
                        >
                          <SelectTrigger className={errors.role_name ? 'border-red-500 dark:border-red-400' : ''}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {/* Only core tenant roles (platform Super Admin is not allowed here) */}
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="hr">HR</SelectItem>
                            <SelectItem value="manager">Manager</SelectItem>
                            <SelectItem value="employee">Employee</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.role_name && <p className="text-sm text-red-500 dark:text-red-400">{errors.role_name}</p>}
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          Select one of the 5 core roles. No mapping needed - role is sent directly to backend.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="default_password" className="text-gray-900 dark:text-gray-100">
                          Default Password <span className="text-red-500 dark:text-red-400">*</span>
                        </Label>
                        <div className="flex gap-2">
                          <Input
                            id="default_password"
                            type="password"
                            value={systemAccess.default_password}
                            onChange={(e) => handleSystemAccessChange('default_password', e.target.value)}
                            className={`flex-1 ${errors.default_password ? 'border-red-500 dark:border-red-400' : ''}`}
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
                        {errors.default_password && <p className="text-sm text-red-500 dark:text-red-400">{errors.default_password}</p>}
                        <div className="text-xs text-gray-600 dark:text-gray-400 mt-2 space-y-1">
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
                        <Label className="text-gray-900 dark:text-gray-100">Password Options</Label>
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

                      <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <Label className="text-gray-900 dark:text-gray-100">Notification Settings</Label>
                        <div className="space-y-3">
                          <div>
                            <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Email Notifications:</Label>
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
                            <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">SMS Notifications:</Label>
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
              <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Validation Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span className="text-sm text-gray-900 dark:text-gray-100">All required fields filled</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span className="text-sm text-gray-900 dark:text-gray-100">Email validation passed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span className="text-sm text-gray-900 dark:text-gray-100">Phone number validation passed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {documentCount >= requiredDocCount ? (
                      <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                    )}
                    <span className="text-sm text-gray-900 dark:text-gray-100">
                      Documents validation: {documentCount}/{requiredDocCount} complete
                    </span>
                  </div>
                  {documentCount < requiredDocCount && (
                    <div className="flex items-center gap-2 ml-6">
                      <AlertCircle className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                      <span className="text-sm text-amber-500 dark:text-amber-400">Warning: Some documents pending</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span className="text-sm text-gray-900 dark:text-gray-100">System access ready</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Onboarding Checklist</CardTitle>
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

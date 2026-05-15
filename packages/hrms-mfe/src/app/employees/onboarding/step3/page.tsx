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
import { DatePicker } from '@etelios/shared/components/ui'
import { ArrowLeft, ArrowRight, Save, Shield, CreditCard, Building, Info, Upload, CheckCircle2, X, FileText } from 'lucide-react'
import Link from 'next/link'
import { uploadDocument } from '@/lib/services/onboarding-api'

export default function OnboardingStep3Page() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    uan: '',
    esi_number: '',
    aadhar_masked: '',
    pan_number: '',
    bank_account: {
      account_number: '',
      ifsc_code: '',
      bank_name: '',
      branch_name: '',
      account_type: 'Savings' as 'Savings' | 'Current' | 'Salary'
    },
    previous_employment: {
      has_previous_employment: false,
      employer_name: '',
      from_date: '',
      to_date: '',
      form_16_available: false,
      form_16_file: null as File | null,
      form_16_uploaded: false,
      form_16_fileName: '',
      form_16_uploadStatus: 'pending' as 'pending' | 'uploading' | 'uploaded' | 'error'
    },
    declaration: {
      information_true: false,
      terms_accepted: false
    }
  })
  const [isSaving, setIsSaving] = useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [uploadingForm16, setUploadingForm16] = useState(false)
  const [stepError, setStepError] = useState('')

  useEffect(() => {
    // Load saved data
    const savedData = localStorage.getItem('onboarding-data')
    if (savedData) {
      try {
        const data = JSON.parse(savedData)
        if (data.statutoryInfo) {
          setFormData(prev => ({ ...prev, ...data.statutoryInfo }))
        }
        // Load aadhar from step 1
        if (data.basicInfo?.aadhar_number) {
          const aadhar = data.basicInfo.aadhar_number.replace(/\s/g, '')
          const masked = `XXXX XXXX ${aadhar.slice(-4)}`
          setFormData(prev => ({ ...prev, aadhar_masked: masked }))
        }
      } catch (e) {
        console.error('Error loading saved data:', e)
      }
    }
  }, [])

  const handleInputChange = (field: string, value: any) => {
    if (field.includes('.')) {
      const parts = field.split('.')
      if (parts.length === 2) {
        const [parent, child] = parts
        setFormData(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent as keyof typeof prev] as any,
            [child]: value
          }
        }))
      } else if (parts.length === 3) {
        const [parent, child, subchild] = parts
        setFormData(prev => ({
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
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.bank_account.account_number) {
      newErrors['bank_account.account_number'] = 'Account Number is required'
    }
    if (!formData.bank_account.ifsc_code) {
      newErrors['bank_account.ifsc_code'] = 'IFSC Code is required'
    } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(formData.bank_account.ifsc_code)) {
      newErrors['bank_account.ifsc_code'] = 'Invalid IFSC format (e.g., ABCD0123456)'
    }
    if (!formData.bank_account.bank_name) {
      newErrors['bank_account.bank_name'] = 'Bank Name is required'
    }
    
    // ESI validation (if provided)
    if (formData.esi_number && formData.esi_number.trim() !== '') {
      const esiError = validateESI(formData.esi_number)
      if (esiError) {
        newErrors.esi_number = esiError
      }
    }
    
    if (!formData.declaration.information_true) {
      newErrors.declaration = 'Please accept the declaration'
    }
    if (!formData.declaration.terms_accepted) {
      newErrors.declaration = 'Please accept the terms and conditions'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSaveDraft = async () => {
    setIsSaving(true)
    setStepError('')
    try {
      const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
      savedData.statutoryInfo = formData
      localStorage.setItem('onboarding-data', JSON.stringify(savedData))
    } catch (error) {
      console.error('Error saving draft:', error)
      setStepError('Draft save failed')
    } finally {
      setIsSaving(false)
    }
  }

  const handleNext = () => {
    if (!validateForm()) {
      return
    }

    const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
    savedData.statutoryInfo = formData
    localStorage.setItem('onboarding-data', JSON.stringify(savedData))

    router.push('/employees/onboarding/step4')
  }

  const formatUAN = (value: string) => {
    return value.replace(/\D/g, '').slice(0, 12)
  }

  const formatESI = (value: string): string => {
    // Remove all non-numeric characters
    const numbers = value.replace(/\D/g, '')
    // Limit to 15 digits
    return numbers.slice(0, 15)
  }

  const validateESI = (value: string): string | null => {
    if (!value || value.trim() === '') {
      return null // ESI is optional
    }
    const numbers = value.replace(/\D/g, '')
    if (numbers.length !== 15) {
      return 'ESI number must be exactly 15 digits'
    }
    return null
  }

  const formatPAN = (value: string) => {
    return value.replace(/[^A-Z0-9]/g, '').toUpperCase().slice(0, 10)
  }

  const formatIFSC = (value: string) => {
    return value.replace(/[^A-Z0-9]/g, '').toUpperCase().slice(0, 11)
  }

  const handleForm16FileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type (PDF, JPG, PNG)
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png']
      if (!validTypes.includes(file.type)) {
        setStepError('Please upload a PDF, JPG, or PNG file')
        return
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setStepError('File size should be less than 5MB')
        return
      }
      setStepError('')
      handleInputChange('previous_employment.form_16_file', file)
      handleInputChange('previous_employment.form_16_fileName', file.name)
      handleInputChange('previous_employment.form_16_uploadStatus', 'pending')
      handleInputChange('previous_employment.form_16_uploaded', false)
    }
  }

  const handleForm16Upload = async () => {
    const file = formData.previous_employment.form_16_file
    if (!file) {
      setStepError('Please select a file first')
      return
    }

    setStepError('')
    setUploadingForm16(true)
    handleInputChange('previous_employment.form_16_uploadStatus', 'uploading')

    try {
      // Get employee ID from onboarding data
      const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
      const employeeId = savedData.basicInfo?.employee_id || savedData.basicInfo?.code || `EMP-${Date.now()}`

      // Prepare document data for API
      const documentData = {
        document_type: 'FORM_16',
        file: file,
        category: 'STATUTORY' as const,
        compliance_required: true
      }

      // Call API to upload document
      const result = await uploadDocument(employeeId, documentData)

      if (result.success) {
        handleInputChange('previous_employment.form_16_uploaded', true)
        handleInputChange('previous_employment.form_16_uploadStatus', 'uploaded')
      } else {
        handleInputChange('previous_employment.form_16_uploadStatus', 'error')
        setStepError(result.error || 'Failed to upload Form 16. Please try again.')
      }
    } catch (error: any) {
      console.error('Error uploading Form 16:', error)
      handleInputChange('previous_employment.form_16_uploadStatus', 'error')
      setStepError('Failed to upload Form 16. Please try again.')
    } finally {
      setUploadingForm16(false)
    }
  }

  const handleRemoveForm16 = () => {
    handleInputChange('previous_employment.form_16_file', null)
    handleInputChange('previous_employment.form_16_fileName', '')
    handleInputChange('previous_employment.form_16_uploaded', false)
    handleInputChange('previous_employment.form_16_uploadStatus', 'pending')
    // Reset file input
    const fileInput = document.getElementById('form16_file') as HTMLInputElement
    if (fileInput) {
      fileInput.value = ''
    }
  }

  const progress = (() => {
    const required = ['bank_account']
    let filled = 0
    if (formData.bank_account.account_number && formData.bank_account.ifsc_code && formData.bank_account.bank_name) {
      filled = 1
    }
    return Math.round((filled / required.length) * 100)
  })()

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-800 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <Link href="/employees/onboarding/step2">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
              </Link>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Step 3: Statutory Information</h1>
            {stepError && (
              <div className="bg-red-50 border border-red-200 rounded p-3 text-red-700 text-sm mb-4">
                {stepError}
              </div>
            )}
            <p className="text-gray-600 dark:text-gray-400">Enter statutory and bank account details</p>
          </div>

          {/* Progress Bar */}
          <Card className="mb-6 border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-900 dark:text-gray-100 font-medium">Step 3 Progress</span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {/* Statutory Details */}
            <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Statutory Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="uan" className="text-gray-900 dark:text-gray-100">
                      UAN (Universal Account Number)
                    </Label>
                    <Input
                      id="uan"
                      value={formData.uan}
                      onChange={(e) => handleInputChange('uan', formatUAN(e.target.value))}
                      placeholder="Enter 12-digit UAN"
                      maxLength={12}
                    />
                    <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1">
                      <Info className="w-3 h-3" />
                      UAN is required for PF contributions
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="esi_number" className="text-gray-900 dark:text-gray-100">ESI Number</Label>
                    <Input
                      id="esi_number"
                      value={formData.esi_number}
                      onChange={(e) => handleInputChange('esi_number', formatESI(e.target.value))}
                      placeholder="Enter 15-digit ESI Number"
                      maxLength={15}
                      className={errors.esi_number ? 'border-red-500 dark:border-red-400' : ''}
                    />
                    {errors.esi_number && (
                      <p className="text-sm text-red-500 dark:text-red-400">{errors.esi_number}</p>
                    )}
                    <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1">
                      <Info className="w-3 h-3" />
                      ESI is required if salary is below ₹21,000. Must be exactly 15 digits.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="aadhar_masked" className="text-gray-900 dark:text-gray-100">Aadhar Number (Masked Display)</Label>
                    <Input
                      id="aadhar_masked"
                      value={formData.aadhar_masked}
                      disabled
                      className="bg-gray-50 dark:bg-gray-800 font-mono"
                      placeholder="XXXX XXXX 1234"
                    />
                    <p className="text-xs text-gray-600 dark:text-gray-400">Aadhar number from Step 1 (masked for security)</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pan_number" className="text-gray-900 dark:text-gray-100">PAN Number</Label>
                    <Input
                      id="pan_number"
                      value={formData.pan_number}
                      onChange={(e) => handleInputChange('pan_number', formatPAN(e.target.value))}
                      placeholder="ABCDE1234F"
                      maxLength={10}
                      className="uppercase"
                    />
                    <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1">
                      <Info className="w-3 h-3" />
                      Format: 5 letters + 4 digits + 1 letter
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bank Account Details */}
            <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Bank Account Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="account_number" className="text-gray-900 dark:text-gray-100">
                      Account Number <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <Input
                      id="account_number"
                      value={formData.bank_account.account_number}
                      onChange={(e) => handleInputChange('bank_account.account_number', e.target.value.replace(/\D/g, ''))}
                      className={errors['bank_account.account_number'] ? 'border-red-500 dark:border-red-400' : ''}
                      placeholder="Enter account number"
                    />
                    {errors['bank_account.account_number'] && (
                      <p className="text-sm text-red-500 dark:text-red-400">{errors['bank_account.account_number']}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ifsc_code" className="text-gray-900 dark:text-gray-100">
                      IFSC Code <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <Input
                      id="ifsc_code"
                      value={formData.bank_account.ifsc_code}
                      onChange={(e) => handleInputChange('bank_account.ifsc_code', formatIFSC(e.target.value))}
                      className={`uppercase ${errors['bank_account.ifsc_code'] ? 'border-red-500 dark:border-red-400' : ''}`}
                      placeholder="ABCD0123456"
                      maxLength={11}
                    />
                    {errors['bank_account.ifsc_code'] && (
                      <p className="text-sm text-red-500 dark:text-red-400">{errors['bank_account.ifsc_code']}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bank_name" className="text-gray-900 dark:text-gray-100">
                      Bank Name <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <Input
                      id="bank_name"
                      value={formData.bank_account.bank_name}
                      onChange={(e) => handleInputChange('bank_account.bank_name', e.target.value)}
                      className={errors['bank_account.bank_name'] ? 'border-red-500 dark:border-red-400' : ''}
                      placeholder="Enter bank name"
                    />
                    {errors['bank_account.bank_name'] && (
                      <p className="text-sm text-red-500 dark:text-red-400">{errors['bank_account.bank_name']}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="branch_name" className="text-gray-900 dark:text-gray-100">Branch Name</Label>
                    <Input
                      id="branch_name"
                      value={formData.bank_account.branch_name}
                      onChange={(e) => handleInputChange('bank_account.branch_name', e.target.value)}
                      placeholder="Enter branch name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="account_type" className="text-gray-900 dark:text-gray-100">
                      Account Type <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <Select
                      value={formData.bank_account.account_type}
                      onValueChange={(value) => handleInputChange('bank_account.account_type', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Savings">Savings</SelectItem>
                        <SelectItem value="Current">Current</SelectItem>
                        <SelectItem value="Salary">Salary</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Previous Employment Details */}
            <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-gray-100">Tax Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="has_previous_employment"
                    checked={formData.previous_employment.has_previous_employment}
                    onCheckedChange={(checked) => handleInputChange('previous_employment.has_previous_employment', checked)}
                  />
                  <Label htmlFor="has_previous_employment" className="cursor-pointer">
                    Has Previous Employment
                  </Label>
                </div>

                {formData.previous_employment.has_previous_employment && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-6 border-l-2 border-gray-200 dark:border-gray-700">
                    <div className="space-y-2">
                      <Label htmlFor="employer_name" className="text-gray-900 dark:text-gray-100">Previous Employer Name</Label>
                      <Input
                        id="employer_name"
                        value={formData.previous_employment.employer_name}
                        onChange={(e) => handleInputChange('previous_employment.employer_name', e.target.value)}
                        placeholder="Enter employer name"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <DatePicker
                        label="From Date"
                        value={formData.previous_employment.from_date}
                        onChange={(value) => handleInputChange('previous_employment.from_date', value)}
                        placeholder="From"
                        className="w-full"
                      />
                      <DatePicker
                        label="To Date"
                        value={formData.previous_employment.to_date}
                        onChange={(value) => handleInputChange('previous_employment.to_date', value)}
                        placeholder="To"
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-900 dark:text-gray-100">Form 16 Available?</Label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="form_16"
                            checked={formData.previous_employment.form_16_available === true}
                            onChange={() => {
                              handleInputChange('previous_employment.form_16_available', true)
                              // Reset file when switching to No
                              if (formData.previous_employment.form_16_available === false) {
                                handleRemoveForm16()
                              }
                            }}
                            className="w-4 h-4"
                          />
                          <span className="text-sm">Yes</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="form_16"
                            checked={formData.previous_employment.form_16_available === false}
                            onChange={() => {
                              handleInputChange('previous_employment.form_16_available', false)
                              // Remove file when switching to No
                              handleRemoveForm16()
                            }}
                            className="w-4 h-4"
                          />
                          <span className="text-sm">No</span>
                        </label>
                      </div>
                    </div>

                    {/* Form 16 Upload Section */}
                    {formData.previous_employment.form_16_available && (
                      <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-800 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md">
                        <Label className="text-gray-900 dark:text-gray-100 font-medium">Upload Form 16</Label>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Upload Form 16 document (PDF, JPG, or PNG, max 5MB)</p>
                        
                        {!formData.previous_employment.form_16_file ? (
                          <div className="space-y-2">
                            <label
                              htmlFor="form16_file"
                              className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed border-[#D1D5DB] rounded-md cursor-pointer hover:border-[#2563EB] transition-colors"
                            >
                              <Upload className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                              <span className="text-sm text-gray-600 dark:text-gray-400">Choose File</span>
                            </label>
                            <input
                              id="form16_file"
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png"
                              onChange={handleForm16FileSelect}
                              className="hidden"
                            />
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md">
                              <div className="flex items-center gap-3 flex-1">
                                <FileText className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                                    {formData.previous_employment.form_16_fileName}
                                  </p>
                                  <p className="text-xs text-gray-600 dark:text-gray-400">
                                    {(formData.previous_employment.form_16_file?.size || 0) / 1024} KB
                                  </p>
                                </div>
                                {formData.previous_employment.form_16_uploadStatus === 'uploaded' && (
                                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                                )}
                                {formData.previous_employment.form_16_uploadStatus === 'error' && (
                                  <X className="w-5 h-5 text-red-600" />
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                {formData.previous_employment.form_16_uploadStatus !== 'uploaded' && (
                                  <Button
                                    type="button"
                                    size="sm"
                                    onClick={handleForm16Upload}
                                    disabled={uploadingForm16 || formData.previous_employment.form_16_uploadStatus === 'uploading'}
                                    className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white"
                                  >
                                    {uploadingForm16 || formData.previous_employment.form_16_uploadStatus === 'uploading' ? (
                                      <>Uploading...</>
                                    ) : (
                                      <>
                                        <Upload className="w-4 h-4 mr-1" />
                                        Upload
                                      </>
                                    )}
                                  </Button>
                                )}
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  onClick={handleRemoveForm16}
                                  disabled={uploadingForm16}
                                >
                                  Remove
                                </Button>
                              </div>
                            </div>
                            {formData.previous_employment.form_16_uploadStatus === 'uploaded' && (
                              <p className="text-xs text-green-600 flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" />
                                Form 16 uploaded successfully
                              </p>
                            )}
                            {formData.previous_employment.form_16_uploadStatus === 'error' && (
                              <p className="text-xs text-red-600">
                                Upload failed. Please try again.
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Declaration */}
                <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Label className="text-gray-900 dark:text-gray-100">Declaration</Label>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Checkbox
                        id="information_true"
                        checked={formData.declaration.information_true}
                        onCheckedChange={(checked) => handleInputChange('declaration.information_true', checked)}
                        className="mt-1"
                      />
                      <Label htmlFor="information_true" className="cursor-pointer text-sm">
                        I declare that the information provided is true and correct
                      </Label>
                    </div>
                    <div className="flex items-start gap-2">
                      <Checkbox
                        id="terms_accepted"
                        checked={formData.declaration.terms_accepted}
                        onCheckedChange={(checked) => handleInputChange('declaration.terms_accepted', checked)}
                        className="mt-1"
                      />
                      <Label htmlFor="terms_accepted" className="cursor-pointer text-sm">
                        I agree to the terms and conditions
                      </Label>
                    </div>
                    {errors.declaration && (
                      <p className="text-sm text-red-500 dark:text-red-400">{errors.declaration}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between gap-4 mt-6">
            <Button
              variant="outline"
              onClick={() => router.push('/employees/onboarding/step2')}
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
                onClick={handleNext}
                className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white flex items-center gap-2"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

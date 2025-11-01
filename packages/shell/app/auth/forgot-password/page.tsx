'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Check,
  Link} from 'lucide-react'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStep(2)
      setSuccess('Password reset link sent successfully!')
    } catch (err) {
      setError('Failed to send reset link. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Reset link sent again!')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPassword.trim()) {
      setError('Please enter a new password')
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess('Password reset successfully!')
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } catch (err) {
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    strength = Object.values(checks).filter(Boolean).length
    return { strength, checks }
  }

  const { strength, checks } = getPasswordStrength(newPassword)

  
  const validateForm = () => {
    const errors = {};
    
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(errors);
    return Object.keys(errors).length === 0;
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔑 PASSWORD RESET</h1>
            <p className="text-blue-100 text-lg">SECURE PASSWORD RECOVERY</p>
          </div>

          <div className="p-8">
            {/* Step 1: Enter Email */}
            {step === 1 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleSendResetLink} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-gray-600 dark:text-gray-300">Enter your email address to receive reset instructions:</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Check,
  Link} from 'lucide-react'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStep(2)
      setSuccess('Password reset link sent successfully!')
    } catch (err) {
      setError('Failed to send reset link. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Reset link sent again!')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPassword.trim()) {
      setError('Please enter a new password')
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess('Password reset successfully!')
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } catch (err) {
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    strength = Object.values(checks).filter(Boolean).length
    return { strength, checks }
  }

  const { strength, checks } = getPasswordStrength(newPassword)

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔑 PASSWORD RESET</h1>
            <p className="text-blue-100 text-lg">SECURE PASSWORD RECOVERY</p>
          </div>

          <div className="p-8">
            {/* Step 1: Enter Email */}
            {step === 1 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleSendResetLink} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-gray-600 dark:text-gray-300">Enter your email address to receive reset instructions:</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Step 2: Check Email */}
            {step === 2 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">📧 We've sent a password reset link to your email address</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Please check your inbox and click the link to reset your password</p>
                    </div>

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={handleResendEmail}
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {isLoading ? 'Sending...' : 'RESEND EMAIL'}
                    </Button>

                    <Button
                      onClick={() => setStep(3)}
                      variant="outline"
                      className="w-full border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      I've checked my email, continue
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handleResetPassword} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        New Password:
                      </Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Confirm Password:
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    {/* Password Requirements */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Password Requirements:</h4>
                      <div className="space-y-2 text-sm">
                        <div className={`flex items-center ${checks.length ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.length ? 'text-green-500' : 'text-gray-400'}`} />
                          At least 8 characters
                        </div>
                        <div className={`flex items-center ${checks.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.uppercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains uppercase letter
                        </div>
                        <div className={`flex items-center ${checks.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.lowercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains lowercase letter
                        </div>
                        <div className={`flex items-center ${checks.number ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.number ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains number
                        </div>
                        <div className={`flex items-center ${checks.special ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.special ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains special character
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Check,
  Link} from 'lucide-react'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStep(2)
      setSuccess('Password reset link sent successfully!')
    } catch (err) {
      setError('Failed to send reset link. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Reset link sent again!')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPassword.trim()) {
      setError('Please enter a new password')
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess('Password reset successfully!')
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } catch (err) {
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    strength = Object.values(checks).filter(Boolean).length
    return { strength, checks }
  }

  const { strength, checks } = getPasswordStrength(newPassword)

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔑 PASSWORD RESET</h1>
            <p className="text-blue-100 text-lg">SECURE PASSWORD RECOVERY</p>
          </div>

          <div className="p-8">
            {/* Step 1: Enter Email */}
            {step === 1 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleSendResetLink} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-gray-600 dark:text-gray-300">Enter your email address to receive reset instructions:</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Check,
  Link} from 'lucide-react'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStep(2)
      setSuccess('Password reset link sent successfully!')
    } catch (err) {
      setError('Failed to send reset link. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Reset link sent again!')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPassword.trim()) {
      setError('Please enter a new password')
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess('Password reset successfully!')
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } catch (err) {
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    strength = Object.values(checks).filter(Boolean).length
    return { strength, checks }
  }

  const { strength, checks } = getPasswordStrength(newPassword)

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔑 PASSWORD RESET</h1>
            <p className="text-blue-100 text-lg">SECURE PASSWORD RECOVERY</p>
          </div>

          <div className="p-8">
            {/* Step 1: Enter Email */}
            {step === 1 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleSendResetLink} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-gray-600 dark:text-gray-300">Enter your email address to receive reset instructions:</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Step 2: Check Email */}
            {step === 2 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">📧 We've sent a password reset link to your email address</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Please check your inbox and click the link to reset your password</p>
                    </div>

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={handleResendEmail}
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {isLoading ? 'Sending...' : 'RESEND EMAIL'}
                    </Button>

                    <Button
                      onClick={() => setStep(3)}
                      variant="outline"
                      className="w-full border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      I've checked my email, continue
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handleResetPassword} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        New Password:
                      </Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Confirm Password:
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    {/* Password Requirements */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Password Requirements:</h4>
                      <div className="space-y-2 text-sm">
                        <div className={`flex items-center ${checks.length ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.length ? 'text-green-500' : 'text-gray-400'}`} />
                          At least 8 characters
                        </div>
                        <div className={`flex items-center ${checks.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.uppercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains uppercase letter
                        </div>
                        <div className={`flex items-center ${checks.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.lowercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains lowercase letter
                        </div>
                        <div className={`flex items-center ${checks.number ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.number ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains number
                        </div>
                        <div className={`flex items-center ${checks.special ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.special ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains special character
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                      disabled={isLoading || strength < 3} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </form>
                </div>
              </div>
            )}

            {/* Step 2: Check Email */}
            {step === 2 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">📧 We've sent a password reset link to your email address</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Please check your inbox and click the link to reset your password</p>
                    </div>

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={handleResendEmail}
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {isLoading ? 'Sending...' : 'RESEND EMAIL'}
                    </Button>

                    <Button
                      onClick={() => setStep(3)}
                      variant="outline"
                      className="w-full border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      I've checked my email, continue
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handleResetPassword} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        New Password:
                      </Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Confirm Password:
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    {/* Password Requirements */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Password Requirements:</h4>
                      <div className="space-y-2 text-sm">
                        <div className={`flex items-center ${checks.length ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.length ? 'text-green-500' : 'text-gray-400'}`} />
                          At least 8 characters
                        </div>
                        <div className={`flex items-center ${checks.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.uppercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains uppercase letter
                        </div>
                        <div className={`flex items-center ${checks.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.lowercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains lowercase letter
                        </div>
                        <div className={`flex items-center ${checks.number ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.number ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains number
                        </div>
                        <div className={`flex items-center ${checks.special ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.special ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains special character
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Check,
  Link} from 'lucide-react'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStep(2)
      setSuccess('Password reset link sent successfully!')
    } catch (err) {
      setError('Failed to send reset link. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Reset link sent again!')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPassword.trim()) {
      setError('Please enter a new password')
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess('Password reset successfully!')
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } catch (err) {
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    strength = Object.values(checks).filter(Boolean).length
    return { strength, checks }
  }

  const { strength, checks } = getPasswordStrength(newPassword)

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔑 PASSWORD RESET</h1>
            <p className="text-blue-100 text-lg">SECURE PASSWORD RECOVERY</p>
          </div>

          <div className="p-8">
            {/* Step 1: Enter Email */}
            {step === 1 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleSendResetLink} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-gray-600 dark:text-gray-300">Enter your email address to receive reset instructions:</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      type="submit"
                      className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Step 2: Check Email */}
            {step === 2 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">📧 We've sent a password reset link to your email address</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Please check your inbox and click the link to reset your password</p>
                    </div>

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={handleResendEmail}
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {isLoading ? 'Sending...' : 'RESEND EMAIL'}
                    </Button>

                    <Button
                      onClick={() => setStep(3)}
                      variant="outline"
                      className="w-full border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      I've checked my email, continue
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handleResetPassword} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        New Password:
                      </Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Confirm Password:
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    {/* Password Requirements */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Password Requirements:</h4>
                      <div className="space-y-2 text-sm">
                        <div className={`flex items-center ${checks.length ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.length ? 'text-green-500' : 'text-gray-400'}`} />
                          At least 8 characters
                        </div>
                        <div className={`flex items-center ${checks.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.uppercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains uppercase letter
                        </div>
                        <div className={`flex items-center ${checks.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.lowercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains lowercase letter
                        </div>
                        <div className={`flex items-center ${checks.number ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.number ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains number
                        </div>
                        <div className={`flex items-center ${checks.special ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.special ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains special character
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                      disabled={isLoading || strength < 3} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </form>
                </div>
              </div>
            )}

            {/* Step 2: Check Email */}
            {step === 2 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">📧 We've sent a password reset link to your email address</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Please check your inbox and click the link to reset your password</p>
                    </div>

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={handleResendEmail}
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {isLoading ? 'Sending...' : 'RESEND EMAIL'}
                    </Button>

                    <Button
                      onClick={() => setStep(3)}
                      variant="outline"
                      className="w-full border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      I've checked my email, continue
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handleResetPassword} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        New Password:
                      </Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Confirm Password:
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    {/* Password Requirements */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Password Requirements:</h4>
                      <div className="space-y-2 text-sm">
                        <div className={`flex items-center ${checks.length ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.length ? 'text-green-500' : 'text-gray-400'}`} />
                          At least 8 characters
                        </div>
                        <div className={`flex items-center ${checks.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.uppercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains uppercase letter
                        </div>
                        <div className={`flex items-center ${checks.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.lowercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains lowercase letter
                        </div>
                        <div className={`flex items-center ${checks.number ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.number ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains number
                        </div>
                        <div className={`flex items-center ${checks.special ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.special ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains special character
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Check,
  Link} from 'lucide-react'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStep(2)
      setSuccess('Password reset link sent successfully!')
    } catch (err) {
      setError('Failed to send reset link. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Reset link sent again!')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPassword.trim()) {
      setError('Please enter a new password')
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess('Password reset successfully!')
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } catch (err) {
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    strength = Object.values(checks).filter(Boolean).length
    return { strength, checks }
  }

  const { strength, checks } = getPasswordStrength(newPassword)

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔑 PASSWORD RESET</h1>
            <p className="text-blue-100 text-lg">SECURE PASSWORD RECOVERY</p>
          </div>

          <div className="p-8">
            {/* Step 1: Enter Email */}
            {step === 1 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleSendResetLink} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-gray-600 dark:text-gray-300">Enter your email address to receive reset instructions:</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Check,
  Link} from 'lucide-react'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStep(2)
      setSuccess('Password reset link sent successfully!')
    } catch (err) {
      setError('Failed to send reset link. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Reset link sent again!')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPassword.trim()) {
      setError('Please enter a new password')
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess('Password reset successfully!')
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } catch (err) {
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    strength = Object.values(checks).filter(Boolean).length
    return { strength, checks }
  }

  const { strength, checks } = getPasswordStrength(newPassword)

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔑 PASSWORD RESET</h1>
            <p className="text-blue-100 text-lg">SECURE PASSWORD RECOVERY</p>
          </div>

          <div className="p-8">
            {/* Step 1: Enter Email */}
            {step === 1 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleSendResetLink} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-gray-600 dark:text-gray-300">Enter your email address to receive reset instructions:</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Check,
  Link} from 'lucide-react'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStep(2)
      setSuccess('Password reset link sent successfully!')
    } catch (err) {
      setError('Failed to send reset link. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Reset link sent again!')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPassword.trim()) {
      setError('Please enter a new password')
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess('Password reset successfully!')
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } catch (err) {
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    strength = Object.values(checks).filter(Boolean).length
    return { strength, checks }
  }

  const { strength, checks } = getPasswordStrength(newPassword)

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔑 PASSWORD RESET</h1>
            <p className="text-blue-100 text-lg">SECURE PASSWORD RECOVERY</p>
          </div>

          <div className="p-8">
            {/* Step 1: Enter Email */}
            {step === 1 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleSendResetLink} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-gray-600 dark:text-gray-300">Enter your email address to receive reset instructions:</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Step 2: Check Email */}
            {step === 2 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">📧 We've sent a password reset link to your email address</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Please check your inbox and click the link to reset your password</p>
                    </div>

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={handleResendEmail}
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {isLoading ? 'Sending...' : 'RESEND EMAIL'}
                    </Button>

                    <Button
                      onClick={() => setStep(3)}
                      variant="outline"
                      className="w-full border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      I've checked my email, continue
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handleResetPassword} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        New Password:
                      </Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Confirm Password:
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    {/* Password Requirements */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Password Requirements:</h4>
                      <div className="space-y-2 text-sm">
                        <div className={`flex items-center ${checks.length ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.length ? 'text-green-500' : 'text-gray-400'}`} />
                          At least 8 characters
                        </div>
                        <div className={`flex items-center ${checks.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.uppercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains uppercase letter
                        </div>
                        <div className={`flex items-center ${checks.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.lowercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains lowercase letter
                        </div>
                        <div className={`flex items-center ${checks.number ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.number ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains number
                        </div>
                        <div className={`flex items-center ${checks.special ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.special ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains special character
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      type="submit"
                      className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                      disabled={isLoading || strength < 3}
                    >
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </form>
                </div>
              </div>
            )}

            {/* Step 2: Check Email */}
            {step === 2 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">📧 We've sent a password reset link to your email address</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Please check your inbox and click the link to reset your password</p>
                    </div>

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={handleResendEmail}
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {isLoading ? 'Sending...' : 'RESEND EMAIL'}
                    </Button>

                    <Button
                      onClick={() => setStep(3)}
                      variant="outline"
                      className="w-full border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      I've checked my email, continue
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handleResetPassword} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        New Password:
                      </Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Confirm Password:
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    {/* Password Requirements */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Password Requirements:</h4>
                      <div className="space-y-2 text-sm">
                        <div className={`flex items-center ${checks.length ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.length ? 'text-green-500' : 'text-gray-400'}`} />
                          At least 8 characters
                        </div>
                        <div className={`flex items-center ${checks.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.uppercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains uppercase letter
                        </div>
                        <div className={`flex items-center ${checks.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.lowercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains lowercase letter
                        </div>
                        <div className={`flex items-center ${checks.number ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.number ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains number
                        </div>
                        <div className={`flex items-center ${checks.special ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.special ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains special character
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Check,
  Link} from 'lucide-react'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStep(2)
      setSuccess('Password reset link sent successfully!')
    } catch (err) {
      setError('Failed to send reset link. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Reset link sent again!')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPassword.trim()) {
      setError('Please enter a new password')
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess('Password reset successfully!')
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } catch (err) {
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    strength = Object.values(checks).filter(Boolean).length
    return { strength, checks }
  }

  const { strength, checks } = getPasswordStrength(newPassword)

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔑 PASSWORD RESET</h1>
            <p className="text-blue-100 text-lg">SECURE PASSWORD RECOVERY</p>
          </div>

          <div className="p-8">
            {/* Step 1: Enter Email */}
            {step === 1 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleSendResetLink} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-gray-600 dark:text-gray-300">Enter your email address to receive reset instructions:</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        'SEND RESET LINK'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Step 2: Check Email */}
            {step === 2 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">📧 We've sent a password reset link to your email address</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Please check your inbox and click the link to reset your password</p>
                    </div>

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={handleResendEmail}
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {isLoading ? 'Sending...' : 'RESEND EMAIL'}
                    </Button>

                    <Button
                      onClick={() => setStep(3)}
                      variant="outline"
                      className="w-full border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      I've checked my email, continue
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handleResetPassword} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        New Password:
                      </Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Confirm Password:
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    {/* Password Requirements */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Password Requirements:</h4>
                      <div className="space-y-2 text-sm">
                        <div className={`flex items-center ${checks.length ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.length ? 'text-green-500' : 'text-gray-400'}`} />
                          At least 8 characters
                        </div>
                        <div className={`flex items-center ${checks.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.uppercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains uppercase letter
                        </div>
                        <div className={`flex items-center ${checks.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.lowercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains lowercase letter
                        </div>
                        <div className={`flex items-center ${checks.number ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.number ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains number
                        </div>
                        <div className={`flex items-center ${checks.special ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.special ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains special character
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                      disabled={isLoading || strength < 3} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </form>
                </div>
              </div>
            )}

            {/* Step 2: Check Email */}
            {step === 2 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">📧 We've sent a password reset link to your email address</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Please check your inbox and click the link to reset your password</p>
                    </div>

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={handleResendEmail}
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {isLoading ? 'Sending...' : 'RESEND EMAIL'}
                    </Button>

                    <Button
                      onClick={() => setStep(3)}
                      variant="outline"
                      className="w-full border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      I've checked my email, continue
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <div className="max-w-md mx-auto">
                <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                  <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handleResetPassword} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        New Password:
                      </Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Confirm Password:
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      />
                    </div>

                    {/* Password Requirements */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Password Requirements:</h4>
                      <div className="space-y-2 text-sm">
                        <div className={`flex items-center ${checks.length ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.length ? 'text-green-500' : 'text-gray-400'}`} />
                          At least 8 characters
                        </div>
                        <div className={`flex items-center ${checks.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.uppercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains uppercase letter
                        </div>
                        <div className={`flex items-center ${checks.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.lowercase ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains lowercase letter
                        </div>
                        <div className={`flex items-center ${checks.number ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.number ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains number
                        </div>
                        <div className={`flex items-center ${checks.special ? 'text-green-600' : 'text-gray-500'}`}>
                          <CheckCircle className={`h-4 w-4 mr-2 ${checks.special ? 'text-green-500' : 'text-gray-400'}`} />
                          Contains special character
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}

                    {success && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <p className="text-sm text-green-700">{success}</p>
                        </div>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                      disabled={isLoading || strength < 3} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        'RESET PASSWORD'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

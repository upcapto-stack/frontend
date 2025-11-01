'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Key,
  Shield,
  Check} from 'lucide-react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === 'email') setEmail(value)
    if (name === 'newPassword') setNewPassword(value)
    if (name === 'confirmPassword') setConfirmPassword(value)
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateEmail = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePassword = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!newPassword) {
      newErrors.newPassword = 'Password is required'
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required'
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setStep(2)
    } catch (error) {
      console.error('Forgot password error:', error)
      setError('Failed to send reset email. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validatePassword()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      router.push('/auth/login')
    } catch (error) {
      console.error('Password reset error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordRequirements = () => {
    return [
      { text: 'At least 8 characters', met: newPassword.length >= 8 },
      { text: 'Contains uppercase letter', met: /[A-Z]/.test(newPassword) },
      { text: 'Contains lowercase letter', met: /[a-z]/.test(newPassword) },
      { text: 'Contains number', met: /\d/.test(newPassword) },
      { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword) }
    ]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Key className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔑 PASSWORD RESET FLOW</h1>
          </div>

          <div className="p-8">
            {step === 1 && (
              /* Step 1: Enter Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleEmailSubmit} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-slate-700 dark:text-slate-300">
                        Enter your email address to receive reset instructions:
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={handleInputChange}
                          className="pl-10 h-12 text-base"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Key,
  Shield,
  Check} from 'lucide-react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === 'email') setEmail(value)
    if (name === 'newPassword') setNewPassword(value)
    if (name === 'confirmPassword') setConfirmPassword(value)
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateEmail = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePassword = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!newPassword) {
      newErrors.newPassword = 'Password is required'
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required'
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setStep(2)
    } catch (error) {
      console.error('Forgot password error:', error)
      setError('Failed to send reset email. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validatePassword()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      router.push('/auth/login')
    } catch (error) {
      console.error('Password reset error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordRequirements = () => {
    return [
      { text: 'At least 8 characters', met: newPassword.length >= 8 },
      { text: 'Contains uppercase letter', met: /[A-Z]/.test(newPassword) },
      { text: 'Contains lowercase letter', met: /[a-z]/.test(newPassword) },
      { text: 'Contains number', met: /\d/.test(newPassword) },
      { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword) }
    ]
  }

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Key className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔑 PASSWORD RESET FLOW</h1>
          </div>

          <div className="p-8">
            {step === 1 && (
              /* Step 1: Enter Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleEmailSubmit} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-slate-700 dark:text-slate-300">
                        Enter your email address to receive reset instructions:
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={handleInputChange}
                          className="pl-10 h-12 text-base"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold"
                      variant="gradient"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {step === 2 && (
              /* Step 2: Check Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                      <Mail className="w-8 h-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-slate-700 dark:text-slate-300 mb-2">
                        📧 We've sent a password reset link to your email address
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        Please check your inbox and click the link to reset your password
                      </p>
                    </div>
                    
                    <Button
                      variant="outline"
                      className="w-full h-12 text-base font-semibold"
                      onClick={() => setStep(1)}
                    >
                      [RESEND EMAIL]
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              /* Step 3: New Password */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        New Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="newPassword"
                          name="newPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter new password"
                          value={newPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.newPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.newPassword}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Confirm Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm new password"
                          value={confirmPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Password Requirements */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Password Requirements:</p>
                      {getPasswordRequirements().map((req, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className={`h-4 w-4 ${req.met ? 'text-green-500' : 'text-slate-400'}`} />
                          <span className={`text-sm ${req.met ? 'text-green-600' : 'text-slate-500'}`}>
                            ✅ {req.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Key,
  Shield,
  Check} from 'lucide-react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === 'email') setEmail(value)
    if (name === 'newPassword') setNewPassword(value)
    if (name === 'confirmPassword') setConfirmPassword(value)
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateEmail = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePassword = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!newPassword) {
      newErrors.newPassword = 'Password is required'
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required'
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setStep(2)
    } catch (error) {
      console.error('Forgot password error:', error)
      setError('Failed to send reset email. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validatePassword()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      router.push('/auth/login')
    } catch (error) {
      console.error('Password reset error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordRequirements = () => {
    return [
      { text: 'At least 8 characters', met: newPassword.length >= 8 },
      { text: 'Contains uppercase letter', met: /[A-Z]/.test(newPassword) },
      { text: 'Contains lowercase letter', met: /[a-z]/.test(newPassword) },
      { text: 'Contains number', met: /\d/.test(newPassword) },
      { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword) }
    ]
  }

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Key className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔑 PASSWORD RESET FLOW</h1>
          </div>

          <div className="p-8">
            {step === 1 && (
              /* Step 1: Enter Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleEmailSubmit} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-slate-700 dark:text-slate-300">
                        Enter your email address to receive reset instructions:
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={handleInputChange}
                          className="pl-10 h-12 text-base"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Key,
  Shield,
  Check} from 'lucide-react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === 'email') setEmail(value)
    if (name === 'newPassword') setNewPassword(value)
    if (name === 'confirmPassword') setConfirmPassword(value)
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateEmail = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePassword = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!newPassword) {
      newErrors.newPassword = 'Password is required'
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required'
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setStep(2)
    } catch (error) {
      console.error('Forgot password error:', error)
      setError('Failed to send reset email. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validatePassword()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      router.push('/auth/login')
    } catch (error) {
      console.error('Password reset error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordRequirements = () => {
    return [
      { text: 'At least 8 characters', met: newPassword.length >= 8 },
      { text: 'Contains uppercase letter', met: /[A-Z]/.test(newPassword) },
      { text: 'Contains lowercase letter', met: /[a-z]/.test(newPassword) },
      { text: 'Contains number', met: /\d/.test(newPassword) },
      { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword) }
    ]
  }

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Key className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔑 PASSWORD RESET FLOW</h1>
          </div>

          <div className="p-8">
            {step === 1 && (
              /* Step 1: Enter Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleEmailSubmit} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-slate-700 dark:text-slate-300">
                        Enter your email address to receive reset instructions:
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={handleInputChange}
                          className="pl-10 h-12 text-base"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold"
                      variant="gradient"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {step === 2 && (
              /* Step 2: Check Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                      <Mail className="w-8 h-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-slate-700 dark:text-slate-300 mb-2">
                        📧 We've sent a password reset link to your email address
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        Please check your inbox and click the link to reset your password
                      </p>
                    </div>
                    
                    <Button
                      variant="outline"
                      className="w-full h-12 text-base font-semibold"
                      onClick={() => setStep(1)}
                    >
                      [RESEND EMAIL]
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              /* Step 3: New Password */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        New Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="newPassword"
                          name="newPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter new password"
                          value={newPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.newPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.newPassword}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Confirm Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm new password"
                          value={confirmPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Password Requirements */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Password Requirements:</p>
                      {getPasswordRequirements().map((req, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className={`h-4 w-4 ${req.met ? 'text-green-500' : 'text-slate-400'}`} />
                          <span className={`text-sm ${req.met ? 'text-green-600' : 'text-slate-500'}`}>
                            ✅ {req.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold"
                      variant="gradient"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Link
                href="/auth/login"
                className="text-sm text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 flex items-center justify-center mx-auto"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to login
              </Link>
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

            {step === 2 && (
              /* Step 2: Check Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                      <Mail className="w-8 h-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-slate-700 dark:text-slate-300 mb-2">
                        📧 We've sent a password reset link to your email address
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        Please check your inbox and click the link to reset your password
                      </p>
                    </div>
                    
                    <Button
                      variant="outline"
                      className="w-full h-12 text-base font-semibold"
                      onClick={() => setStep(1)}
                    >
                      [RESEND EMAIL]
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              /* Step 3: New Password */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        New Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="newPassword"
                          name="newPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter new password"
                          value={newPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.newPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.newPassword}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Confirm Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm new password"
                          value={confirmPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Password Requirements */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Password Requirements:</p>
                      {getPasswordRequirements().map((req, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className={`h-4 w-4 ${req.met ? 'text-green-500' : 'text-slate-400'}`} />
                          <span className={`text-sm ${req.met ? 'text-green-600' : 'text-slate-500'}`}>
                            ✅ {req.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Key,
  Shield,
  Check} from 'lucide-react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === 'email') setEmail(value)
    if (name === 'newPassword') setNewPassword(value)
    if (name === 'confirmPassword') setConfirmPassword(value)
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateEmail = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePassword = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!newPassword) {
      newErrors.newPassword = 'Password is required'
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required'
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setStep(2)
    } catch (error) {
      console.error('Forgot password error:', error)
      setError('Failed to send reset email. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validatePassword()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      router.push('/auth/login')
    } catch (error) {
      console.error('Password reset error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordRequirements = () => {
    return [
      { text: 'At least 8 characters', met: newPassword.length >= 8 },
      { text: 'Contains uppercase letter', met: /[A-Z]/.test(newPassword) },
      { text: 'Contains lowercase letter', met: /[a-z]/.test(newPassword) },
      { text: 'Contains number', met: /\d/.test(newPassword) },
      { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword) }
    ]
  }

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Key className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔑 PASSWORD RESET FLOW</h1>
          </div>

          <div className="p-8">
            {step === 1 && (
              /* Step 1: Enter Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleEmailSubmit} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-slate-700 dark:text-slate-300">
                        Enter your email address to receive reset instructions:
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={handleInputChange}
                          className="pl-10 h-12 text-base"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      className="w-full h-12 text-base font-semibold"
                      variant="gradient"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {step === 2 && (
              /* Step 2: Check Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                      <Mail className="w-8 h-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-slate-700 dark:text-slate-300 mb-2">
                        📧 We've sent a password reset link to your email address
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        Please check your inbox and click the link to reset your password
                      </p>
                    </div>
                    
                    <Button
                      variant="outline"
                      className="w-full h-12 text-base font-semibold"
                      onClick={() => setStep(1)}
                    >
                      [RESEND EMAIL]
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              /* Step 3: New Password */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        New Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="newPassword"
                          name="newPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter new password"
                          value={newPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.newPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.newPassword}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Confirm Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm new password"
                          value={confirmPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Password Requirements */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Password Requirements:</p>
                      {getPasswordRequirements().map((req, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className={`h-4 w-4 ${req.met ? 'text-green-500' : 'text-slate-400'}`} />
                          <span className={`text-sm ${req.met ? 'text-green-600' : 'text-slate-500'}`}>
                            ✅ {req.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold"
                      variant="gradient"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Link
                href="/auth/login"
                className="text-sm text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 flex items-center justify-center mx-auto"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to login
              </Link>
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
              <Link
                href="/auth/login"
                className="text-sm text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 flex items-center justify-center mx-auto"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to login
              </Link>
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
              <Link
                href="/auth/login"
                className="text-sm text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 flex items-center justify-center mx-auto"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to login
              </Link>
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

            {step === 2 && (
              /* Step 2: Check Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                      <Mail className="w-8 h-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-slate-700 dark:text-slate-300 mb-2">
                        📧 We've sent a password reset link to your email address
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        Please check your inbox and click the link to reset your password
                      </p>
                    </div>
                    
                    <Button
                      variant="outline"
                      className="w-full h-12 text-base font-semibold"
                      onClick={() => setStep(1)}
                    >
                      [RESEND EMAIL]
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              /* Step 3: New Password */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        New Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="newPassword"
                          name="newPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter new password"
                          value={newPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.newPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.newPassword}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Confirm Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm new password"
                          value={confirmPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Password Requirements */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Password Requirements:</p>
                      {getPasswordRequirements().map((req, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className={`h-4 w-4 ${req.met ? 'text-green-500' : 'text-slate-400'}`} />
                          <span className={`text-sm ${req.met ? 'text-green-600' : 'text-slate-500'}`}>
                            ✅ {req.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Key,
  Shield,
  Check} from 'lucide-react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === 'email') setEmail(value)
    if (name === 'newPassword') setNewPassword(value)
    if (name === 'confirmPassword') setConfirmPassword(value)
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateEmail = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePassword = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!newPassword) {
      newErrors.newPassword = 'Password is required'
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required'
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setStep(2)
    } catch (error) {
      console.error('Forgot password error:', error)
      setError('Failed to send reset email. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validatePassword()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      router.push('/auth/login')
    } catch (error) {
      console.error('Password reset error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordRequirements = () => {
    return [
      { text: 'At least 8 characters', met: newPassword.length >= 8 },
      { text: 'Contains uppercase letter', met: /[A-Z]/.test(newPassword) },
      { text: 'Contains lowercase letter', met: /[a-z]/.test(newPassword) },
      { text: 'Contains number', met: /\d/.test(newPassword) },
      { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword) }
    ]
  }

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Key className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔑 PASSWORD RESET FLOW</h1>
          </div>

          <div className="p-8">
            {step === 1 && (
              /* Step 1: Enter Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleEmailSubmit} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-slate-700 dark:text-slate-300">
                        Enter your email address to receive reset instructions:
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={handleInputChange}
                          className="pl-10 h-12 text-base"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Key,
  Shield,
  Check} from 'lucide-react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === 'email') setEmail(value)
    if (name === 'newPassword') setNewPassword(value)
    if (name === 'confirmPassword') setConfirmPassword(value)
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateEmail = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePassword = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!newPassword) {
      newErrors.newPassword = 'Password is required'
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required'
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setStep(2)
    } catch (error) {
      console.error('Forgot password error:', error)
      setError('Failed to send reset email. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validatePassword()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      router.push('/auth/login')
    } catch (error) {
      console.error('Password reset error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordRequirements = () => {
    return [
      { text: 'At least 8 characters', met: newPassword.length >= 8 },
      { text: 'Contains uppercase letter', met: /[A-Z]/.test(newPassword) },
      { text: 'Contains lowercase letter', met: /[a-z]/.test(newPassword) },
      { text: 'Contains number', met: /\d/.test(newPassword) },
      { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword) }
    ]
  }

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Key className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔑 PASSWORD RESET FLOW</h1>
          </div>

          <div className="p-8">
            {step === 1 && (
              /* Step 1: Enter Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleEmailSubmit} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-slate-700 dark:text-slate-300">
                        Enter your email address to receive reset instructions:
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={handleInputChange}
                          className="pl-10 h-12 text-base"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Key,
  Shield,
  Check} from 'lucide-react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === 'email') setEmail(value)
    if (name === 'newPassword') setNewPassword(value)
    if (name === 'confirmPassword') setConfirmPassword(value)
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateEmail = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePassword = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!newPassword) {
      newErrors.newPassword = 'Password is required'
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required'
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setStep(2)
    } catch (error) {
      console.error('Forgot password error:', error)
      setError('Failed to send reset email. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validatePassword()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      router.push('/auth/login')
    } catch (error) {
      console.error('Password reset error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordRequirements = () => {
    return [
      { text: 'At least 8 characters', met: newPassword.length >= 8 },
      { text: 'Contains uppercase letter', met: /[A-Z]/.test(newPassword) },
      { text: 'Contains lowercase letter', met: /[a-z]/.test(newPassword) },
      { text: 'Contains number', met: /\d/.test(newPassword) },
      { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword) }
    ]
  }

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Key className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔑 PASSWORD RESET FLOW</h1>
          </div>

          <div className="p-8">
            {step === 1 && (
              /* Step 1: Enter Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleEmailSubmit} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-slate-700 dark:text-slate-300">
                        Enter your email address to receive reset instructions:
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={handleInputChange}
                          className="pl-10 h-12 text-base"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold"
                      variant="gradient"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {step === 2 && (
              /* Step 2: Check Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                      <Mail className="w-8 h-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-slate-700 dark:text-slate-300 mb-2">
                        📧 We've sent a password reset link to your email address
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        Please check your inbox and click the link to reset your password
                      </p>
                    </div>
                    
                    <Button
                      variant="outline"
                      className="w-full h-12 text-base font-semibold"
                      onClick={() => setStep(1)}
                    >
                      [RESEND EMAIL]
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              /* Step 3: New Password */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        New Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="newPassword"
                          name="newPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter new password"
                          value={newPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.newPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.newPassword}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Confirm Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm new password"
                          value={confirmPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Password Requirements */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Password Requirements:</p>
                      {getPasswordRequirements().map((req, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className={`h-4 w-4 ${req.met ? 'text-green-500' : 'text-slate-400'}`} />
                          <span className={`text-sm ${req.met ? 'text-green-600' : 'text-slate-500'}`}>
                            ✅ {req.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      className="w-full h-12 text-base font-semibold"
                      variant="gradient"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Link
                href="/auth/login"
                className="text-sm text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 flex items-center justify-center mx-auto"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to login
              </Link>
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

            {step === 2 && (
              /* Step 2: Check Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                      <Mail className="w-8 h-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-slate-700 dark:text-slate-300 mb-2">
                        📧 We've sent a password reset link to your email address
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        Please check your inbox and click the link to reset your password
                      </p>
                    </div>
                    
                    <Button
                      variant="outline"
                      className="w-full h-12 text-base font-semibold"
                      onClick={() => setStep(1)}
                    >
                      [RESEND EMAIL]
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              /* Step 3: New Password */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        New Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="newPassword"
                          name="newPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter new password"
                          value={newPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.newPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.newPassword}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Confirm Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm new password"
                          value={confirmPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Password Requirements */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Password Requirements:</p>
                      {getPasswordRequirements().map((req, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className={`h-4 w-4 ${req.met ? 'text-green-500' : 'text-slate-400'}`} />
                          <span className={`text-sm ${req.met ? 'text-green-600' : 'text-slate-500'}`}>
                            ✅ {req.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Key,
  Shield,
  Check} from 'lucide-react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Enter Email, 2: Check Email, 3: New Password
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === 'email') setEmail(value)
    if (name === 'newPassword') setNewPassword(value)
    if (name === 'confirmPassword') setConfirmPassword(value)
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateEmail = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePassword = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!newPassword) {
      newErrors.newPassword = 'Password is required'
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required'
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setStep(2)
    } catch (error) {
      console.error('Forgot password error:', error)
      setError('Failed to send reset email. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validatePassword()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      router.push('/auth/login')
    } catch (error) {
      console.error('Password reset error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordRequirements = () => {
    return [
      { text: 'At least 8 characters', met: newPassword.length >= 8 },
      { text: 'Contains uppercase letter', met: /[A-Z]/.test(newPassword) },
      { text: 'Contains lowercase letter', met: /[a-z]/.test(newPassword) },
      { text: 'Contains number', met: /\d/.test(newPassword) },
      { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword) }
    ]
  }

  
  const handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD = () => {
    console.log('{isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )} clicked');
    // TODO: Implement {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )} functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Key className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔑 PASSWORD RESET FLOW</h1>
          </div>

          <div className="p-8">
            {step === 1 && (
              /* Step 1: Enter Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 1: ENTER EMAIL</h2>
                  
                  <form onSubmit={handleEmailSubmit} className="space-y-6">
                    <div className="text-center mb-6">
                      <p className="text-slate-700 dark:text-slate-300">
                        Enter your email address to receive reset instructions:
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email Address:
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={handleInputChange}
                          className="pl-10 h-12 text-base"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold"
                      variant="gradient"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divSENDINGdivSENDRESETLINK}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          SENDING...
                        </div>
                      ) : (
                        '[SEND RESET LINK]'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {step === 2 && (
              /* Step 2: Check Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                      <Mail className="w-8 h-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-slate-700 dark:text-slate-300 mb-2">
                        📧 We've sent a password reset link to your email address
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        Please check your inbox and click the link to reset your password
                      </p>
                    </div>
                    
                    <Button
                      variant="outline"
                      className="w-full h-12 text-base font-semibold"
                      onClick={() => setStep(1)}
                    >
                      [RESEND EMAIL]
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              /* Step 3: New Password */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        New Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="newPassword"
                          name="newPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter new password"
                          value={newPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.newPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.newPassword}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Confirm Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm new password"
                          value={confirmPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Password Requirements */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Password Requirements:</p>
                      {getPasswordRequirements().map((req, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className={`h-4 w-4 ${req.met ? 'text-green-500' : 'text-slate-400'}`} />
                          <span className={`text-sm ${req.met ? 'text-green-600' : 'text-slate-500'}`}>
                            ✅ {req.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold"
                      variant="gradient"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Link
                href="/auth/login"
                className="text-sm text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 flex items-center justify-center mx-auto"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to login
              </Link>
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
              <Link
                href="/auth/login"
                className="text-sm text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 flex items-center justify-center mx-auto"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to login
              </Link>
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

            {step === 2 && (
              /* Step 2: Check Email */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 2: CHECK EMAIL</h2>
                  
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                      <Mail className="w-8 h-8 text-green-600" />
                    </div>
                    
                    <div>
                      <p className="text-slate-700 dark:text-slate-300 mb-2">
                        📧 We've sent a password reset link to your email address
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        Please check your inbox and click the link to reset your password
                      </p>
                    </div>
                    
                    <Button
                      variant="outline"
                      className="w-full h-12 text-base font-semibold"
                      onClick={() => setStep(1)}
                    >
                      [RESEND EMAIL]
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              /* Step 3: New Password */
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">STEP 3: NEW PASSWORD</h2>
                  
                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        New Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="newPassword"
                          name="newPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter new password"
                          value={newPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.newPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.newPassword}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Confirm Password:
                      </Label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm new password"
                          value={confirmPassword}
                          onChange={handleInputChange}
                          className="pl-10 pr-10 h-12 text-base"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Password Requirements */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Password Requirements:</p>
                      {getPasswordRequirements().map((req, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className={`h-4 w-4 ${req.met ? 'text-green-500' : 'text-slate-400'}`} />
                          <span className={`text-sm ${req.met ? 'text-green-600' : 'text-slate-500'}`}>
                            ✅ {req.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {error && (
                      <div className="p-3 rounded-md flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}

                    <Buttontype="submit"
                      className="w-full h-12 text-base font-semibold"
                      variant="gradient"
                      disabled={isLoading} onClick={handleIsLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divRESETTINGdivRESETPASSWORD}>
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          RESETTING...
                        </div>
                      ) : (
                        '[RESET PASSWORD]'
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Link
                href="/auth/login"
                className="text-sm text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 flex items-center justify-center mx-auto"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to login
              </Link>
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
              <Link
                href="/auth/login"
                className="text-sm text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 flex items-center justify-center mx-auto"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

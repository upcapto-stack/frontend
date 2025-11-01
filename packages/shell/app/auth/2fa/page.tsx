'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Shield,
  Smartphone,
  Mail,
  Key,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Phone,
  Check,
  Code} from 'lucide-react'

export default function TwoFactorAuthPage() {
  const router = useRouter()
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes
  const [phoneNumber, setPhoneNumber] = useState('+91 •••• •••• 1234')

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    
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
return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return
    
    const newCode = [...code]
    newCode[index] = value
    setCode(newCode)

    // Clear messages when user starts typing
    if (error) setError('')
    if (success) setSuccess('')

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`)
      prevInput?.focus()
    }
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (code.some(digit => !digit)) {
      setError('Please enter the complete 6-digit code')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Mock verification
      const enteredCode = code.join('')
      if (enteredCode === '123456') {
        router.push('/dashboard')
      } else {
        setError('Invalid verification code. Please try again.')
      }
    } catch (err) {
      setError('Verification failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResend = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setTimeLeft(300) // Reset timer
      setError('')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAlternativeMethod = async (method: string) => {
    setIsLoading(true)
    setError('')
    setSuccess('')
    
    try {
      // Simulate API call for different methods
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      switch (method) {
        case 'Call Me':
          setPhoneNumber('+91 •••• •••• 1234')
          setTimeLeft(300) // Reset timer
          setSuccess('📞 Call initiated! You will receive a call with your verification code.')
          break
        case 'Email Code':
          setPhoneNumber('john.doe@company.com')
          setTimeLeft(300) // Reset timer
          setSuccess('📧 Email sent! Check your inbox for the verification code.')
          break
        case 'Authenticator App':
          setSuccess('🔐 Please open your authenticator app and enter the 6-digit code.')
          break
        case 'Backup Code':
          setSuccess('🔑 Please enter one of your backup codes.')
          break
        default:
          setSuccess(`${method} - Coming Soon!`)
      }
    } catch (err) {
      setError('Failed to initiate alternative method. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Main Container */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center relative">
            {/* Back Button */}
            <div className="absolute top-4 left-4">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30 hover:border-white/50"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
            
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Shield className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔐 TWO-FACTOR AUTHENTICATION</h1>
            <p className="text-blue-100 text-lg">SECURE VERIFICATION REQUIRED</p>
          </div>

          <div className="p-8">
            {/* Verification Form */}
            <div className="max-w-md mx-auto">
              <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">VERIFICATION CODE</h2>
                
                <form onSubmit={handleVerify} className="space-y-6">
                  {/* Phone Number Display */}
                  <div className="text-center">
                    <p className="text-gray-600 mb-2">Enter the 6-digit code sent to:</p>
                    <div className="flex items-center justify-center space-x-2 text-lg font-semibold text-gray-800">
                      <Smartphone className="h-5 w-5" />
                      <span>{phoneNumber}</span>
                    </div>
                  </div>

                  {/* Code Input Fields */}
                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-gray-700 text-center block">
                      Verification Code:
                    </Label>
                    <div className="flex justify-center space-x-3">
                      {code.map((digit, index) => (
                        <Input
                          key={index}
                          id={`code-${index}`}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleCodeChange(index, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(index, e)}
                          className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        />
                      ))}
                    </div>
                    {error && (
                      <p className="text-sm text-red-600 text-center flex items-center justify-center">
                        <AlertTriangle className="h-4 w-4 mr-1" />
                        {error}
                      </p>
                    )}
                    {success && (
                      <p className="text-sm text-green-600 text-center flex items-center justify-center">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        {success}
                      </p>
                    )}
                  </div>

                  {/* Verify Button */}
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Shield,
  Smartphone,
  Mail,
  Key,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Phone,
  Check,
  Code} from 'lucide-react'

export default function TwoFactorAuthPage() {
  const router = useRouter()
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes
  const [phoneNumber, setPhoneNumber] = useState('+91 •••• •••• 1234')

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    
  const handleDigitisLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divVERIFYINGdivVERIFYCODE = () => {
    console.log('!digit)}
                  >
                    {isLoading ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        VERIFYING...
                      </div>
                    ) : (
                      'VERIFY CODE'
                    )} clicked');
    // TODO: Implement !digit)}
                  >
                    {isLoading ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        VERIFYING...
                      </div>
                    ) : (
                      'VERIFY CODE'
                    )} functionality
  };
return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return
    
    const newCode = [...code]
    newCode[index] = value
    setCode(newCode)

    // Clear messages when user starts typing
    if (error) setError('')
    if (success) setSuccess('')

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`)
      prevInput?.focus()
    }
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (code.some(digit => !digit)) {
      setError('Please enter the complete 6-digit code')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Mock verification
      const enteredCode = code.join('')
      if (enteredCode === '123456') {
        router.push('/dashboard')
      } else {
        setError('Invalid verification code. Please try again.')
      }
    } catch (err) {
      setError('Verification failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResend = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setTimeLeft(300) // Reset timer
      setError('')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAlternativeMethod = async (method: string) => {
    setIsLoading(true)
    setError('')
    setSuccess('')
    
    try {
      // Simulate API call for different methods
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      switch (method) {
        case 'Call Me':
          setPhoneNumber('+91 •••• •••• 1234')
          setTimeLeft(300) // Reset timer
          setSuccess('📞 Call initiated! You will receive a call with your verification code.')
          break
        case 'Email Code':
          setPhoneNumber('john.doe@company.com')
          setTimeLeft(300) // Reset timer
          setSuccess('📧 Email sent! Check your inbox for the verification code.')
          break
        case 'Authenticator App':
          setSuccess('🔐 Please open your authenticator app and enter the 6-digit code.')
          break
        case 'Backup Code':
          setSuccess('🔑 Please enter one of your backup codes.')
          break
        default:
          setSuccess(`${method} - Coming Soon!`)
      }
    } catch (err) {
      setError('Failed to initiate alternative method. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Main Container */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center relative">
            {/* Back Button */}
            <div className="absolute top-4 left-4">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30 hover:border-white/50"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>
            </div>
            
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Shield className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">🔐 TWO-FACTOR AUTHENTICATION</h1>
            <p className="text-blue-100 text-lg">SECURE VERIFICATION REQUIRED</p>
          </div>

          <div className="p-8">
            {/* Verification Form */}
            <div className="max-w-md mx-auto">
              <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">VERIFICATION CODE</h2>
                
                <form onSubmit={handleVerify} className="space-y-6">
                  {/* Phone Number Display */}
                  <div className="text-center">
                    <p className="text-gray-600 mb-2">Enter the 6-digit code sent to:</p>
                    <div className="flex items-center justify-center space-x-2 text-lg font-semibold text-gray-800">
                      <Smartphone className="h-5 w-5" />
                      <span>{phoneNumber}</span>
                    </div>
                  </div>

                  {/* Code Input Fields */}
                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-gray-700 text-center block">
                      Verification Code:
                    </Label>
                    <div className="flex justify-center space-x-3">
                      {code.map((digit, index) => (
                        <Input
                          key={index}
                          id={`code-${index}`}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleCodeChange(index, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(index, e)}
                          className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        />
                      ))}
                    </div>
                    {error && (
                      <p className="text-sm text-red-600 text-center flex items-center justify-center">
                        <AlertTriangle className="h-4 w-4 mr-1" />
                        {error}
                      </p>
                    )}
                    {success && (
                      <p className="text-sm text-green-600 text-center flex items-center justify-center">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        {success}
                      </p>
                    )}
                  </div>

                  {/* Verify Button */}
                  <Buttontype="submit"
                    className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={isLoading || code.some(digit = onClick={handleDigitisLoadingdivclassNameflexitemscenterdivclassNameanimatespinroundedfullh4w4borderb2borderwhitemr2divVERIFYINGdivVERIFYCODE}> !digit)}
                  >
                    {isLoading ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        VERIFYING...
                      </div>
                    ) : (
                      'VERIFY CODE'
                    )}
                  </Button>

                  {/* Resend Code */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={timeLeft > 0 || isLoading}
                      className="text-sm text-blue-600 hover:text-blue-800 font-medium disabled:text-gray-400"
                    >
                      {timeLeft > 0 ? (
                        <div className="flex items-center justify-center">
                          <Clock className="h-4 w-4 mr-1" />
                          Resend code in: {formatTime(timeLeft)}
                        </div>
                      ) : (
                        'Resend Code'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Alternative Methods */}
            <div className="mt-8">
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-center text-gray-900 mb-4">
                  ALTERNATIVE METHODS
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 hover:bg-blue-50 hover:border-blue-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => handleAlternativeMethod('Call Me')}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mb-2"></div>
                    ) : (
                      <Smartphone className="h-6 w-6 mb-2 text-blue-600" />
                    )}
                    <span className="text-sm text-gray-700">📞 Call Me</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 hover:bg-green-50 hover:border-green-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => handleAlternativeMethod('Email Code')}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600 mb-2"></div>
                    ) : (
                      <Mail className="h-6 w-6 mb-2 text-green-600" />
                    )}
                    <span className="text-sm text-gray-700">📧 Email Code</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 hover:bg-purple-50 hover:border-purple-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => handleAlternativeMethod('Authenticator App')}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600 mb-2"></div>
                    ) : (
                      <Shield className="h-6 w-6 mb-2 text-purple-600" />
                    )}
                    <span className="text-sm text-gray-700">🔐 Authenticator App</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 hover:bg-orange-50 hover:border-orange-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => handleAlternativeMethod('Backup Code')}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-600 mb-2"></div>
                    ) : (
                      <Key className="h-6 w-6 mb-2 text-orange-600" />
                    )}
                    <span className="text-sm text-gray-700">🔑 Backup Code</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Security Notice */}
            <div className="mt-8">
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-center text-yellow-900 mb-4">
                  SECURITY NOTICE
                </h3>
                <div className="space-y-2 text-sm text-yellow-800">
                  <div className="flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    This code will expire in 5 minutes
                  </div>
                  <div className="flex items-center">
                    <Shield className="h-4 w-4 mr-2" />
                    Never share this code with anyone
                  </div>
                  <div className="flex items-center">
                    <Smartphone className="h-4 w-4 mr-2" />
                    If you didn't request this, contact IT support
                  </div>
                </div>
              </div>
            </div>

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="border-gray-300 hover:bg-gray-50"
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

                  {/* Resend Code */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={timeLeft > 0 || isLoading}
                      className="text-sm text-blue-600 hover:text-blue-800 font-medium disabled:text-gray-400"
                    >
                      {timeLeft > 0 ? (
                        <div className="flex items-center justify-center">
                          <Clock className="h-4 w-4 mr-1" />
                          Resend code in: {formatTime(timeLeft)}
                        </div>
                      ) : (
                        'Resend Code'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Alternative Methods */}
            <div className="mt-8">
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-center text-gray-900 mb-4">
                  ALTERNATIVE METHODS
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 hover:bg-blue-50 hover:border-blue-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => handleAlternativeMethod('Call Me')}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mb-2"></div>
                    ) : (
                      <Smartphone className="h-6 w-6 mb-2 text-blue-600" />
                    )}
                    <span className="text-sm text-gray-700">📞 Call Me</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 hover:bg-green-50 hover:border-green-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => handleAlternativeMethod('Email Code')}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600 mb-2"></div>
                    ) : (
                      <Mail className="h-6 w-6 mb-2 text-green-600" />
                    )}
                    <span className="text-sm text-gray-700">📧 Email Code</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 hover:bg-purple-50 hover:border-purple-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => handleAlternativeMethod('Authenticator App')}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600 mb-2"></div>
                    ) : (
                      <Shield className="h-6 w-6 mb-2 text-purple-600" />
                    )}
                    <span className="text-sm text-gray-700">🔐 Authenticator App</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 hover:bg-orange-50 hover:border-orange-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => handleAlternativeMethod('Backup Code')}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-600 mb-2"></div>
                    ) : (
                      <Key className="h-6 w-6 mb-2 text-orange-600" />
                    )}
                    <span className="text-sm text-gray-700">🔑 Backup Code</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Security Notice */}
            <div className="mt-8">
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-center text-yellow-900 mb-4">
                  SECURITY NOTICE
                </h3>
                <div className="space-y-2 text-sm text-yellow-800">
                  <div className="flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    This code will expire in 5 minutes
                  </div>
                  <div className="flex items-center">
                    <Shield className="h-4 w-4 mr-2" />
                    Never share this code with anyone
                  </div>
                  <div className="flex items-center">
                    <Smartphone className="h-4 w-4 mr-2" />
                    If you didn't request this, contact IT support
                  </div>
                </div>
              </div>
            </div>

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => router.push('/auth/login')}
                variant="outline"
                className="border-gray-300 hover:bg-gray-50"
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
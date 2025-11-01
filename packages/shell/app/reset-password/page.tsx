'use client'

import { useState } from 'react'
// import { useRouter } from 'next/navigation' // Temporarily disabled
import { useTheme } from '../../hooks/useTheme'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Eye, EyeOff, Lock, CheckCircle, AlertCircle, ArrowLeft, Check, Lock as LockIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'
import Link from 'next/link'

export default function ResetPasswordPage() {
  const theme = useTheme()
  // const router = useRouter() // Temporarily disabled
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState<{[key: string]: string}>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 3) {
      newErrors.password = 'Password must be at least 3 characters'
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsSuccess(true)
    } catch (error) {
      console.error('Reset password error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: theme.background }}>
        <div className="w-full max-w-md">
          <Card className="glass-card shadow-lg" style={{ backgroundColor: theme.surface }}>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: theme.success + '20' }}>
                <CheckCircle className="h-6 w-6" style={{ color: theme.success }} />
              </div>
              <CardTitle className="text-2xl font-bold" style={{ color: theme.textPrimary }}>
                Password Reset Successfully
              </CardTitle>
              <CardDescription style={{ color: theme.textSecondary }}>
                Your password has been updated successfully
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm mb-6" style={{ color: theme.textSecondary }}>
                You can now sign in with your new password.
              </p>
              <Link href="/auth/login">
                'use client'

import { useState } from 'react'
// import { useRouter } from 'next/navigation' // Temporarily disabled
import { useTheme } from '../../hooks/useTheme'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Eye, EyeOff, Lock, CheckCircle, AlertCircle, ArrowLeft, Check, Lock as LockIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'
import Link from 'next/link'

export default function ResetPasswordPage() {
  const theme = useTheme()
  // const router = useRouter() // Temporarily disabled
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState<{[key: string]: string}>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 3) {
      newErrors.password = 'Password must be at least 3 characters'
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsSuccess(true)
    } catch (error) {
      console.error('Reset password error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    
  const handleSignIn = () => {
    console.log('Sign In clicked');
    // TODO: Implement Sign In functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: theme.background }}>
        <div className="w-full max-w-md">
          <Card className="glass-card shadow-lg" style={{ backgroundColor: theme.surface }}>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: theme.success + '20' }}>
                <CheckCircle className="h-6 w-6" style={{ color: theme.success }} />
              </div>
              <CardTitle className="text-2xl font-bold" style={{ color: theme.textPrimary }}>
                Password Reset Successfully
              </CardTitle>
              <CardDescription style={{ color: theme.textSecondary }}>
                Your password has been updated successfully
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm mb-6" style={{ color: theme.textSecondary }}>
                You can now sign in with your new password.
              </p>
              <Link href="/auth/login">
                <ButtonclassName="w-full" 
                  style={{ 
                    backgroundColor: theme.primary,
                    color: 'white'
                  }} onClick={handleSignIn}>
                  Sign In
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: theme.background }}>
      <div className="w-full max-w-md">
        <Card className="glass-card shadow-lg" style={{ backgroundColor: theme.surface }}>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: theme.primary + '20' }}>
              <Lock className="h-6 w-6" style={{ color: theme.primary }} />
            </div>
            <CardTitle className="text-2xl font-bold" style={{ color: theme.textPrimary }}>
              Reset Password
            </CardTitle>
            <CardDescription style={{ color: theme.textSecondary }}>
              Enter your new password below
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-md flex items-center space-x-2" style={{ backgroundColor: theme.error + '20', color: theme.error }}>
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-sm">{error}</span>
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="password" style={{ color: theme.textPrimary }}>New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4" style={{ color: theme.textSecondary }} />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your new password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="pl-10 pr-10"
                    style={{ 
                      backgroundColor: theme.surface,
                      borderColor: errors.password ? theme.error : theme.border,
                      color: theme.textPrimary
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 h-4 w-4"
                    style={{ color: theme.textSecondary }}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm" style={{ color: theme.error }}>{errors.password}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" style={{ color: theme.textPrimary }}>Confirm New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4" style={{ color: theme.textSecondary }} />
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your new password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="pl-10 pr-10"
                    style={{ 
                      backgroundColor: theme.surface,
                      borderColor: errors.confirmPassword ? theme.error : theme.border,
                      color: theme.textPrimary
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3 h-4 w-4"
                    style={{ color: theme.textSecondary }}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-sm" style={{ color: theme.error }}>{errors.confirmPassword}</p>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                disabled={isLoading}
                style={{ 
                  backgroundColor: theme.primary,
                  color: 'white',
                  opacity: isLoading ? 0.7 : 1
                }}
              >
                {isLoading ? 'Updating Password...' : 'Update Password'}
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <Link 
                href="/auth/login" 
                className="inline-flex items-center text-sm font-medium hover:underline"
                style={{ color: theme.primary }}
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to Login
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: theme.background }}>
      <div className="w-full max-w-md">
        <Card className="glass-card shadow-lg" style={{ backgroundColor: theme.surface }}>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: theme.primary + '20' }}>
              <Lock className="h-6 w-6" style={{ color: theme.primary }} />
            </div>
            <CardTitle className="text-2xl font-bold" style={{ color: theme.textPrimary }}>
              Reset Password
            </CardTitle>
            <CardDescription style={{ color: theme.textSecondary }}>
              Enter your new password below
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-md flex items-center space-x-2" style={{ backgroundColor: theme.error + '20', color: theme.error }}>
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-sm">{error}</span>
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="password" style={{ color: theme.textPrimary }}>New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4" style={{ color: theme.textSecondary }} />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your new password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="pl-10 pr-10"
                    style={{ 
                      backgroundColor: theme.surface,
                      borderColor: errors.password ? theme.error : theme.border,
                      color: theme.textPrimary
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 h-4 w-4"
                    style={{ color: theme.textSecondary }}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm" style={{ color: theme.error }}>{errors.password}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" style={{ color: theme.textPrimary }}>Confirm New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4" style={{ color: theme.textSecondary }} />
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your new password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="pl-10 pr-10"
                    style={{ 
                      backgroundColor: theme.surface,
                      borderColor: errors.confirmPassword ? theme.error : theme.border,
                      color: theme.textPrimary
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3 h-4 w-4"
                    style={{ color: theme.textSecondary }}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-sm" style={{ color: theme.error }}>{errors.confirmPassword}</p>
                )}
              </div>

              'use client'

import { useState } from 'react'
// import { useRouter } from 'next/navigation' // Temporarily disabled
import { useTheme } from '../../hooks/useTheme'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Eye, EyeOff, Lock, CheckCircle, AlertCircle, ArrowLeft, Check, Lock as LockIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'
import Link from 'next/link'

export default function ResetPasswordPage() {
  const theme = useTheme()
  // const router = useRouter() // Temporarily disabled
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState<{[key: string]: string}>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) {
      setError('')
    }
  }

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 3) {
      newErrors.password = 'Password must be at least 3 characters'
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsSuccess(true)
    } catch (error) {
      console.error('Reset password error:', error)
      setError('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    
  const handleIsLoadingUpdatingPasswordUpdatePassword = () => {
    console.log('{isLoading ? 'Updating Password...' : 'Update Password'} clicked');
    // TODO: Implement {isLoading ? 'Updating Password...' : 'Update Password'} functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: theme.background }}>
        <div className="w-full max-w-md">
          <Card className="glass-card shadow-lg" style={{ backgroundColor: theme.surface }}>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: theme.success + '20' }}>
                <CheckCircle className="h-6 w-6" style={{ color: theme.success }} />
              </div>
              <CardTitle className="text-2xl font-bold" style={{ color: theme.textPrimary }}>
                Password Reset Successfully
              </CardTitle>
              <CardDescription style={{ color: theme.textSecondary }}>
                Your password has been updated successfully
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm mb-6" style={{ color: theme.textSecondary }}>
                You can now sign in with your new password.
              </p>
              <Link href="/auth/login">
                <Button 
                  className="w-full" 
                  style={{ 
                    backgroundColor: theme.primary,
                    color: 'white'
                  }}
                >
                  Sign In
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: theme.background }}>
      <div className="w-full max-w-md">
        <Card className="glass-card shadow-lg" style={{ backgroundColor: theme.surface }}>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: theme.primary + '20' }}>
              <Lock className="h-6 w-6" style={{ color: theme.primary }} />
            </div>
            <CardTitle className="text-2xl font-bold" style={{ color: theme.textPrimary }}>
              Reset Password
            </CardTitle>
            <CardDescription style={{ color: theme.textSecondary }}>
              Enter your new password below
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-md flex items-center space-x-2" style={{ backgroundColor: theme.error + '20', color: theme.error }}>
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-sm">{error}</span>
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="password" style={{ color: theme.textPrimary }}>New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4" style={{ color: theme.textSecondary }} />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your new password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="pl-10 pr-10"
                    style={{ 
                      backgroundColor: theme.surface,
                      borderColor: errors.password ? theme.error : theme.border,
                      color: theme.textPrimary
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 h-4 w-4"
                    style={{ color: theme.textSecondary }}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm" style={{ color: theme.error }}>{errors.password}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" style={{ color: theme.textPrimary }}>Confirm New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4" style={{ color: theme.textSecondary }} />
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your new password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="pl-10 pr-10"
                    style={{ 
                      backgroundColor: theme.surface,
                      borderColor: errors.confirmPassword ? theme.error : theme.border,
                      color: theme.textPrimary
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3 h-4 w-4"
                    style={{ color: theme.textSecondary }}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-sm" style={{ color: theme.error }}>{errors.confirmPassword}</p>
                )}
              </div>

              <Buttontype="submit" 
                className="w-full" 
                disabled={isLoading}
                style={{ 
                  backgroundColor: theme.primary,
                  color: 'white',
                  opacity: isLoading ? 0.7 : 1
                }} onClick={handleIsLoadingUpdatingPasswordUpdatePassword}>
                {isLoading ? 'Updating Password...' : 'Update Password'}
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <Link 
                href="/auth/login" 
                className="inline-flex items-center text-sm font-medium hover:underline"
                style={{ color: theme.primary }}
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to Login
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

            </form>
            
            <div className="mt-6 text-center">
              <Link 
                href="/auth/login" 
                className="inline-flex items-center text-sm font-medium hover:underline"
                style={{ color: theme.primary }}
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to Login
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

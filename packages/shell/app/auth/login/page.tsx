'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Eye,
  EyeOff,
  User as UserIcon,
  Lock,
  Smartphone,
  AlertCircle,
  Mail,
  Key,
  Check} from 'lucide-react'
import { authService, LoginCredentials, AuthResponse, User } from '@/lib/auth-service'
import { getHRMSUrl, buildMicroserviceUrl } from '@/lib/microservice-urls'

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Mock login function - works without backend
  const mockLogin = async (email: string, password: string): Promise<AuthResponse> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Determine role based on email pattern
    let role = 'employee'
    if (email.includes('super') || email.includes('superadmin')) {
      role = 'super-admin'
    } else if (email.includes('admin')) {
      role = 'admin'
    } else if (email.includes('moc') || email.includes('module-owner') || email.includes('moduleowner')) {
      role = 'moc'
    } else if (email.includes('hr')) {
      role = 'hr'
    } else if (email.includes('manager')) {
      role = 'manager'
    }

    // Create mock user
    const mockUser: User = {
      id: 'mock-user-123',
      email: email,
      name: email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      role: role,
      permissions: [],
      lastLogin: new Date().toISOString()
    }

    // Create mock tokens with role embedded for middleware
    const mockAccessToken = `mock_access_token_${role}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const mockRefreshToken = `mock_refresh_token_${role}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    // Store tokens and user (using authService methods)
    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', mockAccessToken)
      localStorage.setItem('refresh_token', mockRefreshToken)
      localStorage.setItem('user_data', JSON.stringify(mockUser))
      
      // Set cookies for middleware compatibility
      const maxAge = 30 * 24 * 60 * 60 // 30 days
      document.cookie = `access_token=${mockAccessToken}; path=/; max-age=${maxAge}; SameSite=lax`
      document.cookie = `refresh_token=${mockRefreshToken}; path=/; max-age=${maxAge}; SameSite=lax`
      
      }

    return {
      user: mockUser,
      accessToken: mockAccessToken,
      refreshToken: mockRefreshToken,
      expiresIn: 3600
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsLoading(true)
    setErrors({})
    
    try {
      // Try backend login first, fallback to mock if backend unavailable
      let authResponse: AuthResponse
      const credentials: LoginCredentials = {
        emailOrEmployeeId: formData.email,  // Support both email and employee ID
        password: formData.password,
        rememberMe: formData.rememberMe
      }

      try {
        // Try real backend API login
        authResponse = await authService.login(credentials)
      } catch (backendError: any) {
        // Only allow mock fallback in development mode
        const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production' || process.env.NODE_ENV === 'production'
        
        // Check if it's an abort/timeout error
        const isAbortError = backendError?.name === 'AbortError' || 
                            backendError?.message?.includes('timeout') ||
                            backendError?.message?.includes('aborted')
        
        // Check if it's a 404 or network error
        const isNotFoundError = backendError?.message?.includes('404') || 
                               backendError?.message?.includes('not found') ||
                               backendError?.message?.includes('Failed to fetch')
        
        if (isProduction) {
          // In production, provide helpful error message
          let errorMessage = 'Login failed. Please check your credentials.'
          
          if (isNotFoundError) {
            errorMessage = 'Backend service is currently unavailable. Please contact support or try again later.'
          } else if (isAbortError) {
            errorMessage = 'Request timed out. Please check your internet connection and try again.'
          } else if (backendError?.message) {
            errorMessage = backendError.message
          }
          
          throw new Error(errorMessage)
        } else {
          // Development mode: fallback to mock login if backend unavailable
          if (isAbortError) {
            console.warn('Backend request timed out or was aborted, using mock login')
          } else if (isNotFoundError) {
            console.warn('Backend API endpoint not found (404), using mock login')
          } else {
            console.warn('Backend login failed, using mock login:', backendError.message)
          }
          authResponse = await mockLogin(formData.email, formData.password)
        }
      }
      
      // Get Admin MFE URL for super-admin
      const getAdminMfeUrl = () => {
        const adminUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
        // If admin URL is not set, return null to use fallback
        if (!adminUrl || adminUrl === 'undefined') {
          return null
        }
        return adminUrl
      }
      
      // Determine redirect path based on role
      let redirectPath = '/dashboard'
      switch (authResponse.user.role) {
        case 'super-admin':
        case 'super_admin':
          const adminUrl = getAdminMfeUrl()
          if (adminUrl) {
            redirectPath = `${adminUrl}/super-admin`
          } else {
            // Fallback to shell dashboard if admin URL not configured
            redirectPath = '/dashboard'
          }
          break
        case 'admin':
        case 'tenant-admin':
          redirectPath = '/tenant-admin'
          break
        case 'hr':
        case 'hr-head':
        case 'hr-manager':
        case 'hr-staff':
          // Direct redirect to HRMS dashboard
          const HRMS_URL = getHRMSUrl()
          redirectPath = buildMicroserviceUrl(HRMS_URL, '/')
          break
        case 'employee':
        case 'manager':
        case 'moc':
        case 'module-owner':
        case 'finance-head':
        case 'finance-manager':
        case 'finance-staff':
        case 'finance':
        case 'sales-head':
        case 'sales-manager':
        case 'sales-staff':
        case 'sales':
        case 'store-manager':
        case 'store-staff':
        case 'store':
        case 'inventory-head':
        case 'hr-head':
        case 'hr-manager':
        case 'hr-staff':
          // All employees go to unified /dashboard
          redirectPath = '/dashboard'
          break
        default:
          redirectPath = '/dashboard'
      }
      
      // Use window.location for reliable redirect after localStorage update
      await new Promise(resolve => setTimeout(resolve, 300))
      window.location.href = redirectPath
    } catch (error: any) {
      console.error('Login error:', error)
      setErrors({ 
        general: error.message || 'Login failed. Please check your credentials and try again.' 
      })
      setIsLoading(false)
    }
  }

  // Quick login buttons for testing
  const quickLogin = async (email: string, role: string) => {
    setIsLoading(true)
    setErrors({})
    
    try {
      setFormData(prev => ({ ...prev, email, password: 'password123' }))
      
      // Try backend login first, fallback to mock if backend unavailable
      let authResponse: AuthResponse
      const credentials: LoginCredentials = {
        emailOrEmployeeId: email,  // Support both email and employee ID
        password: 'password123',
        rememberMe: false
      }

      try {
        // Try real backend API login
        authResponse = await authService.login(credentials)
      } catch (backendError: any) {
        // Only allow mock fallback in development mode
        const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production' || process.env.NODE_ENV === 'production'
        
        // Check if it's an abort/timeout error
        const isAbortError = backendError?.name === 'AbortError' || 
                            backendError?.message?.includes('timeout') ||
                            backendError?.message?.includes('aborted')
        
        // Check if it's a 404 or network error
        const isNotFoundError = backendError?.message?.includes('404') || 
                               backendError?.message?.includes('not found') ||
                               backendError?.message?.includes('Failed to fetch')
        
        if (isProduction) {
          // In production, provide helpful error message
          let errorMessage = 'Login failed. Please check your credentials.'
          
          if (isNotFoundError) {
            errorMessage = 'Backend service is currently unavailable. Please contact support or try again later.'
          } else if (isAbortError) {
            errorMessage = 'Request timed out. Please check your internet connection and try again.'
          } else if (backendError?.message) {
            errorMessage = backendError.message
          }
          
          throw new Error(errorMessage)
        } else {
          // Development mode: fallback to mock login if backend unavailable
          if (isAbortError) {
            console.warn('Backend request timed out or was aborted, using mock login')
          } else if (isNotFoundError) {
            console.warn('Backend API endpoint not found (404), using mock login')
          } else {
            console.warn('Backend login failed, using mock login:', backendError.message)
          }
          authResponse = await mockLogin(email, 'password123')
        }
      }
      
      // Get Admin MFE URL for super-admin
      const getAdminMfeUrl = () => {
        const adminUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
        // If admin URL is not set, return null to use fallback
        if (!adminUrl || adminUrl === 'undefined') {
          return null
        }
        return adminUrl
      }
      
      // Determine redirect path based on role
      let redirectPath = '/dashboard'
      
      // Super-admin → Dedicated super-admin route (which redirects to Admin MFE)
      if (authResponse.user.role === 'super-admin' || authResponse.user.role === 'super_admin') {
        redirectPath = '/super-admin'
      }
      // Admin/Tenant-admin → Separate tenant-admin dashboard
      else if (authResponse.user.role === 'tenant-admin' || authResponse.user.role === 'admin') {
        redirectPath = '/tenant-admin'
      }
      // All other employees → Unified /dashboard with dynamic widgets
      // Widgets will be filtered based on permissions automatically
      
      // Use window.location for reliable redirect
      await new Promise(resolve => setTimeout(resolve, 300))
      window.location.href = redirectPath
    } catch (error: any) {
      console.error('Login error:', error)
      setErrors({ 
        general: error.message || 'Login failed. Please check your credentials and try again.' 
      })
      setIsLoading(false)
    }
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300/30 dark:border-gray-700/50 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-800 via-blue-900 to-blue-800 p-8">
            <div className="flex items-center justify-center mb-6">
              {/* Etelios Logo */}
              <div className="flex items-center justify-center">
                <img
                  src="/Etelios.png"
                  alt="Etelios Logo"
                  className="h-16 sm:h-20 object-contain"
                  style={{
                    maxHeight: '80px',
                  }}
                  onError={(e) => {
                    console.error('Logo image failed to load:', e);
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white mb-2">LOGIN</h1>
              <p className="text-blue-200 text-lg">your business operating system</p>
            </div>
          </div>

          <div className="p-8">
            {/* Login Form Section */}
            <div className="max-w-md mx-auto">
              <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">
                  LOGIN FORM
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* General Error Display */}
                  {errors.general && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                      <div className="flex items-center">
                        <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                        <p className="text-sm text-red-700 dark:text-red-300">{errors.general}</p>
                      </div>
                    </div>
                  )}

                  {/* Email/Employee ID Field */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Email/Employee ID:
                    </Label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email or employee ID"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'}`}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-sm text-red-600 dark:text-red-400 flex items-center font-medium">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Password:
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className={`pl-10 pr-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${errors.password ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-sm text-red-600 dark:text-red-400 flex items-center font-medium">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.password}
                      </p>
                    )}
                  </div>


                  {/* Remember Me */}
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="rememberMe"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onCheckedChange={(checked) => 
                        setFormData(prev => ({ ...prev, rememberMe: checked as boolean }))
                      }
                      className="border-gray-300 dark:border-gray-600 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                    />
                    <Label htmlFor="rememberMe" className="text-sm text-gray-700 dark:text-gray-300">
                      Remember Me
                    </Label>
                  </div>

                  {/* Login Button */}
                  <Button
                    type="submit"
                    className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Logging in...
                      </div>
                    ) : (
                      'LOGIN'
                    )}
                  </Button>

                  {/* Forgot Password */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => router.push('/auth/forgot-password')}
                      className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline font-medium transition-colors"
                    >
                      Forgot Password?
                    </button>
                  </div>

                </form>
              </div>
            </div>

            {/* Quick Mock Login for Testing - Only in Development */}
            {process.env.NEXT_PUBLIC_APP_ENV !== 'production' && process.env.NODE_ENV !== 'production' && (
            <div className="mt-6">
              <div className="bg-yellow-50 dark:bg-yellow-900/20 backdrop-blur-sm border-2 border-yellow-300 dark:border-yellow-700 rounded-xl p-4 shadow-lg">
                <h3 className="text-sm font-bold text-center text-yellow-800 dark:text-yellow-300 mb-3">
                  🧪 MOCK LOGIN (For Testing)
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-xs bg-yellow-100 hover:bg-yellow-200 dark:bg-yellow-900 dark:hover:bg-yellow-800 border-yellow-400 text-yellow-800 dark:text-yellow-200"
                    onClick={() => quickLogin('superadmin@test.com', 'super-admin')}
                    disabled={isLoading}
                  >
                    Super Admin
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-xs bg-blue-100 hover:bg-blue-200 dark:bg-blue-900 dark:hover:bg-blue-800 border-blue-400 text-blue-800 dark:text-blue-200"
                    onClick={() => quickLogin('admin@test.com', 'admin')}
                    disabled={isLoading}
                  >
                    Admin
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-xs bg-green-100 hover:bg-green-200 dark:bg-green-900 dark:hover:bg-green-800 border-green-400 text-green-800 dark:text-green-200"
                    onClick={() => quickLogin('hr@test.com', 'hr')}
                    disabled={isLoading}
                  >
                    HR
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-xs bg-purple-100 hover:bg-purple-200 dark:bg-purple-900 dark:hover:bg-purple-800 border-purple-400 text-purple-800 dark:text-purple-200"
                    onClick={() => quickLogin('manager@test.com', 'manager')}
                    disabled={isLoading}
                  >
                    Manager
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-xs bg-gray-100 hover:bg-gray-200 dark:bg-gray-900 dark:hover:bg-gray-800 border-gray-400 text-gray-800 dark:text-gray-200"
                    onClick={() => quickLogin('employee@test.com', 'employee')}
                    disabled={isLoading}
                  >
                    Employee
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-xs bg-orange-100 hover:bg-orange-200 dark:bg-orange-900 dark:hover:bg-orange-800 border-orange-400 text-orange-800 dark:text-orange-200"
                    onClick={() => quickLogin('moc@test.com', 'moc')}
                    disabled={isLoading}
                  >
                    MOC
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-xs bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900 dark:hover:bg-indigo-800 border-indigo-400 text-indigo-800 dark:text-indigo-200"
                    onClick={() => quickLogin('tenantadmin@test.com', 'tenant-admin')}
                    disabled={isLoading}
                  >
                    Tenant Admin
                  </Button>
                </div>
                <p className="text-xs text-center text-yellow-700 dark:text-yellow-400 mt-2">
                  Or use any email/password - mock login will work automatically
                </p>
              </div>
            </div>
            )}

            {/* Alternative Login Methods */}
            <div className="mt-8">
              <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-4 md:p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <h3 className="text-base md:text-lg font-bold text-center text-gray-900 dark:text-white mb-3 md:mb-4">
                  ALTERNATIVE LOGIN METHODS
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                  <Button 
                    variant="outline" 
                    className="flex items-center justify-center p-4 md:p-6 h-auto min-h-[60px] md:min-h-[80px] border-gray-300 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-400 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg w-full"
                    onClick={() => {
                      router.push('/auth/2fa')
                    }}
                  >
                    <Smartphone className="h-6 w-6 md:h-8 md:w-8 text-blue-500" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex items-center justify-center p-4 md:p-6 h-auto min-h-[60px] md:min-h-[80px] border-gray-300 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-400 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg w-full"
                    onClick={() => {
                      router.push('/auth/2fa')
                    }}
                  >
                    <Key className="h-6 w-6 md:h-8 md:w-8 text-green-500" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex items-center justify-center p-4 md:p-6 h-auto min-h-[60px] md:min-h-[80px] border-gray-300 dark:border-gray-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-400 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg w-full"
                    onClick={() => {
                      router.push('/auth/2fa')
                    }}
                  >
                    <Mail className="h-6 w-6 md:h-8 md:w-8 text-purple-500" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex items-center justify-center p-4 md:p-6 h-auto min-h-[60px] md:min-h-[80px] border-gray-300 dark:border-gray-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-400 text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg w-full"
                    onClick={() => {
                      alert('SSO Login - Coming Soon!')
                    }}
                  >
                    <Key className="h-6 w-6 md:h-8 md:w-8 text-orange-500" />
                  </Button>
                </div>
              </div>
            </div>


          </div>
        </div>
      </div>
    </div>
  )
}



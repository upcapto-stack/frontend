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
  User,
  Lock,
  Smartphone,
  Shield,
  AlertCircle,
  Mail,
  Key,
  Check} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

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
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Test credentials for easy login
      const testCredentials = [
        { email: 'admin@etelios.com', password: 'admin123', role: 'super-admin', name: 'Super Admin' },
        { email: 'hr@etelios.com', password: 'hr123', role: 'hr', name: 'HR Manager' },
        { email: 'employee@etelios.com', password: 'emp123', role: 'employee', name: 'Employee' },
        { email: 'manager@etelios.com', password: 'mgr123', role: 'manager', name: 'Manager' }
      ]
      
      const user = testCredentials.find(
        cred => cred.email === formData.email && cred.password === formData.password
      )
      
      if (user) {
        // Store user data
        localStorage.setItem('user', JSON.stringify({
          email: user.email,
          store: formData.store,
          role: user.role,
          name: user.name,
          loginTime: new Date().toISOString()
        }))
        
        // Redirect based on role
        switch (user.role) {
          case 'super-admin':
            router.push('/admin/super-admin')
            break
          case 'hr':
            router.push('/hr')
            break
          case 'employee':
            router.push('/employee-dashboard')
            break
          case 'manager':
            router.push('/dashboard/manager')
            break
          default:
            router.push('/dashboard')
        }
      } else {
        setErrors({ general: 'Invalid credentials. Please try again.' })
      }
    } catch (error) {
      console.error('Login error:', error)
      setErrors({ general: 'Login failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">🔐 LOGIN</h1>
            <p className="text-blue-100 text-lg">ETELIOS HRMS SYSTEM</p>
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
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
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

            {/* Alternative Login Methods */}
            <div className="mt-8">
              <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <h3 className="text-lg font-bold text-center text-gray-900 dark:text-white mb-4">
                  ALTERNATIVE LOGIN METHODS
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-400 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg"
                    onClick={() => router.push('/auth/2fa')}
                  >
                    <Smartphone className="h-6 w-6 mb-2 text-blue-500" />
                    <span className="text-sm">📱 Mobile Login</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-400 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg"
                    onClick={() => router.push('/auth/2fa')}
                  >
                    <Shield className="h-6 w-6 mb-2 text-green-500" />
                    <span className="text-sm">🔐 Biometric</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-400 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg"
                    onClick={() => router.push('/auth/2fa')}
                  >
                    <Mail className="h-6 w-6 mb-2 text-purple-500" />
                    <span className="text-sm">📧 Email OTP</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-400 text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg"
                    onClick={() => alert('SSO Login - Coming Soon!')}
                  >
                    <Key className="h-6 w-6 mb-2 text-orange-500" />
                    <span className="text-sm">🔑 SSO</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Test Credentials */}
            <div className="mt-8">
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <h3 className="text-lg font-bold text-center text-green-800 dark:text-green-300 mb-4">
                  🧪 TEST CREDENTIALS
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="font-medium text-green-800 dark:text-green-300">Super Admin:</div>
                    <div className="text-green-700 dark:text-green-200">admin@etelios.com / admin123</div>
                    <div className="font-medium text-green-800 dark:text-green-300">HR Manager:</div>
                    <div className="text-green-700 dark:text-green-200">hr@etelios.com / hr123</div>
                  </div>
                  <div className="space-y-2">
                    <div className="font-medium text-green-800 dark:text-green-300">Employee:</div>
                    <div className="text-green-700 dark:text-green-200">employee@etelios.com / emp123</div>
                    <div className="font-medium text-green-800 dark:text-green-300">Manager:</div>
                    <div className="text-green-700 dark:text-green-200">manager@etelios.com / mgr123</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}


'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { 
  Eye,
  EyeOff,
  User,
  Lock,
  Shield,
  AlertCircle,
  Mail,
  Key,
  Building2,
  Users,
  BarChart3,
  Settings,
  Crown,
  Briefcase,
  DollarSign,
  Store,
  UserCheck,
  TrendingUp,
  Zap,
  Star,
  CheckCircle,
  Check,
  Building} from 'lucide-react'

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
  const [showCredentials, setShowCredentials] = useState(false)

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
      
      // Comprehensive test credentials for all dashboards
      const testCredentials = [
        // Super Admin - God Mode Access
        { 
          email: 'superadmin@etelios.com', 
          password: 'SuperAdmin@2024!', 
          role: 'super-admin', 
          name: 'Super Admin',
          description: 'Complete system access',
          dashboard: '/admin/super-admin',
          icon: Crown,
          color: 'purple'
        },
        
        // Tenant Admin - Full Company Access
        { 
          email: 'admin@etelios.com', 
          password: 'Admin@2024!', 
          role: 'admin', 
          name: 'Tenant Admin',
          description: 'Company management',
          dashboard: '/tenant-admin',
          icon: Building2,
          color: 'blue'
        },
        
        // HR Manager - HR Module Access
        { 
          email: 'hr@etelios.com', 
          password: 'HR@2024!', 
          role: 'hr', 
          name: 'HR Manager',
          description: 'Human resources',
          dashboard: '/dashboard/hr',
          icon: Users,
          color: 'green'
        },
        
        // Finance Manager - Financial Access
        { 
          email: 'finance@etelios.com', 
          password: 'Finance@2024!', 
          role: 'finance', 
          name: 'Finance Manager',
          description: 'Financial management',
          dashboard: '/financial/dashboard',
          icon: DollarSign,
          color: 'emerald'
        },
        
        // Sales Manager - Sales Access
        { 
          email: 'sales@etelios.com', 
          password: 'Sales@2024!', 
          role: 'sales', 
          name: 'Sales Manager',
          description: 'Sales & POS',
          dashboard: '/sales/dashboard',
          icon: TrendingUp,
          color: 'orange'
        },
        
        // Store Manager - Store Operations
        { 
          email: 'store@etelios.com', 
          password: 'Store@2024!', 
          role: 'store', 
          name: 'Store Manager',
          description: 'Store operations',
          dashboard: '/store-dashboard',
          icon: Store,
          color: 'teal'
        },
        
        // Manager - Team Management
        { 
          email: 'manager@etelios.com', 
          password: 'Manager@2024!', 
          role: 'manager', 
          name: 'Department Manager',
          description: 'Team management',
          dashboard: '/dashboard/manager',
          icon: Briefcase,
          color: 'indigo'
        },
        
        // Employee - Personal Dashboard
        { 
          email: 'employee@etelios.com', 
          password: 'Employee@2024!', 
          role: 'employee', 
          name: 'Employee',
          description: 'Personal portal',
          dashboard: '/employee-dashboard',
          icon: UserCheck,
          color: 'slate'
        },
        
        // Accountant - Accounting Access
        { 
          email: 'accountant@etelios.com', 
          password: 'Accountant@2024!', 
          role: 'accountant', 
          name: 'Accountant',
          description: 'Accounting & books',
          dashboard: '/financial/accounting',
          icon: BarChart3,
          color: 'cyan'
        }
      ]
      
      const user = testCredentials.find(
        cred => cred.email === formData.email && cred.password === formData.password
      )
      
      if (user) {
        // Store user data
        localStorage.setItem('user', JSON.stringify({
          email: user.email,
          role: user.role,
          name: user.name,
          description: user.description,
          loginTime: new Date().toISOString(),
          dashboard: user.dashboard
        }))
        
        // Redirect to specific dashboard
        router.push(user.dashboard)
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

  const quickLogin = (email: string, password: string) => {
    setFormData(prev => ({ ...prev, email, password }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <Shield className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            🔐 ETELIOS ERP LOGIN
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Access All Dashboards & Modules
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Login Form */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-center">
              <h2 className="text-2xl font-bold text-white mb-2">LOGIN FORM</h2>
              <p className="text-blue-100">Enter your credentials to access dashboards</p>
            </div>

            <div className="p-8">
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

                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email Address:
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 shadow-md hover:shadow-lg transition-all duration-300 ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'}`}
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
                      className={`pl-10 pr-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 shadow-md hover:shadow-lg transition-all duration-300 ${errors.password ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'}`}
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
                    'LOGIN TO DASHBOARD'
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Demo Credentials & Quick Access */}
          <div className="space-y-6">
            {/* Demo Credentials */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-2">🧪 DEMO CREDENTIALS</h3>
                <p className="text-green-100">Click to auto-fill credentials</p>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 gap-3">
                  {/* Super Admin */}
                  <Button
                    onClick={() => quickLogin('superadmin@etelios.com', 'SuperAdmin@2024!')}
                    className="flex items-center justify-between p-4 h-auto bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center">
                      <Crown className="h-5 w-5 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">Super Admin</div>
                        <div className="text-xs opacity-90">Complete system access</div>
                      </div>
                    </div>
                    <Badge className="bg-purple-400 text-purple-900">GOD MODE</Badge>
                  </Button>

                  {/* Tenant Admin */}
                  <Button
                    onClick={() => quickLogin('admin@etelios.com', 'Admin@2024!')}
                    className="flex items-center justify-between p-4 h-auto bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center">
                      <Building2 className="h-5 w-5 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">Tenant Admin</div>
                        <div className="text-xs opacity-90">Company management</div>
                      </div>
                    </div>
                    <Badge className="bg-blue-400 text-blue-900">ADMIN</Badge>
                  </Button>

                  {/* HR Manager */}
                  <Button
                    onClick={() => quickLogin('hr@etelios.com', 'HR@2024!')}
                    className="flex items-center justify-between p-4 h-auto bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center">
                      <Users className="h-5 w-5 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">HR Manager</div>
                        <div className="text-xs opacity-90">Human resources</div>
                      </div>
                    </div>
                    <Badge className="bg-green-400 text-green-900">HR</Badge>
                  </Button>

                  {/* Finance Manager */}
                  <Button
                    onClick={() => quickLogin('finance@etelios.com', 'Finance@2024!')}
                    className="flex items-center justify-between p-4 h-auto bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center">
                      <DollarSign className="h-5 w-5 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">Finance Manager</div>
                        <div className="text-xs opacity-90">Financial management</div>
                      </div>
                    </div>
                    <Badge className="bg-emerald-400 text-emerald-900">FINANCE</Badge>
                  </Button>

                  {/* Sales Manager */}
                  <Button
                    onClick={() => quickLogin('sales@etelios.com', 'Sales@2024!')}
                    className="flex items-center justify-between p-4 h-auto bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center">
                      <TrendingUp className="h-5 w-5 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">Sales Manager</div>
                        <div className="text-xs opacity-90">Sales & POS</div>
                      </div>
                    </div>
                    <Badge className="bg-orange-400 text-orange-900">SALES</Badge>
                  </Button>

                  {/* Store Manager */}
                  <Button
                    onClick={() => quickLogin('store@etelios.com', 'Store@2024!')}
                    className="flex items-center justify-between p-4 h-auto bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center">
                      <Store className="h-5 w-5 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">Store Manager</div>
                        <div className="text-xs opacity-90">Store operations</div>
                      </div>
                    </div>
                    <Badge className="bg-teal-400 text-teal-900">STORE</Badge>
                  </Button>

                  {/* Manager */}
                  <Button
                    onClick={() => quickLogin('manager@etelios.com', 'Manager@2024!')}
                    className="flex items-center justify-between p-4 h-auto bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center">
                      <Briefcase className="h-5 w-5 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">Department Manager</div>
                        <div className="text-xs opacity-90">Team management</div>
                      </div>
                    </div>
                    <Badge className="bg-indigo-400 text-indigo-900">MANAGER</Badge>
                  </Button>

                  {/* Employee */}
                  <Button
                    onClick={() => quickLogin('employee@etelios.com', 'Employee@2024!')}
                    className="flex items-center justify-between p-4 h-auto bg-gradient-to-r from-slate-500 to-slate-600 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center">
                      <UserCheck className="h-5 w-5 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">Employee</div>
                        <div className="text-xs opacity-90">Personal portal</div>
                      </div>
                    </div>
                    <Badge className="bg-slate-400 text-slate-900">EMPLOYEE</Badge>
                  </Button>

                  {/* Accountant */}
                  <Button
                    onClick={() => quickLogin('accountant@etelios.com', 'Accountant@2024!')}
                    className="flex items-center justify-between p-4 h-auto bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center">
                      <BarChart3 className="h-5 w-5 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">Accountant</div>
                        <div className="text-xs opacity-90">Accounting & books</div>
                      </div>
                    </div>
                    <Badge className="bg-cyan-400 text-cyan-900">ACCOUNTING</Badge>
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Access to All Dashboards */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-2">🚀 QUICK ACCESS</h3>
                <p className="text-purple-100">Direct access to all dashboards</p>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => router.push('/admin/super-admin')}
                    className="flex flex-col items-center p-4 h-auto bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Crown className="h-6 w-6 mb-2" />
                    <span className="text-sm font-semibold">Super Admin</span>
                    <span className="text-xs opacity-90">God Mode</span>
                  </Button>

                  <Button
                    onClick={() => router.push('/tenant-admin')}
                    className="flex flex-col items-center p-4 h-auto bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Building2 className="h-6 w-6 mb-2" />
                    <span className="text-sm font-semibold">Tenant Admin</span>
                    <span className="text-xs opacity-90">Company</span>
                  </Button>

                  <Button
                    onClick={() => router.push('/dashboard/hr')}
                    className="flex flex-col items-center p-4 h-auto bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Users className="h-6 w-6 mb-2" />
                    <span className="text-sm font-semibold">HR Dashboard</span>
                    <span className="text-xs opacity-90">Human Resources</span>
                  </Button>

                  <Button
                    onClick={() => router.push('/financial/dashboard')}
                    className="flex flex-col items-center p-4 h-auto bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <DollarSign className="h-6 w-6 mb-2" />
                    <span className="text-sm font-semibold">Finance</span>
                    <span className="text-xs opacity-90">Financial</span>
                  </Button>

                  <Button
                    onClick={() => router.push('/sales/dashboard')}
                    className="flex flex-col items-center p-4 h-auto bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <TrendingUp className="h-6 w-6 mb-2" />
                    <span className="text-sm font-semibold">Sales</span>
                    <span className="text-xs opacity-90">Sales & POS</span>
                  </Button>

                  <Button
                    onClick={() => router.push('/store-dashboard')}
                    className="flex flex-col items-center p-4 h-auto bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Store className="h-6 w-6 mb-2" />
                    <span className="text-sm font-semibold">Store</span>
                    <span className="text-xs opacity-90">Operations</span>
                  </Button>

                  <Button
                    onClick={() => router.push('/dashboard/manager')}
                    className="flex flex-col items-center p-4 h-auto bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Briefcase className="h-6 w-6 mb-2" />
                    <span className="text-sm font-semibold">Manager</span>
                    <span className="text-xs opacity-90">Team Mgmt</span>
                  </Button>

                  <Button
                    onClick={() => router.push('/employee-dashboard')}
                    className="flex flex-col items-center p-4 h-auto bg-gradient-to-r from-slate-500 to-slate-600 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <UserCheck className="h-6 w-6 mb-2" />
                    <span className="text-sm font-semibold">Employee</span>
                    <span className="text-xs opacity-90">Personal</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            🔐 Secure Login System | 🚀 Access All Dashboards | 📊 Complete ERP System
          </p>
        </div>
      </div>
    </div>
  )
}


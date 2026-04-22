'use client'

import { useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Eye, EyeOff, Shield, User, Store, Crown, CheckCircle, AlertCircle, Check, User as UserIcon, Shield as ShieldIcon, Crown as CrownIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'
import { cn } from '../../utils/cn'
import { setAccessToken, setUserDataJson } from '@etelios/shared/lib/auth/tokenManager'
import { parseDefaultLandingPath, resolvePostLoginShellPath } from '@etelios/shared'

interface LoginCredentials {
  admin: { email: string; password: string; name: string; role: string }
  employee: { email: string; password: string; name: string; role: string }
  store: { email: string; password: string; name: string; role: string }
}

export default function RoleBasedLogin() {
  const [selectedRole, setSelectedRole] = useState<'admin' | 'employee' | 'store'>('admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const searchParams = useSearchParams()

  const tenantId = useMemo(() => {
    if (typeof window === 'undefined') return ''
    const fromQuery =
      searchParams?.get('tenantId') ||
      searchParams?.get('tenant') ||
      searchParams?.get('tenantSlug') ||
      ''
    if (fromQuery.trim()) return fromQuery.trim().toLowerCase()

    const fromStorage =
      localStorage.getItem('tenantId') ||
      localStorage.getItem('tenant_id') ||
      localStorage.getItem('tenant') ||
      ''
    if (fromStorage.trim()) return fromStorage.trim().toLowerCase()
    return ''
  }, [searchParams])

  const returnFromQuery = useMemo(
    () => parseDefaultLandingPath(searchParams?.get('returnTo') || searchParams?.get('returnUrl')),
    [searchParams]
  )

  // Role-based credentials
  const credentials: LoginCredentials = {
    admin: {
      email: 'admin@etelios.com',
      password: 'Admin@123',
      name: 'Company Admin',
      role: 'admin'
    },
    employee: {
      email: 'employee@etelios.com',
      password: 'Employee@123',
      name: 'John Employee',
      role: 'employee'
    },
    store: {
      email: 'store@etelios.com',
      password: 'Store@123',
      name: 'Store Manager',
      role: 'store'
    }
  }

  // Role configurations
  const roleConfigs = {
    admin: {
      title: 'Company admin login',
      description:
        "Your organization's top access — users, settings, and licensed modules (not platform / developer tools)",
      icon: Crown,
      color: 'from-red-600 to-pink-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800',
      textColor: 'text-red-400 dark:text-red-400',
      features: [
        'Licensed modules for your company',
        'Users & roles within your org',
        'Organization settings',
        'Analytics & reports',
      ]
    },
    employee: {
      title: 'Employee Login',
      description: 'Personal dashboard and tasks',
      icon: User,
      color: 'from-blue-600 to-cyan-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800',
      textColor: 'text-blue-400 dark:text-blue-400',
      features: [
        'Personal dashboard',
        'Task management',
        'Leave requests',
        'Performance tracking',
        'Profile management'
      ]
    },
    store: {
      title: 'Store Login',
      description: 'Store operations and management',
      icon: Store,
      color: 'from-green-600 to-emerald-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800',
      textColor: 'text-green-400 dark:text-green-400',
      features: [
        'POS terminal',
        'Inventory management',
        'Customer service',
        'Sales reports',
        'Store analytics'
      ]
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const roleCreds = credentials[selectedRole]
      
      // Use real API login instead of mock
      const loginResponse = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password,
          ...(tenantId ? { tenantId } : {}),
        }),
      })

      if (loginResponse.ok) {
        const data = await loginResponse.json()
        
        // Store real access token from backend
        if (data.accessToken || data.data?.accessToken) {
          const accessToken = data.accessToken || data.data?.accessToken
          setAccessToken(accessToken)
          console.log('✅ Stored real access token in localStorage')
        }
        
        // Store user data from backend response
        const userPayload = data.user || data.data?.user
        if (userPayload) {
          localStorage.setItem('user', JSON.stringify(userPayload))
          setUserDataJson(JSON.stringify(userPayload))
        }

        const serverRedirect = (data.redirectPath || data.data?.redirectPath || '').trim()
        const apiLanding = parseDefaultLandingPath(data.defaultLandingPath ?? data.data?.defaultLandingPath) ?? ''
        const clientPath = resolvePostLoginShellPath(userPayload ?? null)
        const redirectUrl = serverRedirect || apiLanding || returnFromQuery || clientPath || '/dashboard'

        router.replace(redirectUrl)
      } else {
        const errorData = await loginResponse.json().catch(() => ({}))
        setError(errorData.message || 'Invalid credentials. Please try again.')
      }
    } catch (err) {
      console.error('Login error:', err)
      setError('Login failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleRoleSelect = (role: 'admin' | 'employee' | 'store') => {
    setSelectedRole(role)
    setEmail(credentials[role].email)
    setPassword('')
    setError('')
  }

  const currentConfig = roleConfigs[selectedRole]
  const IconComponent = currentConfig.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Etelios Enterprise
          </h1>
          <p className="text-gray-200 text-lg">
            Role-based access control system
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Role Selection */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white mb-6">
              Select Your Role
            </h2>
            
            {Object.entries(roleConfigs).map(([role, config]) => {
              const IconComponent = config.icon
              const isSelected = selectedRole === role
              
              return (
                <button
                  key={role}
                  onClick={() => handleRoleSelect(role as 'admin' | 'employee' | 'store')}
                  className={cn(
                    "w-full p-6 rounded-xl border-2 transition-all duration-300 hover:shadow-lg",
                    isSelected 
                      ? `${config.bgColor} ${config.borderColor} shadow-lg` 
                      : "bg-white/10 backdrop-blur-sm border-white/20 hover:border-gray-300 dark:hover:border-gray-600"
                  )}
                >
                  <div className="flex items-center space-x-4">
                    <div className={cn(
                      "w-12 h-12 rounded-lg flex items-center justify-center",
                      isSelected 
                        ? `bg-gradient-to-r ${config.color}` 
                        : "bg-white/10"
                    )}>
                      <IconComponent className={cn(
                        "h-6 w-6",
                        isSelected ? "text-white" : "text-gray-200"
                      )} />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className={cn(
                        "text-lg font-semibold",
                        isSelected ? config.textColor : "text-white"
                      )}>
                        {config.title}
                      </h3>
                      <p className="text-sm text-gray-200">
                        {config.description}
                      </p>
                    </div>
                    {isSelected && (
                      <CheckCircle className="h-6 w-6 text-green-400" />
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Login Form */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-xl border border-white/20 p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-r",
                currentConfig.color
              )}>
                <IconComponent className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {currentConfig.title}
                </h2>
                <p className="text-gray-200">
                  {currentConfig.description}
                </p>
              </div>
            </div>

            {/* Features List */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-200 mb-3">
                Access Features:
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {currentConfig.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-gray-200">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="flex items-center space-x-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-red-400" />
                  <span className="text-sm text-red-400 dark:text-red-400">{error}</span>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/20 text-white placeholder-gray-300 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 pr-12 border border-white/30 rounded-lg bg-white/20 text-white placeholder-gray-300 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-200 hover:text-gray-200 dark:hover:text-gray-200"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={cn(
                  "w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2",
                  isLoading
                    ? "bg-gray-400 cursor-not-allowed"
                    : `bg-gradient-to-r ${currentConfig.color} hover:shadow-lg hover:scale-105 text-white`
                )}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <Shield className="h-5 w-5" />
                    <span>Sign In</span>
                  </>
                )}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-white/5 rounded-lg">
              <h4 className="text-sm font-semibold text-gray-200 mb-2">
                Demo Credentials:
              </h4>
              <div className="text-sm text-gray-200 space-y-1">
                <p><strong>Email:</strong> {credentials[selectedRole].email}</p>
                <p><strong>Password:</strong> {credentials[selectedRole].password}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

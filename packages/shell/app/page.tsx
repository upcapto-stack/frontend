'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Building2, Users, Shield, BarChart3, FileText, Calendar, Brain, Zap, Target, Sun, Moon, Monitor, ArrowRight, DollarSign, ShoppingCart, Package, Cpu, TrendingUp } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

export default function Home() {
  const { theme, setTheme } = useTheme()
  const router = useRouter()

  // Auto-redirect to login after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/auth/login')
    }, 3000)

    return () => clearTimeout(timer)
  }, [router])

  const features = [
    {
      name: 'HRMS Module',
      description: 'Complete human resource management system with employee lifecycle management',
      icon: Users,
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Finance Module',
      description: 'Comprehensive financial management and accounting system',
      icon: DollarSign,
      color: 'from-green-500 to-green-600'
    },
    {
      name: 'CRM Module',
      description: 'Customer relationship management and sales automation',
      icon: ShoppingCart,
      color: 'from-purple-500 to-purple-600'
    },
    {
      name: 'Inventory Management',
      description: 'Advanced inventory tracking and warehouse management',
      icon: Package,
      color: 'from-orange-500 to-orange-600'
    },
    {
      name: 'Etelios Core',
      description: 'Multi-tenant SaaS platform with role-based access control',
      icon: Building2,
      color: 'from-teal-500 to-teal-600'
    },
    {
      name: 'Future Predictive AI Brain',
      description: 'AI-powered analytics and predictive insights for business intelligence',
      icon: Brain,
      color: 'from-pink-500 to-pink-600'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-white/20 dark:border-gray-700/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">E</span>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">Etelios</span>
                  <div className="w-2 h-2 bg-teal-500 dark:bg-teal-400 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-300 font-medium">Your Digital Co-founder</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <button
                  onClick={() => setTheme('light')}
                  className={`p-2 rounded-md transition-all ${
                    theme === 'light' 
                      ? 'bg-white dark:bg-gray-600 shadow-md text-blue-600 dark:text-blue-400' 
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                  title="Light Mode"
                >
                  <Sun className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`p-2 rounded-md transition-all ${
                    theme === 'dark' 
                      ? 'bg-white dark:bg-gray-600 shadow-md text-blue-600 dark:text-blue-400' 
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                  title="Dark Mode"
                >
                  <Moon className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setTheme('system')}
                  className={`p-2 rounded-md transition-all ${
                    theme === 'system' 
                      ? 'bg-white dark:bg-gray-600 shadow-md text-blue-600 dark:text-blue-400' 
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                  title="System Theme"
                >
                  <Monitor className="h-4 w-4" />
                </button>
              </div>
              <button 
                onClick={() => router.push('/auth/login')}
                className="px-6 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-teal-500/10 dark:from-blue-500/20 dark:to-teal-500/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Welcome to <span className="text-blue-600 dark:text-blue-400 bg-gradient-to-r from-blue-600 to-blue-500 dark:from-blue-400 dark:to-blue-300 bg-clip-text text-transparent">Etelios</span>
            </h1>
            <p className="text-2xl font-bold text-gray-700 dark:text-gray-200 max-w-3xl mx-auto">
              Your Digital Co-founder
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => router.push('/auth/login')}
                className="px-8 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Get Started
                <ArrowRight className="h-4 w-4 ml-2 inline" />
              </button>
            </div>
            <p className="text-xl font-semibold text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mt-6">
              Your Business Has a Brain Now
            </p>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mt-2">
              Complete solution, one platform. Comprehensive microservices with AI-powered intelligence
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-full border border-blue-200 dark:border-blue-700">
                <Brain className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">AI-Powered</span>
              </div>
              <div className="flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 px-4 py-2 rounded-full border border-green-200 dark:border-green-700">
                <Cpu className="h-4 w-4 text-green-600 dark:text-green-400" />
                <span className="text-sm font-medium text-green-700 dark:text-green-300">Microservices</span>
              </div>
              <div className="flex items-center space-x-2 bg-purple-100 dark:bg-purple-900/30 px-4 py-2 rounded-full border border-purple-200 dark:border-purple-700">
                <TrendingUp className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                <span className="text-sm font-medium text-purple-700 dark:text-purple-300">Predictive Analytics</span>
              </div>
            </div>
            
            {/* Auto-redirect notice */}
            <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4 max-w-md mx-auto">
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Redirecting to login page in 3 seconds...
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">Our Microservices Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 hover:shadow-2xl"
            >
              <div className={`h-32 bg-gradient-to-r ${feature.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10 dark:bg-black/20"></div>
                <feature.icon className="h-16 w-16 text-white relative z-10 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-gray-900 dark:text-white">
                  {feature.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 text-center">
        <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
          <p className="text-sm text-gray-600 dark:text-gray-300">Built with ❤️ by upcapto</p>
          <p className="text-sm mt-2 text-gray-500 dark:text-gray-400">© 2025 Etelios. All rights reserved.</p>
          <div className="mt-4 flex items-center justify-center space-x-6 text-xs text-gray-500 dark:text-gray-400">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Support</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

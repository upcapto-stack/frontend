'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import Navigation from '@/components/Navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { safeFetch } from '@/lib/api-utils'
import { 
  Users, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Building2, 
  UserPlus, 
  Calendar,
  Award,
  BarChart3,
  Heart,
  Shield,
  Package,
  FileText,
  ArrowRightLeft,
  Eye,
  Edit,
  Download,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  XCircle
} from 'lucide-react'

export default function HRMSDashboard() {
  const [userRole, setUserRole] = useState('super-admin')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    newHires: 0,
    attendanceRate: 0,
    totalStores: 0,
    avgSalary: 0,
    pendingLeaves: 0,
    performanceScore: 0,
    totalPrograms: 0,
    activePrograms: 0,
    totalEnrolled: 0,
    avgCoverage: 0,
    totalCost: 0,
    satisfaction: 0
  })

  const [error, setError] = useState<string | null>(null)
  const [recentActivities, setRecentActivities] = useState<Array<{
    id: number
    type: string
    employee: string
    department: string
    time: string
    status: string
  }>>([])

  const [departments, setDepartments] = useState<Array<{
    name: string
    employees: number
    growth: number
    color?: string
  }>>([])

  // HR Modules - stats will be populated from fetched data (NO MOCK DATA)
  const [hrModules, setHrModules] = useState([
    {
      id: 'employees',
      title: 'Employee Management',
      description: 'Manage employee records, profiles, and lifecycle',
      icon: Users,
      color: 'bg-blue-500',
      href: '/employees',
      stats: { total: 0, new: 0 } // Will be updated from API
    },
    {
      id: 'attendance',
      title: 'Attendance & Geofencing',
      description: 'Track attendance, location-based check-ins, and time management',
      icon: Clock,
      color: 'bg-teal-500',
      href: '/attendance',
      stats: { present: 0, late: 0 } // Will be updated from API
    },
    {
      id: 'performance',
      title: 'Performance Management',
      description: 'Reviews, goals, and performance tracking',
      icon: Award,
      color: 'bg-purple-500',
      href: '/performance',
      stats: { rating: 0, reviews: 0 } // Will be updated from API
    },
    {
      id: 'recruitment',
      title: 'Recruitment',
      description: 'Hiring pipeline and candidate management',
      icon: UserPlus,
      color: 'bg-orange-500',
      href: '/recruitment',
      stats: { open: 0, hired: 0 } // Will be updated from API
    },
    {
      id: 'training',
      title: 'Training & Development',
      description: 'Learning programs and skill development',
      icon: Award,
      color: 'bg-indigo-500',
      href: '/training',
      stats: { programs: 0, completed: 0 } // Will be updated from API
    },
    {
      id: 'payroll',
      title: 'Payroll Management',
      description: 'Salary processing and compensation',
      icon: DollarSign,
      color: 'bg-emerald-500',
      href: '/payroll',
      stats: { processed: 0, pending: 0 } // Will be updated from API
    },
    {
      id: 'benefits',
      title: 'Benefits & Wellness',
      description: 'Employee benefits and wellness programs',
      icon: Heart,
      color: 'bg-pink-500',
      href: '/benefits',
      stats: { enrolled: 0, programs: 0 } // Will be updated from API
    },
    {
      id: 'compliance',
      title: 'Compliance & Legal',
      description: 'Legal compliance and policy management',
      icon: Shield,
      color: 'bg-red-500',
      href: '/compliance',
      stats: { compliance: 0, pending: 0 } // Will be updated from API
    }
  ])

  useEffect(() => {
    // Get user role from localStorage or session (client-side only)
    try {
      const role = typeof window !== 'undefined' ? (localStorage.getItem('userRole') || 'super-admin') : 'super-admin'
      setUserRole(role)
    } catch (error) {
      console.error('Error accessing localStorage:', error)
      setUserRole('super-admin')
    }
  }, [])

  // Fetch HR dashboard data from backend API
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true)
        // NO HARDCODED URL - All APIs use env variables via safeFetch
        // safeFetch automatically uses NEXT_PUBLIC_API_BASE_URL from env
        if (process.env.NEXT_PUBLIC_API_BASE_URL) {
          try {
            // Fetch HR dashboard stats
            const statsResponse = await safeFetch<{
              totalEmployees?: number
              activeEmployees?: number
              newHires?: number
              attendanceRate?: number
              totalStores?: number
              avgSalary?: number
              pendingLeaves?: number
              performanceScore?: number
              totalPrograms?: number
              activePrograms?: number
              totalEnrolled?: number
              avgCoverage?: number
              totalCost?: number
              satisfaction?: number
            }>('/api/hrms/dashboard/stats')

            if (statsResponse.success && statsResponse.data) {
              const fetchedStats = statsResponse.data
              setStats(prevStats => ({
                ...prevStats,
                ...fetchedStats
              }))
              
              // Update HR modules stats with real-time data
              setHrModules(prevModules => prevModules.map(module => {
                switch (module.id) {
                  case 'employees':
                    return { ...module, stats: { total: fetchedStats.totalEmployees || module.stats.total, new: fetchedStats.newHires || module.stats.new } }
                  case 'attendance':
                    return { ...module, stats: { present: fetchedStats.activeEmployees || module.stats.present, late: module.stats.late } }
                  case 'performance':
                    return { ...module, stats: { rating: fetchedStats.performanceScore || module.stats.rating, reviews: module.stats.reviews } }
                  case 'training':
                    return { ...module, stats: { programs: fetchedStats.totalPrograms || fetchedStats.activePrograms || module.stats.programs, completed: module.stats.completed } }
                  case 'payroll':
                    return { ...module, stats: { processed: fetchedStats.totalEmployees || module.stats.processed, pending: module.stats.pending } }
                  case 'benefits':
                    return { ...module, stats: { enrolled: fetchedStats.totalEnrolled || module.stats.enrolled, programs: fetchedStats.totalPrograms || fetchedStats.activePrograms || module.stats.programs } }
                  default:
                    return module
                }
              }))
            }

            // Fetch recent activities
            try {
              const activitiesResponse = await safeFetch<Array<{
                id: number
                type: string
                employee: string
                department: string
                time: string
                status: string
              }>>('/api/hrms/dashboard/recent-activities')

              if (activitiesResponse.success && activitiesResponse.data && Array.isArray(activitiesResponse.data)) {
                setRecentActivities(activitiesResponse.data)
              } else {
                // Log error but don't break the dashboard
                console.warn('Failed to fetch recent activities:', activitiesResponse.error || activitiesResponse.message)
                // Keep empty array or previous data
                setRecentActivities([])
              }
            } catch (error) {
              // Handle any unexpected errors
              console.error('Error fetching recent activities:', error)
              setRecentActivities([])
            }

            // Fetch department stats
            const departmentsResponse = await safeFetch<Array<{
              name: string
              employees: number
              growth: number
              color?: string
            }>>('/api/hrms/dashboard/departments')

            if (departmentsResponse.success && departmentsResponse.data && Array.isArray(departmentsResponse.data)) {
              // Preserve colors if not provided by API
              const colorMap: Record<string, string> = {
                'Optometry': 'bg-blue-500',
                'Sales': 'bg-green-500',
                'HR': 'bg-purple-500',
                'Technology': 'bg-orange-500',
                'Finance': 'bg-pink-500',
                'Marketing': 'bg-indigo-500',
                'Operations': 'bg-cyan-500'
              }
              setDepartments(departmentsResponse.data.map(dept => ({
                ...dept,
                color: dept.color || colorMap[dept.name] || 'bg-gray-500'
              })))
            }
          } catch (apiError) {
            // If API fails, show error - don't use mock data
            console.error('API fetch failed:', apiError)
            // Don't set error state - just log it and show empty/default data
            // This allows the dashboard to still render with default values
            console.warn('Dashboard will show default/empty data due to API errors')
          }
        } else {
          // No backend URL configured - show error
          console.error('No backend URL configured')
          setError('Backend API URL not configured')
        }
      } catch (error) {
        console.error('Error fetching HR dashboard data:', error)
        setError('Failed to load dashboard data')
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading HRMS Dashboard...</p>
          </div>
        </div>
      </AppLayout>
    )
  }
  
  return (
    <AppLayout>

      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              HRMS Dashboard
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-300">
              Complete Human Resource Management System
            </p>
          </div>
          <Navigation 
            showBackButton={true}
            backButtonText="← Back to Main Dashboard"
            className="flex-shrink-0"
          />
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-4 h-4 text-blue-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Total Employees</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.totalEmployees.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4 text-green-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Attendance Rate</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.attendanceRate}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-4 h-4 text-purple-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Avg Salary</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">₹{stats.avgSalary.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="w-4 h-4 text-orange-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Performance</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.performanceScore}/5</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">New Hires This Month</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.newHires}</p>
              </div>
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <UserPlus className="w-4 h-4 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Pending Leaves</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.pendingLeaves}</p>
              </div>
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <Calendar className="w-4 h-4 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 sm:col-span-2 lg:col-span-1">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Total Stores</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.totalStores}</p>
              </div>
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <Building2 className="w-4 h-4 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
        {/* Department Overview */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold text-slate-900 dark:text-white">Department Overview</CardTitle>
            <CardDescription className="text-xs text-slate-600 dark:text-slate-300">Employee distribution by department</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {departments.map((dept) => (
                <div key={dept.name} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="flex items-center space-x-2 min-w-0 flex-1">
                    <div className={`w-2 h-2 rounded-full ${dept.color} flex-shrink-0`}></div>
                    <span className="font-medium text-slate-900 dark:text-white text-xs truncate">{dept.name}</span>
                  </div>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <span className="text-xs text-slate-600 dark:text-slate-400">{dept.employees}</span>
                    <span className="text-xs font-medium text-green-600">+{dept.growth}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold text-slate-900 dark:text-white">Recent Activities</CardTitle>
            <CardDescription className="text-xs text-slate-600 dark:text-slate-300">Latest HR activities and updates</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-3 h-3 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-900 dark:text-white truncate">
                      {activity.type === 'hire' && 'New hire: '}
                      {activity.type === 'leave' && 'Leave request: '}
                      {activity.type === 'promotion' && 'Promotion: '}
                      {activity.type === 'training' && 'Training: '}
                      {activity.type === 'attendance' && 'Attendance: '}
                      {activity.employee}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{activity.department} • {activity.time}</p>
                  </div>
                  <span className={`px-1.5 py-0.5 text-xs font-medium rounded-full flex-shrink-0 ${
                    activity.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' :
                    activity.status === 'pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400' :
                    'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                  }`}>
                    {activity.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* HR Modules Grid */}
      <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-bold text-slate-900 dark:text-white">HR Management Modules</CardTitle>
          <CardDescription className="text-xs text-slate-600 dark:text-slate-300">Access all HR management features</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {hrModules.map((module) => {
              const Icon = module.icon
              return (
                <div
                  key={module.id}
                  onClick={() => router.push(module.href)}
                  className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 cursor-pointer transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <div className={`w-8 h-8 ${module.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white text-xs truncate">{module.title}</h3>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-2">{module.description}</p>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 dark:text-slate-400">Stats</span>
                    <span className="font-medium text-slate-900 dark:text-white truncate">
                      {Object.values(module.stats)[0]} {Object.keys(module.stats)[0]}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  )
}
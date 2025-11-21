'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '../../../hooks/useAuth'
import AdminLayout from '../../../components/layout/AdminLayout'
import { buildMicroserviceUrl, getHRMSUrl } from '../../../lib/microservice-urls'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { 
  User, Clock, Calendar, CheckCircle, AlertCircle, TrendingUp, BarChart3, 
  Activity, Award, Target, DollarSign, Heart, GraduationCap, FileText, 
  UserCircle, ArrowRight, LogIn, LogOut, History, Settings, 
  CreditCard, Receipt, BookOpen, BarChart, 
  CalendarDays, CalendarCheck, CalendarX, CalendarClock, 
  Wallet, PiggyBank, Target as TargetIcon, Zap, Download, Shield, Plus
} from 'lucide-react'

export default function EmployeeDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  
  // HRMS MFE Base URL - use helper function for consistency
  const HRMS_URL = getHRMSUrl()
  
  // Helper function to get HRMS MFE route
  const getHRMSRoute = (path: string) => buildMicroserviceUrl(HRMS_URL, path)
  
  // Handle navigation to HRMS MFE routes
  const handleNavigation = (href: string) => {
    if (href.startsWith('/')) {
      // Store referrer for back navigation
      sessionStorage.setItem('hrms_referrer', window.location.href)
      // Navigate to HRMS MFE
      window.location.href = getHRMSRoute(href)
    } else {
      router.push(href)
    }
  }
  
  // Employee-specific stats
  const employeeStats = {
    tasksCompleted: 23,
    tasksPending: 5,
    hoursWorked: 168,
    leaveBalance: 12,
    performanceScore: 4.2,
    projectsAssigned: 3,
    trainingCompleted: 8,
    achievements: 2
  }

  // Attendance Routes (8 routes) - HRMS MFE में existing routes
  const attendanceRoutes = [
    { name: 'Attendance Dashboard', href: '/attendance', icon: Clock, description: 'View attendance overview' },
    { name: 'Clock In', href: '/attendance/clock-in', icon: LogIn, description: 'Check in for today' },
    { name: 'Clock Out', href: '/attendance/clock-out', icon: LogOut, description: 'Check out for today' },
    { name: 'Attendance History', href: '/attendance/history', icon: History, description: 'View past attendance records' },
    { name: 'Mark Attendance', href: '/attendance/mark', icon: CheckCircle, description: 'Mark manual attendance' },
    { name: 'Timesheets', href: '/attendance/timesheets', icon: FileText, description: 'View timesheet details' },
    { name: 'Daily Records', href: '/attendance/daily-records', icon: CalendarDays, description: 'Daily attendance records' },
    { name: 'Check In/Out', href: '/attendance/check-in-out', icon: Activity, description: 'Quick check in/out' },
  ]

  // Leave Routes (8 routes) - HRMS MFE में existing routes
  const leaveRoutes = [
    { name: 'Leave Dashboard', href: '/leaves/dashboard', icon: Calendar, description: 'View leave overview' },
    { name: 'Apply Leave', href: '/leaves/apply', icon: CalendarCheck, description: 'Submit leave request' },
    { name: 'Leave Balance', href: '/leaves/balance', icon: Wallet, description: 'Check leave balance' },
    { name: 'Leave Calendar', href: '/leaves/calendar', icon: CalendarDays, description: 'View leave calendar' },
    { name: 'My Applications', href: '/leaves/applications', icon: FileText, description: 'View leave applications' },
    { name: 'Leave History', href: '/leaves', icon: History, description: 'View leave history' },
    { name: 'Leave Policies', href: '/hr/leave/policies', icon: Settings, description: 'View leave policies' },
    { name: 'Leave Reports', href: '/hr/leave/reports', icon: BarChart, description: 'View leave reports' },
  ]

  // Payroll Routes (12 routes) - HRMS MFE में existing routes
  const payrollRoutes = [
    { name: 'Payroll Dashboard', href: '/payroll', icon: DollarSign, description: 'View payroll overview' },
    { name: 'My Payslips', href: '/payroll/payslips', icon: Receipt, description: 'View all payslips' },
    { name: 'Self Service', href: '/payroll/self-service', icon: UserCircle, description: 'Payroll self service' },
    { name: 'Salary Details', href: '/payroll/employees', icon: Wallet, description: 'View salary details' },
    { name: 'Tax Information', href: '/payroll/payslips', icon: FileText, description: 'View tax details' },
    { name: 'Benefits', href: '/benefits', icon: Heart, description: 'View benefits' },
    { name: 'Deductions', href: '/payroll', icon: CreditCard, description: 'View deductions' },
    { name: 'Payroll History', href: '/payroll/payslips', icon: History, description: 'Payment history' },
    { name: 'Download Payslip', href: '/payroll/payslips', icon: Download, description: 'Download payslip PDF' },
    { name: 'Payroll Analytics', href: '/payroll/analytics', icon: BarChart3, description: 'Payroll analytics' },
    { name: 'Salary Slip Preview', href: '/payroll/payslips', icon: FileText, description: 'Preview payslip' },
    { name: 'Payroll Reports', href: '/payroll/reports', icon: BarChart, description: 'Payroll reports' },
  ]

  // Performance Routes (3 routes) - HRMS MFE में existing routes
  const performanceRoutes = [
    { name: 'Performance Dashboard', href: '/performance', icon: Target, description: 'View performance overview' },
    { name: 'My Performance', href: '/performance/employee', icon: Award, description: 'View my performance' },
    { name: 'Performance Reviews', href: '/performance/reviews', icon: FileText, description: 'View reviews' },
  ]

  // Training Routes (2 routes) - HRMS MFE में existing routes
  const trainingRoutes = [
    { name: 'Training Dashboard', href: '/training', icon: GraduationCap, description: 'View training programs' },
    { name: 'My Learning', href: '/training/learner', icon: BookOpen, description: 'View my learning progress' },
  ]

  // Benefits Routes (3 routes) - HRMS MFE में existing routes
  const benefitsRoutes = [
    { name: 'Benefits Dashboard', href: '/benefits', icon: Heart, description: 'View benefits overview' },
    { name: 'Self Service', href: '/benefits/self-service', icon: UserCircle, description: 'Benefits self service' },
    { name: 'Enroll in Benefits', href: '/benefits/enroll', icon: CheckCircle, description: 'Enroll in benefits' },
  ]

  // Profile Routes (2 routes)
  const profileRoutes = [
    { name: 'My Profile', href: '/employees', icon: UserCircle, description: 'View and edit profile (HRMS MFE)' },
    { name: 'Profile Settings', href: '/dashboard/employee', icon: Settings, description: 'Profile settings' },
  ]

  // Reports Routes (2 routes) - HRMS MFE में existing routes
  const reportsRoutes = [
    { name: 'My Reports', href: '/reports', icon: BarChart3, description: 'View personal reports' },
    { name: 'HR Reports', href: '/hr/reports', icon: FileText, description: 'View HR reports' },
  ]

  // Statutory Routes (3 routes) - HRMS MFE में employee self-service
  const statutoryRoutes = [
    { name: 'My Statutory Documents', href: '/statutory/my-documents', icon: FileText, description: 'View statutory documents' },
    { name: 'Form-16', href: '/statutory/form-16', icon: Shield, description: 'Download Form-16' },
    { name: 'Deductions', href: '/statutory/deductions', icon: DollarSign, description: 'View PF, ESI, TDS deductions' },
  ]

  // Incentive Routes (2 routes) - HRMS MFE में employee self-service
  const incentiveRoutes = [
    { name: 'My Incentive Claims', href: '/incentive/my-claims', icon: Award, description: 'View and track incentive claims' },
    { name: 'Submit Claim', href: '/incentive/claim', icon: Plus, description: 'Submit manual incentive claim' },
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <User className="w-8 h-8 mr-3 text-blue-400" />
                Employee Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">
                Access all your employee services and information
              </p>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Hours Worked</p>
                  <p className="text-2xl font-bold text-blue-600">{employeeStats.hoursWorked}h</p>
                </div>
                <Clock className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Leave Balance</p>
                  <p className="text-2xl font-bold text-green-600">{employeeStats.leaveBalance} days</p>
                </div>
                <Calendar className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Performance</p>
                  <p className="text-2xl font-bold text-purple-600">{employeeStats.performanceScore}/5</p>
                </div>
                <Award className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Tasks Completed</p>
                  <p className="text-2xl font-bold text-orange-600">{employeeStats.tasksCompleted}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Attendance Routes Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-6 w-6 text-blue-500" />
              Attendance Management (8 Routes)
            </CardTitle>
            <CardDescription>Access all attendance related features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {attendanceRoutes.map((route, index) => (
                <Button 
                  key={index}
                  variant="outline" 
                  onClick={() => handleNavigation(route.href)}
                  className="w-full h-auto flex flex-col items-start gap-2 p-4 hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer"
                >
                  <div className="flex items-center gap-2 w-full">
                    <route.icon className="h-5 w-5 text-blue-500" />
                    <span className="font-semibold text-left">{route.name}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-left">{route.description}</p>
                  <ArrowRight className="h-4 w-4 text-blue-500 self-end" />
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Leave Routes Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-6 w-6 text-green-500" />
              Leave Management (8 Routes)
            </CardTitle>
            <CardDescription>Manage your leave requests and balance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {leaveRoutes.map((route, index) => (
                <Button 
                  key={index}
                  variant="outline" 
                  onClick={() => handleNavigation(route.href)}
                  className="w-full h-auto flex flex-col items-start gap-2 p-4 hover:bg-green-50 dark:hover:bg-green-900/20 cursor-pointer"
                >
                  <div className="flex items-center gap-2 w-full">
                    <route.icon className="h-5 w-5 text-green-500" />
                    <span className="font-semibold text-left">{route.name}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-left">{route.description}</p>
                  <ArrowRight className="h-4 w-4 text-green-500 self-end" />
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payroll Routes Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-6 w-6 text-emerald-500" />
              Payroll Management (12 Routes)
            </CardTitle>
            <CardDescription>View payslips, salary details, and payroll information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {payrollRoutes.map((route, index) => (
                <Button 
                  key={index}
                  variant="outline" 
                  onClick={() => handleNavigation(route.href)}
                  className="w-full h-auto flex flex-col items-start gap-2 p-4 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 cursor-pointer"
                >
                  <div className="flex items-center gap-2 w-full">
                    <route.icon className="h-5 w-5 text-emerald-500" />
                    <span className="font-semibold text-left">{route.name}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-left">{route.description}</p>
                  <ArrowRight className="h-4 w-4 text-emerald-500 self-end" />
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Routes Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-6 w-6 text-purple-500" />
              Performance Management (3 Routes)
            </CardTitle>
            <CardDescription>Track your performance and reviews</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {performanceRoutes.map((route, index) => (
                <Button 
                  key={index}
                  variant="outline" 
                  onClick={() => handleNavigation(route.href)}
                  className="w-full h-auto flex flex-col items-start gap-2 p-4 hover:bg-purple-50 dark:hover:bg-purple-900/20 cursor-pointer"
                >
                  <div className="flex items-center gap-2 w-full">
                    <route.icon className="h-5 w-5 text-purple-500" />
                    <span className="font-semibold text-left">{route.name}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-left">{route.description}</p>
                  <ArrowRight className="h-4 w-4 text-purple-500 self-end" />
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Training Routes Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-indigo-500" />
              Training & Development (2 Routes)
            </CardTitle>
            <CardDescription>Access training programs and learning resources</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {trainingRoutes.map((route, index) => (
                <Button 
                  key={index}
                  variant="outline" 
                  onClick={() => handleNavigation(route.href)}
                  className="w-full h-auto flex flex-col items-start gap-2 p-4 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 cursor-pointer"
                >
                  <div className="flex items-center gap-2 w-full">
                    <route.icon className="h-5 w-5 text-indigo-500" />
                    <span className="font-semibold text-left">{route.name}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-left">{route.description}</p>
                  <ArrowRight className="h-4 w-4 text-indigo-500 self-end" />
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Benefits Routes Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-6 w-6 text-pink-500" />
              Benefits Management (3 Routes)
            </CardTitle>
            <CardDescription>View and manage employee benefits</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {benefitsRoutes.map((route, index) => (
                <Button 
                  key={index}
                  variant="outline" 
                  onClick={() => handleNavigation(route.href)}
                  className="w-full h-auto flex flex-col items-start gap-2 p-4 hover:bg-pink-50 dark:hover:bg-pink-900/20 cursor-pointer"
                >
                  <div className="flex items-center gap-2 w-full">
                    <route.icon className="h-5 w-5 text-pink-500" />
                    <span className="font-semibold text-left">{route.name}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-left">{route.description}</p>
                  <ArrowRight className="h-4 w-4 text-pink-500 self-end" />
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Profile & Reports Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile Routes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCircle className="h-6 w-6 text-cyan-500" />
                Profile Management (2 Routes)
              </CardTitle>
              <CardDescription>Manage your profile and settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4">
                {profileRoutes.map((route, index) => (
                  <Button 
                    key={index}
                    variant="outline" 
                    onClick={() => handleNavigation(route.href)}
                    className="w-full h-auto flex flex-col items-start gap-2 p-4 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 w-full">
                      <route.icon className="h-5 w-5 text-cyan-500" />
                      <span className="font-semibold text-left">{route.name}</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-left">{route.description}</p>
                    <ArrowRight className="h-4 w-4 text-cyan-500 self-end" />
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Reports Routes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-amber-500" />
                Reports (2 Routes)
              </CardTitle>
              <CardDescription>View your reports and analytics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4">
                {reportsRoutes.map((route, index) => (
                  <Button 
                    key={index}
                    variant="outline" 
                    onClick={() => handleNavigation(route.href)}
                    className="w-full h-auto flex flex-col items-start gap-2 p-4 hover:bg-amber-50 dark:hover:bg-amber-900/20 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 w-full">
                      <route.icon className="h-5 w-5 text-amber-500" />
                      <span className="font-semibold text-left">{route.name}</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-left">{route.description}</p>
                    <ArrowRight className="h-4 w-4 text-amber-500 self-end" />
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Statutory Routes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-purple-500" />
                Statutory Documents (3 Routes)
              </CardTitle>
              <CardDescription>Access your statutory documents and deductions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4">
                {statutoryRoutes.map((route, index) => (
                  <Button 
                    key={index}
                    variant="outline" 
                    onClick={() => handleNavigation(route.href)}
                    className="w-full h-auto flex flex-col items-start gap-2 p-4 hover:bg-purple-50 dark:hover:bg-purple-900/20 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 w-full">
                      <route.icon className="h-5 w-5 text-purple-500" />
                      <span className="font-semibold text-left">{route.name}</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-left">{route.description}</p>
                    <ArrowRight className="h-4 w-4 text-purple-500 self-end" />
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Incentive Routes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-6 w-6 text-yellow-500" />
                Incentive Claims (2 Routes)
              </CardTitle>
              <CardDescription>View and submit incentive claims</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4">
                {incentiveRoutes.map((route, index) => (
                  <Button 
                    key={index}
                    variant="outline" 
                    onClick={() => handleNavigation(route.href)}
                    className="w-full h-auto flex flex-col items-start gap-2 p-4 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 w-full">
                      <route.icon className="h-5 w-5 text-yellow-500" />
                      <span className="font-semibold text-left">{route.name}</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-left">{route.description}</p>
                    <ArrowRight className="h-4 w-4 text-yellow-500 self-end" />
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary Card */}
        <Card className="mt-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold mb-2">Total Employee Routes Available</h3>
                <p className="text-blue-100">All 42+ employee-centric routes from HRMS Micro-Frontend are now accessible from this dashboard</p>
                <p className="text-blue-200 text-sm mt-2">✅ Using existing HRMS MFE routes - No duplicate routes created!</p>
              </div>
              <Badge variant="secondary" className="bg-white/20 text-white text-lg px-4 py-2">
                42+ Routes
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
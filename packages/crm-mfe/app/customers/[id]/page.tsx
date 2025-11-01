'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Edit,
  Eye,
  Download,
  Mail as MailIcon,
  MessageSquare,
  Gift,
  DollarSign,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Heart,
  Building2,
  Bell,
  Search,
  Filter,
  MoreHorizontal,
  ChevronRight,
  Plus,
  RefreshCw,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Save,
  Send,
  Trash2,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon2,
  BarChart3 as BarChart3Icon,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  Plus as PlusIcon,
  RefreshCw as RefreshCwIcon,
  DollarSign as DollarSignIcon,
  Star as StarIcon,
  Crown as CrownIcon,
  Award as AwardIcon,
  Target as TargetIcon,
  Shield as ShieldIcon,
  Activity as ActivityIcon,
  Zap as ZapIcon,
  Heart as HeartIcon,
  Building2 as Building2Icon,
  MessageSquare as MessageSquareIcon,
  Send as SendIcon,
  Save as SaveIcon,
  Trash2 as Trash2Icon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  AlertCircle as AlertCircleIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Home as HomeIcon,
  Workflow as WorkflowIcon
} from 'lucide-react'

export default function CustomerDetailView({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [customer, setCustomer] = useState({
    id: 'CUST001',
    name: 'Raj Kumar',
    phone: '+91 98765 43210',
    email: 'raj@email.com',
    segment: 'Gold',
    value: '₹25,000',
    status: 'Active',
    firstName: 'Raj',
    lastName: 'Kumar',
    dateOfBirth: 'Jan 15, 1985',
    gender: 'Male',
    address: '123 Main Street, Mumbai, Maharashtra 400001',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001'
  })

  // Financial Summary
  const financialSummary = [
    {
      title: 'Total Value',
      value: '₹25,000',
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Loyalty Points',
      value: '1,250',
      change: '+150',
      trend: 'up',
      icon: Gift,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Wallet Balance',
      value: '₹5,000',
      change: '+500',
      trend: 'up',
      icon: Shield,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Last Purchase',
      value: '₹2,500',
      change: '-200',
      trend: 'down',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Recent Activities
  const recentActivities = [
    {
      time: 'Today, 10:30 AM',
      action: 'Made purchase of ₹2,500',
      type: 'success',
      icon: DollarSign
    },
    {
      time: 'Today, 09:15 AM',
      action: 'Earned 250 loyalty points',
      type: 'info',
      icon: Gift
    },
    {
      time: 'Yesterday, 16:20 PM',
      action: 'Redeemed 500 points for ₹500 discount',
      type: 'info',
      icon: Target
    },
    {
      time: 'Yesterday, 14:30 PM',
      action: 'Added family member: Priya Kumar',
      type: 'info',
      icon: Heart
    },
    {
      time: 'Yesterday, 12:45 PM',
      action: 'Received SMS notification',
      type: 'info',
      icon: Bell
    }
  ]

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Silver':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Bronze':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      case 'Platinum':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return Star
      case 'Silver':
        return Award
      case 'Bronze':
        return Target
      case 'Platinum':
        return Crown
      default:
        return Star
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Inactive':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return CheckCircle
      case 'Inactive':
        return Clock
      case 'Suspended':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Customer Details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const TierIcon = getTierIcon(customer.segment)
  const StatusIcon = getStatusIcon(customer.status)

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm/customers')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Customers</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👤 Customer Detail View</h1>
                  <p className="text-gray-600 dark:text-gray-300">View and manage customer information</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Edit,
  Eye,
  Download,
  Mail as MailIcon,
  MessageSquare,
  Gift,
  DollarSign,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Heart,
  Building2,
  Bell,
  Search,
  Filter,
  MoreHorizontal,
  ChevronRight,
  Plus,
  RefreshCw,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Save,
  Send,
  Trash2,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon2,
  BarChart3 as BarChart3Icon,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  Plus as PlusIcon,
  RefreshCw as RefreshCwIcon,
  DollarSign as DollarSignIcon,
  Star as StarIcon,
  Crown as CrownIcon,
  Award as AwardIcon,
  Target as TargetIcon,
  Shield as ShieldIcon,
  Activity as ActivityIcon,
  Zap as ZapIcon,
  Heart as HeartIcon,
  Building2 as Building2Icon,
  MessageSquare as MessageSquareIcon,
  Send as SendIcon,
  Save as SaveIcon,
  Trash2 as Trash2Icon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  AlertCircle as AlertCircleIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Home as HomeIcon,
  Workflow as WorkflowIcon
} from 'lucide-react'

export default function CustomerDetailView({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [customer, setCustomer] = useState({
    id: 'CUST001',
    name: 'Raj Kumar',
    phone: '+91 98765 43210',
    email: 'raj@email.com',
    segment: 'Gold',
    value: '₹25,000',
    status: 'Active',
    firstName: 'Raj',
    lastName: 'Kumar',
    dateOfBirth: 'Jan 15, 1985',
    gender: 'Male',
    address: '123 Main Street, Mumbai, Maharashtra 400001',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001'
  })

  // Financial Summary
  const financialSummary = [
    {
      title: 'Total Value',
      value: '₹25,000',
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Loyalty Points',
      value: '1,250',
      change: '+150',
      trend: 'up',
      icon: Gift,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Wallet Balance',
      value: '₹5,000',
      change: '+500',
      trend: 'up',
      icon: Shield,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Last Purchase',
      value: '₹2,500',
      change: '-200',
      trend: 'down',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Recent Activities
  const recentActivities = [
    {
      time: 'Today, 10:30 AM',
      action: 'Made purchase of ₹2,500',
      type: 'success',
      icon: DollarSign
    },
    {
      time: 'Today, 09:15 AM',
      action: 'Earned 250 loyalty points',
      type: 'info',
      icon: Gift
    },
    {
      time: 'Yesterday, 16:20 PM',
      action: 'Redeemed 500 points for ₹500 discount',
      type: 'info',
      icon: Target
    },
    {
      time: 'Yesterday, 14:30 PM',
      action: 'Added family member: Priya Kumar',
      type: 'info',
      icon: Heart
    },
    {
      time: 'Yesterday, 12:45 PM',
      action: 'Received SMS notification',
      type: 'info',
      icon: Bell
    }
  ]

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Silver':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Bronze':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      case 'Platinum':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return Star
      case 'Silver':
        return Award
      case 'Bronze':
        return Target
      case 'Platinum':
        return Crown
      default:
        return Star
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Inactive':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return CheckCircle
      case 'Inactive':
        return Clock
      case 'Suspended':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    
  const handleEditclassNameh4w4spanEditCustomerspan = () => {
    console.log('<Edit className="h-4 w-4" />
                  <span>Edit Customer</span> clicked');
    // TODO: Implement <Edit className="h-4 w-4" />
                  <span>Edit Customer</span> functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Customer Details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const TierIcon = getTierIcon(customer.segment)
  const StatusIcon = getStatusIcon(customer.status)

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm/customers')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Customers</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👤 Customer Detail View</h1>
                  <p className="text-gray-600 dark:text-gray-300">View and manage customer information</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleEditclassNameh4w4spanEditCustomerspan}>
                  <Edit className="h-4 w-4" />
                  <span>Edit Customer</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </div>
          </div>

          {/* Customer Header */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {customer.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{customer.name}</h2>
                    <Badge className={getTierColor(customer.segment)}>
                      <TierIcon className="h-3 w-3 mr-1" />
                      {customer.segment}
                    </Badge>
                    <Badge className={getStatusColor(customer.status)}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {customer.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Customer ID: {customer.id}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>{customer.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>{customer.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4" />
                      <span>Value: {customer.value}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Personal Information</CardTitle>
              <CardDescription>Customer personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">First Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.firstName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.lastName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date of Birth</Label>
                    <p className="text-gray-900 dark:text-white">{customer.dateOfBirth}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Gender</Label>
                    <p className="text-gray-900 dark:text-white">{customer.gender}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Address</Label>
                    <p className="text-gray-900 dark:text-white">{customer.address}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">City</Label>
                    <p className="text-gray-900 dark:text-white">{customer.city}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">State</Label>
                    <p className="text-gray-900 dark:text-white">{customer.state}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Pincode</Label>
                    <p className="text-gray-900 dark:text-white">{customer.pincode}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Edit className="h-4 w-4" />
                  <span>Edit Personal Info</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Financial Summary */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Financial Summary</CardTitle>
              <CardDescription>Customer financial information and transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {financialSummary.map((stat, index) => {
                  const IconComponent = stat.icon
                  return (
                    <div key={index} className={`${stat.bgColor} rounded-lg p-4 border-2 backdrop-blur-sm`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                          <p className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                          <div className="flex items-center mt-2">
                            {stat.trend === 'up' ? (
                              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                            )}
                            <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                              {stat.change}
                            </span>
                          </div>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${stat.color}`} />
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="w-full mt-3 text-xs">
                        {stat.title === 'Total Value' ? 'View Report' : 
                         stat.title === 'Loyalty Points' ? 'View History' : 
                         stat.title === 'Wallet Balance' ? 'View Wallet' : 'View Details'}
                      </Button>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Recent Activities</CardTitle>
              <CardDescription>Latest customer interactions and activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className={`p-2 rounded-lg ${
                        activity.type === 'success' ? 'bg-green-100 dark:bg-green-900/30' :
                        activity.type === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                        activity.type === 'error' ? 'bg-red-100 dark:bg-red-900/30' :
                        'bg-blue-100 dark:bg-blue-900/30'
                      }`}>
                        <IconComponent className={`h-4 w-4 ${
                          activity.type === 'success' ? 'text-green-600' :
                          activity.type === 'warning' ? 'text-yellow-600' :
                          activity.type === 'error' ? 'text-red-600' :
                          'text-blue-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 dark:text-white">{activity.action}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Activities
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Edit,
  Eye,
  Download,
  Mail as MailIcon,
  MessageSquare,
  Gift,
  DollarSign,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Heart,
  Building2,
  Bell,
  Search,
  Filter,
  MoreHorizontal,
  ChevronRight,
  Plus,
  RefreshCw,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Save,
  Send,
  Trash2,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon2,
  BarChart3 as BarChart3Icon,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  Plus as PlusIcon,
  RefreshCw as RefreshCwIcon,
  DollarSign as DollarSignIcon,
  Star as StarIcon,
  Crown as CrownIcon,
  Award as AwardIcon,
  Target as TargetIcon,
  Shield as ShieldIcon,
  Activity as ActivityIcon,
  Zap as ZapIcon,
  Heart as HeartIcon,
  Building2 as Building2Icon,
  MessageSquare as MessageSquareIcon,
  Send as SendIcon,
  Save as SaveIcon,
  Trash2 as Trash2Icon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  AlertCircle as AlertCircleIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Home as HomeIcon,
  Workflow as WorkflowIcon
} from 'lucide-react'

export default function CustomerDetailView({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [customer, setCustomer] = useState({
    id: 'CUST001',
    name: 'Raj Kumar',
    phone: '+91 98765 43210',
    email: 'raj@email.com',
    segment: 'Gold',
    value: '₹25,000',
    status: 'Active',
    firstName: 'Raj',
    lastName: 'Kumar',
    dateOfBirth: 'Jan 15, 1985',
    gender: 'Male',
    address: '123 Main Street, Mumbai, Maharashtra 400001',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001'
  })

  // Financial Summary
  const financialSummary = [
    {
      title: 'Total Value',
      value: '₹25,000',
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Loyalty Points',
      value: '1,250',
      change: '+150',
      trend: 'up',
      icon: Gift,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Wallet Balance',
      value: '₹5,000',
      change: '+500',
      trend: 'up',
      icon: Shield,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Last Purchase',
      value: '₹2,500',
      change: '-200',
      trend: 'down',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Recent Activities
  const recentActivities = [
    {
      time: 'Today, 10:30 AM',
      action: 'Made purchase of ₹2,500',
      type: 'success',
      icon: DollarSign
    },
    {
      time: 'Today, 09:15 AM',
      action: 'Earned 250 loyalty points',
      type: 'info',
      icon: Gift
    },
    {
      time: 'Yesterday, 16:20 PM',
      action: 'Redeemed 500 points for ₹500 discount',
      type: 'info',
      icon: Target
    },
    {
      time: 'Yesterday, 14:30 PM',
      action: 'Added family member: Priya Kumar',
      type: 'info',
      icon: Heart
    },
    {
      time: 'Yesterday, 12:45 PM',
      action: 'Received SMS notification',
      type: 'info',
      icon: Bell
    }
  ]

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Silver':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Bronze':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      case 'Platinum':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return Star
      case 'Silver':
        return Award
      case 'Bronze':
        return Target
      case 'Platinum':
        return Crown
      default:
        return Star
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Inactive':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return CheckCircle
      case 'Inactive':
        return Clock
      case 'Suspended':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    
  const handleMessageSquareclassNameh4w4mr2SendMessage = () => {
    console.log('<MessageSquare className="h-4 w-4 mr-2" />
                  Send Message clicked');
    // TODO: Implement <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Customer Details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const TierIcon = getTierIcon(customer.segment)
  const StatusIcon = getStatusIcon(customer.status)

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm/customers')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Customers</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👤 Customer Detail View</h1>
                  <p className="text-gray-600 dark:text-gray-300">View and manage customer information</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Edit className="h-4 w-4" />
                  <span>Edit Customer</span>
                </Button>
                <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleMessageSquareclassNameh4w4mr2SendMessage}>
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </div>
          </div>

          {/* Customer Header */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {customer.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{customer.name}</h2>
                    <Badge className={getTierColor(customer.segment)}>
                      <TierIcon className="h-3 w-3 mr-1" />
                      {customer.segment}
                    </Badge>
                    <Badge className={getStatusColor(customer.status)}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {customer.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Customer ID: {customer.id}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>{customer.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>{customer.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4" />
                      <span>Value: {customer.value}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Personal Information</CardTitle>
              <CardDescription>Customer personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">First Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.firstName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.lastName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date of Birth</Label>
                    <p className="text-gray-900 dark:text-white">{customer.dateOfBirth}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Gender</Label>
                    <p className="text-gray-900 dark:text-white">{customer.gender}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Address</Label>
                    <p className="text-gray-900 dark:text-white">{customer.address}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">City</Label>
                    <p className="text-gray-900 dark:text-white">{customer.city}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">State</Label>
                    <p className="text-gray-900 dark:text-white">{customer.state}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Pincode</Label>
                    <p className="text-gray-900 dark:text-white">{customer.pincode}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Edit className="h-4 w-4" />
                  <span>Edit Personal Info</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Financial Summary */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Financial Summary</CardTitle>
              <CardDescription>Customer financial information and transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {financialSummary.map((stat, index) => {
                  const IconComponent = stat.icon
                  return (
                    <div key={index} className={`${stat.bgColor} rounded-lg p-4 border-2 backdrop-blur-sm`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                          <p className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                          <div className="flex items-center mt-2">
                            {stat.trend === 'up' ? (
                              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                            )}
                            <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                              {stat.change}
                            </span>
                          </div>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${stat.color}`} />
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="w-full mt-3 text-xs">
                        {stat.title === 'Total Value' ? 'View Report' : 
                         stat.title === 'Loyalty Points' ? 'View History' : 
                         stat.title === 'Wallet Balance' ? 'View Wallet' : 'View Details'}
                      </Button>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Recent Activities</CardTitle>
              <CardDescription>Latest customer interactions and activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className={`p-2 rounded-lg ${
                        activity.type === 'success' ? 'bg-green-100 dark:bg-green-900/30' :
                        activity.type === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                        activity.type === 'error' ? 'bg-red-100 dark:bg-red-900/30' :
                        'bg-blue-100 dark:bg-blue-900/30'
                      }`}>
                        <IconComponent className={`h-4 w-4 ${
                          activity.type === 'success' ? 'text-green-600' :
                          activity.type === 'warning' ? 'text-yellow-600' :
                          activity.type === 'error' ? 'text-red-600' :
                          'text-blue-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 dark:text-white">{activity.action}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Activities
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

              </div>
            </div>
          </div>

          {/* Customer Header */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {customer.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{customer.name}</h2>
                    <Badge className={getTierColor(customer.segment)}>
                      <TierIcon className="h-3 w-3 mr-1" />
                      {customer.segment}
                    </Badge>
                    <Badge className={getStatusColor(customer.status)}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {customer.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Customer ID: {customer.id}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>{customer.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>{customer.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4" />
                      <span>Value: {customer.value}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Personal Information</CardTitle>
              <CardDescription>Customer personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">First Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.firstName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.lastName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date of Birth</Label>
                    <p className="text-gray-900 dark:text-white">{customer.dateOfBirth}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Gender</Label>
                    <p className="text-gray-900 dark:text-white">{customer.gender}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Address</Label>
                    <p className="text-gray-900 dark:text-white">{customer.address}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">City</Label>
                    <p className="text-gray-900 dark:text-white">{customer.city}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">State</Label>
                    <p className="text-gray-900 dark:text-white">{customer.state}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Pincode</Label>
                    <p className="text-gray-900 dark:text-white">{customer.pincode}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Edit,
  Eye,
  Download,
  Mail as MailIcon,
  MessageSquare,
  Gift,
  DollarSign,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Heart,
  Building2,
  Bell,
  Search,
  Filter,
  MoreHorizontal,
  ChevronRight,
  Plus,
  RefreshCw,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Save,
  Send,
  Trash2,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon2,
  BarChart3 as BarChart3Icon,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  Plus as PlusIcon,
  RefreshCw as RefreshCwIcon,
  DollarSign as DollarSignIcon,
  Star as StarIcon,
  Crown as CrownIcon,
  Award as AwardIcon,
  Target as TargetIcon,
  Shield as ShieldIcon,
  Activity as ActivityIcon,
  Zap as ZapIcon,
  Heart as HeartIcon,
  Building2 as Building2Icon,
  MessageSquare as MessageSquareIcon,
  Send as SendIcon,
  Save as SaveIcon,
  Trash2 as Trash2Icon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  AlertCircle as AlertCircleIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Home as HomeIcon,
  Workflow as WorkflowIcon
} from 'lucide-react'

export default function CustomerDetailView({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [customer, setCustomer] = useState({
    id: 'CUST001',
    name: 'Raj Kumar',
    phone: '+91 98765 43210',
    email: 'raj@email.com',
    segment: 'Gold',
    value: '₹25,000',
    status: 'Active',
    firstName: 'Raj',
    lastName: 'Kumar',
    dateOfBirth: 'Jan 15, 1985',
    gender: 'Male',
    address: '123 Main Street, Mumbai, Maharashtra 400001',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001'
  })

  // Financial Summary
  const financialSummary = [
    {
      title: 'Total Value',
      value: '₹25,000',
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Loyalty Points',
      value: '1,250',
      change: '+150',
      trend: 'up',
      icon: Gift,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Wallet Balance',
      value: '₹5,000',
      change: '+500',
      trend: 'up',
      icon: Shield,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Last Purchase',
      value: '₹2,500',
      change: '-200',
      trend: 'down',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Recent Activities
  const recentActivities = [
    {
      time: 'Today, 10:30 AM',
      action: 'Made purchase of ₹2,500',
      type: 'success',
      icon: DollarSign
    },
    {
      time: 'Today, 09:15 AM',
      action: 'Earned 250 loyalty points',
      type: 'info',
      icon: Gift
    },
    {
      time: 'Yesterday, 16:20 PM',
      action: 'Redeemed 500 points for ₹500 discount',
      type: 'info',
      icon: Target
    },
    {
      time: 'Yesterday, 14:30 PM',
      action: 'Added family member: Priya Kumar',
      type: 'info',
      icon: Heart
    },
    {
      time: 'Yesterday, 12:45 PM',
      action: 'Received SMS notification',
      type: 'info',
      icon: Bell
    }
  ]

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Silver':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Bronze':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      case 'Platinum':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return Star
      case 'Silver':
        return Award
      case 'Bronze':
        return Target
      case 'Platinum':
        return Crown
      default:
        return Star
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Inactive':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return CheckCircle
      case 'Inactive':
        return Clock
      case 'Suspended':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    
  const handleEditclassNameh4w4spanEditPersonalInfospan = () => {
    console.log('<Edit className="h-4 w-4" />
                  <span>Edit Personal Info</span> clicked');
    // TODO: Implement <Edit className="h-4 w-4" />
                  <span>Edit Personal Info</span> functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Customer Details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const TierIcon = getTierIcon(customer.segment)
  const StatusIcon = getStatusIcon(customer.status)

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm/customers')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Customers</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👤 Customer Detail View</h1>
                  <p className="text-gray-600 dark:text-gray-300">View and manage customer information</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Edit className="h-4 w-4" />
                  <span>Edit Customer</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </div>
          </div>

          {/* Customer Header */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {customer.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{customer.name}</h2>
                    <Badge className={getTierColor(customer.segment)}>
                      <TierIcon className="h-3 w-3 mr-1" />
                      {customer.segment}
                    </Badge>
                    <Badge className={getStatusColor(customer.status)}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {customer.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Customer ID: {customer.id}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>{customer.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>{customer.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4" />
                      <span>Value: {customer.value}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Personal Information</CardTitle>
              <CardDescription>Customer personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">First Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.firstName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.lastName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date of Birth</Label>
                    <p className="text-gray-900 dark:text-white">{customer.dateOfBirth}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Gender</Label>
                    <p className="text-gray-900 dark:text-white">{customer.gender}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Address</Label>
                    <p className="text-gray-900 dark:text-white">{customer.address}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">City</Label>
                    <p className="text-gray-900 dark:text-white">{customer.city}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">State</Label>
                    <p className="text-gray-900 dark:text-white">{customer.state}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Pincode</Label>
                    <p className="text-gray-900 dark:text-white">{customer.pincode}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleEditclassNameh4w4spanEditPersonalInfospan}>
                  <Edit className="h-4 w-4" />
                  <span>Edit Personal Info</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Financial Summary */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Financial Summary</CardTitle>
              <CardDescription>Customer financial information and transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {financialSummary.map((stat, index) => {
                  const IconComponent = stat.icon
                  return (
                    <div key={index} className={`${stat.bgColor} rounded-lg p-4 border-2 backdrop-blur-sm`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                          <p className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                          <div className="flex items-center mt-2">
                            {stat.trend === 'up' ? (
                              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                            )}
                            <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                              {stat.change}
                            </span>
                          </div>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${stat.color}`} />
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="w-full mt-3 text-xs">
                        {stat.title === 'Total Value' ? 'View Report' : 
                         stat.title === 'Loyalty Points' ? 'View History' : 
                         stat.title === 'Wallet Balance' ? 'View Wallet' : 'View Details'}
                      </Button>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Recent Activities</CardTitle>
              <CardDescription>Latest customer interactions and activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className={`p-2 rounded-lg ${
                        activity.type === 'success' ? 'bg-green-100 dark:bg-green-900/30' :
                        activity.type === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                        activity.type === 'error' ? 'bg-red-100 dark:bg-red-900/30' :
                        'bg-blue-100 dark:bg-blue-900/30'
                      }`}>
                        <IconComponent className={`h-4 w-4 ${
                          activity.type === 'success' ? 'text-green-600' :
                          activity.type === 'warning' ? 'text-yellow-600' :
                          activity.type === 'error' ? 'text-red-600' :
                          'text-blue-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 dark:text-white">{activity.action}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Activities
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

              </div>
            </CardContent>
          </Card>

          {/* Financial Summary */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Financial Summary</CardTitle>
              <CardDescription>Customer financial information and transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {financialSummary.map((stat, index) => {
                  const IconComponent = stat.icon
                  return (
                    <div key={index} className={`${stat.bgColor} rounded-lg p-4 border-2 backdrop-blur-sm`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                          <p className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                          <div className="flex items-center mt-2">
                            {stat.trend === 'up' ? (
                              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                            )}
                            <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                              {stat.change}
                            </span>
                          </div>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${stat.color}`} />
                        </div>
                      </div>
                      'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Edit,
  Eye,
  Download,
  Mail as MailIcon,
  MessageSquare,
  Gift,
  DollarSign,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Heart,
  Building2,
  Bell,
  Search,
  Filter,
  MoreHorizontal,
  ChevronRight,
  Plus,
  RefreshCw,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Save,
  Send,
  Trash2,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon2,
  BarChart3 as BarChart3Icon,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  Plus as PlusIcon,
  RefreshCw as RefreshCwIcon,
  DollarSign as DollarSignIcon,
  Star as StarIcon,
  Crown as CrownIcon,
  Award as AwardIcon,
  Target as TargetIcon,
  Shield as ShieldIcon,
  Activity as ActivityIcon,
  Zap as ZapIcon,
  Heart as HeartIcon,
  Building2 as Building2Icon,
  MessageSquare as MessageSquareIcon,
  Send as SendIcon,
  Save as SaveIcon,
  Trash2 as Trash2Icon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  AlertCircle as AlertCircleIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Home as HomeIcon,
  Workflow as WorkflowIcon
} from 'lucide-react'

export default function CustomerDetailView({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [customer, setCustomer] = useState({
    id: 'CUST001',
    name: 'Raj Kumar',
    phone: '+91 98765 43210',
    email: 'raj@email.com',
    segment: 'Gold',
    value: '₹25,000',
    status: 'Active',
    firstName: 'Raj',
    lastName: 'Kumar',
    dateOfBirth: 'Jan 15, 1985',
    gender: 'Male',
    address: '123 Main Street, Mumbai, Maharashtra 400001',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001'
  })

  // Financial Summary
  const financialSummary = [
    {
      title: 'Total Value',
      value: '₹25,000',
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Loyalty Points',
      value: '1,250',
      change: '+150',
      trend: 'up',
      icon: Gift,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Wallet Balance',
      value: '₹5,000',
      change: '+500',
      trend: 'up',
      icon: Shield,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Last Purchase',
      value: '₹2,500',
      change: '-200',
      trend: 'down',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Recent Activities
  const recentActivities = [
    {
      time: 'Today, 10:30 AM',
      action: 'Made purchase of ₹2,500',
      type: 'success',
      icon: DollarSign
    },
    {
      time: 'Today, 09:15 AM',
      action: 'Earned 250 loyalty points',
      type: 'info',
      icon: Gift
    },
    {
      time: 'Yesterday, 16:20 PM',
      action: 'Redeemed 500 points for ₹500 discount',
      type: 'info',
      icon: Target
    },
    {
      time: 'Yesterday, 14:30 PM',
      action: 'Added family member: Priya Kumar',
      type: 'info',
      icon: Heart
    },
    {
      time: 'Yesterday, 12:45 PM',
      action: 'Received SMS notification',
      type: 'info',
      icon: Bell
    }
  ]

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Silver':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Bronze':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      case 'Platinum':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return Star
      case 'Silver':
        return Award
      case 'Bronze':
        return Target
      case 'Platinum':
        return Crown
      default:
        return Star
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Inactive':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return CheckCircle
      case 'Inactive':
        return Clock
      case 'Suspended':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    
  const handleStattitleTotalValueViewReportstattitleLoyaltyPointsViewHistorystattitleWalletBalanceViewWalletViewDetails = () => {
    console.log('{stat.title === 'Total Value' ? 'View Report' : 
                         stat.title === 'Loyalty Points' ? 'View History' : 
                         stat.title === 'Wallet Balance' ? 'View Wallet' : 'View Details'} clicked');
    // TODO: Implement {stat.title === 'Total Value' ? 'View Report' : 
                         stat.title === 'Loyalty Points' ? 'View History' : 
                         stat.title === 'Wallet Balance' ? 'View Wallet' : 'View Details'} functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Customer Details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const TierIcon = getTierIcon(customer.segment)
  const StatusIcon = getStatusIcon(customer.status)

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm/customers')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Customers</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👤 Customer Detail View</h1>
                  <p className="text-gray-600 dark:text-gray-300">View and manage customer information</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Edit className="h-4 w-4" />
                  <span>Edit Customer</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </div>
          </div>

          {/* Customer Header */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {customer.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{customer.name}</h2>
                    <Badge className={getTierColor(customer.segment)}>
                      <TierIcon className="h-3 w-3 mr-1" />
                      {customer.segment}
                    </Badge>
                    <Badge className={getStatusColor(customer.status)}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {customer.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Customer ID: {customer.id}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>{customer.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>{customer.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4" />
                      <span>Value: {customer.value}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Personal Information</CardTitle>
              <CardDescription>Customer personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">First Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.firstName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.lastName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date of Birth</Label>
                    <p className="text-gray-900 dark:text-white">{customer.dateOfBirth}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Gender</Label>
                    <p className="text-gray-900 dark:text-white">{customer.gender}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Address</Label>
                    <p className="text-gray-900 dark:text-white">{customer.address}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">City</Label>
                    <p className="text-gray-900 dark:text-white">{customer.city}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">State</Label>
                    <p className="text-gray-900 dark:text-white">{customer.state}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Pincode</Label>
                    <p className="text-gray-900 dark:text-white">{customer.pincode}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Edit className="h-4 w-4" />
                  <span>Edit Personal Info</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Financial Summary */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Financial Summary</CardTitle>
              <CardDescription>Customer financial information and transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {financialSummary.map((stat, index) => {
                  const IconComponent = stat.icon
                  return (
                    <div key={index} className={`${stat.bgColor} rounded-lg p-4 border-2 backdrop-blur-sm`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                          <p className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                          <div className="flex items-center mt-2">
                            {stat.trend === 'up' ? (
                              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                            )}
                            <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                              {stat.change}
                            </span>
                          </div>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${stat.color}`} />
                        </div>
                      </div>
                      <Buttonvariant="ghost" size="sm" className="w-full mt-3 text-xs" onClick={handleStattitleTotalValueViewReportstattitleLoyaltyPointsViewHistorystattitleWalletBalanceViewWalletViewDetails}>
                        {stat.title === 'Total Value' ? 'View Report' : 
                         stat.title === 'Loyalty Points' ? 'View History' : 
                         stat.title === 'Wallet Balance' ? 'View Wallet' : 'View Details'}
                      </Button>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Recent Activities</CardTitle>
              <CardDescription>Latest customer interactions and activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className={`p-2 rounded-lg ${
                        activity.type === 'success' ? 'bg-green-100 dark:bg-green-900/30' :
                        activity.type === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                        activity.type === 'error' ? 'bg-red-100 dark:bg-red-900/30' :
                        'bg-blue-100 dark:bg-blue-900/30'
                      }`}>
                        <IconComponent className={`h-4 w-4 ${
                          activity.type === 'success' ? 'text-green-600' :
                          activity.type === 'warning' ? 'text-yellow-600' :
                          activity.type === 'error' ? 'text-red-600' :
                          'text-blue-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 dark:text-white">{activity.action}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Activities
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Recent Activities</CardTitle>
              <CardDescription>Latest customer interactions and activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className={`p-2 rounded-lg ${
                        activity.type === 'success' ? 'bg-green-100 dark:bg-green-900/30' :
                        activity.type === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                        activity.type === 'error' ? 'bg-red-100 dark:bg-red-900/30' :
                        'bg-blue-100 dark:bg-blue-900/30'
                      }`}>
                        <IconComponent className={`h-4 w-4 ${
                          activity.type === 'success' ? 'text-green-600' :
                          activity.type === 'warning' ? 'text-yellow-600' :
                          activity.type === 'error' ? 'text-red-600' :
                          'text-blue-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 dark:text-white">{activity.action}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Edit,
  Eye,
  Download,
  Mail as MailIcon,
  MessageSquare,
  Gift,
  DollarSign,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Heart,
  Building2,
  Bell,
  Search,
  Filter,
  MoreHorizontal,
  ChevronRight,
  Plus,
  RefreshCw,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Save,
  Send,
  Trash2,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon2,
  BarChart3 as BarChart3Icon,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  Plus as PlusIcon,
  RefreshCw as RefreshCwIcon,
  DollarSign as DollarSignIcon,
  Star as StarIcon,
  Crown as CrownIcon,
  Award as AwardIcon,
  Target as TargetIcon,
  Shield as ShieldIcon,
  Activity as ActivityIcon,
  Zap as ZapIcon,
  Heart as HeartIcon,
  Building2 as Building2Icon,
  MessageSquare as MessageSquareIcon,
  Send as SendIcon,
  Save as SaveIcon,
  Trash2 as Trash2Icon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  AlertCircle as AlertCircleIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Home as HomeIcon,
  Workflow as WorkflowIcon
} from 'lucide-react'

export default function CustomerDetailView({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [customer, setCustomer] = useState({
    id: 'CUST001',
    name: 'Raj Kumar',
    phone: '+91 98765 43210',
    email: 'raj@email.com',
    segment: 'Gold',
    value: '₹25,000',
    status: 'Active',
    firstName: 'Raj',
    lastName: 'Kumar',
    dateOfBirth: 'Jan 15, 1985',
    gender: 'Male',
    address: '123 Main Street, Mumbai, Maharashtra 400001',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001'
  })

  // Financial Summary
  const financialSummary = [
    {
      title: 'Total Value',
      value: '₹25,000',
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Loyalty Points',
      value: '1,250',
      change: '+150',
      trend: 'up',
      icon: Gift,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Wallet Balance',
      value: '₹5,000',
      change: '+500',
      trend: 'up',
      icon: Shield,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Last Purchase',
      value: '₹2,500',
      change: '-200',
      trend: 'down',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Recent Activities
  const recentActivities = [
    {
      time: 'Today, 10:30 AM',
      action: 'Made purchase of ₹2,500',
      type: 'success',
      icon: DollarSign
    },
    {
      time: 'Today, 09:15 AM',
      action: 'Earned 250 loyalty points',
      type: 'info',
      icon: Gift
    },
    {
      time: 'Yesterday, 16:20 PM',
      action: 'Redeemed 500 points for ₹500 discount',
      type: 'info',
      icon: Target
    },
    {
      time: 'Yesterday, 14:30 PM',
      action: 'Added family member: Priya Kumar',
      type: 'info',
      icon: Heart
    },
    {
      time: 'Yesterday, 12:45 PM',
      action: 'Received SMS notification',
      type: 'info',
      icon: Bell
    }
  ]

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Silver':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Bronze':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      case 'Platinum':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return Star
      case 'Silver':
        return Award
      case 'Bronze':
        return Target
      case 'Platinum':
        return Crown
      default:
        return Star
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Inactive':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      case 'Suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return CheckCircle
      case 'Inactive':
        return Clock
      case 'Suspended':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    
  const handleViewAllActivities = () => {
    console.log('View All Activities clicked');
    // TODO: Implement View All Activities functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Customer Details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const TierIcon = getTierIcon(customer.segment)
  const StatusIcon = getStatusIcon(customer.status)

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm/customers')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Customers</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👤 Customer Detail View</h1>
                  <p className="text-gray-600 dark:text-gray-300">View and manage customer information</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Edit className="h-4 w-4" />
                  <span>Edit Customer</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </div>
          </div>

          {/* Customer Header */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {customer.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{customer.name}</h2>
                    <Badge className={getTierColor(customer.segment)}>
                      <TierIcon className="h-3 w-3 mr-1" />
                      {customer.segment}
                    </Badge>
                    <Badge className={getStatusColor(customer.status)}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {customer.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Customer ID: {customer.id}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>{customer.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>{customer.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4" />
                      <span>Value: {customer.value}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Personal Information</CardTitle>
              <CardDescription>Customer personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">First Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.firstName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</Label>
                    <p className="text-gray-900 dark:text-white">{customer.lastName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date of Birth</Label>
                    <p className="text-gray-900 dark:text-white">{customer.dateOfBirth}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Gender</Label>
                    <p className="text-gray-900 dark:text-white">{customer.gender}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Address</Label>
                    <p className="text-gray-900 dark:text-white">{customer.address}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">City</Label>
                    <p className="text-gray-900 dark:text-white">{customer.city}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">State</Label>
                    <p className="text-gray-900 dark:text-white">{customer.state}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Pincode</Label>
                    <p className="text-gray-900 dark:text-white">{customer.pincode}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Edit className="h-4 w-4" />
                  <span>Edit Personal Info</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Financial Summary */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Financial Summary</CardTitle>
              <CardDescription>Customer financial information and transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {financialSummary.map((stat, index) => {
                  const IconComponent = stat.icon
                  return (
                    <div key={index} className={`${stat.bgColor} rounded-lg p-4 border-2 backdrop-blur-sm`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                          <p className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                          <div className="flex items-center mt-2">
                            {stat.trend === 'up' ? (
                              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                            )}
                            <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                              {stat.change}
                            </span>
                          </div>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${stat.color}`} />
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="w-full mt-3 text-xs">
                        {stat.title === 'Total Value' ? 'View Report' : 
                         stat.title === 'Loyalty Points' ? 'View History' : 
                         stat.title === 'Wallet Balance' ? 'View Wallet' : 'View Details'}
                      </Button>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Recent Activities</CardTitle>
              <CardDescription>Latest customer interactions and activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className={`p-2 rounded-lg ${
                        activity.type === 'success' ? 'bg-green-100 dark:bg-green-900/30' :
                        activity.type === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                        activity.type === 'error' ? 'bg-red-100 dark:bg-red-900/30' :
                        'bg-blue-100 dark:bg-blue-900/30'
                      }`}>
                        <IconComponent className={`h-4 w-4 ${
                          activity.type === 'success' ? 'text-green-600' :
                          activity.type === 'warning' ? 'text-yellow-600' :
                          activity.type === 'error' ? 'text-red-600' :
                          'text-blue-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 dark:text-white">{activity.action}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <Buttonvariant="outline" className="w-full mt-4" onClick={handleViewAllActivities}>
                View All Activities
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

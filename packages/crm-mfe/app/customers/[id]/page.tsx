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
                <Button variant="outline">Edit</Button>
                <Button variant="outline">Share</Button>
              </div>
            </div>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Customer Information</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Customer details will be displayed here.</p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

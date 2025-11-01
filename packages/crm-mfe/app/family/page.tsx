'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Heart,
  Users,
  UserPlus,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  DollarSign,
  Gift,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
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
  Workflow as WorkflowIcon,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon,
  BarChart3 as BarChart3Icon
} from 'lucide-react'

export default function FamilyManagement() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFamily, setSelectedFamily] = useState(null)

  // Family Statistics
  const familyStats = [
    {
      title: 'Total Families',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Family Members',
      value: '3,500',
      change: '+8.1%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Families',
      value: '1,180',
      change: '+2.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Avg Family Size',
      value: '2.8',
      change: '+0.1',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Family Data
  const families = [
    {
      id: 'FAM001',
      name: 'Kumar Family',
      primaryMember: 'Raj Kumar',
      members: 4,
      totalValue: '₹45,000',
      status: 'Active',
      lastActivity: 'Today, 10:30 AM',
      membersList: [
        { name: 'Raj Kumar', role: 'Primary', phone: '+91 98765 43210', email: 'raj@email.com' },
        { name: 'Priya Kumar', role: 'Spouse', phone: '+91 98765 43211', email: 'priya@email.com' },
        { name: 'Arjun Kumar', role: 'Son', phone: '+91 98765 43212', email: 'arjun@email.com' },
        { name: 'Kavya Kumar', role: 'Daughter', phone: '+91 98765 43213', email: 'kavya@email.com' }
      ]
    },
    {
      id: 'FAM002',
      name: 'Sharma Family',
      primaryMember: 'Amit Sharma',
      members: 3,
      totalValue: '₹32,000',
      status: 'Active',
      lastActivity: 'Yesterday, 16:20 PM',
      membersList: [
        { name: 'Amit Sharma', role: 'Primary', phone: '+91 98765 43220', email: 'amit@email.com' },
        { name: 'Sunita Sharma', role: 'Spouse', phone: '+91 98765 43221', email: 'sunita@email.com' },
        { name: 'Rohit Sharma', role: 'Son', phone: '+91 98765 43222', email: 'rohit@email.com' }
      ]
    },
    {
      id: 'FAM003',
      name: 'Patel Family',
      primaryMember: 'Vikram Patel',
      members: 5,
      totalValue: '₹58,000',
      status: 'Active',
      lastActivity: 'Yesterday, 14:30 PM',
      membersList: [
        { name: 'Vikram Patel', role: 'Primary', phone: '+91 98765 43230', email: 'vikram@email.com' },
        { name: 'Meera Patel', role: 'Spouse', phone: '+91 98765 43231', email: 'meera@email.com' },
        { name: 'Karan Patel', role: 'Son', phone: '+91 98765 43232', email: 'karan@email.com' },
        { name: 'Priya Patel', role: 'Daughter', phone: '+91 98765 43233', email: 'priya@email.com' },
        { name: 'Grandma Patel', role: 'Mother', phone: '+91 98765 43234', email: 'grandma@email.com' }
      ]
    }
  ]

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
            <p className="text-slate-600 dark:text-slate-400">Loading Family Management...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-pink-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to CRM</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👨‍👩‍👧‍👦 Family Management</h1>
                  <p className="text-gray-600 dark:text-gray-300">Manage customer families and relationships</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Heart,
  Users,
  UserPlus,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  DollarSign,
  Gift,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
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
  Workflow as WorkflowIcon,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon,
  BarChart3 as BarChart3Icon
} from 'lucide-react'

export default function FamilyManagement() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFamily, setSelectedFamily] = useState(null)

  // Family Statistics
  const familyStats = [
    {
      title: 'Total Families',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Family Members',
      value: '3,500',
      change: '+8.1%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Families',
      value: '1,180',
      change: '+2.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Avg Family Size',
      value: '2.8',
      change: '+0.1',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Family Data
  const families = [
    {
      id: 'FAM001',
      name: 'Kumar Family',
      primaryMember: 'Raj Kumar',
      members: 4,
      totalValue: '₹45,000',
      status: 'Active',
      lastActivity: 'Today, 10:30 AM',
      membersList: [
        { name: 'Raj Kumar', role: 'Primary', phone: '+91 98765 43210', email: 'raj@email.com' },
        { name: 'Priya Kumar', role: 'Spouse', phone: '+91 98765 43211', email: 'priya@email.com' },
        { name: 'Arjun Kumar', role: 'Son', phone: '+91 98765 43212', email: 'arjun@email.com' },
        { name: 'Kavya Kumar', role: 'Daughter', phone: '+91 98765 43213', email: 'kavya@email.com' }
      ]
    },
    {
      id: 'FAM002',
      name: 'Sharma Family',
      primaryMember: 'Amit Sharma',
      members: 3,
      totalValue: '₹32,000',
      status: 'Active',
      lastActivity: 'Yesterday, 16:20 PM',
      membersList: [
        { name: 'Amit Sharma', role: 'Primary', phone: '+91 98765 43220', email: 'amit@email.com' },
        { name: 'Sunita Sharma', role: 'Spouse', phone: '+91 98765 43221', email: 'sunita@email.com' },
        { name: 'Rohit Sharma', role: 'Son', phone: '+91 98765 43222', email: 'rohit@email.com' }
      ]
    },
    {
      id: 'FAM003',
      name: 'Patel Family',
      primaryMember: 'Vikram Patel',
      members: 5,
      totalValue: '₹58,000',
      status: 'Active',
      lastActivity: 'Yesterday, 14:30 PM',
      membersList: [
        { name: 'Vikram Patel', role: 'Primary', phone: '+91 98765 43230', email: 'vikram@email.com' },
        { name: 'Meera Patel', role: 'Spouse', phone: '+91 98765 43231', email: 'meera@email.com' },
        { name: 'Karan Patel', role: 'Son', phone: '+91 98765 43232', email: 'karan@email.com' },
        { name: 'Priya Patel', role: 'Daughter', phone: '+91 98765 43233', email: 'priya@email.com' },
        { name: 'Grandma Patel', role: 'Mother', phone: '+91 98765 43234', email: 'grandma@email.com' }
      ]
    }
  ]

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
    
  const handleDownloadclassNameh4w4spanExportspan = () => {
    console.log('<Download className="h-4 w-4" />
                  <span>Export</span> clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                  <span>Export</span> functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Family Management...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-pink-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to CRM</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👨‍👩‍👧‍👦 Family Management</h1>
                  <p className="text-gray-600 dark:text-gray-300">Manage customer families and relationships</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleDownloadclassNameh4w4spanExportspan}>
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Family
                </Button>
              </div>
            </div>
          </div>

          {/* Family Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {familyStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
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
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Search families..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-pink-500 focus:ring-pink-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <RefreshCw className="h-4 w-4" />
                    <span>Refresh</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Families Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Family Directory</CardTitle>
              <CardDescription>Manage customer families and their relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {families.map((family) => {
                  const StatusIcon = getStatusIcon(family.status)
                  return (
                    <div key={family.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {family.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{family.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Primary: {family.primaryMember}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(family.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {family.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.members} Members</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Value: {family.totalValue}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.lastActivity}</span>
                        </div>
                      </div>

                      {/* Family Members */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Family Members</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {family.membersList.map((member, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {member.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{member.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Button variant="ghost" size="sm">
                                  <Phone className="h-3 w-3" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Mail className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Heart,
  Users,
  UserPlus,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  DollarSign,
  Gift,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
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
  Workflow as WorkflowIcon,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon,
  BarChart3 as BarChart3Icon
} from 'lucide-react'

export default function FamilyManagement() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFamily, setSelectedFamily] = useState(null)

  // Family Statistics
  const familyStats = [
    {
      title: 'Total Families',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Family Members',
      value: '3,500',
      change: '+8.1%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Families',
      value: '1,180',
      change: '+2.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Avg Family Size',
      value: '2.8',
      change: '+0.1',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Family Data
  const families = [
    {
      id: 'FAM001',
      name: 'Kumar Family',
      primaryMember: 'Raj Kumar',
      members: 4,
      totalValue: '₹45,000',
      status: 'Active',
      lastActivity: 'Today, 10:30 AM',
      membersList: [
        { name: 'Raj Kumar', role: 'Primary', phone: '+91 98765 43210', email: 'raj@email.com' },
        { name: 'Priya Kumar', role: 'Spouse', phone: '+91 98765 43211', email: 'priya@email.com' },
        { name: 'Arjun Kumar', role: 'Son', phone: '+91 98765 43212', email: 'arjun@email.com' },
        { name: 'Kavya Kumar', role: 'Daughter', phone: '+91 98765 43213', email: 'kavya@email.com' }
      ]
    },
    {
      id: 'FAM002',
      name: 'Sharma Family',
      primaryMember: 'Amit Sharma',
      members: 3,
      totalValue: '₹32,000',
      status: 'Active',
      lastActivity: 'Yesterday, 16:20 PM',
      membersList: [
        { name: 'Amit Sharma', role: 'Primary', phone: '+91 98765 43220', email: 'amit@email.com' },
        { name: 'Sunita Sharma', role: 'Spouse', phone: '+91 98765 43221', email: 'sunita@email.com' },
        { name: 'Rohit Sharma', role: 'Son', phone: '+91 98765 43222', email: 'rohit@email.com' }
      ]
    },
    {
      id: 'FAM003',
      name: 'Patel Family',
      primaryMember: 'Vikram Patel',
      members: 5,
      totalValue: '₹58,000',
      status: 'Active',
      lastActivity: 'Yesterday, 14:30 PM',
      membersList: [
        { name: 'Vikram Patel', role: 'Primary', phone: '+91 98765 43230', email: 'vikram@email.com' },
        { name: 'Meera Patel', role: 'Spouse', phone: '+91 98765 43231', email: 'meera@email.com' },
        { name: 'Karan Patel', role: 'Son', phone: '+91 98765 43232', email: 'karan@email.com' },
        { name: 'Priya Patel', role: 'Daughter', phone: '+91 98765 43233', email: 'priya@email.com' },
        { name: 'Grandma Patel', role: 'Mother', phone: '+91 98765 43234', email: 'grandma@email.com' }
      ]
    }
  ]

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
    
  const handlePlusclassNameh4w4mr2AddFamily = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
                  Add Family clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
                  Add Family functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Family Management...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-pink-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to CRM</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👨‍👩‍👧‍👦 Family Management</h1>
                  <p className="text-gray-600 dark:text-gray-300">Manage customer families and relationships</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <ButtonclassName="bg-pink-600 hover:bg-pink-700 text-white" onClick={handlePlusclassNameh4w4mr2AddFamily}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Family
                </Button>
              </div>
            </div>
          </div>

          {/* Family Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {familyStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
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
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Search families..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-pink-500 focus:ring-pink-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <RefreshCw className="h-4 w-4" />
                    <span>Refresh</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Families Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Family Directory</CardTitle>
              <CardDescription>Manage customer families and their relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {families.map((family) => {
                  const StatusIcon = getStatusIcon(family.status)
                  return (
                    <div key={family.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {family.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{family.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Primary: {family.primaryMember}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(family.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {family.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.members} Members</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Value: {family.totalValue}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.lastActivity}</span>
                        </div>
                      </div>

                      {/* Family Members */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Family Members</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {family.membersList.map((member, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {member.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{member.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Button variant="ghost" size="sm">
                                  <Phone className="h-3 w-3" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Mail className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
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

          {/* Family Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {familyStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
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
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Search families..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-pink-500 focus:ring-pink-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Heart,
  Users,
  UserPlus,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  DollarSign,
  Gift,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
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
  Workflow as WorkflowIcon,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon,
  BarChart3 as BarChart3Icon
} from 'lucide-react'

export default function FamilyManagement() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFamily, setSelectedFamily] = useState(null)

  // Family Statistics
  const familyStats = [
    {
      title: 'Total Families',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Family Members',
      value: '3,500',
      change: '+8.1%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Families',
      value: '1,180',
      change: '+2.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Avg Family Size',
      value: '2.8',
      change: '+0.1',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Family Data
  const families = [
    {
      id: 'FAM001',
      name: 'Kumar Family',
      primaryMember: 'Raj Kumar',
      members: 4,
      totalValue: '₹45,000',
      status: 'Active',
      lastActivity: 'Today, 10:30 AM',
      membersList: [
        { name: 'Raj Kumar', role: 'Primary', phone: '+91 98765 43210', email: 'raj@email.com' },
        { name: 'Priya Kumar', role: 'Spouse', phone: '+91 98765 43211', email: 'priya@email.com' },
        { name: 'Arjun Kumar', role: 'Son', phone: '+91 98765 43212', email: 'arjun@email.com' },
        { name: 'Kavya Kumar', role: 'Daughter', phone: '+91 98765 43213', email: 'kavya@email.com' }
      ]
    },
    {
      id: 'FAM002',
      name: 'Sharma Family',
      primaryMember: 'Amit Sharma',
      members: 3,
      totalValue: '₹32,000',
      status: 'Active',
      lastActivity: 'Yesterday, 16:20 PM',
      membersList: [
        { name: 'Amit Sharma', role: 'Primary', phone: '+91 98765 43220', email: 'amit@email.com' },
        { name: 'Sunita Sharma', role: 'Spouse', phone: '+91 98765 43221', email: 'sunita@email.com' },
        { name: 'Rohit Sharma', role: 'Son', phone: '+91 98765 43222', email: 'rohit@email.com' }
      ]
    },
    {
      id: 'FAM003',
      name: 'Patel Family',
      primaryMember: 'Vikram Patel',
      members: 5,
      totalValue: '₹58,000',
      status: 'Active',
      lastActivity: 'Yesterday, 14:30 PM',
      membersList: [
        { name: 'Vikram Patel', role: 'Primary', phone: '+91 98765 43230', email: 'vikram@email.com' },
        { name: 'Meera Patel', role: 'Spouse', phone: '+91 98765 43231', email: 'meera@email.com' },
        { name: 'Karan Patel', role: 'Son', phone: '+91 98765 43232', email: 'karan@email.com' },
        { name: 'Priya Patel', role: 'Daughter', phone: '+91 98765 43233', email: 'priya@email.com' },
        { name: 'Grandma Patel', role: 'Mother', phone: '+91 98765 43234', email: 'grandma@email.com' }
      ]
    }
  ]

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
    
  const handleFilterclassNameh4w4spanFiltersspan = () => {
    console.log('<Filter className="h-4 w-4" />
                    <span>Filters</span> clicked');
    // TODO: Implement <Filter className="h-4 w-4" />
                    <span>Filters</span> functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Family Management...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-pink-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to CRM</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👨‍👩‍👧‍👦 Family Management</h1>
                  <p className="text-gray-600 dark:text-gray-300">Manage customer families and relationships</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Family
                </Button>
              </div>
            </div>
          </div>

          {/* Family Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {familyStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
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
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Search families..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-pink-500 focus:ring-pink-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleFilterclassNameh4w4spanFiltersspan}>
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <RefreshCw className="h-4 w-4" />
                    <span>Refresh</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Families Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Family Directory</CardTitle>
              <CardDescription>Manage customer families and their relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {families.map((family) => {
                  const StatusIcon = getStatusIcon(family.status)
                  return (
                    <div key={family.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {family.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{family.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Primary: {family.primaryMember}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(family.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {family.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.members} Members</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Value: {family.totalValue}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.lastActivity}</span>
                        </div>
                      </div>

                      {/* Family Members */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Family Members</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {family.membersList.map((member, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {member.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{member.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Button variant="ghost" size="sm">
                                  <Phone className="h-3 w-3" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Mail className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Heart,
  Users,
  UserPlus,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  DollarSign,
  Gift,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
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
  Workflow as WorkflowIcon,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon,
  BarChart3 as BarChart3Icon
} from 'lucide-react'

export default function FamilyManagement() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFamily, setSelectedFamily] = useState(null)

  // Family Statistics
  const familyStats = [
    {
      title: 'Total Families',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Family Members',
      value: '3,500',
      change: '+8.1%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Families',
      value: '1,180',
      change: '+2.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Avg Family Size',
      value: '2.8',
      change: '+0.1',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Family Data
  const families = [
    {
      id: 'FAM001',
      name: 'Kumar Family',
      primaryMember: 'Raj Kumar',
      members: 4,
      totalValue: '₹45,000',
      status: 'Active',
      lastActivity: 'Today, 10:30 AM',
      membersList: [
        { name: 'Raj Kumar', role: 'Primary', phone: '+91 98765 43210', email: 'raj@email.com' },
        { name: 'Priya Kumar', role: 'Spouse', phone: '+91 98765 43211', email: 'priya@email.com' },
        { name: 'Arjun Kumar', role: 'Son', phone: '+91 98765 43212', email: 'arjun@email.com' },
        { name: 'Kavya Kumar', role: 'Daughter', phone: '+91 98765 43213', email: 'kavya@email.com' }
      ]
    },
    {
      id: 'FAM002',
      name: 'Sharma Family',
      primaryMember: 'Amit Sharma',
      members: 3,
      totalValue: '₹32,000',
      status: 'Active',
      lastActivity: 'Yesterday, 16:20 PM',
      membersList: [
        { name: 'Amit Sharma', role: 'Primary', phone: '+91 98765 43220', email: 'amit@email.com' },
        { name: 'Sunita Sharma', role: 'Spouse', phone: '+91 98765 43221', email: 'sunita@email.com' },
        { name: 'Rohit Sharma', role: 'Son', phone: '+91 98765 43222', email: 'rohit@email.com' }
      ]
    },
    {
      id: 'FAM003',
      name: 'Patel Family',
      primaryMember: 'Vikram Patel',
      members: 5,
      totalValue: '₹58,000',
      status: 'Active',
      lastActivity: 'Yesterday, 14:30 PM',
      membersList: [
        { name: 'Vikram Patel', role: 'Primary', phone: '+91 98765 43230', email: 'vikram@email.com' },
        { name: 'Meera Patel', role: 'Spouse', phone: '+91 98765 43231', email: 'meera@email.com' },
        { name: 'Karan Patel', role: 'Son', phone: '+91 98765 43232', email: 'karan@email.com' },
        { name: 'Priya Patel', role: 'Daughter', phone: '+91 98765 43233', email: 'priya@email.com' },
        { name: 'Grandma Patel', role: 'Mother', phone: '+91 98765 43234', email: 'grandma@email.com' }
      ]
    }
  ]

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
    
  const handleRefreshCwclassNameh4w4spanRefreshspan = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                    <span>Refresh</span> clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                    <span>Refresh</span> functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Family Management...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-pink-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to CRM</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👨‍👩‍👧‍👦 Family Management</h1>
                  <p className="text-gray-600 dark:text-gray-300">Manage customer families and relationships</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Family
                </Button>
              </div>
            </div>
          </div>

          {/* Family Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {familyStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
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
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Search families..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-pink-500 focus:ring-pink-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </Button>
                  <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleRefreshCwclassNameh4w4spanRefreshspan}>
                    <RefreshCw className="h-4 w-4" />
                    <span>Refresh</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Families Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Family Directory</CardTitle>
              <CardDescription>Manage customer families and their relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {families.map((family) => {
                  const StatusIcon = getStatusIcon(family.status)
                  return (
                    <div key={family.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {family.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{family.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Primary: {family.primaryMember}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(family.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {family.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.members} Members</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Value: {family.totalValue}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.lastActivity}</span>
                        </div>
                      </div>

                      {/* Family Members */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Family Members</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {family.membersList.map((member, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {member.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{member.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Button variant="ghost" size="sm">
                                  <Phone className="h-3 w-3" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Mail className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

                </div>
              </div>
            </CardContent>
          </Card>

          {/* Families Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Family Directory</CardTitle>
              <CardDescription>Manage customer families and their relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {families.map((family) => {
                  const StatusIcon = getStatusIcon(family.status)
                  return (
                    <div key={family.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {family.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{family.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Primary: {family.primaryMember}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(family.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {family.status}
                          </Badge>
                          'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Heart,
  Users,
  UserPlus,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  DollarSign,
  Gift,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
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
  Workflow as WorkflowIcon,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon,
  BarChart3 as BarChart3Icon
} from 'lucide-react'

export default function FamilyManagement() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFamily, setSelectedFamily] = useState(null)

  // Family Statistics
  const familyStats = [
    {
      title: 'Total Families',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Family Members',
      value: '3,500',
      change: '+8.1%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Families',
      value: '1,180',
      change: '+2.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Avg Family Size',
      value: '2.8',
      change: '+0.1',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Family Data
  const families = [
    {
      id: 'FAM001',
      name: 'Kumar Family',
      primaryMember: 'Raj Kumar',
      members: 4,
      totalValue: '₹45,000',
      status: 'Active',
      lastActivity: 'Today, 10:30 AM',
      membersList: [
        { name: 'Raj Kumar', role: 'Primary', phone: '+91 98765 43210', email: 'raj@email.com' },
        { name: 'Priya Kumar', role: 'Spouse', phone: '+91 98765 43211', email: 'priya@email.com' },
        { name: 'Arjun Kumar', role: 'Son', phone: '+91 98765 43212', email: 'arjun@email.com' },
        { name: 'Kavya Kumar', role: 'Daughter', phone: '+91 98765 43213', email: 'kavya@email.com' }
      ]
    },
    {
      id: 'FAM002',
      name: 'Sharma Family',
      primaryMember: 'Amit Sharma',
      members: 3,
      totalValue: '₹32,000',
      status: 'Active',
      lastActivity: 'Yesterday, 16:20 PM',
      membersList: [
        { name: 'Amit Sharma', role: 'Primary', phone: '+91 98765 43220', email: 'amit@email.com' },
        { name: 'Sunita Sharma', role: 'Spouse', phone: '+91 98765 43221', email: 'sunita@email.com' },
        { name: 'Rohit Sharma', role: 'Son', phone: '+91 98765 43222', email: 'rohit@email.com' }
      ]
    },
    {
      id: 'FAM003',
      name: 'Patel Family',
      primaryMember: 'Vikram Patel',
      members: 5,
      totalValue: '₹58,000',
      status: 'Active',
      lastActivity: 'Yesterday, 14:30 PM',
      membersList: [
        { name: 'Vikram Patel', role: 'Primary', phone: '+91 98765 43230', email: 'vikram@email.com' },
        { name: 'Meera Patel', role: 'Spouse', phone: '+91 98765 43231', email: 'meera@email.com' },
        { name: 'Karan Patel', role: 'Son', phone: '+91 98765 43232', email: 'karan@email.com' },
        { name: 'Priya Patel', role: 'Daughter', phone: '+91 98765 43233', email: 'priya@email.com' },
        { name: 'Grandma Patel', role: 'Mother', phone: '+91 98765 43234', email: 'grandma@email.com' }
      ]
    }
  ]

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
    
  const handleEyeclassNameh4w4 = () => {
    console.log('<Eye className="h-4 w-4" /> clicked');
    // TODO: Implement <Eye className="h-4 w-4" /> functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Family Management...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-pink-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to CRM</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👨‍👩‍👧‍👦 Family Management</h1>
                  <p className="text-gray-600 dark:text-gray-300">Manage customer families and relationships</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Family
                </Button>
              </div>
            </div>
          </div>

          {/* Family Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {familyStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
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
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Search families..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-pink-500 focus:ring-pink-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <RefreshCw className="h-4 w-4" />
                    <span>Refresh</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Families Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Family Directory</CardTitle>
              <CardDescription>Manage customer families and their relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {families.map((family) => {
                  const StatusIcon = getStatusIcon(family.status)
                  return (
                    <div key={family.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {family.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{family.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Primary: {family.primaryMember}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(family.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {family.status}
                          </Badge>
                          <Buttonvariant="outline" size="sm" onClick={handleEyeclassNameh4w4}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.members} Members</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Value: {family.totalValue}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.lastActivity}</span>
                        </div>
                      </div>

                      {/* Family Members */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Family Members</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {family.membersList.map((member, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {member.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{member.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Button variant="ghost" size="sm">
                                  <Phone className="h-3 w-3" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Mail className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Heart,
  Users,
  UserPlus,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  DollarSign,
  Gift,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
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
  Workflow as WorkflowIcon,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon,
  BarChart3 as BarChart3Icon
} from 'lucide-react'

export default function FamilyManagement() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFamily, setSelectedFamily] = useState(null)

  // Family Statistics
  const familyStats = [
    {
      title: 'Total Families',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Family Members',
      value: '3,500',
      change: '+8.1%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Families',
      value: '1,180',
      change: '+2.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Avg Family Size',
      value: '2.8',
      change: '+0.1',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Family Data
  const families = [
    {
      id: 'FAM001',
      name: 'Kumar Family',
      primaryMember: 'Raj Kumar',
      members: 4,
      totalValue: '₹45,000',
      status: 'Active',
      lastActivity: 'Today, 10:30 AM',
      membersList: [
        { name: 'Raj Kumar', role: 'Primary', phone: '+91 98765 43210', email: 'raj@email.com' },
        { name: 'Priya Kumar', role: 'Spouse', phone: '+91 98765 43211', email: 'priya@email.com' },
        { name: 'Arjun Kumar', role: 'Son', phone: '+91 98765 43212', email: 'arjun@email.com' },
        { name: 'Kavya Kumar', role: 'Daughter', phone: '+91 98765 43213', email: 'kavya@email.com' }
      ]
    },
    {
      id: 'FAM002',
      name: 'Sharma Family',
      primaryMember: 'Amit Sharma',
      members: 3,
      totalValue: '₹32,000',
      status: 'Active',
      lastActivity: 'Yesterday, 16:20 PM',
      membersList: [
        { name: 'Amit Sharma', role: 'Primary', phone: '+91 98765 43220', email: 'amit@email.com' },
        { name: 'Sunita Sharma', role: 'Spouse', phone: '+91 98765 43221', email: 'sunita@email.com' },
        { name: 'Rohit Sharma', role: 'Son', phone: '+91 98765 43222', email: 'rohit@email.com' }
      ]
    },
    {
      id: 'FAM003',
      name: 'Patel Family',
      primaryMember: 'Vikram Patel',
      members: 5,
      totalValue: '₹58,000',
      status: 'Active',
      lastActivity: 'Yesterday, 14:30 PM',
      membersList: [
        { name: 'Vikram Patel', role: 'Primary', phone: '+91 98765 43230', email: 'vikram@email.com' },
        { name: 'Meera Patel', role: 'Spouse', phone: '+91 98765 43231', email: 'meera@email.com' },
        { name: 'Karan Patel', role: 'Son', phone: '+91 98765 43232', email: 'karan@email.com' },
        { name: 'Priya Patel', role: 'Daughter', phone: '+91 98765 43233', email: 'priya@email.com' },
        { name: 'Grandma Patel', role: 'Mother', phone: '+91 98765 43234', email: 'grandma@email.com' }
      ]
    }
  ]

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
    
  const handleEditclassNameh4w4 = () => {
    console.log('<Edit className="h-4 w-4" /> clicked');
    // TODO: Implement <Edit className="h-4 w-4" /> functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Family Management...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-pink-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to CRM</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👨‍👩‍👧‍👦 Family Management</h1>
                  <p className="text-gray-600 dark:text-gray-300">Manage customer families and relationships</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Family
                </Button>
              </div>
            </div>
          </div>

          {/* Family Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {familyStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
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
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Search families..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-pink-500 focus:ring-pink-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <RefreshCw className="h-4 w-4" />
                    <span>Refresh</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Families Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Family Directory</CardTitle>
              <CardDescription>Manage customer families and their relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {families.map((family) => {
                  const StatusIcon = getStatusIcon(family.status)
                  return (
                    <div key={family.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {family.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{family.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Primary: {family.primaryMember}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(family.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {family.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Buttonvariant="outline" size="sm" onClick={handleEditclassNameh4w4}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.members} Members</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Value: {family.totalValue}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.lastActivity}</span>
                        </div>
                      </div>

                      {/* Family Members */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Family Members</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {family.membersList.map((member, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {member.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{member.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Button variant="ghost" size="sm">
                                  <Phone className="h-3 w-3" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Mail className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Heart,
  Users,
  UserPlus,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  DollarSign,
  Gift,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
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
  Workflow as WorkflowIcon,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon,
  BarChart3 as BarChart3Icon
} from 'lucide-react'

export default function FamilyManagement() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFamily, setSelectedFamily] = useState(null)

  // Family Statistics
  const familyStats = [
    {
      title: 'Total Families',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Family Members',
      value: '3,500',
      change: '+8.1%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Families',
      value: '1,180',
      change: '+2.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Avg Family Size',
      value: '2.8',
      change: '+0.1',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Family Data
  const families = [
    {
      id: 'FAM001',
      name: 'Kumar Family',
      primaryMember: 'Raj Kumar',
      members: 4,
      totalValue: '₹45,000',
      status: 'Active',
      lastActivity: 'Today, 10:30 AM',
      membersList: [
        { name: 'Raj Kumar', role: 'Primary', phone: '+91 98765 43210', email: 'raj@email.com' },
        { name: 'Priya Kumar', role: 'Spouse', phone: '+91 98765 43211', email: 'priya@email.com' },
        { name: 'Arjun Kumar', role: 'Son', phone: '+91 98765 43212', email: 'arjun@email.com' },
        { name: 'Kavya Kumar', role: 'Daughter', phone: '+91 98765 43213', email: 'kavya@email.com' }
      ]
    },
    {
      id: 'FAM002',
      name: 'Sharma Family',
      primaryMember: 'Amit Sharma',
      members: 3,
      totalValue: '₹32,000',
      status: 'Active',
      lastActivity: 'Yesterday, 16:20 PM',
      membersList: [
        { name: 'Amit Sharma', role: 'Primary', phone: '+91 98765 43220', email: 'amit@email.com' },
        { name: 'Sunita Sharma', role: 'Spouse', phone: '+91 98765 43221', email: 'sunita@email.com' },
        { name: 'Rohit Sharma', role: 'Son', phone: '+91 98765 43222', email: 'rohit@email.com' }
      ]
    },
    {
      id: 'FAM003',
      name: 'Patel Family',
      primaryMember: 'Vikram Patel',
      members: 5,
      totalValue: '₹58,000',
      status: 'Active',
      lastActivity: 'Yesterday, 14:30 PM',
      membersList: [
        { name: 'Vikram Patel', role: 'Primary', phone: '+91 98765 43230', email: 'vikram@email.com' },
        { name: 'Meera Patel', role: 'Spouse', phone: '+91 98765 43231', email: 'meera@email.com' },
        { name: 'Karan Patel', role: 'Son', phone: '+91 98765 43232', email: 'karan@email.com' },
        { name: 'Priya Patel', role: 'Daughter', phone: '+91 98765 43233', email: 'priya@email.com' },
        { name: 'Grandma Patel', role: 'Mother', phone: '+91 98765 43234', email: 'grandma@email.com' }
      ]
    }
  ]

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
    
  const handleMoreHorizontalclassNameh4w4 = () => {
    console.log('<MoreHorizontal className="h-4 w-4" /> clicked');
    // TODO: Implement <MoreHorizontal className="h-4 w-4" /> functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Family Management...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-pink-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to CRM</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👨‍👩‍👧‍👦 Family Management</h1>
                  <p className="text-gray-600 dark:text-gray-300">Manage customer families and relationships</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Family
                </Button>
              </div>
            </div>
          </div>

          {/* Family Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {familyStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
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
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Search families..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-pink-500 focus:ring-pink-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <RefreshCw className="h-4 w-4" />
                    <span>Refresh</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Families Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Family Directory</CardTitle>
              <CardDescription>Manage customer families and their relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {families.map((family) => {
                  const StatusIcon = getStatusIcon(family.status)
                  return (
                    <div key={family.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {family.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{family.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Primary: {family.primaryMember}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(family.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {family.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Buttonvariant="outline" size="sm" onClick={handleMoreHorizontalclassNameh4w4}>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.members} Members</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Value: {family.totalValue}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.lastActivity}</span>
                        </div>
                      </div>

                      {/* Family Members */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Family Members</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {family.membersList.map((member, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {member.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{member.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Button variant="ghost" size="sm">
                                  <Phone className="h-3 w-3" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Mail className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.members} Members</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Value: {family.totalValue}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.lastActivity}</span>
                        </div>
                      </div>

                      {/* Family Members */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Family Members</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {family.membersList.map((member, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {member.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{member.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                              </div>
                              <div className="flex items-center space-x-1">
                                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Heart,
  Users,
  UserPlus,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  DollarSign,
  Gift,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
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
  Workflow as WorkflowIcon,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon,
  BarChart3 as BarChart3Icon
} from 'lucide-react'

export default function FamilyManagement() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFamily, setSelectedFamily] = useState(null)

  // Family Statistics
  const familyStats = [
    {
      title: 'Total Families',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Family Members',
      value: '3,500',
      change: '+8.1%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Families',
      value: '1,180',
      change: '+2.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Avg Family Size',
      value: '2.8',
      change: '+0.1',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Family Data
  const families = [
    {
      id: 'FAM001',
      name: 'Kumar Family',
      primaryMember: 'Raj Kumar',
      members: 4,
      totalValue: '₹45,000',
      status: 'Active',
      lastActivity: 'Today, 10:30 AM',
      membersList: [
        { name: 'Raj Kumar', role: 'Primary', phone: '+91 98765 43210', email: 'raj@email.com' },
        { name: 'Priya Kumar', role: 'Spouse', phone: '+91 98765 43211', email: 'priya@email.com' },
        { name: 'Arjun Kumar', role: 'Son', phone: '+91 98765 43212', email: 'arjun@email.com' },
        { name: 'Kavya Kumar', role: 'Daughter', phone: '+91 98765 43213', email: 'kavya@email.com' }
      ]
    },
    {
      id: 'FAM002',
      name: 'Sharma Family',
      primaryMember: 'Amit Sharma',
      members: 3,
      totalValue: '₹32,000',
      status: 'Active',
      lastActivity: 'Yesterday, 16:20 PM',
      membersList: [
        { name: 'Amit Sharma', role: 'Primary', phone: '+91 98765 43220', email: 'amit@email.com' },
        { name: 'Sunita Sharma', role: 'Spouse', phone: '+91 98765 43221', email: 'sunita@email.com' },
        { name: 'Rohit Sharma', role: 'Son', phone: '+91 98765 43222', email: 'rohit@email.com' }
      ]
    },
    {
      id: 'FAM003',
      name: 'Patel Family',
      primaryMember: 'Vikram Patel',
      members: 5,
      totalValue: '₹58,000',
      status: 'Active',
      lastActivity: 'Yesterday, 14:30 PM',
      membersList: [
        { name: 'Vikram Patel', role: 'Primary', phone: '+91 98765 43230', email: 'vikram@email.com' },
        { name: 'Meera Patel', role: 'Spouse', phone: '+91 98765 43231', email: 'meera@email.com' },
        { name: 'Karan Patel', role: 'Son', phone: '+91 98765 43232', email: 'karan@email.com' },
        { name: 'Priya Patel', role: 'Daughter', phone: '+91 98765 43233', email: 'priya@email.com' },
        { name: 'Grandma Patel', role: 'Mother', phone: '+91 98765 43234', email: 'grandma@email.com' }
      ]
    }
  ]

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
    
  const handlePhoneclassNameh3w3 = () => {
    console.log('<Phone className="h-3 w-3" /> clicked');
    // TODO: Implement <Phone className="h-3 w-3" /> functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Family Management...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-pink-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to CRM</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👨‍👩‍👧‍👦 Family Management</h1>
                  <p className="text-gray-600 dark:text-gray-300">Manage customer families and relationships</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Family
                </Button>
              </div>
            </div>
          </div>

          {/* Family Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {familyStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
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
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Search families..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-pink-500 focus:ring-pink-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <RefreshCw className="h-4 w-4" />
                    <span>Refresh</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Families Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Family Directory</CardTitle>
              <CardDescription>Manage customer families and their relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {families.map((family) => {
                  const StatusIcon = getStatusIcon(family.status)
                  return (
                    <div key={family.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {family.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{family.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Primary: {family.primaryMember}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(family.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {family.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.members} Members</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Value: {family.totalValue}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.lastActivity}</span>
                        </div>
                      </div>

                      {/* Family Members */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Family Members</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {family.membersList.map((member, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {member.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{member.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Buttonvariant="ghost" size="sm" onClick={handlePhoneclassNameh3w3}>
                                  <Phone className="h-3 w-3" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Mail className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Heart,
  Users,
  UserPlus,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  Crown,
  Award,
  Target,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  DollarSign,
  Gift,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Bell as BellIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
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
  Workflow as WorkflowIcon,
  Eye as EyeIcon,
  Download as DownloadIcon,
  Mail as MailIcon,
  BarChart3 as BarChart3Icon
} from 'lucide-react'

export default function FamilyManagement() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFamily, setSelectedFamily] = useState(null)

  // Family Statistics
  const familyStats = [
    {
      title: 'Total Families',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Family Members',
      value: '3,500',
      change: '+8.1%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Families',
      value: '1,180',
      change: '+2.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Avg Family Size',
      value: '2.8',
      change: '+0.1',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Family Data
  const families = [
    {
      id: 'FAM001',
      name: 'Kumar Family',
      primaryMember: 'Raj Kumar',
      members: 4,
      totalValue: '₹45,000',
      status: 'Active',
      lastActivity: 'Today, 10:30 AM',
      membersList: [
        { name: 'Raj Kumar', role: 'Primary', phone: '+91 98765 43210', email: 'raj@email.com' },
        { name: 'Priya Kumar', role: 'Spouse', phone: '+91 98765 43211', email: 'priya@email.com' },
        { name: 'Arjun Kumar', role: 'Son', phone: '+91 98765 43212', email: 'arjun@email.com' },
        { name: 'Kavya Kumar', role: 'Daughter', phone: '+91 98765 43213', email: 'kavya@email.com' }
      ]
    },
    {
      id: 'FAM002',
      name: 'Sharma Family',
      primaryMember: 'Amit Sharma',
      members: 3,
      totalValue: '₹32,000',
      status: 'Active',
      lastActivity: 'Yesterday, 16:20 PM',
      membersList: [
        { name: 'Amit Sharma', role: 'Primary', phone: '+91 98765 43220', email: 'amit@email.com' },
        { name: 'Sunita Sharma', role: 'Spouse', phone: '+91 98765 43221', email: 'sunita@email.com' },
        { name: 'Rohit Sharma', role: 'Son', phone: '+91 98765 43222', email: 'rohit@email.com' }
      ]
    },
    {
      id: 'FAM003',
      name: 'Patel Family',
      primaryMember: 'Vikram Patel',
      members: 5,
      totalValue: '₹58,000',
      status: 'Active',
      lastActivity: 'Yesterday, 14:30 PM',
      membersList: [
        { name: 'Vikram Patel', role: 'Primary', phone: '+91 98765 43230', email: 'vikram@email.com' },
        { name: 'Meera Patel', role: 'Spouse', phone: '+91 98765 43231', email: 'meera@email.com' },
        { name: 'Karan Patel', role: 'Son', phone: '+91 98765 43232', email: 'karan@email.com' },
        { name: 'Priya Patel', role: 'Daughter', phone: '+91 98765 43233', email: 'priya@email.com' },
        { name: 'Grandma Patel', role: 'Mother', phone: '+91 98765 43234', email: 'grandma@email.com' }
      ]
    }
  ]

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
    
  const handleMailclassNameh3w3 = () => {
    console.log('<Mail className="h-3 w-3" /> clicked');
    // TODO: Implement <Mail className="h-3 w-3" /> functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Family Management...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-pink-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/crm')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to CRM</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👨‍👩‍👧‍👦 Family Management</h1>
                  <p className="text-gray-600 dark:text-gray-300">Manage customer families and relationships</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Family
                </Button>
              </div>
            </div>
          </div>

          {/* Family Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {familyStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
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
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Search families..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-pink-500 focus:ring-pink-500"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <RefreshCw className="h-4 w-4" />
                    <span>Refresh</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Families Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Family Directory</CardTitle>
              <CardDescription>Manage customer families and their relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {families.map((family) => {
                  const StatusIcon = getStatusIcon(family.status)
                  return (
                    <div key={family.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {family.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{family.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Primary: {family.primaryMember}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(family.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {family.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.members} Members</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Value: {family.totalValue}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{family.lastActivity}</span>
                        </div>
                      </div>

                      {/* Family Members */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Family Members</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {family.membersList.map((member, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {member.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{member.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Button variant="ghost" size="sm">
                                  <Phone className="h-3 w-3" />
                                </Button>
                                <Buttonvariant="ghost" size="sm" onClick={handleMailclassNameh3w3}>
                                  <Mail className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

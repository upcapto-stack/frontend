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
  DollarSign,
  Wallet,
  CreditCard,
  TrendingUp,
  TrendingDown,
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
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Users,
  Heart,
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
  BarChart3 as BarChart3Icon,
  Gift as GiftIcon,
  Users as UsersIcon
} from 'lucide-react'

export default function WalletSystem() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedWallet, setSelectedWallet] = useState(null)

  // Wallet Statistics
  const walletStats = [
    {
      title: 'Total Balance',
      value: '₹2.5M',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Active Wallets',
      value: '4,800',
      change: '+5.2%',
      trend: 'up',
      icon: Wallet,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Transactions',
      value: '15,000',
      change: '+8.1%',
      trend: 'up',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg Transaction',
      value: '₹1,250',
      change: '+2.3%',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Wallet Data
  const wallets = [
    {
      id: 'WALLET001',
      customerName: 'Raj Kumar',
      customerId: 'CUST001',
      balance: '₹5,000',
      status: 'Active',
      lastTransaction: 'Today, 10:30 AM',
      transactionCount: 25,
      totalSpent: '₹45,000',
      transactions: [
        { id: 'TXN001', amount: '₹2,500', type: 'Debit', description: 'Purchase at Store A', date: 'Today, 10:30 AM', status: 'Completed' },
        { id: 'TXN002', amount: '₹1,000', type: 'Credit', description: 'Refund from Store B', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN003', amount: '₹500', type: 'Debit', description: 'Online Purchase', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET002',
      customerName: 'Priya Sharma',
      customerId: 'CUST002',
      balance: '₹3,200',
      status: 'Active',
      lastTransaction: 'Yesterday, 16:20 PM',
      transactionCount: 18,
      totalSpent: '₹32,000',
      transactions: [
        { id: 'TXN004', amount: '₹1,500', type: 'Debit', description: 'Purchase at Store C', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN005', amount: '₹800', type: 'Credit', description: 'Cashback Reward', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET003',
      customerName: 'Amit Patel',
      customerId: 'CUST003',
      balance: '₹7,500',
      status: 'Active',
      lastTransaction: 'Yesterday, 14:30 PM',
      transactionCount: 32,
      totalSpent: '₹58,000',
      transactions: [
        { id: 'TXN006', amount: '₹3,000', type: 'Debit', description: 'Purchase at Store D', date: 'Yesterday, 14:30 PM', status: 'Completed' },
        { id: 'TXN007', amount: '₹1,200', type: 'Credit', description: 'Loyalty Points Redeemed', date: 'Yesterday, 12:45 PM', status: 'Completed' }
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
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
      case 'Completed':
        return CheckCircle
      case 'Inactive':
      case 'Pending':
        return Clock
      case 'Suspended':
      case 'Failed':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'Credit':
        return 'text-green-600'
      case 'Debit':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTransactionTypeIcon = (type: string) => {
    switch (type) {
      case 'Credit':
        return TrendingUp
      case 'Debit':
        return TrendingDown
      default:
        return Activity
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
            <p className="text-slate-600 dark:text-slate-400">Loading Wallet System...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-slate-50 dark:from-slate-900 dark:via-green-900 dark:to-emerald-900 p-6">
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
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💳 Wallet System</h1>
                  <p className="text-gray-600 dark:text-gray-300">Digital wallet and transaction management</p>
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
  DollarSign,
  Wallet,
  CreditCard,
  TrendingUp,
  TrendingDown,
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
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Users,
  Heart,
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
  BarChart3 as BarChart3Icon,
  Gift as GiftIcon,
  Users as UsersIcon
} from 'lucide-react'

export default function WalletSystem() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedWallet, setSelectedWallet] = useState(null)

  // Wallet Statistics
  const walletStats = [
    {
      title: 'Total Balance',
      value: '₹2.5M',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Active Wallets',
      value: '4,800',
      change: '+5.2%',
      trend: 'up',
      icon: Wallet,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Transactions',
      value: '15,000',
      change: '+8.1%',
      trend: 'up',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg Transaction',
      value: '₹1,250',
      change: '+2.3%',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Wallet Data
  const wallets = [
    {
      id: 'WALLET001',
      customerName: 'Raj Kumar',
      customerId: 'CUST001',
      balance: '₹5,000',
      status: 'Active',
      lastTransaction: 'Today, 10:30 AM',
      transactionCount: 25,
      totalSpent: '₹45,000',
      transactions: [
        { id: 'TXN001', amount: '₹2,500', type: 'Debit', description: 'Purchase at Store A', date: 'Today, 10:30 AM', status: 'Completed' },
        { id: 'TXN002', amount: '₹1,000', type: 'Credit', description: 'Refund from Store B', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN003', amount: '₹500', type: 'Debit', description: 'Online Purchase', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET002',
      customerName: 'Priya Sharma',
      customerId: 'CUST002',
      balance: '₹3,200',
      status: 'Active',
      lastTransaction: 'Yesterday, 16:20 PM',
      transactionCount: 18,
      totalSpent: '₹32,000',
      transactions: [
        { id: 'TXN004', amount: '₹1,500', type: 'Debit', description: 'Purchase at Store C', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN005', amount: '₹800', type: 'Credit', description: 'Cashback Reward', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET003',
      customerName: 'Amit Patel',
      customerId: 'CUST003',
      balance: '₹7,500',
      status: 'Active',
      lastTransaction: 'Yesterday, 14:30 PM',
      transactionCount: 32,
      totalSpent: '₹58,000',
      transactions: [
        { id: 'TXN006', amount: '₹3,000', type: 'Debit', description: 'Purchase at Store D', date: 'Yesterday, 14:30 PM', status: 'Completed' },
        { id: 'TXN007', amount: '₹1,200', type: 'Credit', description: 'Loyalty Points Redeemed', date: 'Yesterday, 12:45 PM', status: 'Completed' }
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
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
      case 'Completed':
        return CheckCircle
      case 'Inactive':
      case 'Pending':
        return Clock
      case 'Suspended':
      case 'Failed':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'Credit':
        return 'text-green-600'
      case 'Debit':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTransactionTypeIcon = (type: string) => {
    switch (type) {
      case 'Credit':
        return TrendingUp
      case 'Debit':
        return TrendingDown
      default:
        return Activity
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
            <p className="text-slate-600 dark:text-slate-400">Loading Wallet System...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-slate-50 dark:from-slate-900 dark:via-green-900 dark:to-emerald-900 p-6">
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
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💳 Wallet System</h1>
                  <p className="text-gray-600 dark:text-gray-300">Digital wallet and transaction management</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleDownloadclassNameh4w4spanExportspan}>
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Wallet
                </Button>
              </div>
            </div>
          </div>

          {/* Wallet Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {walletStats.map((stat, index) => {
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
                      placeholder="Search wallets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-green-500 focus:ring-green-500"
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

          {/* Wallets Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Wallet Directory</CardTitle>
              <CardDescription>Manage customer wallets and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {wallets.map((wallet) => {
                  const StatusIcon = getStatusIcon(wallet.status)
                  return (
                    <div key={wallet.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {wallet.customerName.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{wallet.customerName}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">ID: {wallet.customerId}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(wallet.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {wallet.status}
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
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Balance: {wallet.balance}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Activity className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.transactionCount} Transactions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Spent: {wallet.totalSpent}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.lastTransaction}</span>
                        </div>
                      </div>

                      {/* Recent Transactions */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Recent Transactions</h4>
                        <div className="space-y-2">
                          {wallet.transactions.map((transaction) => {
                            const TypeIcon = getTransactionTypeIcon(transaction.type)
                            const TransactionStatusIcon = getStatusIcon(transaction.status)
                            return (
                              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className={`p-2 rounded-lg ${transaction.type === 'Credit' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                                    <TypeIcon className={`h-4 w-4 ${getTransactionTypeColor(transaction.type)}`} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{transaction.description}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className={`text-sm font-medium ${getTransactionTypeColor(transaction.type)}`}>
                                    {transaction.type === 'Credit' ? '+' : '-'}{transaction.amount}
                                  </span>
                                  <Badge className={getStatusColor(transaction.status)}>
                                    <TransactionStatusIcon className="h-3 w-3 mr-1" />
                                    {transaction.status}
                                  </Badge>
                                </div>
                              </div>
                            )
                          })}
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
  DollarSign,
  Wallet,
  CreditCard,
  TrendingUp,
  TrendingDown,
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
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Users,
  Heart,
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
  BarChart3 as BarChart3Icon,
  Gift as GiftIcon,
  Users as UsersIcon
} from 'lucide-react'

export default function WalletSystem() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedWallet, setSelectedWallet] = useState(null)

  // Wallet Statistics
  const walletStats = [
    {
      title: 'Total Balance',
      value: '₹2.5M',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Active Wallets',
      value: '4,800',
      change: '+5.2%',
      trend: 'up',
      icon: Wallet,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Transactions',
      value: '15,000',
      change: '+8.1%',
      trend: 'up',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg Transaction',
      value: '₹1,250',
      change: '+2.3%',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Wallet Data
  const wallets = [
    {
      id: 'WALLET001',
      customerName: 'Raj Kumar',
      customerId: 'CUST001',
      balance: '₹5,000',
      status: 'Active',
      lastTransaction: 'Today, 10:30 AM',
      transactionCount: 25,
      totalSpent: '₹45,000',
      transactions: [
        { id: 'TXN001', amount: '₹2,500', type: 'Debit', description: 'Purchase at Store A', date: 'Today, 10:30 AM', status: 'Completed' },
        { id: 'TXN002', amount: '₹1,000', type: 'Credit', description: 'Refund from Store B', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN003', amount: '₹500', type: 'Debit', description: 'Online Purchase', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET002',
      customerName: 'Priya Sharma',
      customerId: 'CUST002',
      balance: '₹3,200',
      status: 'Active',
      lastTransaction: 'Yesterday, 16:20 PM',
      transactionCount: 18,
      totalSpent: '₹32,000',
      transactions: [
        { id: 'TXN004', amount: '₹1,500', type: 'Debit', description: 'Purchase at Store C', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN005', amount: '₹800', type: 'Credit', description: 'Cashback Reward', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET003',
      customerName: 'Amit Patel',
      customerId: 'CUST003',
      balance: '₹7,500',
      status: 'Active',
      lastTransaction: 'Yesterday, 14:30 PM',
      transactionCount: 32,
      totalSpent: '₹58,000',
      transactions: [
        { id: 'TXN006', amount: '₹3,000', type: 'Debit', description: 'Purchase at Store D', date: 'Yesterday, 14:30 PM', status: 'Completed' },
        { id: 'TXN007', amount: '₹1,200', type: 'Credit', description: 'Loyalty Points Redeemed', date: 'Yesterday, 12:45 PM', status: 'Completed' }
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
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
      case 'Completed':
        return CheckCircle
      case 'Inactive':
      case 'Pending':
        return Clock
      case 'Suspended':
      case 'Failed':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'Credit':
        return 'text-green-600'
      case 'Debit':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTransactionTypeIcon = (type: string) => {
    switch (type) {
      case 'Credit':
        return TrendingUp
      case 'Debit':
        return TrendingDown
      default:
        return Activity
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    
  const handlePlusclassNameh4w4mr2AddWallet = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
                  Add Wallet clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
                  Add Wallet functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Wallet System...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-slate-50 dark:from-slate-900 dark:via-green-900 dark:to-emerald-900 p-6">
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
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💳 Wallet System</h1>
                  <p className="text-gray-600 dark:text-gray-300">Digital wallet and transaction management</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <ButtonclassName="bg-green-600 hover:bg-green-700 text-white" onClick={handlePlusclassNameh4w4mr2AddWallet}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Wallet
                </Button>
              </div>
            </div>
          </div>

          {/* Wallet Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {walletStats.map((stat, index) => {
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
                      placeholder="Search wallets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-green-500 focus:ring-green-500"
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

          {/* Wallets Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Wallet Directory</CardTitle>
              <CardDescription>Manage customer wallets and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {wallets.map((wallet) => {
                  const StatusIcon = getStatusIcon(wallet.status)
                  return (
                    <div key={wallet.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {wallet.customerName.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{wallet.customerName}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">ID: {wallet.customerId}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(wallet.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {wallet.status}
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
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Balance: {wallet.balance}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Activity className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.transactionCount} Transactions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Spent: {wallet.totalSpent}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.lastTransaction}</span>
                        </div>
                      </div>

                      {/* Recent Transactions */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Recent Transactions</h4>
                        <div className="space-y-2">
                          {wallet.transactions.map((transaction) => {
                            const TypeIcon = getTransactionTypeIcon(transaction.type)
                            const TransactionStatusIcon = getStatusIcon(transaction.status)
                            return (
                              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className={`p-2 rounded-lg ${transaction.type === 'Credit' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                                    <TypeIcon className={`h-4 w-4 ${getTransactionTypeColor(transaction.type)}`} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{transaction.description}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className={`text-sm font-medium ${getTransactionTypeColor(transaction.type)}`}>
                                    {transaction.type === 'Credit' ? '+' : '-'}{transaction.amount}
                                  </span>
                                  <Badge className={getStatusColor(transaction.status)}>
                                    <TransactionStatusIcon className="h-3 w-3 mr-1" />
                                    {transaction.status}
                                  </Badge>
                                </div>
                              </div>
                            )
                          })}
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

          {/* Wallet Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {walletStats.map((stat, index) => {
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
                      placeholder="Search wallets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-green-500 focus:ring-green-500"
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
  DollarSign,
  Wallet,
  CreditCard,
  TrendingUp,
  TrendingDown,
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
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Users,
  Heart,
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
  BarChart3 as BarChart3Icon,
  Gift as GiftIcon,
  Users as UsersIcon
} from 'lucide-react'

export default function WalletSystem() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedWallet, setSelectedWallet] = useState(null)

  // Wallet Statistics
  const walletStats = [
    {
      title: 'Total Balance',
      value: '₹2.5M',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Active Wallets',
      value: '4,800',
      change: '+5.2%',
      trend: 'up',
      icon: Wallet,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Transactions',
      value: '15,000',
      change: '+8.1%',
      trend: 'up',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg Transaction',
      value: '₹1,250',
      change: '+2.3%',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Wallet Data
  const wallets = [
    {
      id: 'WALLET001',
      customerName: 'Raj Kumar',
      customerId: 'CUST001',
      balance: '₹5,000',
      status: 'Active',
      lastTransaction: 'Today, 10:30 AM',
      transactionCount: 25,
      totalSpent: '₹45,000',
      transactions: [
        { id: 'TXN001', amount: '₹2,500', type: 'Debit', description: 'Purchase at Store A', date: 'Today, 10:30 AM', status: 'Completed' },
        { id: 'TXN002', amount: '₹1,000', type: 'Credit', description: 'Refund from Store B', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN003', amount: '₹500', type: 'Debit', description: 'Online Purchase', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET002',
      customerName: 'Priya Sharma',
      customerId: 'CUST002',
      balance: '₹3,200',
      status: 'Active',
      lastTransaction: 'Yesterday, 16:20 PM',
      transactionCount: 18,
      totalSpent: '₹32,000',
      transactions: [
        { id: 'TXN004', amount: '₹1,500', type: 'Debit', description: 'Purchase at Store C', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN005', amount: '₹800', type: 'Credit', description: 'Cashback Reward', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET003',
      customerName: 'Amit Patel',
      customerId: 'CUST003',
      balance: '₹7,500',
      status: 'Active',
      lastTransaction: 'Yesterday, 14:30 PM',
      transactionCount: 32,
      totalSpent: '₹58,000',
      transactions: [
        { id: 'TXN006', amount: '₹3,000', type: 'Debit', description: 'Purchase at Store D', date: 'Yesterday, 14:30 PM', status: 'Completed' },
        { id: 'TXN007', amount: '₹1,200', type: 'Credit', description: 'Loyalty Points Redeemed', date: 'Yesterday, 12:45 PM', status: 'Completed' }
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
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
      case 'Completed':
        return CheckCircle
      case 'Inactive':
      case 'Pending':
        return Clock
      case 'Suspended':
      case 'Failed':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'Credit':
        return 'text-green-600'
      case 'Debit':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTransactionTypeIcon = (type: string) => {
    switch (type) {
      case 'Credit':
        return TrendingUp
      case 'Debit':
        return TrendingDown
      default:
        return Activity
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
            <p className="text-slate-600 dark:text-slate-400">Loading Wallet System...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-slate-50 dark:from-slate-900 dark:via-green-900 dark:to-emerald-900 p-6">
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
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💳 Wallet System</h1>
                  <p className="text-gray-600 dark:text-gray-300">Digital wallet and transaction management</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Wallet
                </Button>
              </div>
            </div>
          </div>

          {/* Wallet Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {walletStats.map((stat, index) => {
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
                      placeholder="Search wallets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-green-500 focus:ring-green-500"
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

          {/* Wallets Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Wallet Directory</CardTitle>
              <CardDescription>Manage customer wallets and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {wallets.map((wallet) => {
                  const StatusIcon = getStatusIcon(wallet.status)
                  return (
                    <div key={wallet.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {wallet.customerName.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{wallet.customerName}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">ID: {wallet.customerId}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(wallet.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {wallet.status}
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
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Balance: {wallet.balance}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Activity className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.transactionCount} Transactions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Spent: {wallet.totalSpent}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.lastTransaction}</span>
                        </div>
                      </div>

                      {/* Recent Transactions */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Recent Transactions</h4>
                        <div className="space-y-2">
                          {wallet.transactions.map((transaction) => {
                            const TypeIcon = getTransactionTypeIcon(transaction.type)
                            const TransactionStatusIcon = getStatusIcon(transaction.status)
                            return (
                              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className={`p-2 rounded-lg ${transaction.type === 'Credit' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                                    <TypeIcon className={`h-4 w-4 ${getTransactionTypeColor(transaction.type)}`} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{transaction.description}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className={`text-sm font-medium ${getTransactionTypeColor(transaction.type)}`}>
                                    {transaction.type === 'Credit' ? '+' : '-'}{transaction.amount}
                                  </span>
                                  <Badge className={getStatusColor(transaction.status)}>
                                    <TransactionStatusIcon className="h-3 w-3 mr-1" />
                                    {transaction.status}
                                  </Badge>
                                </div>
                              </div>
                            )
                          })}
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
  DollarSign,
  Wallet,
  CreditCard,
  TrendingUp,
  TrendingDown,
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
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Users,
  Heart,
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
  BarChart3 as BarChart3Icon,
  Gift as GiftIcon,
  Users as UsersIcon
} from 'lucide-react'

export default function WalletSystem() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedWallet, setSelectedWallet] = useState(null)

  // Wallet Statistics
  const walletStats = [
    {
      title: 'Total Balance',
      value: '₹2.5M',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Active Wallets',
      value: '4,800',
      change: '+5.2%',
      trend: 'up',
      icon: Wallet,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Transactions',
      value: '15,000',
      change: '+8.1%',
      trend: 'up',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg Transaction',
      value: '₹1,250',
      change: '+2.3%',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Wallet Data
  const wallets = [
    {
      id: 'WALLET001',
      customerName: 'Raj Kumar',
      customerId: 'CUST001',
      balance: '₹5,000',
      status: 'Active',
      lastTransaction: 'Today, 10:30 AM',
      transactionCount: 25,
      totalSpent: '₹45,000',
      transactions: [
        { id: 'TXN001', amount: '₹2,500', type: 'Debit', description: 'Purchase at Store A', date: 'Today, 10:30 AM', status: 'Completed' },
        { id: 'TXN002', amount: '₹1,000', type: 'Credit', description: 'Refund from Store B', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN003', amount: '₹500', type: 'Debit', description: 'Online Purchase', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET002',
      customerName: 'Priya Sharma',
      customerId: 'CUST002',
      balance: '₹3,200',
      status: 'Active',
      lastTransaction: 'Yesterday, 16:20 PM',
      transactionCount: 18,
      totalSpent: '₹32,000',
      transactions: [
        { id: 'TXN004', amount: '₹1,500', type: 'Debit', description: 'Purchase at Store C', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN005', amount: '₹800', type: 'Credit', description: 'Cashback Reward', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET003',
      customerName: 'Amit Patel',
      customerId: 'CUST003',
      balance: '₹7,500',
      status: 'Active',
      lastTransaction: 'Yesterday, 14:30 PM',
      transactionCount: 32,
      totalSpent: '₹58,000',
      transactions: [
        { id: 'TXN006', amount: '₹3,000', type: 'Debit', description: 'Purchase at Store D', date: 'Yesterday, 14:30 PM', status: 'Completed' },
        { id: 'TXN007', amount: '₹1,200', type: 'Credit', description: 'Loyalty Points Redeemed', date: 'Yesterday, 12:45 PM', status: 'Completed' }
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
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
      case 'Completed':
        return CheckCircle
      case 'Inactive':
      case 'Pending':
        return Clock
      case 'Suspended':
      case 'Failed':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'Credit':
        return 'text-green-600'
      case 'Debit':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTransactionTypeIcon = (type: string) => {
    switch (type) {
      case 'Credit':
        return TrendingUp
      case 'Debit':
        return TrendingDown
      default:
        return Activity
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
            <p className="text-slate-600 dark:text-slate-400">Loading Wallet System...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-slate-50 dark:from-slate-900 dark:via-green-900 dark:to-emerald-900 p-6">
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
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💳 Wallet System</h1>
                  <p className="text-gray-600 dark:text-gray-300">Digital wallet and transaction management</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Wallet
                </Button>
              </div>
            </div>
          </div>

          {/* Wallet Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {walletStats.map((stat, index) => {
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
                      placeholder="Search wallets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-green-500 focus:ring-green-500"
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

          {/* Wallets Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Wallet Directory</CardTitle>
              <CardDescription>Manage customer wallets and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {wallets.map((wallet) => {
                  const StatusIcon = getStatusIcon(wallet.status)
                  return (
                    <div key={wallet.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {wallet.customerName.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{wallet.customerName}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">ID: {wallet.customerId}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(wallet.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {wallet.status}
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
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Balance: {wallet.balance}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Activity className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.transactionCount} Transactions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Spent: {wallet.totalSpent}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.lastTransaction}</span>
                        </div>
                      </div>

                      {/* Recent Transactions */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Recent Transactions</h4>
                        <div className="space-y-2">
                          {wallet.transactions.map((transaction) => {
                            const TypeIcon = getTransactionTypeIcon(transaction.type)
                            const TransactionStatusIcon = getStatusIcon(transaction.status)
                            return (
                              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className={`p-2 rounded-lg ${transaction.type === 'Credit' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                                    <TypeIcon className={`h-4 w-4 ${getTransactionTypeColor(transaction.type)}`} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{transaction.description}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className={`text-sm font-medium ${getTransactionTypeColor(transaction.type)}`}>
                                    {transaction.type === 'Credit' ? '+' : '-'}{transaction.amount}
                                  </span>
                                  <Badge className={getStatusColor(transaction.status)}>
                                    <TransactionStatusIcon className="h-3 w-3 mr-1" />
                                    {transaction.status}
                                  </Badge>
                                </div>
                              </div>
                            )
                          })}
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

          {/* Wallets Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Wallet Directory</CardTitle>
              <CardDescription>Manage customer wallets and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {wallets.map((wallet) => {
                  const StatusIcon = getStatusIcon(wallet.status)
                  return (
                    <div key={wallet.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {wallet.customerName.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{wallet.customerName}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">ID: {wallet.customerId}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(wallet.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {wallet.status}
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
  DollarSign,
  Wallet,
  CreditCard,
  TrendingUp,
  TrendingDown,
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
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Users,
  Heart,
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
  BarChart3 as BarChart3Icon,
  Gift as GiftIcon,
  Users as UsersIcon
} from 'lucide-react'

export default function WalletSystem() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedWallet, setSelectedWallet] = useState(null)

  // Wallet Statistics
  const walletStats = [
    {
      title: 'Total Balance',
      value: '₹2.5M',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Active Wallets',
      value: '4,800',
      change: '+5.2%',
      trend: 'up',
      icon: Wallet,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Transactions',
      value: '15,000',
      change: '+8.1%',
      trend: 'up',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg Transaction',
      value: '₹1,250',
      change: '+2.3%',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Wallet Data
  const wallets = [
    {
      id: 'WALLET001',
      customerName: 'Raj Kumar',
      customerId: 'CUST001',
      balance: '₹5,000',
      status: 'Active',
      lastTransaction: 'Today, 10:30 AM',
      transactionCount: 25,
      totalSpent: '₹45,000',
      transactions: [
        { id: 'TXN001', amount: '₹2,500', type: 'Debit', description: 'Purchase at Store A', date: 'Today, 10:30 AM', status: 'Completed' },
        { id: 'TXN002', amount: '₹1,000', type: 'Credit', description: 'Refund from Store B', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN003', amount: '₹500', type: 'Debit', description: 'Online Purchase', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET002',
      customerName: 'Priya Sharma',
      customerId: 'CUST002',
      balance: '₹3,200',
      status: 'Active',
      lastTransaction: 'Yesterday, 16:20 PM',
      transactionCount: 18,
      totalSpent: '₹32,000',
      transactions: [
        { id: 'TXN004', amount: '₹1,500', type: 'Debit', description: 'Purchase at Store C', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN005', amount: '₹800', type: 'Credit', description: 'Cashback Reward', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET003',
      customerName: 'Amit Patel',
      customerId: 'CUST003',
      balance: '₹7,500',
      status: 'Active',
      lastTransaction: 'Yesterday, 14:30 PM',
      transactionCount: 32,
      totalSpent: '₹58,000',
      transactions: [
        { id: 'TXN006', amount: '₹3,000', type: 'Debit', description: 'Purchase at Store D', date: 'Yesterday, 14:30 PM', status: 'Completed' },
        { id: 'TXN007', amount: '₹1,200', type: 'Credit', description: 'Loyalty Points Redeemed', date: 'Yesterday, 12:45 PM', status: 'Completed' }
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
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
      case 'Completed':
        return CheckCircle
      case 'Inactive':
      case 'Pending':
        return Clock
      case 'Suspended':
      case 'Failed':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'Credit':
        return 'text-green-600'
      case 'Debit':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTransactionTypeIcon = (type: string) => {
    switch (type) {
      case 'Credit':
        return TrendingUp
      case 'Debit':
        return TrendingDown
      default:
        return Activity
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
            <p className="text-slate-600 dark:text-slate-400">Loading Wallet System...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-slate-50 dark:from-slate-900 dark:via-green-900 dark:to-emerald-900 p-6">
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
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💳 Wallet System</h1>
                  <p className="text-gray-600 dark:text-gray-300">Digital wallet and transaction management</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Wallet
                </Button>
              </div>
            </div>
          </div>

          {/* Wallet Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {walletStats.map((stat, index) => {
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
                      placeholder="Search wallets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-green-500 focus:ring-green-500"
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

          {/* Wallets Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Wallet Directory</CardTitle>
              <CardDescription>Manage customer wallets and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {wallets.map((wallet) => {
                  const StatusIcon = getStatusIcon(wallet.status)
                  return (
                    <div key={wallet.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {wallet.customerName.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{wallet.customerName}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">ID: {wallet.customerId}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(wallet.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {wallet.status}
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
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Balance: {wallet.balance}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Activity className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.transactionCount} Transactions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Spent: {wallet.totalSpent}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.lastTransaction}</span>
                        </div>
                      </div>

                      {/* Recent Transactions */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Recent Transactions</h4>
                        <div className="space-y-2">
                          {wallet.transactions.map((transaction) => {
                            const TypeIcon = getTransactionTypeIcon(transaction.type)
                            const TransactionStatusIcon = getStatusIcon(transaction.status)
                            return (
                              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className={`p-2 rounded-lg ${transaction.type === 'Credit' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                                    <TypeIcon className={`h-4 w-4 ${getTransactionTypeColor(transaction.type)}`} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{transaction.description}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className={`text-sm font-medium ${getTransactionTypeColor(transaction.type)}`}>
                                    {transaction.type === 'Credit' ? '+' : '-'}{transaction.amount}
                                  </span>
                                  <Badge className={getStatusColor(transaction.status)}>
                                    <TransactionStatusIcon className="h-3 w-3 mr-1" />
                                    {transaction.status}
                                  </Badge>
                                </div>
                              </div>
                            )
                          })}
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
  DollarSign,
  Wallet,
  CreditCard,
  TrendingUp,
  TrendingDown,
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
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Users,
  Heart,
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
  BarChart3 as BarChart3Icon,
  Gift as GiftIcon,
  Users as UsersIcon
} from 'lucide-react'

export default function WalletSystem() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedWallet, setSelectedWallet] = useState(null)

  // Wallet Statistics
  const walletStats = [
    {
      title: 'Total Balance',
      value: '₹2.5M',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Active Wallets',
      value: '4,800',
      change: '+5.2%',
      trend: 'up',
      icon: Wallet,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Transactions',
      value: '15,000',
      change: '+8.1%',
      trend: 'up',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg Transaction',
      value: '₹1,250',
      change: '+2.3%',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Wallet Data
  const wallets = [
    {
      id: 'WALLET001',
      customerName: 'Raj Kumar',
      customerId: 'CUST001',
      balance: '₹5,000',
      status: 'Active',
      lastTransaction: 'Today, 10:30 AM',
      transactionCount: 25,
      totalSpent: '₹45,000',
      transactions: [
        { id: 'TXN001', amount: '₹2,500', type: 'Debit', description: 'Purchase at Store A', date: 'Today, 10:30 AM', status: 'Completed' },
        { id: 'TXN002', amount: '₹1,000', type: 'Credit', description: 'Refund from Store B', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN003', amount: '₹500', type: 'Debit', description: 'Online Purchase', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET002',
      customerName: 'Priya Sharma',
      customerId: 'CUST002',
      balance: '₹3,200',
      status: 'Active',
      lastTransaction: 'Yesterday, 16:20 PM',
      transactionCount: 18,
      totalSpent: '₹32,000',
      transactions: [
        { id: 'TXN004', amount: '₹1,500', type: 'Debit', description: 'Purchase at Store C', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN005', amount: '₹800', type: 'Credit', description: 'Cashback Reward', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET003',
      customerName: 'Amit Patel',
      customerId: 'CUST003',
      balance: '₹7,500',
      status: 'Active',
      lastTransaction: 'Yesterday, 14:30 PM',
      transactionCount: 32,
      totalSpent: '₹58,000',
      transactions: [
        { id: 'TXN006', amount: '₹3,000', type: 'Debit', description: 'Purchase at Store D', date: 'Yesterday, 14:30 PM', status: 'Completed' },
        { id: 'TXN007', amount: '₹1,200', type: 'Credit', description: 'Loyalty Points Redeemed', date: 'Yesterday, 12:45 PM', status: 'Completed' }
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
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
      case 'Completed':
        return CheckCircle
      case 'Inactive':
      case 'Pending':
        return Clock
      case 'Suspended':
      case 'Failed':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'Credit':
        return 'text-green-600'
      case 'Debit':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTransactionTypeIcon = (type: string) => {
    switch (type) {
      case 'Credit':
        return TrendingUp
      case 'Debit':
        return TrendingDown
      default:
        return Activity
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
            <p className="text-slate-600 dark:text-slate-400">Loading Wallet System...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-slate-50 dark:from-slate-900 dark:via-green-900 dark:to-emerald-900 p-6">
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
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💳 Wallet System</h1>
                  <p className="text-gray-600 dark:text-gray-300">Digital wallet and transaction management</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Wallet
                </Button>
              </div>
            </div>
          </div>

          {/* Wallet Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {walletStats.map((stat, index) => {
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
                      placeholder="Search wallets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-green-500 focus:ring-green-500"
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

          {/* Wallets Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Wallet Directory</CardTitle>
              <CardDescription>Manage customer wallets and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {wallets.map((wallet) => {
                  const StatusIcon = getStatusIcon(wallet.status)
                  return (
                    <div key={wallet.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {wallet.customerName.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{wallet.customerName}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">ID: {wallet.customerId}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(wallet.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {wallet.status}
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
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Balance: {wallet.balance}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Activity className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.transactionCount} Transactions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Spent: {wallet.totalSpent}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.lastTransaction}</span>
                        </div>
                      </div>

                      {/* Recent Transactions */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Recent Transactions</h4>
                        <div className="space-y-2">
                          {wallet.transactions.map((transaction) => {
                            const TypeIcon = getTransactionTypeIcon(transaction.type)
                            const TransactionStatusIcon = getStatusIcon(transaction.status)
                            return (
                              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className={`p-2 rounded-lg ${transaction.type === 'Credit' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                                    <TypeIcon className={`h-4 w-4 ${getTransactionTypeColor(transaction.type)}`} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{transaction.description}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className={`text-sm font-medium ${getTransactionTypeColor(transaction.type)}`}>
                                    {transaction.type === 'Credit' ? '+' : '-'}{transaction.amount}
                                  </span>
                                  <Badge className={getStatusColor(transaction.status)}>
                                    <TransactionStatusIcon className="h-3 w-3 mr-1" />
                                    {transaction.status}
                                  </Badge>
                                </div>
                              </div>
                            )
                          })}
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
  DollarSign,
  Wallet,
  CreditCard,
  TrendingUp,
  TrendingDown,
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
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Users,
  Heart,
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
  BarChart3 as BarChart3Icon,
  Gift as GiftIcon,
  Users as UsersIcon
} from 'lucide-react'

export default function WalletSystem() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedWallet, setSelectedWallet] = useState(null)

  // Wallet Statistics
  const walletStats = [
    {
      title: 'Total Balance',
      value: '₹2.5M',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Active Wallets',
      value: '4,800',
      change: '+5.2%',
      trend: 'up',
      icon: Wallet,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Transactions',
      value: '15,000',
      change: '+8.1%',
      trend: 'up',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg Transaction',
      value: '₹1,250',
      change: '+2.3%',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Sample Wallet Data
  const wallets = [
    {
      id: 'WALLET001',
      customerName: 'Raj Kumar',
      customerId: 'CUST001',
      balance: '₹5,000',
      status: 'Active',
      lastTransaction: 'Today, 10:30 AM',
      transactionCount: 25,
      totalSpent: '₹45,000',
      transactions: [
        { id: 'TXN001', amount: '₹2,500', type: 'Debit', description: 'Purchase at Store A', date: 'Today, 10:30 AM', status: 'Completed' },
        { id: 'TXN002', amount: '₹1,000', type: 'Credit', description: 'Refund from Store B', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN003', amount: '₹500', type: 'Debit', description: 'Online Purchase', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET002',
      customerName: 'Priya Sharma',
      customerId: 'CUST002',
      balance: '₹3,200',
      status: 'Active',
      lastTransaction: 'Yesterday, 16:20 PM',
      transactionCount: 18,
      totalSpent: '₹32,000',
      transactions: [
        { id: 'TXN004', amount: '₹1,500', type: 'Debit', description: 'Purchase at Store C', date: 'Yesterday, 16:20 PM', status: 'Completed' },
        { id: 'TXN005', amount: '₹800', type: 'Credit', description: 'Cashback Reward', date: 'Yesterday, 14:30 PM', status: 'Completed' }
      ]
    },
    {
      id: 'WALLET003',
      customerName: 'Amit Patel',
      customerId: 'CUST003',
      balance: '₹7,500',
      status: 'Active',
      lastTransaction: 'Yesterday, 14:30 PM',
      transactionCount: 32,
      totalSpent: '₹58,000',
      transactions: [
        { id: 'TXN006', amount: '₹3,000', type: 'Debit', description: 'Purchase at Store D', date: 'Yesterday, 14:30 PM', status: 'Completed' },
        { id: 'TXN007', amount: '₹1,200', type: 'Credit', description: 'Loyalty Points Redeemed', date: 'Yesterday, 12:45 PM', status: 'Completed' }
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
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'Failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
      case 'Completed':
        return CheckCircle
      case 'Inactive':
      case 'Pending':
        return Clock
      case 'Suspended':
      case 'Failed':
        return AlertCircle
      default:
        return CheckCircle
    }
  }

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'Credit':
        return 'text-green-600'
      case 'Debit':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTransactionTypeIcon = (type: string) => {
    switch (type) {
      case 'Credit':
        return TrendingUp
      case 'Debit':
        return TrendingDown
      default:
        return Activity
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
            <p className="text-slate-600 dark:text-slate-400">Loading Wallet System...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-slate-50 dark:from-slate-900 dark:via-green-900 dark:to-emerald-900 p-6">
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
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💳 Wallet System</h1>
                  <p className="text-gray-600 dark:text-gray-300">Digital wallet and transaction management</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Wallet
                </Button>
              </div>
            </div>
          </div>

          {/* Wallet Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {walletStats.map((stat, index) => {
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
                      placeholder="Search wallets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:border-green-500 focus:ring-green-500"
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

          {/* Wallets Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Wallet Directory</CardTitle>
              <CardDescription>Manage customer wallets and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {wallets.map((wallet) => {
                  const StatusIcon = getStatusIcon(wallet.status)
                  return (
                    <div key={wallet.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {wallet.customerName.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{wallet.customerName}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">ID: {wallet.customerId}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(wallet.status)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {wallet.status}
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
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Balance: {wallet.balance}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Activity className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.transactionCount} Transactions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Spent: {wallet.totalSpent}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.lastTransaction}</span>
                        </div>
                      </div>

                      {/* Recent Transactions */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Recent Transactions</h4>
                        <div className="space-y-2">
                          {wallet.transactions.map((transaction) => {
                            const TypeIcon = getTransactionTypeIcon(transaction.type)
                            const TransactionStatusIcon = getStatusIcon(transaction.status)
                            return (
                              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className={`p-2 rounded-lg ${transaction.type === 'Credit' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                                    <TypeIcon className={`h-4 w-4 ${getTransactionTypeColor(transaction.type)}`} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{transaction.description}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className={`text-sm font-medium ${getTransactionTypeColor(transaction.type)}`}>
                                    {transaction.type === 'Credit' ? '+' : '-'}{transaction.amount}
                                  </span>
                                  <Badge className={getStatusColor(transaction.status)}>
                                    <TransactionStatusIcon className="h-3 w-3 mr-1" />
                                    {transaction.status}
                                  </Badge>
                                </div>
                              </div>
                            )
                          })}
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
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Balance: {wallet.balance}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Activity className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.transactionCount} Transactions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">Spent: {wallet.totalSpent}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{wallet.lastTransaction}</span>
                        </div>
                      </div>

                      {/* Recent Transactions */}
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Recent Transactions</h4>
                        <div className="space-y-2">
                          {wallet.transactions.map((transaction) => {
                            const TypeIcon = getTransactionTypeIcon(transaction.type)
                            const TransactionStatusIcon = getStatusIcon(transaction.status)
                            return (
                              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className={`p-2 rounded-lg ${transaction.type === 'Credit' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                                    <TypeIcon className={`h-4 w-4 ${getTransactionTypeColor(transaction.type)}`} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{transaction.description}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className={`text-sm font-medium ${getTransactionTypeColor(transaction.type)}`}>
                                    {transaction.type === 'Credit' ? '+' : '-'}{transaction.amount}
                                  </span>
                                  <Badge className={getStatusColor(transaction.status)}>
                                    <TransactionStatusIcon className="h-3 w-3 mr-1" />
                                    {transaction.status}
                                  </Badge>
                                </div>
                              </div>
                            )
                          })}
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

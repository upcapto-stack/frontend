'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Trophy,
  Target,
  BarChart3,
  PieChart,
  Users,
  Award,
  Star,
  Gift,
  Wallet,
  Calendar,
  ArrowLeft,
  RefreshCw,
  Download,
  Eye
} from 'lucide-react'

interface IncentiveStats {
  totalIncentives: number
  thisMonth: number
  thisQuarter: number
  thisYear: number
  activePrograms: number
  totalParticipants: number
  avgIncentive: number
  payoutPending: number
}

interface TopPerformer {
  id: string
  name: string
  role: string
  incentives: number
  sales: number
  rank: number
}

interface IncentiveProgram {
  id: string
  name: string
  type: string
  status: 'active' | 'pending' | 'completed'
  participants: number
  totalBudget: number
  usedBudget: number
  startDate: string
  endDate: string
}

export default function IncentiveDashboard() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  const [stats] = useState<IncentiveStats>({
    totalIncentives: 1250000,
    thisMonth: 125000,
    thisQuarter: 450000,
    thisYear: 1250000,
    activePrograms: 8,
    totalParticipants: 156,
    avgIncentive: 8012,
    payoutPending: 45000
  })

  const [topPerformers] = useState<TopPerformer[]>([
    { id: '1', name: 'Rajesh Kumar', role: 'Sales Executive', incentives: 45000, sales: 1250000, rank: 1 },
    { id: '2', name: 'Priya Sharma', role: 'Sales Manager', incentives: 38000, sales: 980000, rank: 2 },
    { id: '3', name: 'Amit Patel', role: 'Sales Executive', incentives: 32000, sales: 850000, rank: 3 },
    { id: '4', name: 'Sneha Reddy', role: 'Sales Representative', incentives: 28000, sales: 720000, rank: 4 },
    { id: '5', name: 'Vikram Singh', role: 'Sales Executive', incentives: 25000, sales: 680000, rank: 5 }
  ])

  const [incentivePrograms] = useState<IncentiveProgram[]>([
    {
      id: '1',
      name: 'Q1 Sales Challenge',
      type: 'Sales Target',
      status: 'active',
      participants: 45,
      totalBudget: 500000,
      usedBudget: 320000,
      startDate: '2024-01-01',
      endDate: '2024-03-31'
    },
    {
      id: '2',
      name: 'Monthly Top Performer',
      type: 'Performance Bonus',
      status: 'active',
      participants: 156,
      totalBudget: 200000,
      usedBudget: 125000,
      startDate: '2024-03-01',
      endDate: '2024-03-31'
    },
    {
      id: '3',
      name: 'New Customer Acquisition',
      type: 'Referral Bonus',
      status: 'active',
      participants: 78,
      totalBudget: 300000,
      usedBudget: 180000,
      startDate: '2024-02-01',
      endDate: '2024-04-30'
    }
  ])

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
    }, 500)
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const statsCards = [
    {
      title: 'Total Incentives',
      value: formatCurrency(stats.totalIncentives),
      change: '+18.5%',
      trend: 'up' as const,
      icon: Trophy,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'This Month',
      value: formatCurrency(stats.thisMonth),
      change: '+12.3%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Active Programs',
      value: stats.activePrograms.toString(),
      change: '+2',
      trend: 'up' as const,
      icon: Target,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Participants',
      value: stats.totalParticipants.toString(),
      change: '+15',
      trend: 'up' as const,
      icon: Users,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />
    if (rank === 2) return <Trophy className="h-5 w-5 text-gray-400" />
    if (rank === 3) return <Trophy className="h-5 w-5 text-orange-600" />
    return <Star className="h-4 w-4 text-gray-400" />
  }

  return (
    <AdminLayout>
      <div className="min-h-full bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          
          {/* Header */}
          <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Button 
                variant="outline"
                onClick={() => router.back()}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Trophy className="h-8 w-8 text-yellow-500" />
                  Incentive Dashboard
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Manage and track incentive programs</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="border-gray-300 dark:border-gray-600"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-gray-300 dark:border-gray-600"
                onClick={() => setIsLoading(true)}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <RefreshCw className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
              </div>
            </div>
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {statsCards.map((stat, index) => (
                  <Card key={index} className={`${stat.bgColor} border-0 shadow-lg hover:shadow-xl transition-all duration-300`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
                        <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                          <stat.icon className={`h-5 w-5 ${stat.color}`} />
                        </div>
                      </div>
                      <p className={`text-2xl font-bold ${stat.color} mb-2`}>{stat.value}</p>
                      <div className="flex items-center">
                        {stat.trend === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600 dark:text-red-400 mr-1" />
                        )}
                        <span className={`text-sm ${stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {stat.change}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Top Performers */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-yellow-500" />
                      Top Performers
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topPerformers.map((performer) => (
                        <div 
                          key={performer.id} 
                          className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-50 dark:bg-yellow-900/20">
                              {getRankIcon(performer.rank)}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900 dark:text-white">{performer.name}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{performer.role}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-gray-900 dark:text-white">
                              {formatCurrency(performer.incentives)}
                            </div>
                            <div className="text-xs text-gray-500">
                              Sales: {formatCurrency(performer.sales)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      Quick Stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg">
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">This Quarter</div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {formatCurrency(stats.thisQuarter)}
                        </div>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">This Year</div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {formatCurrency(stats.thisYear)}
                        </div>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-lg">
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg Incentive</div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {formatCurrency(stats.avgIncentive)}
                        </div>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-lg">
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Pending Payout</div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {formatCurrency(stats.payoutPending)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Active Incentive Programs */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Gift className="h-5 w-5 text-purple-500" />
                      Active Incentive Programs
                    </CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => router.push('/incentive/rules')}
                    >
                      View All Programs
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {incentivePrograms.map((program) => {
                      const budgetUsed = (program.usedBudget / program.totalBudget) * 100
                      
                      return (
                        <div 
                          key={program.id} 
                          className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className="font-semibold text-gray-900 dark:text-white">{program.name}</h3>
                                {getStatusBadge(program.status)}
                              </div>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{program.type}</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => router.push(`/incentive/rules`)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                            <div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Participants</div>
                              <div className="text-sm font-semibold text-gray-900 dark:text-white">{program.participants}</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Budget</div>
                              <div className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(program.totalBudget)}</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Used Budget</div>
                              <div className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(program.usedBudget)}</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Period</div>
                              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                                {new Date(program.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(program.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-2">
                              <span>Budget Usage</span>
                              <span>{budgetUsed.toFixed(1)}%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${budgetUsed > 80 ? 'bg-red-500' : budgetUsed > 60 ? 'bg-yellow-500' : 'bg-green-500'} rounded-full transition-all duration-500`}
                                style={{ width: `${budgetUsed}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}



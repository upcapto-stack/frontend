'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  PiggyBank, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  BarChart3,
  Building,
  Landmark,
  Coins,
  Target,
  Clock,
  Eye,
  Edit,
  Plus,
  ArrowLeft,
  RefreshCw,
  Download,
  FileText,
  Users,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

interface TreasuryItem {
  id: string
  title: string
  type: 'investment' | 'deposit' | 'loan' | 'bond' | 'equity'
  amount: string
  maturityDate: string
  interestRate: string
  status: 'active' | 'matured' | 'pending' | 'cancelled'
  description: string
  institution: string
  lastUpdated: string
  nextReview: string
  return: string
}

export default function TreasuryManagement() {
  const [treasuryItems] = useState<TreasuryItem[]>([
    {
      id: '1',
      title: 'Fixed Deposit - HDFC Bank',
      type: 'deposit',
      amount: '₹50,00,000',
      maturityDate: '2024-06-15',
      interestRate: '7.5%',
      status: 'active',
      description: '12-month fixed deposit with HDFC Bank',
      institution: 'HDFC Bank',
      lastUpdated: '2024-01-15',
      nextReview: '2024-02-15',
      return: '₹3,75,000'
    },
    {
      id: '2',
      title: 'Government Securities',
      type: 'bond',
      amount: '₹1,00,00,000',
      maturityDate: '2025-03-20',
      interestRate: '6.8%',
      status: 'active',
      description: 'Government of India bonds',
      institution: 'RBI',
      lastUpdated: '2024-01-10',
      nextReview: '2024-03-10',
      return: '₹6,80,000'
    },
    {
      id: '3',
      title: 'Mutual Fund Investment',
      type: 'investment',
      amount: '₹25,00,000',
      maturityDate: '2024-12-31',
      interestRate: '12.5%',
      status: 'active',
      description: 'Equity mutual fund investment',
      institution: 'SBI Mutual Fund',
      lastUpdated: '2024-01-12',
      nextReview: '2024-02-12',
      return: '₹3,12,500'
    },
    {
      id: '4',
      title: 'Corporate Bonds',
      type: 'bond',
      amount: '₹75,00,000',
      maturityDate: '2024-09-30',
      interestRate: '8.2%',
      status: 'active',
      description: 'AAA-rated corporate bonds',
      institution: 'Reliance Industries',
      lastUpdated: '2024-01-08',
      nextReview: '2024-02-08',
      return: '₹6,15,000'
    },
    {
      id: '5',
      title: 'Term Loan',
      type: 'loan',
      amount: '₹2,00,00,000',
      maturityDate: '2026-12-31',
      interestRate: '9.5%',
      status: 'active',
      description: 'Business expansion loan',
      institution: 'ICICI Bank',
      lastUpdated: '2024-01-05',
      nextReview: '2024-02-05',
      return: '-₹19,00,000'
    }
  ])

  const [stats] = useState({
    totalInvestments: 8,
    activeInvestments: 6,
    totalValue: '₹4,50,00,000',
    totalReturns: '₹18,82,500',
    upcomingMaturities: 3
  })

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'investment': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'deposit': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'loan': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'bond': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'equity': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'matured': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'investment': return <TrendingUp className="h-4 w-4 text-blue-600" />
      case 'deposit': return <Landmark className="h-4 w-4 text-green-600" />
      case 'loan': return <TrendingDown className="h-4 w-4 text-red-600" />
      case 'bond': return <FileText className="h-4 w-4 text-purple-600" />
      case 'equity': return <BarChart3 className="h-4 w-4 text-orange-600" />
      default: return <Coins className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  <PiggyBank className="h-8 w-8 text-green-600" />
                  Treasury Management
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 🏦 Treasury Management
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Investment
              </Button>
            </div>
          </div>
        </div>

        {/* Treasury Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Investments</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalInvestments}</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <PiggyBank className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                  <p className="text-2xl font-bold text-green-600">{stats.activeInvestments}</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Value</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.totalValue}</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <DollarSign className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Returns</p>
                  <p className="text-2xl font-bold text-green-600">{stats.totalReturns}</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Upcoming</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.upcomingMaturities}</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Treasury Items List */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PiggyBank className="h-5 w-5 text-green-600" />
              Treasury Investments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {treasuryItems.map((item) => (
                <div key={item.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getTypeIcon(item.type)}
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                        <Badge className={getTypeColor(item.type)}>
                          {item.type.toUpperCase()}
                        </Badge>
                        <Badge className={getStatusColor(item.status)}>
                          {item.status.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-900 dark:text-white">Amount: {item.amount}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Rate: {item.interestRate}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">{item.institution}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Maturity: {item.maturityDate}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Review: {item.nextReview}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <ArrowUpRight className="h-4 w-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-900 dark:text-white">Return: {item.return}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline">
                        <Target className="h-4 w-4 mr-1" />
                        Review
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
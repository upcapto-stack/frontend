'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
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
  const router = useRouter()
  const [treasuryItems, setTreasuryItems] = useState<TreasuryItem[]>([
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

  const handleExport = () => {
    // Convert treasury items to CSV format
    const headers = ['Title', 'Type', 'Amount', 'Interest Rate', 'Maturity Date', 'Status', 'Institution', 'Return']
    const rows = treasuryItems.map(item => [
      item.title,
      item.type,
      item.amount,
      item.interestRate,
      item.maturityDate,
      item.status,
      item.institution,
      item.return
    ])
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `treasury_export_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleRefresh = () => {
    // In a real app, this would fetch fresh data from an API
    // For now, we'll just reload the page or show a message
    window.location.reload()
  }

  const handleAddNew = () => {
    router.push('/financial/treasury/add')
  }

  const handleView = (id: string) => {
    router.push(`/financial/treasury/${id}`)
  }

  const handleEdit = (id: string) => {
    router.push(`/financial/treasury/edit/${id}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <PiggyBank className="h-8 w-8 text-emerald-600" />
                Treasury Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage investments, deposits, loans, and bonds
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm" onClick={handleRefresh}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button size="sm" onClick={handleAddNew}>
                <Plus className="h-4 w-4 mr-2" />
                Add New
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Investments</CardTitle>
              <Coins className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalInvestments}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeInvestments}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalValue}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Returns</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.totalReturns}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.upcomingMaturities}</div>
            </CardContent>
          </Card>
        </div>

        {/* Treasury Items */}
        <div className="grid grid-cols-1 gap-4">
          {treasuryItems.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                      {getTypeIcon(item.type)}
                    </div>
                    <div>
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getTypeColor(item.type)}>{item.type}</Badge>
                    <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Amount</p>
                    <p className="text-lg font-semibold">{item.amount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Interest Rate</p>
                    <p className="text-lg font-semibold">{item.interestRate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Maturity Date</p>
                    <p className="text-lg font-semibold">{item.maturityDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Return</p>
                    <p className={`text-lg font-semibold ${item.return.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                      {item.return}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Institution</p>
                    <p className="text-lg font-semibold">{item.institution}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Last Updated</p>
                    <p className="text-lg font-semibold">{item.lastUpdated}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Next Review</p>
                    <p className="text-lg font-semibold">{item.nextReview}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleView(item.id)}>
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleEdit(item.id)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
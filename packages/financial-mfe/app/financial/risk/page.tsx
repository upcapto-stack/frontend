'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  BarChart3,
  Shield,
  Target,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  Plus,
  ArrowLeft,
  RefreshCw,
  Download,
  FileText,
  Users,
  Building,
  Calendar
} from 'lucide-react'

interface RiskItem {
  id: string
  title: string
  category: string
  severity: 'high' | 'medium' | 'low'
  probability: 'high' | 'medium' | 'low'
  impact: 'high' | 'medium' | 'low'
  status: 'active' | 'mitigated' | 'monitored' | 'resolved'
  description: string
  mitigation: string
  owner: string
  lastUpdated: string
  nextReview: string
  financialImpact: string
}

export default function RiskManagement() {
  const [riskItems] = useState<RiskItem[]>([
    {
      id: '1',
      title: 'Currency Fluctuation Risk',
      category: 'Market Risk',
      severity: 'high',
      probability: 'medium',
      impact: 'high',
      status: 'active',
      description: 'Risk of adverse currency movements affecting international transactions',
      mitigation: 'Hedge currency exposure using forward contracts',
      owner: 'Treasury Team',
      lastUpdated: '2024-01-15',
      nextReview: '2024-02-15',
      financialImpact: '₹50,00,000'
    },
    {
      id: '2',
      title: 'Credit Risk - Major Client',
      category: 'Credit Risk',
      severity: 'medium',
      probability: 'low',
      impact: 'high',
      status: 'monitored',
      description: 'Risk of non-payment from major client representing 30% of revenue',
      mitigation: 'Regular credit monitoring and insurance coverage',
      owner: 'Credit Team',
      lastUpdated: '2024-01-10',
      nextReview: '2024-03-10',
      financialImpact: '₹2,00,00,000'
    },
    {
      id: '3',
      title: 'Interest Rate Risk',
      category: 'Market Risk',
      severity: 'medium',
      probability: 'high',
      impact: 'medium',
      status: 'active',
      description: 'Risk of interest rate changes affecting loan costs',
      mitigation: 'Fixed rate loans and interest rate swaps',
      owner: 'Finance Team',
      lastUpdated: '2024-01-12',
      nextReview: '2024-02-12',
      financialImpact: '₹25,00,000'
    },
    {
      id: '4',
      title: 'Operational Risk - System Failure',
      category: 'Operational Risk',
      severity: 'high',
      probability: 'low',
      impact: 'high',
      status: 'mitigated',
      description: 'Risk of critical system failure affecting business operations',
      mitigation: 'Backup systems and disaster recovery procedures',
      owner: 'IT Team',
      lastUpdated: '2024-01-08',
      nextReview: '2024-04-08',
      financialImpact: '₹1,00,00,000'
    },
    {
      id: '5',
      title: 'Regulatory Compliance Risk',
      category: 'Compliance Risk',
      severity: 'medium',
      probability: 'medium',
      impact: 'medium',
      status: 'monitored',
      description: 'Risk of non-compliance with changing regulations',
      mitigation: 'Regular compliance audits and legal updates',
      owner: 'Legal Team',
      lastUpdated: '2024-01-05',
      nextReview: '2024-02-05',
      financialImpact: '₹10,00,000'
    }
  ])

  const [stats] = useState({
    totalRisks: 15,
    activeRisks: 8,
    mitigatedRisks: 4,
    highSeverity: 3,
    totalFinancialImpact: '₹3,85,00,000'
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'mitigated': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'monitored': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'resolved': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <AlertCircle className="h-4 w-4 text-red-600" />
      case 'mitigated': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'monitored': return <Eye className="h-4 w-4 text-blue-600" />
      case 'resolved': return <XCircle className="h-4 w-4 text-gray-600" />
      default: return <AlertTriangle className="h-4 w-4 text-gray-600" />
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
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                  Risk Management
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; ⚠️ Risk Management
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
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Risk
              </Button>
            </div>
          </div>
        </div>

        {/* Risk Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Risks</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalRisks}</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <AlertTriangle className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Risks</p>
                  <p className="text-2xl font-bold text-red-600">{stats.activeRisks}</p>
                </div>
                <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Mitigated</p>
                  <p className="text-2xl font-bold text-green-600">{stats.mitigatedRisks}</p>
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
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">High Severity</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.highSeverity}</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <TrendingUp className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Impact</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.totalFinancialImpact}</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <DollarSign className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Risk Items List */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Risk Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {riskItems.map((risk) => (
                <div key={risk.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getStatusIcon(risk.status)}
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{risk.title}</h3>
                        <Badge className={getSeverityColor(risk.severity)}>
                          {risk.severity.toUpperCase()}
                        </Badge>
                        <Badge className={getStatusColor(risk.status)}>
                          {risk.status.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">{risk.category}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-900 dark:text-white">Impact: {risk.financialImpact}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">{risk.owner}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Next Review: {risk.nextReview}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Updated: {risk.lastUpdated}</span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{risk.description}</p>
                        </div>
                      </div>
                      
                      <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          <strong>Mitigation:</strong> {risk.mitigation}
                        </p>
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
                        <Shield className="h-4 w-4 mr-1" />
                        Mitigate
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
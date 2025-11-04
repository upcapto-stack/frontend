'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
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
  const router = useRouter()
  const [riskItems, setRiskItems] = useState<RiskItem[]>([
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

  const [stats, setStats] = useState({
    totalRisks: 15,
    activeRisks: 8,
    mitigatedRisks: 4,
    highSeverity: 3,
    totalFinancialImpact: '₹3,85,00,000'
  })

  // Dialog states
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [showViewDialog, setShowViewDialog] = useState(false)
  const [selectedRisk, setSelectedRisk] = useState<RiskItem | null>(null)
  
  // Form state
  const [formData, setFormData] = useState<Partial<RiskItem>>({
    title: '',
    category: '',
    severity: 'medium',
    probability: 'medium',
    impact: 'medium',
    status: 'active',
    description: '',
    mitigation: '',
    owner: '',
    financialImpact: '',
    nextReview: ''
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

  // Button handlers
  const handleExport = () => {
    const headers = ['Title', 'Category', 'Severity', 'Probability', 'Impact', 'Status', 'Financial Impact', 'Owner', 'Last Updated']
    const rows = riskItems.map(item => [
      item.title,
      item.category,
      item.severity,
      item.probability,
      item.impact,
      item.status,
      item.financialImpact,
      item.owner,
      item.lastUpdated
    ])
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `risk_export_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleRefresh = () => {
    window.location.reload()
  }

  const handleAddNew = () => {
    setFormData({
      title: '',
      category: '',
      severity: 'medium',
      probability: 'medium',
      impact: 'medium',
      status: 'active',
      description: '',
      mitigation: '',
      owner: '',
      financialImpact: '',
      nextReview: ''
    })
    setShowAddDialog(true)
  }

  const handleView = (item: RiskItem) => {
    setSelectedRisk(item)
    setShowViewDialog(true)
  }

  const handleEdit = (item: RiskItem) => {
    setSelectedRisk(item)
    setFormData({
      title: item.title,
      category: item.category,
      severity: item.severity,
      probability: item.probability,
      impact: item.impact,
      status: item.status,
      description: item.description,
      mitigation: item.mitigation,
      owner: item.owner,
      financialImpact: item.financialImpact,
      nextReview: item.nextReview
    })
    setShowEditDialog(true)
  }

  const handleSubmitAdd = (e: React.FormEvent) => {
    e.preventDefault()
    const newRisk: RiskItem = {
      id: String(riskItems.length + 1),
      title: formData.title || '',
      category: formData.category || '',
      severity: formData.severity || 'medium',
      probability: formData.probability || 'medium',
      impact: formData.impact || 'medium',
      status: formData.status || 'active',
      description: formData.description || '',
      mitigation: formData.mitigation || '',
      owner: formData.owner || '',
      financialImpact: formData.financialImpact || '',
      lastUpdated: new Date().toISOString().split('T')[0],
      nextReview: formData.nextReview || ''
    }
    setRiskItems([...riskItems, newRisk])
    setShowAddDialog(false)
    setFormData({})
    alert('Risk added successfully!')
  }

  const handleSubmitEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedRisk) return
    
    const updatedRisk = {
      ...selectedRisk,
      ...formData,
      lastUpdated: new Date().toISOString().split('T')[0]
    }
    
    setRiskItems(riskItems.map(item => item.id === selectedRisk.id ? updatedRisk : item))
    setShowEditDialog(false)
    setSelectedRisk(null)
    setFormData({})
    alert('Risk updated successfully!')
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
                  onClick={() => router.push('/financial')}
                  className="flex items-center gap-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  <Shield className="h-8 w-8 text-red-600 dark:text-red-500" />
                  Risk Management
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2 ml-14">
                Monitor and manage financial risks across your organization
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
                Add New Risk
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Risks</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalRisks}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Risks</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeRisks}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mitigated</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.mitigatedRisks}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Severity</CardTitle>
              <XCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{stats.highSeverity}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Financial Impact</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalFinancialImpact}</div>
            </CardContent>
          </Card>
        </div>

        {/* Risk Items */}
        <div className="grid grid-cols-1 gap-4">
          {riskItems.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                      {getStatusIcon(item.status)}
                    </div>
                    <div>
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getSeverityColor(item.severity)}>{item.severity} severity</Badge>
                    <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Category</p>
                    <p className="text-lg font-semibold">{item.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Probability</p>
                    <p className="text-lg font-semibold capitalize">{item.probability}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Impact</p>
                    <p className="text-lg font-semibold capitalize">{item.impact}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Financial Impact</p>
                    <p className="text-lg font-semibold text-red-600">{item.financialImpact}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Owner</p>
                    <p className="text-lg font-semibold">{item.owner}</p>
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
                    <Button variant="outline" size="sm" onClick={() => handleView(item)}>
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleEdit(item)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Mitigation Strategy</p>
                  <p className="text-gray-900 dark:text-white">{item.mitigation}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add Risk Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
              <Plus className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Add New Risk
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400">
              Fill in the details to create a new risk entry
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title" className="text-gray-700 dark:text-gray-300">Title *</Label>
                <Input
                  id="title"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Currency Fluctuation Risk"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="category" className="text-gray-700 dark:text-gray-300">Category *</Label>
                <Input
                  id="category"
                  value={formData.category || ''}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g., Market Risk"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="severity" className="text-gray-700 dark:text-gray-300">Severity *</Label>
                <Select 
                  value={formData.severity || 'medium'} 
                  onValueChange={(value: 'high' | 'medium' | 'low') => setFormData({ ...formData, severity: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="high" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">High</SelectItem>
                    <SelectItem value="medium" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Medium</SelectItem>
                    <SelectItem value="low" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="probability" className="text-gray-700 dark:text-gray-300">Probability *</Label>
                <Select 
                  value={formData.probability || 'medium'} 
                  onValueChange={(value: 'high' | 'medium' | 'low') => setFormData({ ...formData, probability: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="high" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">High</SelectItem>
                    <SelectItem value="medium" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Medium</SelectItem>
                    <SelectItem value="low" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="impact" className="text-gray-700 dark:text-gray-300">Impact *</Label>
                <Select 
                  value={formData.impact || 'medium'} 
                  onValueChange={(value: 'high' | 'medium' | 'low') => setFormData({ ...formData, impact: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="high" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">High</SelectItem>
                    <SelectItem value="medium" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Medium</SelectItem>
                    <SelectItem value="low" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="status" className="text-gray-700 dark:text-gray-300">Status *</Label>
                <Select 
                  value={formData.status || 'active'} 
                  onValueChange={(value: 'active' | 'mitigated' | 'monitored' | 'resolved') => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="active" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Active</SelectItem>
                    <SelectItem value="mitigated" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Mitigated</SelectItem>
                    <SelectItem value="monitored" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Monitored</SelectItem>
                    <SelectItem value="resolved" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="financialImpact" className="text-gray-700 dark:text-gray-300">Financial Impact *</Label>
                <Input
                  id="financialImpact"
                  value={formData.financialImpact || ''}
                  onChange={(e) => setFormData({ ...formData, financialImpact: e.target.value })}
                  placeholder="e.g., ₹50,00,000"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="description" className="text-gray-700 dark:text-gray-300">Description *</Label>
              <Textarea
                id="description"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter risk description"
                rows={3}
                required
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500 resize-none"
              />
            </div>

            <div>
              <Label htmlFor="mitigation" className="text-gray-700 dark:text-gray-300">Mitigation Strategy *</Label>
              <Textarea
                id="mitigation"
                value={formData.mitigation || ''}
                onChange={(e) => setFormData({ ...formData, mitigation: e.target.value })}
                placeholder="Enter mitigation strategy"
                rows={3}
                required
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500 resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="owner" className="text-gray-700 dark:text-gray-300">Owner *</Label>
                <Input
                  id="owner"
                  value={formData.owner || ''}
                  onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                  placeholder="e.g., Treasury Team"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="nextReview" className="text-gray-700 dark:text-gray-300">Next Review Date</Label>
                <Input
                  id="nextReview"
                  type="date"
                  value={formData.nextReview || ''}
                  onChange={(e) => setFormData({ ...formData, nextReview: e.target.value })}
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
            </div>

            <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setShowAddDialog(false)}
                className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Risk
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Risk Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
              <Edit className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Edit Risk
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400">
              Update the risk details below
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitEdit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-title" className="text-gray-700 dark:text-gray-300">Title *</Label>
                <Input
                  id="edit-title"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Currency Fluctuation Risk"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="edit-category" className="text-gray-700 dark:text-gray-300">Category *</Label>
                <Input
                  id="edit-category"
                  value={formData.category || ''}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g., Market Risk"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="edit-severity" className="text-gray-700 dark:text-gray-300">Severity *</Label>
                <Select 
                  value={formData.severity || 'medium'} 
                  onValueChange={(value: 'high' | 'medium' | 'low') => setFormData({ ...formData, severity: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="high" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">High</SelectItem>
                    <SelectItem value="medium" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Medium</SelectItem>
                    <SelectItem value="low" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-probability" className="text-gray-700 dark:text-gray-300">Probability *</Label>
                <Select 
                  value={formData.probability || 'medium'} 
                  onValueChange={(value: 'high' | 'medium' | 'low') => setFormData({ ...formData, probability: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="high" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">High</SelectItem>
                    <SelectItem value="medium" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Medium</SelectItem>
                    <SelectItem value="low" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-impact" className="text-gray-700 dark:text-gray-300">Impact *</Label>
                <Select 
                  value={formData.impact || 'medium'} 
                  onValueChange={(value: 'high' | 'medium' | 'low') => setFormData({ ...formData, impact: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="high" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">High</SelectItem>
                    <SelectItem value="medium" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Medium</SelectItem>
                    <SelectItem value="low" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-status" className="text-gray-700 dark:text-gray-300">Status *</Label>
                <Select 
                  value={formData.status || 'active'} 
                  onValueChange={(value: 'active' | 'mitigated' | 'monitored' | 'resolved') => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="active" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Active</SelectItem>
                    <SelectItem value="mitigated" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Mitigated</SelectItem>
                    <SelectItem value="monitored" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Monitored</SelectItem>
                    <SelectItem value="resolved" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-financialImpact" className="text-gray-700 dark:text-gray-300">Financial Impact *</Label>
                <Input
                  id="edit-financialImpact"
                  value={formData.financialImpact || ''}
                  onChange={(e) => setFormData({ ...formData, financialImpact: e.target.value })}
                  placeholder="e.g., ₹50,00,000"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="edit-description" className="text-gray-700 dark:text-gray-300">Description *</Label>
              <Textarea
                id="edit-description"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter risk description"
                rows={3}
                required
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500 resize-none"
              />
            </div>

            <div>
              <Label htmlFor="edit-mitigation" className="text-gray-700 dark:text-gray-300">Mitigation Strategy *</Label>
              <Textarea
                id="edit-mitigation"
                value={formData.mitigation || ''}
                onChange={(e) => setFormData({ ...formData, mitigation: e.target.value })}
                placeholder="Enter mitigation strategy"
                rows={3}
                required
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500 resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-owner" className="text-gray-700 dark:text-gray-300">Owner *</Label>
                <Input
                  id="edit-owner"
                  value={formData.owner || ''}
                  onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                  placeholder="e.g., Treasury Team"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="edit-nextReview" className="text-gray-700 dark:text-gray-300">Next Review Date</Label>
                <Input
                  id="edit-nextReview"
                  type="date"
                  value={formData.nextReview || ''}
                  onChange={(e) => setFormData({ ...formData, nextReview: e.target.value })}
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
            </div>

            <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setShowEditDialog(false)}
                className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <Edit className="h-4 w-4 mr-2" />
                Update Risk
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Risk Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
              <Shield className="h-5 w-5 text-red-600 dark:text-red-500" />
              {selectedRisk?.title}
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400">
              View detailed information about this risk
            </DialogDescription>
          </DialogHeader>
          {selectedRisk && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Category</Label>
                  <p className="text-lg font-semibold">{selectedRisk.category}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Status</Label>
                  <div className="mt-1">
                    <Badge className={getStatusColor(selectedRisk.status)}>{selectedRisk.status}</Badge>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Severity</Label>
                  <div className="mt-1">
                    <Badge className={getSeverityColor(selectedRisk.severity)}>{selectedRisk.severity}</Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Probability</Label>
                  <p className="text-lg font-semibold capitalize">{selectedRisk.probability}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Impact</Label>
                  <p className="text-lg font-semibold capitalize">{selectedRisk.impact}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Financial Impact</Label>
                  <p className="text-xl font-bold text-red-600">{selectedRisk.financialImpact}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Owner</Label>
                  <p className="text-lg font-semibold">{selectedRisk.owner}</p>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Description</Label>
                <p className="text-gray-900 dark:text-white mt-1">{selectedRisk.description}</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Mitigation Strategy</Label>
                <p className="text-gray-900 dark:text-white mt-1">{selectedRisk.mitigation}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Last Updated</Label>
                  <p className="text-gray-900 dark:text-white">{selectedRisk.lastUpdated}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Next Review</Label>
                  <p className="text-gray-900 dark:text-white">{selectedRisk.nextReview}</p>
                </div>
              </div>

              <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowViewDialog(false)}
                  className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Close
                </Button>
                <Button 
                  onClick={() => {
                    setShowViewDialog(false)
                    handleEdit(selectedRisk)
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Risk
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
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
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  Calendar,
  TrendingUp,
  Users,
  Building,
  DollarSign,
  BarChart3,
  Settings,
  Download,
  Eye,
  Edit,
  Plus,
  ArrowLeft,
  RefreshCw,
  Target,
  Clock,
  XCircle,
  CheckSquare,
  AlertCircle
} from 'lucide-react'

interface ComplianceItem {
  id: string
  title: string
  status: 'compliant' | 'non-compliant' | 'pending' | 'warning'
  category: string
  dueDate: string
  priority: 'high' | 'medium' | 'low'
  description: string
  lastUpdated: string
  responsible: string
}

export default function ComplianceManagement() {
  const router = useRouter()
  const [complianceItems, setComplianceItems] = useState<ComplianceItem[]>([
    {
      id: '1',
      title: 'GST Return Filing',
      status: 'compliant',
      category: 'Tax Compliance',
      dueDate: '2024-01-20',
      priority: 'high',
      description: 'Monthly GST return filing for December 2023',
      lastUpdated: '2024-01-15',
      responsible: 'Finance Team'
    },
    {
      id: '2',
      title: 'TDS Return Filing',
      status: 'pending',
      category: 'Tax Compliance',
      dueDate: '2024-01-31',
      priority: 'high',
      description: 'Quarterly TDS return filing for Q3 FY24',
      lastUpdated: '2024-01-10',
      responsible: 'Tax Team'
    },
    {
      id: '3',
      title: 'Audit Report Submission',
      status: 'warning',
      category: 'Regulatory Compliance',
      dueDate: '2024-02-15',
      priority: 'medium',
      description: 'Annual audit report submission to ROC',
      lastUpdated: '2024-01-05',
      responsible: 'Audit Team'
    },
    {
      id: '4',
      title: 'ESIC Return Filing',
      status: 'compliant',
      category: 'Statutory Compliance',
      dueDate: '2024-01-15',
      priority: 'medium',
      description: 'Monthly ESIC contribution and return filing',
      lastUpdated: '2024-01-12',
      responsible: 'HR Team'
    },
    {
      id: '5',
      title: 'PF Return Filing',
      status: 'non-compliant',
      category: 'Statutory Compliance',
      dueDate: '2024-01-10',
      priority: 'high',
      description: 'Monthly PF contribution and return filing',
      lastUpdated: '2024-01-08',
      responsible: 'HR Team'
    }
  ])

  const [stats, setStats] = useState({
    totalItems: 25,
    compliant: 18,
    nonCompliant: 3,
    pending: 4,
    upcomingDeadlines: 7
  })

  // Dialog states
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [showViewDialog, setShowViewDialog] = useState(false)
  const [selectedItem, setSelectedItem] = useState<ComplianceItem | null>(null)

  // Form data state
  const [formData, setFormData] = useState<Partial<ComplianceItem>>({
    title: '',
    status: 'pending',
    category: '',
    dueDate: '',
    priority: 'medium',
    description: '',
    responsible: '',
    lastUpdated: new Date().toISOString().split('T')[0]
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'non-compliant': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'warning': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'non-compliant': return <XCircle className="h-4 w-4 text-red-600" />
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />
      case 'warning': return <AlertTriangle className="h-4 w-4 text-orange-600" />
      default: return <AlertCircle className="h-4 w-4 text-gray-600" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  // Handler functions
  const handleRefresh = () => {
    window.location.reload()
  }

  const handleAddNew = () => {
    setFormData({
      title: '',
      status: 'pending',
      category: '',
      dueDate: '',
      priority: 'medium',
      description: '',
      responsible: '',
      lastUpdated: new Date().toISOString().split('T')[0]
    })
    setShowAddDialog(true)
  }

  const handleView = (item: ComplianceItem) => {
    setSelectedItem(item)
    setShowViewDialog(true)
  }

  const handleEdit = (item: ComplianceItem) => {
    setSelectedItem(item)
    setFormData({
      title: item.title,
      status: item.status,
      category: item.category,
      dueDate: item.dueDate,
      priority: item.priority,
      description: item.description,
      responsible: item.responsible,
      lastUpdated: item.lastUpdated
    })
    setShowEditDialog(true)
  }

  const handleSubmitAdd = (e: React.FormEvent) => {
    e.preventDefault()
    const newItem: ComplianceItem = {
      id: String(complianceItems.length + 1),
      title: formData.title || '',
      status: formData.status || 'pending',
      category: formData.category || '',
      dueDate: formData.dueDate || '',
      priority: formData.priority || 'medium',
      description: formData.description || '',
      responsible: formData.responsible || '',
      lastUpdated: new Date().toISOString().split('T')[0]
    }
    setComplianceItems([...complianceItems, newItem])
    setStats({
      ...stats,
      totalItems: stats.totalItems + 1,
      pending: stats.pending + 1
    })
    setShowAddDialog(false)
    setFormData({
      title: '',
      status: 'pending',
      category: '',
      dueDate: '',
      priority: 'medium',
      description: '',
      responsible: '',
      lastUpdated: new Date().toISOString().split('T')[0]
    })
  }

  const handleSubmitEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedItem) return
    
    const updatedItem: ComplianceItem = {
      ...selectedItem,
      ...formData,
      lastUpdated: new Date().toISOString().split('T')[0]
    }
    
    setComplianceItems(complianceItems.map(item => 
      item.id === selectedItem.id ? updatedItem : item
    ))
    setShowEditDialog(false)
    setSelectedItem(null)
    setFormData({
      title: '',
      status: 'pending',
      category: '',
      dueDate: '',
      priority: 'medium',
      description: '',
      responsible: '',
      lastUpdated: new Date().toISOString().split('T')[0]
    })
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
                  <Shield className="h-8 w-8 text-blue-600 dark:text-blue-500" />
                  Compliance Management
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2 ml-14">
                Track and manage regulatory compliance requirements
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                onClick={handleRefresh}
                className="flex items-center gap-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
              <Button 
                onClick={handleAddNew}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
              >
                <Plus className="h-4 w-4" />
                Add Compliance
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Items
              </CardTitle>
              <FileText className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalItems}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Compliant
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.compliant}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Non-Compliant
              </CardTitle>
              <XCircle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{stats.nonCompliant}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Pending
              </CardTitle>
              <Clock className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Items List */}
        <Card>
          <CardHeader>
            <CardTitle>Compliance Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceItems.map((item) => (
                <div
                  key={item.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {item.title}
                        </h3>
                        <Badge className={getStatusColor(item.status)}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(item.status)}
                            {item.status}
                          </span>
                        </Badge>
                        <Badge className={getPriorityColor(item.priority)}>
                          {item.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <FileText className="h-4 w-4" />
                          {item.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Due: {new Date(item.dueDate).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {item.responsible}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          Updated: {new Date(item.lastUpdated).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleView(item)}
                        className="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-300"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleEdit(item)}
                        className="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-300"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Compliance Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
              <Plus className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Add New Compliance
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400">
              Fill in the details to create a new compliance requirement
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
                  placeholder="e.g., GST Return Filing"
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
                  placeholder="e.g., Tax Compliance"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="status" className="text-gray-700 dark:text-gray-300">Status *</Label>
                <Select 
                  value={formData.status || 'pending'} 
                  onValueChange={(value: 'compliant' | 'non-compliant' | 'pending' | 'warning') => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="compliant" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Compliant</SelectItem>
                    <SelectItem value="non-compliant" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Non-Compliant</SelectItem>
                    <SelectItem value="pending" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Pending</SelectItem>
                    <SelectItem value="warning" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Warning</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="priority" className="text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select 
                  value={formData.priority || 'medium'} 
                  onValueChange={(value: 'high' | 'medium' | 'low') => setFormData({ ...formData, priority: value })}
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
                <Label htmlFor="dueDate" className="text-gray-700 dark:text-gray-300">Due Date *</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate || ''}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="responsible" className="text-gray-700 dark:text-gray-300">Responsible Team *</Label>
                <Input
                  id="responsible"
                  value={formData.responsible || ''}
                  onChange={(e) => setFormData({ ...formData, responsible: e.target.value })}
                  placeholder="e.g., Finance Team"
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
                placeholder="Enter compliance description"
                rows={4}
                required
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500 resize-none"
              />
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
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
              >
                Add Compliance
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Compliance Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
              <Edit className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Edit Compliance
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400">
              Update compliance requirement details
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
                  placeholder="e.g., GST Return Filing"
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
                  placeholder="e.g., Tax Compliance"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-status" className="text-gray-700 dark:text-gray-300">Status *</Label>
                <Select 
                  value={formData.status || 'pending'} 
                  onValueChange={(value: 'compliant' | 'non-compliant' | 'pending' | 'warning') => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="compliant" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Compliant</SelectItem>
                    <SelectItem value="non-compliant" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Non-Compliant</SelectItem>
                    <SelectItem value="pending" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Pending</SelectItem>
                    <SelectItem value="warning" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Warning</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-priority" className="text-gray-700 dark:text-gray-300">Priority *</Label>
                <Select 
                  value={formData.priority || 'medium'} 
                  onValueChange={(value: 'high' | 'medium' | 'low') => setFormData({ ...formData, priority: value })}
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
                <Label htmlFor="edit-dueDate" className="text-gray-700 dark:text-gray-300">Due Date *</Label>
                <Input
                  id="edit-dueDate"
                  type="date"
                  value={formData.dueDate || ''}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="edit-responsible" className="text-gray-700 dark:text-gray-300">Responsible Team *</Label>
                <Input
                  id="edit-responsible"
                  value={formData.responsible || ''}
                  onChange={(e) => setFormData({ ...formData, responsible: e.target.value })}
                  placeholder="e.g., Finance Team"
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
                placeholder="Enter compliance description"
                rows={4}
                required
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500 resize-none"
              />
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
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
              >
                Update Compliance
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Compliance Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
              <Eye className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Compliance Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400">
              View compliance requirement information
            </DialogDescription>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Title</Label>
                  <p className="text-gray-900 dark:text-white font-semibold mt-1">{selectedItem.title}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Category</Label>
                  <p className="text-gray-900 dark:text-white font-semibold mt-1">{selectedItem.category}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</Label>
                  <div className="mt-1">
                    <Badge className={getStatusColor(selectedItem.status)}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(selectedItem.status)}
                        {selectedItem.status}
                      </span>
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Priority</Label>
                  <div className="mt-1">
                    <Badge className={getPriorityColor(selectedItem.priority)}>
                      {selectedItem.priority}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Due Date</Label>
                  <p className="text-gray-900 dark:text-white font-semibold mt-1">
                    {new Date(selectedItem.dueDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Responsible Team</Label>
                  <p className="text-gray-900 dark:text-white font-semibold mt-1">{selectedItem.responsible}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Description</Label>
                <p className="text-gray-900 dark:text-white mt-1">{selectedItem.description}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Last Updated</Label>
                <p className="text-gray-900 dark:text-white mt-1">
                  {new Date(selectedItem.lastUpdated).toLocaleDateString()}
                </p>
              </div>
            </div>
          )}
          <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowViewDialog(false)}
              className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
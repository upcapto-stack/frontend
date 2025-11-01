'use client'

import { useState } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Modal } from '@/components/ui/modal'
import { Textarea } from '@/components/ui/textarea'
import { useRouter } from 'next/navigation'
import { 
  ShoppingCart, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  ArrowLeft,
  Eye, 
  Edit, 
  Trash2, 
  Plus,
  Search
} from 'lucide-react'

interface Opportunity {
  id: string
  title: string
  company: string
  contactName: string
  contactEmail: string
  contactPhone: string
  value: number
  stage: 'Qualification' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost'
  probability: number
  expectedCloseDate: string
  description: string
  source: string
  status: 'Active' | 'Pending' | 'Won' | 'Lost'
  createdAt: string
}

export default function OpportunitiesPage() {
  const router = useRouter()
  const [opportunities, setOpportunities] = useState<Opportunity[]>([
    {
      id: '1',
      title: 'Enterprise Software License',
      company: 'TechCorp Solutions',
      contactName: 'Raj Kumar',
      contactEmail: 'raj@example.com',
      contactPhone: '+91 98765 43210',
      value: 500000,
      stage: 'Proposal',
      probability: 75,
      expectedCloseDate: '2024-02-15',
      description: 'Large enterprise software license for 500 users',
      source: 'Website',
      status: 'Active',
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      title: 'Cloud Migration Project',
      company: 'Global Industries',
      contactName: 'Priya Sharma',
      contactEmail: 'priya@example.com',
      contactPhone: '+91 87654 32109',
      value: 300000,
      stage: 'Negotiation',
      probability: 60,
      expectedCloseDate: '2024-02-20',
      description: 'Complete cloud infrastructure migration',
      source: 'Referral',
      status: 'Active',
      createdAt: '2024-01-14'
    },
    {
      id: '3',
      title: 'IT Infrastructure Upgrade',
      company: 'StartupXYZ',
      contactName: 'Amit Singh',
      contactEmail: 'amit@example.com',
      contactPhone: '+91 76543 21098',
      value: 200000,
      stage: 'Qualification',
      probability: 40,
      expectedCloseDate: '2024-02-25',
      description: 'Server and network infrastructure upgrade',
      source: 'Social Media',
      status: 'Pending',
      createdAt: '2024-01-12'
    }
  ])

  const [showAddModal, setShowAddModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const [formData, setFormData] = useState<Omit<Opportunity, 'id' | 'createdAt'>>({
    title: '',
    company: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    value: 0,
    stage: 'Qualification',
    probability: 50,
    expectedCloseDate: '',
    description: '',
    source: '',
    status: 'Active'
  })

  const filteredOpportunities = opportunities.filter(opp => {
    return (
      opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.contactEmail.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  const stats = {
    total: opportunities.length,
    active: opportunities.filter(opp => opp.status === 'Active').length,
    thisMonth: opportunities.filter(opp => {
      const oppDate = new Date(opp.createdAt)
      const now = new Date()
      return oppDate.getMonth() === now.getMonth() && oppDate.getFullYear() === now.getFullYear()
    }).length,
    revenue: opportunities
      .filter(opp => opp.stage === 'Closed Won')
      .reduce((sum, opp) => sum + opp.value, 0)
  }

  const getStageBadge = (stage: string) => {
    const colors: Record<string, string> = {
      'Qualification': 'bg-blue-500 text-white',
      'Proposal': 'bg-purple-500 text-white',
      'Negotiation': 'bg-yellow-500 text-white',
      'Closed Won': 'bg-green-500 text-white',
      'Closed Lost': 'bg-red-500 text-white'
    }
    return <Badge className={colors[stage] || 'bg-gray-500 text-white'}>{stage}</Badge>
  }

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      'Active': 'bg-green-500 text-white',
      'Pending': 'bg-yellow-500 text-white',
      'Won': 'bg-blue-500 text-white',
      'Lost': 'bg-red-500 text-white'
    }
    return <Badge className={colors[status] || 'bg-gray-500 text-white'}>{status}</Badge>
  }

  const handleBack = () => {
    router.push('/sales')
  }

  const handleAddOpportunity = () => {
    setFormData({
      title: '',
      company: '',
      contactName: '',
      contactEmail: '',
      contactPhone: '',
      value: 0,
      stage: 'Qualification',
      probability: 50,
      expectedCloseDate: '',
      description: '',
      source: '',
      status: 'Active'
    })
    setShowAddModal(true)
  }

  const handleViewOpportunity = (opportunity: Opportunity) => {
    setSelectedOpportunity(opportunity)
    setShowViewModal(true)
  }

  const handleEditOpportunity = (opportunity: Opportunity) => {
    setSelectedOpportunity(opportunity)
    const { id, createdAt, ...rest } = opportunity
    setFormData(rest)
    setShowEditModal(true)
  }

  const handleDeleteOpportunity = (id: string) => {
    const opportunity = opportunities.find(opp => opp.id === id)
    if (confirm(`Are you sure you want to delete the opportunity "${opportunity?.title}"?`)) {
      setOpportunities(opportunities.filter(opp => opp.id !== id))
    }
  }

  const handleSaveOpportunity = () => {
    if (!formData.title || !formData.company || !formData.contactName) {
      alert('Please fill in all required fields (Title, Company, Contact Name)')
      return
    }

    if (showEditModal && selectedOpportunity) {
      // Update existing opportunity
      setOpportunities(opportunities.map(opp => 
        opp.id === selectedOpportunity.id 
          ? { ...selectedOpportunity, ...formData }
          : opp
      ))
      setShowEditModal(false)
    } else {
      // Create new opportunity
      const newOpportunity: Opportunity = {
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0],
        ...formData
      }
      setOpportunities([...opportunities, newOpportunity])
      setShowAddModal(false)
    }
    setSelectedOpportunity(null)
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={handleBack}
              className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-black dark:text-white">Opportunities</h1>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-1">
                Sales management and tracking
              </p>
            </div>
          </div>
          <Button 
            className="bg-orange-400 hover:bg-orange-600 text-white w-full sm:w-auto" 
            onClick={handleAddOpportunity}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Opportunity
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Opportunities</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">All opportunities</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.active}</div>
              <p className="text-xs text-muted-foreground">{Math.round((stats.active / stats.total) * 100)}% of total</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.thisMonth}</div>
              <p className="text-xs text-muted-foreground">New this month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{stats.revenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">From closed won</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Opportunities List</CardTitle>
            <CardDescription>Manage and track your sales opportunities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search opportunities by title, company, or contact..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Opportunities List */}
            <div className="space-y-4">
              {filteredOpportunities.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  {searchTerm ? 'No opportunities found matching your search.' : 'No opportunities yet. Click "Add Opportunity" to create one.'}
                </div>
              ) : (
                filteredOpportunities.map((opportunity) => (
                  <div 
                    key={opportunity.id} 
                    className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <ShoppingCart className="w-6 h-6 text-orange-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-black dark:text-white truncate">{opportunity.title}</h3>
                        {getStageBadge(opportunity.stage)}
                        {getStatusBadge(opportunity.status)}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">{opportunity.company}</span> • {opportunity.contactName}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span>Value: ₹{opportunity.value.toLocaleString()}</span>
                        <span>Probability: {opportunity.probability}%</span>
                        <span>Close Date: {new Date(opportunity.expectedCloseDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewOpportunity(opportunity)}
                        className="h-9 w-9 p-0"
                        title="View"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditOpportunity(opportunity)}
                        className="h-9 w-9 p-0"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteOpportunity(opportunity.id)}
                        className="h-9 w-9 p-0 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Add/Edit Opportunity Modal */}
        <Modal
          isOpen={showAddModal || showEditModal}
          onClose={() => {
            setShowAddModal(false)
            setShowEditModal(false)
            setSelectedOpportunity(null)
          }}
          title={showEditModal ? 'Edit Opportunity' : 'Add New Opportunity'}
          size="xl"
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter opportunity title"
                />
              </div>
              <div>
                <Label htmlFor="company">Company *</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Enter company name"
                />
              </div>
              <div>
                <Label htmlFor="contactName">Contact Name *</Label>
                <Input
                  id="contactName"
                  value={formData.contactName}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                  placeholder="Enter contact name"
                />
              </div>
              <div>
                <Label htmlFor="contactEmail">Contact Email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                  placeholder="contact@example.com"
                />
              </div>
              <div>
                <Label htmlFor="contactPhone">Contact Phone</Label>
                <Input
                  id="contactPhone"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <Label htmlFor="value">Value (₹)</Label>
                <Input
                  id="value"
                  type="number"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="stage">Stage</Label>
                <select
                  id="stage"
                  value={formData.stage}
                  onChange={(e) => setFormData({ ...formData, stage: e.target.value as Opportunity['stage'] })}
                  className="w-full h-10 px-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                >
                  <option value="Qualification">Qualification</option>
                  <option value="Proposal">Proposal</option>
                  <option value="Negotiation">Negotiation</option>
                  <option value="Closed Won">Closed Won</option>
                  <option value="Closed Lost">Closed Lost</option>
                </select>
              </div>
              <div>
                <Label htmlFor="probability">Probability (%)</Label>
                <Input
                  id="probability"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.probability}
                  onChange={(e) => setFormData({ ...formData, probability: parseInt(e.target.value) || 0 })}
                  placeholder="50"
                />
              </div>
              <div>
                <Label htmlFor="expectedCloseDate">Expected Close Date</Label>
                <Input
                  id="expectedCloseDate"
                  type="date"
                  value={formData.expectedCloseDate}
                  onChange={(e) => setFormData({ ...formData, expectedCloseDate: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="source">Source</Label>
                <Input
                  id="source"
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  placeholder="Website, Referral, etc."
                />
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <select
                  id="status"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as Opportunity['status'] })}
                  className="w-full h-10 px-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Won">Won</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter opportunity description..."
                rows={4}
              />
            </div>
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button
                variant="outline"
                onClick={() => {
                  setShowAddModal(false)
                  setShowEditModal(false)
                  setSelectedOpportunity(null)
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveOpportunity}
                className="bg-orange-400 hover:bg-orange-600"
              >
                {showEditModal ? 'Update' : 'Create'} Opportunity
              </Button>
            </div>
          </div>
        </Modal>

        {/* View Opportunity Modal */}
        <Modal
          isOpen={showViewModal}
          onClose={() => {
            setShowViewModal(false)
            setSelectedOpportunity(null)
          }}
          title="Opportunity Details"
          size="lg"
        >
          {selectedOpportunity && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500">Title</Label>
                  <p className="font-medium">{selectedOpportunity.title}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Company</Label>
                  <p className="font-medium">{selectedOpportunity.company}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Contact Name</Label>
                  <p className="font-medium">{selectedOpportunity.contactName}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Contact Email</Label>
                  <p className="font-medium">{selectedOpportunity.contactEmail || 'N/A'}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Contact Phone</Label>
                  <p className="font-medium">{selectedOpportunity.contactPhone || 'N/A'}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Value</Label>
                  <p className="font-medium">₹{selectedOpportunity.value.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Stage</Label>
                  <div className="mt-1">{getStageBadge(selectedOpportunity.stage)}</div>
                </div>
                <div>
                  <Label className="text-gray-500">Status</Label>
                  <div className="mt-1">{getStatusBadge(selectedOpportunity.status)}</div>
                </div>
                <div>
                  <Label className="text-gray-500">Probability</Label>
                  <p className="font-medium">{selectedOpportunity.probability}%</p>
                </div>
                <div>
                  <Label className="text-gray-500">Expected Close Date</Label>
                  <p className="font-medium">{new Date(selectedOpportunity.expectedCloseDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Source</Label>
                  <p className="font-medium">{selectedOpportunity.source || 'N/A'}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Created At</Label>
                  <p className="font-medium">{new Date(selectedOpportunity.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              {selectedOpportunity.description && (
                <div>
                  <Label className="text-gray-500">Description</Label>
                  <p className="mt-1 text-sm">{selectedOpportunity.description}</p>
                </div>
              )}
              <div className="flex justify-end space-x-3 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowViewModal(false)
                    setSelectedOpportunity(null)
                  }}
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    setShowViewModal(false)
                    handleEditOpportunity(selectedOpportunity)
                  }}
                  className="bg-orange-400 hover:bg-orange-600"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </Layout>
  )
}

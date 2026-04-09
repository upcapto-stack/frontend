'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  Phone,
  Mail,
  Target,
  TrendingUp,
  Users,
  DollarSign,
  Star,
  Calendar,
  UserPlus
} from 'lucide-react'
import Link from 'next/link'

interface Lead {
  id: string
  name: string
  company: string
  email: string
  phone: string
  source: string
  status: 'Hot' | 'Warm' | 'Cold' | 'New'
  score: number
  value: number
  assignedTo: string
  lastContact: string
  nextFollowUp: string
  createdAt: string
  updatedAt: string
  notes?: string
}

export default function LeadsPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [sourceFilter, setSourceFilter] = useState<string>('all')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [leads, setLeads] = useState<Lead[]>([])
  const [stats, setStats] = useState({
    total: 0,
    hot: 0,
    warm: 0,
    cold: 0,
    totalValue: 0
  })
  const itemsPerPage = 20

  // Fetch leads from API
  const fetchLeads = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchTerm) params.append('search', searchTerm)
      if (statusFilter !== 'all') params.append('status', statusFilter)
      if (sourceFilter !== 'all') params.append('source', sourceFilter)
      if (priorityFilter !== 'all') params.append('priority', priorityFilter)
      params.append('page', currentPage.toString())
      params.append('limit', itemsPerPage.toString())

      const response = await fetchWithBrowserAuth(`/api/leads?${params.toString()}`)
      const result = await response.json()
      
      if (result.success) {
        setLeads(result.data.leads || [])
        // Calculate stats
        const allLeads = result.data.leads || []
        setStats({
          total: result.data.pagination?.total || allLeads.length,
          hot: allLeads.filter((l: Lead) => l.status === 'Hot').length,
          warm: allLeads.filter((l: Lead) => l.status === 'Warm').length,
          cold: allLeads.filter((l: Lead) => l.status === 'Cold').length,
          totalValue: allLeads.reduce((sum: number, l: Lead) => sum + l.value, 0)
        })
      }
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [currentPage, statusFilter, sourceFilter, priorityFilter])

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentPage === 1) {
        fetchLeads()
      } else {
        setCurrentPage(1)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm) ||
      lead.id.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesSearch
  })

  const totalPages = Math.ceil(stats.total / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedLeads = filteredLeads.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [statusFilter, sourceFilter, priorityFilter])

  const getStatusBadge = (status: Lead['status']) => {
    const styles = {
      Hot: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
      Warm: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
      Cold: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
      New: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
    
    const icons = {
      Hot: '🔥',
      Warm: '🟡',
      Cold: '🔵',
      New: '🆕'
    }

    return (
      <Badge className={`${styles[status]} px-3 py-1 rounded-full text-xs font-medium`}>
        {icons[status]} {status}
      </Badge>
    )
  }

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600 dark:text-green-400'
    if (score >= 6) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  const handleDeleteLead = async (leadId: string) => {
    if (!confirm('Are you sure you want to delete this lead?')) return
    
    try {
      const response = await fetchWithBrowserAuth(`/api/leads/${leadId}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        fetchLeads()
      }
    } catch (error) {
      console.error('Error deleting lead:', error)
    }
  }

  const handleConvertLead = async (leadId: string) => {
    if (!confirm('Convert this lead to an opportunity?')) return
    
    try {
      const response = await fetchWithBrowserAuth(`/api/leads/${leadId}/convert`, {
        method: 'POST'
      })
      
      if (response.ok) {
        router.push('/sales/opportunities')
      }
    } catch (error) {
      console.error('Error converting lead:', error)
    }
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-[#111827]">Sales Leads</h1>
          </div>
          <Button 
            onClick={() => router.push('/sales/leads/create')}
            className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white h-10 px-4 rounded-lg"
          >
            <Plus className="h-4 w-4 mr-2" />
            ➕ New Lead
          </Button>
        </div>

        <div className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Total Leads</p>
                    <p className="text-2xl font-bold text-[#111827]">{stats.total}</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Hot Leads</p>
                    <p className="text-2xl font-bold text-red-600">{stats.hot}</p>
                  </div>
                  <Target className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Warm Leads</p>
                    <p className="text-2xl font-bold text-yellow-600">{stats.warm}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Cold Leads</p>
                    <p className="text-2xl font-bold text-blue-600">{stats.cold}</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Pipeline Value</p>
                    <p className="text-2xl font-bold text-green-600">₹{(stats.totalValue / 100000).toFixed(1)}M</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters & Search Bar */}
          <Card className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
            <CardContent className="p-5">
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                  <Input
                    type="text"
                    placeholder="🔍 Search by name, company, email, phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-11 border-2 border-[#E5E7EB] rounded-lg"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-11 px-4 border-2 border-[#E5E7EB] rounded-lg bg-white"
                >
                  <option value="all">All Status</option>
                  <option value="Hot">Hot</option>
                  <option value="Warm">Warm</option>
                  <option value="Cold">Cold</option>
                  <option value="New">New</option>
                </select>
                <select
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value)}
                  className="h-11 px-4 border-2 border-[#E5E7EB] rounded-lg bg-white"
                >
                  <option value="all">All Sources</option>
                  <option value="Website">Website</option>
                  <option value="Referral">Referral</option>
                  <option value="Social">Social</option>
                  <option value="Email">Email</option>
                  <option value="Cold Call">Cold Call</option>
                </select>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="h-11 px-4 border-2 border-[#E5E7EB] rounded-lg bg-white"
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              
              {/* Status Pills */}
              <div className="flex items-center space-x-2 flex-wrap">
                <Button
                  variant={statusFilter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('all')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'all'
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  All Leads
                </Button>
                <Button
                  variant={statusFilter === 'Hot' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Hot')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Hot'
                      ? 'bg-red-600 text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  🔥 Hot
                </Button>
                <Button
                  variant={statusFilter === 'Warm' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Warm')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Warm'
                      ? 'bg-yellow-600 text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  🟡 Warm
                </Button>
                <Button
                  variant={statusFilter === 'Cold' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Cold')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Cold'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  🔵 Cold
                </Button>
                <Button
                  variant={statusFilter === 'New' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('New')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'New'
                      ? 'bg-gray-600 text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  🆕 New
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Leads Table */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
            {loading ? (
              <div className="p-12 text-center">
                <p className="text-[#6B7280]">Loading leads...</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#F9FAFB] border-b-2 border-[#E5E7EB]">
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Lead ID</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Contact</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Company</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Source</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Status</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Score</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Value</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Assigned To</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedLeads.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="px-4 py-12 text-center text-[#6B7280]">
                            No leads found. Create your first lead to get started!
                          </td>
                        </tr>
                      ) : (
                        paginatedLeads.map((lead) => (
                          <tr 
                            key={lead.id} 
                            className="h-20 border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors"
                          >
                            <td className="px-4 text-sm font-medium text-[#111827]">{lead.id}</td>
                            <td className="px-4">
                              <div>
                                <p className="text-sm font-medium text-[#111827]">{lead.name}</p>
                                <div className="flex items-center space-x-2 mt-1">
                                  <a href={`mailto:${lead.email}`} className="text-xs text-[#6B7280] hover:text-[#2563EB] flex items-center">
                                    <Mail className="h-3 w-3 mr-1" />
                                    {lead.email}
                                  </a>
                                </div>
                                <div className="flex items-center space-x-2 mt-1">
                                  <a href={`tel:${lead.phone}`} className="text-xs text-[#6B7280] hover:text-[#2563EB] flex items-center">
                                    <Phone className="h-3 w-3 mr-1" />
                                    {lead.phone}
                                  </a>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 text-sm text-[#111827]">{lead.company}</td>
                            <td className="px-4 text-sm text-[#111827]">{lead.source}</td>
                            <td className="px-4">
                              {getStatusBadge(lead.status)}
                            </td>
                            <td className="px-4">
                              <div className="flex items-center space-x-1">
                                <Star className={`h-4 w-4 ${getScoreColor(lead.score)} fill-current`} />
                                <span className={`text-sm font-medium ${getScoreColor(lead.score)}`}>
                                  {lead.score}/10
                                </span>
                              </div>
                            </td>
                            <td className="px-4 text-sm font-semibold text-[#111827]">₹{lead.value.toLocaleString()}</td>
                            <td className="px-4 text-sm text-[#111827]">{lead.assignedTo}</td>
                            <td className="px-4">
                              <div className="flex items-center space-x-2">
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    router.push(`/sales/leads/${lead.id}`)
                                  }}
                                  className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]"
                                  title="View Lead"
                                >
                                  <Eye className="h-4 w-4 text-[#6B7280]" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    router.push(`/sales/leads/${lead.id}/edit`)
                                  }}
                                  className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]"
                                  title="Edit Lead"
                                >
                                  <Edit className="h-4 w-4 text-[#6B7280]" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleConvertLead(lead.id)
                                  }}
                                  className="h-8 w-8 rounded-md hover:bg-green-50"
                                  title="Convert to Opportunity"
                                >
                                  <Target className="h-4 w-4 text-green-600" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleDeleteLead(lead.id)
                                  }}
                                  className="h-8 w-8 rounded-md hover:bg-red-50"
                                  title="Delete Lead"
                                >
                                  <Trash2 className="h-4 w-4 text-red-600" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between h-12 px-4 border-t border-[#E5E7EB] bg-[#F9FAFB]">
                  <p className="text-sm text-[#6B7280]">
                    Showing {paginatedLeads.length > 0 ? startIndex + 1 : 0}-{Math.min(endIndex, filteredLeads.length)} of {filteredLeads.length} leads
                  </p>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="h-10 px-4 rounded-md border border-[#E5E7EB] disabled:opacity-50"
                    >
                      ← Previous
                    </Button>
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const page = i + 1
                      return (
                        <Button 
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`h-10 w-10 rounded-md ${
                            currentPage === page
                              ? 'bg-[#2563EB] text-white'
                              : 'border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB]'
                          }`}
                        >
                          {page}
                        </Button>
                      )
                    })}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="h-10 px-4 rounded-md border border-[#E5E7EB] disabled:opacity-50"
                    >
                      Next →
                    </Button>
                  </div>
                </div>
              </>
            )}
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

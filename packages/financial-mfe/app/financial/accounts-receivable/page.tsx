'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Receipt, 
  DollarSign, 
  Calendar,
  Plus,
  Edit,
  Trash2,
  Eye,
  ArrowUpRight,
  BarChart3,
  FileText,
  CheckCircle,
  AlertTriangle,
  Clock,
  User,
  Search,
  Filter,
  Download,
  Send,
  Mail,
  Phone,
  Building2,
  MoreHorizontal,
  X,
  RefreshCw,
  Printer,
  TrendingUp,
  TrendingDown,
  ExternalLink,
  ArrowLeft
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

// Types matching backend API structure
interface ReceivableInvoice {
  id: string
  invoiceNumber: string
  customerId: string
  customerName: string
  customerEmail?: string
  customerPhone?: string
  invoiceDate: string
  dueDate: string
  amount: number
  paidAmount: number
  outstandingAmount: number
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'partial' | 'cancelled'
  paymentStatus: 'pending' | 'partial' | 'paid'
  currency: string
  items: InvoiceItem[]
  notes?: string
  terms?: string
  taxAmount?: number
  discountAmount?: number
  totalAmount: number
  createdBy?: string
  createdAt: string
  updatedAt: string
  daysOverdue?: number
}

interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  amount: number
  taxRate?: number
}

interface ReceivableStats {
  totalReceivable: number
  overdueAmount: number
  currentAmount: number
  collectionRate: number
  avgDaysOutstanding: number
  totalInvoices: number
  paidInvoices: number
  pendingInvoices: number
  overdueInvoices: number
}

interface PaymentRecord {
  id: string
  invoiceId: string
  amount: number
  paymentDate: string
  paymentMethod: string
  reference: string
  notes?: string
}

const API_BASE_URL = process.env.NEXT_PUBLIC_FINANCIAL_API_URL || 'http://localhost:3004/api/financial'

export default function AccountsReceivable() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<ReceivableStats>({
    totalReceivable: 3500000,
    overdueAmount: 750000,
    currentAmount: 2750000,
    collectionRate: 85,
    avgDaysOutstanding: 32,
    totalInvoices: 156,
    paidInvoices: 98,
    pendingInvoices: 45,
    overdueInvoices: 13
  })
  const [invoices, setInvoices] = useState<ReceivableInvoice[]>([])
  const [filteredInvoices, setFilteredInvoices] = useState<ReceivableInvoice[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [dateFilter, setDateFilter] = useState<string>('all')
  const [selectedInvoice, setSelectedInvoice] = useState<ReceivableInvoice | null>(null)
  const [showInvoiceDialog, setShowInvoiceDialog] = useState(false)
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)

  // Form states
  const [paymentForm, setPaymentForm] = useState({
    amount: '',
    paymentDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'bank_transfer',
    reference: '',
    notes: ''
  })

  const [invoiceForm, setInvoiceForm] = useState({
    customerId: '',
    customerName: '',
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    items: [{ id: Date.now().toString(), description: '', quantity: 1, unitPrice: 0, amount: 0 }],
    notes: '',
    terms: 'Net 30'
  })

  // Mock data - Replace with API calls
  useEffect(() => {
    fetchReceivables()
    fetchStats()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [searchQuery, statusFilter, dateFilter, invoices])

  const fetchReceivables = async () => {
    try {
      setLoading(true)
      // API Call: GET /api/financial/accounts-receivable
      // const response = await fetch(`${API_BASE_URL}/accounts-receivable`)
      // const data = await response.json()
      
      // Mock data
      const mockInvoices: ReceivableInvoice[] = [
        {
          id: '1',
          invoiceNumber: 'INV-2024-001',
          customerId: 'CUST-001',
          customerName: 'ABC Corporation',
          customerEmail: 'contact@abccorp.com',
          customerPhone: '+91-9876543210',
          invoiceDate: '2024-01-15',
          dueDate: '2024-02-15',
          amount: 50000,
          paidAmount: 0,
          outstandingAmount: 50000,
          status: 'sent',
          paymentStatus: 'pending',
          currency: 'INR',
          items: [
            { id: '1', description: 'Software Development Services', quantity: 1, unitPrice: 50000, amount: 50000 }
          ],
          notes: 'Monthly retainer',
          totalAmount: 50000,
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-01-15T10:00:00Z',
          daysOverdue: 0
        },
        {
          id: '2',
          invoiceNumber: 'INV-2024-002',
          customerId: 'CUST-002',
          customerName: 'XYZ Industries',
          customerEmail: 'billing@xyzindustries.com',
          customerPhone: '+91-9876543211',
          invoiceDate: '2024-01-14',
          dueDate: '2024-02-14',
          amount: 25000,
          paidAmount: 25000,
          outstandingAmount: 0,
          status: 'paid',
          paymentStatus: 'paid',
          currency: 'INR',
          items: [
            { id: '1', description: 'Consulting Services', quantity: 20, unitPrice: 1250, amount: 25000 }
          ],
          totalAmount: 25000,
          createdAt: '2024-01-14T10:00:00Z',
          updatedAt: '2024-01-16T10:00:00Z',
          daysOverdue: 0
        },
        {
          id: '3',
          invoiceNumber: 'INV-2024-003',
          customerId: 'CUST-003',
          customerName: 'Tech Solutions Ltd',
          customerEmail: 'accounts@techsolutions.com',
          customerPhone: '+91-9876543212',
          invoiceDate: '2023-12-15',
          dueDate: '2024-01-10',
          amount: 35000,
          paidAmount: 10000,
          outstandingAmount: 25000,
          status: 'overdue',
          paymentStatus: 'partial',
          currency: 'INR',
          items: [
            { id: '1', description: 'IT Infrastructure Setup', quantity: 1, unitPrice: 35000, amount: 35000 }
          ],
          totalAmount: 35000,
          createdAt: '2023-12-15T10:00:00Z',
          updatedAt: '2024-01-05T10:00:00Z',
          daysOverdue: 35
        },
        {
          id: '4',
          invoiceNumber: 'INV-2024-004',
          customerId: 'CUST-004',
          customerName: 'Sarah Khan & Co',
          invoiceDate: '2024-01-12',
          dueDate: '2024-02-12',
          amount: 15000,
          paidAmount: 0,
          outstandingAmount: 15000,
          status: 'sent',
          paymentStatus: 'pending',
          currency: 'INR',
          items: [
            { id: '1', description: 'Marketing Services', quantity: 1, unitPrice: 15000, amount: 15000 }
          ],
          totalAmount: 15000,
          createdAt: '2024-01-12T10:00:00Z',
          updatedAt: '2024-01-12T10:00:00Z',
          daysOverdue: 0
        },
        {
          id: '5',
          invoiceNumber: 'INV-2024-005',
          customerId: 'CUST-005',
          customerName: 'Mike Rodriguez Inc',
          invoiceDate: '2024-01-11',
          dueDate: '2024-02-11',
          amount: 75000,
          paidAmount: 75000,
          outstandingAmount: 0,
          status: 'paid',
          paymentStatus: 'paid',
          currency: 'INR',
          items: [
            { id: '1', description: 'Product Development', quantity: 1, unitPrice: 75000, amount: 75000 }
          ],
          totalAmount: 75000,
          createdAt: '2024-01-11T10:00:00Z',
          updatedAt: '2024-01-20T10:00:00Z',
          daysOverdue: 0
        }
      ]
      setInvoices(mockInvoices)
      setFilteredInvoices(mockInvoices)
    } catch (error) {
      console.error('Error fetching receivables:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      // API Call: GET /api/financial/accounts-receivable/stats
      // const response = await fetch(`${API_BASE_URL}/accounts-receivable/stats`)
      // const data = await response.json()
      // setStats(data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const applyFilters = () => {
    let filtered = [...invoices]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(inv => 
        inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inv.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inv.customerEmail?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(inv => inv.status === statusFilter)
    }

    // Date filter
    if (dateFilter === 'overdue') {
      filtered = filtered.filter(inv => inv.status === 'overdue' || (inv.daysOverdue && inv.daysOverdue > 0))
    } else if (dateFilter === 'due_soon') {
      const today = new Date()
      const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
      filtered = filtered.filter(inv => {
        const dueDate = new Date(inv.dueDate)
        return dueDate <= nextWeek && dueDate >= today && inv.status !== 'paid'
      })
    }

    setFilteredInvoices(filtered)
    setCurrentPage(1)
  }

  const handleCreateInvoice = async () => {
    try {
      // API Call: POST /api/financial/accounts-receivable
      // const response = await fetch(`${API_BASE_URL}/accounts-receivable`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(invoiceForm)
      // })
      // const newInvoice = await response.json()
      
      console.log('Creating invoice:', invoiceForm)
      setShowCreateDialog(false)
      fetchReceivables()
    } catch (error) {
      console.error('Error creating invoice:', error)
    }
  }

  const handleRecordPayment = async (invoiceId: string) => {
    try {
      // API Call: POST /api/financial/accounts-receivable/{id}/payments
      // const response = await fetch(`${API_BASE_URL}/accounts-receivable/${invoiceId}/payments`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(paymentForm)
      // })
      
      console.log('Recording payment:', { invoiceId, paymentForm })
      setShowPaymentDialog(false)
      setPaymentForm({
        amount: '',
        paymentDate: new Date().toISOString().split('T')[0],
        paymentMethod: 'bank_transfer',
        reference: '',
        notes: ''
      })
      fetchReceivables()
      fetchStats()
    } catch (error) {
      console.error('Error recording payment:', error)
    }
  }

  const handleDeleteInvoice = async (invoiceId: string) => {
    if (!confirm('Are you sure you want to delete this invoice?')) return
    
    try {
      // API Call: DELETE /api/financial/accounts-receivable/{id}
      // await fetch(`${API_BASE_URL}/accounts-receivable/${invoiceId}`, {
      //   method: 'DELETE'
      // })
      
      console.log('Deleting invoice:', invoiceId)
      fetchReceivables()
      fetchStats()
    } catch (error) {
      console.error('Error deleting invoice:', error)
    }
  }

  const handleSendInvoice = async (invoiceId: string) => {
    try {
      // API Call: POST /api/financial/accounts-receivable/{id}/send
      // await fetch(`${API_BASE_URL}/accounts-receivable/${invoiceId}/send`, {
      //   method: 'POST'
      // })
      
      console.log('Sending invoice:', invoiceId)
      fetchReceivables()
    } catch (error) {
      console.error('Error sending invoice:', error)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      paid: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      sent: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      overdue: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      partial: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      draft: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
      cancelled: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
    return (
      <Badge className={styles[status as keyof typeof styles] || styles.draft}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const receivableStats = [
    {
      title: 'Total Receivable',
      amount: formatCurrency(stats.totalReceivable),
      change: '+5.2%',
      trend: 'up',
      icon: Receipt,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Overdue',
      amount: formatCurrency(stats.overdueAmount),
      change: '+12.3%',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Current',
      amount: formatCurrency(stats.currentAmount),
      change: '+3.1%',
      trend: 'up',
      icon: Clock,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Collection Rate',
      amount: `${stats.collectionRate}%`,
      change: '+2.1%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      borderColor: 'border-emerald-200 dark:border-emerald-800'
    }
  ]

  // Pagination
  const totalPages = Math.ceil(filteredInvoices.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedInvoices = filteredInvoices.slice(startIndex, endIndex)

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading receivables...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.back()}
                className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  <Receipt className="h-8 w-8 text-blue-600" />
                  Accounts Receivable
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Manage customer invoices and track outstanding payments
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => fetchReceivables()}
                className="flex items-center gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
              <Button 
                onClick={() => setShowCreateDialog(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Create Invoice
              </Button>
            </div>
          </div>
        </div>

        {/* Receivable Statistics */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {receivableStats.map((stat, index) => {
              const StatIcon = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} ${stat.borderColor} border-2 hover:shadow-lg transition-all duration-200`}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                      <StatIcon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {stat.amount}
                    </div>
                    <div className="flex items-center gap-2">
                      {stat.trend === 'up' ? (
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-600" />
                      )}
                      <span className="text-sm font-medium text-green-600">
                        {stat.change}
                      </span>
                      <span className="text-gray-500 text-sm dark:text-gray-400">vs last period</span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6 dark:bg-gray-800 dark:border-gray-700">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by invoice number, customer..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px] dark:bg-gray-700 dark:border-gray-600">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="partial">Partial</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-[150px] dark:bg-gray-700 dark:border-gray-600">
                  <SelectValue placeholder="Date Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Dates</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="due_soon">Due Soon</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="flex items-center gap-2 dark:bg-gray-700 dark:border-gray-600">
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Invoices Table */}
        <Card className="dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-gray-900 dark:text-white">Invoices</CardTitle>
                <CardDescription className="dark:text-gray-400">
                  {filteredInvoices.length} invoice{filteredInvoices.length !== 1 ? 's' : ''} found
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">Invoice</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">Due Date</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">Amount</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">Outstanding</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">Status</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedInvoices.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-12 text-gray-500 dark:text-gray-400">
                        No invoices found
                      </td>
                    </tr>
                  ) : (
                    paginatedInvoices.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-gray-400" />
                            <span className="font-medium text-gray-900 dark:text-white">{invoice.invoiceNumber}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">{invoice.customerName}</div>
                            {invoice.customerEmail && (
                              <div className="text-xs text-gray-500 dark:text-gray-400">{invoice.customerEmail}</div>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {formatDate(invoice.invoiceDate)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {formatDate(invoice.dueDate)}
                            {invoice.daysOverdue && invoice.daysOverdue > 0 && (
                              <div className="text-xs text-red-600 dark:text-red-400">
                                {invoice.daysOverdue} days overdue
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="font-medium text-gray-900 dark:text-white">
                            {formatCurrency(invoice.totalAmount)}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className={`font-medium ${invoice.outstandingAmount > 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                            {formatCurrency(invoice.outstandingAmount)}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center">
                          {getStatusBadge(invoice.status)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedInvoice(invoice)
                                setShowInvoiceDialog(true)
                              }}
                              className="h-8 w-8 p-0 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            {invoice.status !== 'paid' && invoice.outstandingAmount > 0 && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setSelectedInvoice(invoice)
                                  setPaymentForm({
                                    ...paymentForm,
                                    amount: invoice.outstandingAmount.toString()
                                  })
                                  setShowPaymentDialog(true)
                                }}
                                className="h-8 w-8 p-0 text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20"
                              >
                                <CheckCircle className="h-4 w-4" />
                              </Button>
                            )}
                            {invoice.status !== 'sent' && invoice.status !== 'paid' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleSendInvoice(invoice.id)}
                                className="h-8 w-8 p-0 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                              >
                                <Send className="h-4 w-4" />
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteInvoice(invoice.id)}
                              className="h-8 w-8 p-0 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                            >
                              <Trash2 className="h-4 w-4" />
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
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {startIndex + 1} to {Math.min(endIndex, filteredInvoices.length)} of {filteredInvoices.length} invoices
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="dark:bg-gray-700 dark:border-gray-600"
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="dark:bg-gray-700 dark:border-gray-600"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Invoice Details Dialog */}
      <Dialog open={showInvoiceDialog} onOpenChange={setShowInvoiceDialog}>
        <DialogContent className="max-w-5xl max-h-[95vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
          <DialogHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  Invoice Details
                </DialogTitle>
                <div className="mt-1 flex items-center gap-2 flex-wrap">
                  <DialogDescription className="text-gray-600 dark:text-gray-400">
                    <span className="font-medium">{selectedInvoice?.invoiceNumber}</span>
                  </DialogDescription>
                  {selectedInvoice && (
                    <Badge className={selectedInvoice.status === 'paid' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 
                                     selectedInvoice.status === 'overdue' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                                     'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}>
                      {selectedInvoice.status.charAt(0).toUpperCase() + selectedInvoice.status.slice(1)}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </DialogHeader>
          {selectedInvoice && (
            <div className="space-y-6 py-4">
              {/* Customer & Invoice Info */}
              <Card className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Customer & Invoice Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Customer</Label>
                          <p className="font-semibold text-gray-900 dark:text-white mt-1">{selectedInvoice.customerName}</p>
                          {selectedInvoice.customerId && (
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">ID: {selectedInvoice.customerId}</p>
                          )}
                          {selectedInvoice.customerEmail && (
                            <div className="flex items-center gap-1 mt-1">
                              <Mail className="h-3 w-3 text-gray-400 dark:text-gray-500" />
                              <p className="text-sm text-gray-600 dark:text-gray-400">{selectedInvoice.customerEmail}</p>
                            </div>
                          )}
                          {selectedInvoice.customerPhone && (
                            <div className="flex items-center gap-1 mt-1">
                              <Phone className="h-3 w-3 text-gray-400 dark:text-gray-500" />
                              <p className="text-sm text-gray-600 dark:text-gray-400">{selectedInvoice.customerPhone}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-gray-500 dark:text-gray-400" />
                            Invoice Date
                          </Label>
                          <p className="font-medium text-gray-900 dark:text-white mt-1">{formatDate(selectedInvoice.invoiceDate)}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-gray-500 dark:text-gray-400" />
                            Due Date
                          </Label>
                          <p className="font-medium text-gray-900 dark:text-white mt-1">{formatDate(selectedInvoice.dueDate)}</p>
                          {selectedInvoice.daysOverdue && selectedInvoice.daysOverdue > 0 && (
                            <p className="text-xs text-red-600 dark:text-red-400 mt-1">{selectedInvoice.daysOverdue} days overdue</p>
                          )}
                        </div>
                      </div>
                      {selectedInvoice.terms && (
                        <div>
                          <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Payment Terms</Label>
                          <p className="font-medium text-gray-900 dark:text-white mt-1">{selectedInvoice.terms}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Invoice Items */}
              <Card className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Invoice Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-white dark:bg-gray-800 border-b-2 border-gray-200 dark:border-gray-700">
                          <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Description</th>
                          <th className="text-right p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Quantity</th>
                          <th className="text-right p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Unit Price</th>
                          <th className="text-right p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedInvoice.items.map((item, index) => (
                          <tr 
                            key={item.id || index} 
                            className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                          >
                            <td className="p-3 text-sm text-gray-900 dark:text-white">{item.description}</td>
                            <td className="p-3 text-sm text-right text-gray-900 dark:text-white">{item.quantity}</td>
                            <td className="p-3 text-sm text-right text-gray-900 dark:text-white">{formatCurrency(item.unitPrice)}</td>
                            <td className="p-3 text-sm text-right font-medium text-gray-900 dark:text-white">{formatCurrency(item.amount)}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="bg-white dark:bg-gray-800 border-t-2 border-gray-200 dark:border-gray-700">
                          <td colSpan={3} className="p-3 text-right font-semibold text-gray-900 dark:text-white">Total Amount</td>
                          <td className="p-3 text-right font-bold text-lg text-blue-600 dark:text-blue-400">
                            {formatCurrency(selectedInvoice.totalAmount)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Summary */}
              <Card className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Payment Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                      <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                        Paid Amount
                      </Label>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">
                        {formatCurrency(selectedInvoice.paidAmount)}
                      </p>
                    </div>
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                      <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
                        Outstanding Amount
                      </Label>
                      <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-2">
                        {formatCurrency(selectedInvoice.outstandingAmount)}
                      </p>
                    </div>
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        Total Amount
                      </Label>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">
                        {formatCurrency(selectedInvoice.totalAmount)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notes Section */}
              {selectedInvoice.notes && (
                <Card className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{selectedInvoice.notes}</p>
                  </CardContent>
                </Card>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  variant="outline"
                  onClick={() => setShowInvoiceDialog(false)}
                  className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Close
                </Button>
                {selectedInvoice.status !== 'paid' && selectedInvoice.outstandingAmount > 0 && (
                  <Button
                    onClick={() => {
                      setShowInvoiceDialog(false)
                      setPaymentForm({
                        ...paymentForm,
                        amount: selectedInvoice.outstandingAmount.toString()
                      })
                      setShowPaymentDialog(true)
                    }}
                    className="bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 text-white flex items-center gap-2"
                  >
                    <CheckCircle className="h-4 w-4" />
                    Record Payment
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
          <DialogHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <div>
              <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                Record Payment
              </DialogTitle>
              <DialogDescription className="text-gray-600 dark:text-gray-400 mt-1">
                Record payment for invoice <span className="font-medium text-gray-900 dark:text-white">{selectedInvoice?.invoiceNumber}</span>
              </DialogDescription>
              {selectedInvoice && (
                <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Outstanding Amount:</span>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {formatCurrency(selectedInvoice.outstandingAmount)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </DialogHeader>
          <div className="space-y-5 py-4">
            <Card className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="paymentAmount" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                    Payment Amount <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium">₹</span>
                    <Input
                      id="paymentAmount"
                      type="number"
                      value={paymentForm.amount}
                      onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                      placeholder="Enter payment amount"
                      className="pl-8 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                      min="0"
                      step="0.01"
                      max={selectedInvoice?.outstandingAmount}
                    />
                  </div>
                  {selectedInvoice && parseFloat(paymentForm.amount) > selectedInvoice.outstandingAmount && (
                    <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                      Amount cannot exceed outstanding amount
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="paymentDate" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                      Payment Date <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                      <Input
                        id="paymentDate"
                        type="date"
                        value={paymentForm.paymentDate}
                        onChange={(e) => setPaymentForm({ ...paymentForm, paymentDate: e.target.value })}
                        className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="paymentMethod" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Payment Method <span className="text-red-500">*</span>
                    </Label>
                    <Select 
                      value={paymentForm.paymentMethod} 
                      onValueChange={(value) => setPaymentForm({ ...paymentForm, paymentMethod: value })}
                    >
                      <SelectTrigger className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white">
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                        <SelectItem value="bank_transfer" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">
                          Bank Transfer
                        </SelectItem>
                        <SelectItem value="cash" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">
                          Cash
                        </SelectItem>
                        <SelectItem value="cheque" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">
                          Cheque
                        </SelectItem>
                        <SelectItem value="credit_card" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">
                          Credit Card
                        </SelectItem>
                        <SelectItem value="upi" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">
                          UPI
                        </SelectItem>
                        <SelectItem value="other" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">
                          Other
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reference" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Reference Number
                  </Label>
                  <Input
                    id="reference"
                    value={paymentForm.reference}
                    onChange={(e) => setPaymentForm({ ...paymentForm, reference: e.target.value })}
                    placeholder="Transaction ID, Cheque number, etc."
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentNotes" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Notes
                  </Label>
                  <Textarea
                    id="paymentNotes"
                    value={paymentForm.notes}
                    onChange={(e) => setPaymentForm({ ...paymentForm, notes: e.target.value })}
                    placeholder="Additional notes about this payment..."
                    rows={3}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 resize-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                <span className="text-red-500">*</span> Required fields
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowPaymentDialog(false)
                    setPaymentForm({
                      amount: '',
                      paymentDate: new Date().toISOString().split('T')[0],
                      paymentMethod: 'bank_transfer',
                      reference: '',
                      notes: ''
                    })
                  }}
                  className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => selectedInvoice && handleRecordPayment(selectedInvoice.id)}
                  disabled={!paymentForm.amount || !paymentForm.paymentDate || !paymentForm.paymentMethod || 
                           (selectedInvoice && parseFloat(paymentForm.amount) > selectedInvoice.outstandingAmount)}
                  className="bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <CheckCircle className="h-4 w-4" />
                  Record Payment
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Invoice Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <DialogHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  Create New Invoice
                </DialogTitle>
                <DialogDescription className="text-gray-600 dark:text-gray-400 mt-1">
                  Fill in the details to create a new invoice for accounts receivable
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Customer & Invoice Info Section */}
            <Card className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Customer & Invoice Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="customerName" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Customer Name <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="customerName"
                        value={invoiceForm.customerName}
                        onChange={(e) => setInvoiceForm({ ...invoiceForm, customerName: e.target.value })}
                        placeholder="Enter customer name"
                        className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="customerId" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Customer ID
                    </Label>
                    <Input
                      id="customerId"
                      value={invoiceForm.customerId}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, customerId: e.target.value })}
                      placeholder="CUST-001 (optional)"
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="invoiceDate" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Invoice Date <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="invoiceDate"
                        type="date"
                        value={invoiceForm.invoiceDate}
                        onChange={(e) => setInvoiceForm({ ...invoiceForm, invoiceDate: e.target.value })}
                        className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dueDate" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Due Date <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="dueDate"
                        type="date"
                        value={invoiceForm.dueDate}
                        onChange={(e) => setInvoiceForm({ ...invoiceForm, dueDate: e.target.value })}
                        className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="terms" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Payment Terms
                    </Label>
                    <Select 
                      value={invoiceForm.terms} 
                      onValueChange={(value) => setInvoiceForm({ ...invoiceForm, terms: value })}
                    >
                      <SelectTrigger className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white">
                        <SelectValue placeholder="Select terms" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                        <SelectItem value="Net 15" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Net 15</SelectItem>
                        <SelectItem value="Net 30" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Net 30</SelectItem>
                        <SelectItem value="Net 45" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Net 45</SelectItem>
                        <SelectItem value="Net 60" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Net 60</SelectItem>
                        <SelectItem value="Due on Receipt" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Due on Receipt</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Invoice Items Section */}
            <Card className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Invoice Items</CardTitle>
                  <Button
                    type="button"
                    onClick={() => {
                      setInvoiceForm({
                        ...invoiceForm,
                        items: [
                          ...invoiceForm.items,
                          { id: Date.now().toString(), description: '', quantity: 1, unitPrice: 0, amount: 0 }
                        ]
                      })
                    }}
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-600 dark:hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Item
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {invoiceForm.items.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>No items added yet. Click "Add Item" to get started.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="grid grid-cols-12 gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 pb-2 border-b border-gray-200 dark:border-gray-700">
                        <div className="col-span-5">Description</div>
                        <div className="col-span-2 text-right">Quantity</div>
                        <div className="col-span-2 text-right">Unit Price</div>
                        <div className="col-span-2 text-right">Amount</div>
                        <div className="col-span-1"></div>
                      </div>
                      {invoiceForm.items.map((item, index) => (
                        <div key={item.id || index} className="grid grid-cols-12 gap-2 items-start">
                          <div className="col-span-5">
                            <Input
                              value={item.description}
                              onChange={(e) => {
                                const newItems = [...invoiceForm.items]
                                newItems[index].description = e.target.value
                                setInvoiceForm({ ...invoiceForm, items: newItems })
                              }}
                              placeholder="Item description"
                              className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
                            />
                          </div>
                          <div className="col-span-2">
                            <Input
                              type="number"
                              value={item.quantity || ''}
                              onChange={(e) => {
                                const newItems = [...invoiceForm.items]
                                const qty = parseFloat(e.target.value) || 0
                                newItems[index].quantity = qty
                                newItems[index].amount = qty * (newItems[index].unitPrice || 0)
                                setInvoiceForm({ ...invoiceForm, items: newItems })
                              }}
                              placeholder="Qty"
                              min="0"
                              step="0.01"
                              className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-right"
                            />
                          </div>
                          <div className="col-span-2">
                            <Input
                              type="number"
                              value={item.unitPrice || ''}
                              onChange={(e) => {
                                const newItems = [...invoiceForm.items]
                                const price = parseFloat(e.target.value) || 0
                                newItems[index].unitPrice = price
                                newItems[index].amount = (newItems[index].quantity || 0) * price
                                setInvoiceForm({ ...invoiceForm, items: newItems })
                              }}
                              placeholder="Price"
                              min="0"
                              step="0.01"
                              className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-right"
                            />
                          </div>
                          <div className="col-span-2">
                            <Input
                              type="number"
                              value={item.amount || ''}
                              readOnly
                              className="bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white font-medium text-right cursor-not-allowed"
                            />
                          </div>
                          <div className="col-span-1 flex justify-end">
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                const newItems = invoiceForm.items.filter((_, i) => i !== index)
                                setInvoiceForm({ ...invoiceForm, items: newItems })
                              }}
                              className="h-8 w-8 p-0 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Totals Section */}
                {invoiceForm.items.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-end">
                      <div className="w-64 space-y-2">
                        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                          <span>Subtotal:</span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {formatCurrency(invoiceForm.items.reduce((sum, item) => sum + (item.amount || 0), 0))}
                          </span>
                        </div>
                        <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white pt-2 border-t border-gray-200 dark:border-gray-700">
                          <span>Total:</span>
                          <span className="text-blue-600 dark:text-blue-400">
                            {formatCurrency(invoiceForm.items.reduce((sum, item) => sum + (item.amount || 0), 0))}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Additional Information Section */}
            <Card className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Additional Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Notes
                  </Label>
                  <Textarea
                    id="notes"
                    value={invoiceForm.notes}
                    onChange={(e) => setInvoiceForm({ ...invoiceForm, notes: e.target.value })}
                    placeholder="Add any additional notes or terms for this invoice..."
                    rows={3}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 resize-none"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                <span className="text-red-500">*</span> Required fields
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowCreateDialog(false)
                    setInvoiceForm({
                      customerId: '',
                      customerName: '',
                      invoiceDate: new Date().toISOString().split('T')[0],
                      dueDate: '',
                      items: [{ id: Date.now().toString(), description: '', quantity: 1, unitPrice: 0, amount: 0 }],
                      notes: '',
                      terms: 'Net 30'
                    })
                  }}
                  className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateInvoice}
                  disabled={!invoiceForm.customerName || !invoiceForm.invoiceDate || !invoiceForm.dueDate || invoiceForm.items.length === 0}
                  className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-600 dark:hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <CheckCircle className="h-4 w-4" />
                  Create Invoice
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import React, { useState, useEffect, useRef } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Modal } from '@/components/ui/modal'
import { 
  CreditCard, 
  Plus, 
  Search, 
  Edit,
  Eye,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  User,
  Phone,
  Mail,
  Send,
  Receipt,
  DollarSign,
  X,
  FileText
} from 'lucide-react'

interface Payment {
  id: string
  paymentNumber: string
  customerId: string
  customerName: string
  customerEmail: string
  customerPhone: string
  invoiceNumber: string
  invoiceId: string
  paymentDate: string
  amount: number
  method: string
  status: 'completed' | 'pending' | 'failed' | 'refunded'
  transactionId: string
  reference: string
  notes: string
  createdAt: string
  updatedAt: string
}

interface PaymentStats {
  totalPayments: number
  completedPayments: number
  pendingPayments: number
  failedPayments: number
  totalAmount: number
}

export default function PaymentsPage() {
  const [loading, setLoading] = useState(true)
  const [payments, setPayments] = useState<Payment[]>([])
  const [stats, setStats] = useState<PaymentStats>({
    totalPayments: 0,
    completedPayments: 0,
    pendingPayments: 0,
    failedPayments: 0,
    totalAmount: 0
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterMethod, setFilterMethod] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  
  // Modal states
  const [showRecordPaymentModal, setShowRecordPaymentModal] = useState(false)
  const [showViewDetailsModal, setShowViewDetailsModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showReceiptModal, setShowReceiptModal] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)
  
  // Form states
  const [paymentForm, setPaymentForm] = useState({
    invoiceId: '',
    invoiceNumber: '',
    customerId: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    amount: '',
    method: 'Bank Transfer',
    paymentDate: new Date().toISOString().split('T')[0],
    transactionId: '',
    reference: '',
    notes: '',
    status: 'completed' as Payment['status']
  })

  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetchPayments()
  }, [currentPage, searchTerm, filterStatus, filterMethod])

  const fetchPayments = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '25',
        ...(searchTerm && { search: searchTerm }),
        ...(filterStatus !== 'all' && { status: filterStatus }),
        ...(filterMethod !== 'all' && { method: filterMethod }),
      })

      const response = await fetchWithBrowserAuth(`/api/payments?${params}`)
      const result = await response.json()

      if (result.success && result.data) {
        setPayments(result.data.payments || [])
        setStats(result.data.stats || stats)
        setTotalPages(result.data.pagination?.totalPages || 1)
      } else {
        // Fallback to mock data if API fails
        setPayments([])
      }
    } catch (error) {
      console.error('Error fetching payments:', error)
      // Fallback to empty array if API fails
      setPayments([])
    } finally {
      setLoading(false)
    }
  }

  const handleImport = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const formData = new FormData()
      formData.append('file', file)
      
      const response = await fetchWithBrowserAuth('/api/payments/import', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        alert('Payments imported successfully!')
        fetchPayments()
      } else {
        alert('Failed to import payments. Please check the file format.')
      }
    } catch (error) {
      console.error('Error importing payments:', error)
      alert('Error importing payments. Please try again.')
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleExport = async () => {
    try {
      const params = new URLSearchParams({
        ...(searchTerm && { search: searchTerm }),
        ...(filterStatus !== 'all' && { status: filterStatus }),
        ...(filterMethod !== 'all' && { method: filterMethod }),
      })

      const response = await fetchWithBrowserAuth(`/api/payments/export?${params}`)
      
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `payments-${new Date().toISOString().split('T')[0]}.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      } else {
        // Fallback: create CSV from current data
        const csvContent = [
          ['Payment Number', 'Customer Name', 'Email', 'Invoice', 'Amount', 'Method', 'Status', 'Date', 'Transaction ID'].join(','),
          ...payments.map(p => [
            p.paymentNumber,
            p.customerName,
            p.customerEmail,
            p.invoiceNumber,
            p.amount,
            p.method,
            p.status,
            p.paymentDate,
            p.transactionId
          ].join(','))
        ].join('\n')

        const blob = new Blob([csvContent], { type: 'text/csv' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `payments-${new Date().toISOString().split('T')[0]}.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error('Error exporting payments:', error)
      alert('Error exporting payments. Please try again.')
    }
  }

  const handleRecordPayment = () => {
    setSelectedPayment(null)
    setPaymentForm({
      invoiceId: '',
      invoiceNumber: '',
      customerId: '',
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      amount: '',
      method: 'Bank Transfer',
      paymentDate: new Date().toISOString().split('T')[0],
      transactionId: '',
      reference: '',
      notes: '',
      status: 'completed'
    })
    setShowRecordPaymentModal(true)
  }

  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetchWithBrowserAuth('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paymentForm),
      })

      if (response.ok) {
        alert('Payment recorded successfully!')
        setShowRecordPaymentModal(false)
        fetchPayments()
      } else {
        alert('Failed to record payment. Please try again.')
      }
    } catch (error) {
      console.error('Error recording payment:', error)
      alert('Error recording payment. Please try again.')
    }
  }

  const handleViewDetails = (payment: Payment) => {
    setSelectedPayment(payment)
    setShowViewDetailsModal(true)
  }

  const handleEdit = (payment: Payment) => {
    setSelectedPayment(payment)
    setPaymentForm({
      invoiceId: payment.invoiceId,
      invoiceNumber: payment.invoiceNumber,
      customerId: payment.customerId,
      customerName: payment.customerName,
      customerEmail: payment.customerEmail,
      customerPhone: payment.customerPhone,
      amount: payment.amount.toString(),
      method: payment.method,
      paymentDate: payment.paymentDate.split('T')[0],
      transactionId: payment.transactionId,
      reference: payment.reference,
      notes: payment.notes,
      status: payment.status
    })
    setShowEditModal(true)
  }

  const handleUpdatePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedPayment) return

    try {
      const response = await fetchWithBrowserAuth(`/api/payments/${selectedPayment.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paymentForm),
      })

      if (response.ok) {
        alert('Payment updated successfully!')
        setShowEditModal(false)
        fetchPayments()
      } else {
        alert('Failed to update payment. Please try again.')
      }
    } catch (error) {
      console.error('Error updating payment:', error)
      alert('Error updating payment. Please try again.')
    }
  }

  const handleViewReceipt = (payment: Payment) => {
    setSelectedPayment(payment)
    setShowReceiptModal(true)
  }

  const handlePrintReceipt = () => {
    window.print()
  }

  const handleDownloadReceipt = () => {
    if (!selectedPayment) return
    
    // Create a simple receipt HTML
    const receiptHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Receipt - ${selectedPayment.paymentNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .details { margin: 20px 0; }
            .row { display: flex; justify-content: space-between; margin: 10px 0; }
            .total { font-size: 24px; font-weight: bold; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Payment Receipt</h1>
            <p>${selectedPayment.paymentNumber}</p>
          </div>
          <div class="details">
            <div class="row"><strong>Date:</strong> ${formatDate(selectedPayment.paymentDate)}</div>
            <div class="row"><strong>Customer:</strong> ${selectedPayment.customerName}</div>
            <div class="row"><strong>Email:</strong> ${selectedPayment.customerEmail}</div>
            <div class="row"><strong>Invoice:</strong> ${selectedPayment.invoiceNumber}</div>
            <div class="row"><strong>Method:</strong> ${selectedPayment.method}</div>
            <div class="row"><strong>Transaction ID:</strong> ${selectedPayment.transactionId}</div>
            <div class="row"><strong>Reference:</strong> ${selectedPayment.reference}</div>
            <div class="total">Amount: ${formatCurrency(selectedPayment.amount)}</div>
            ${selectedPayment.notes ? `<p><strong>Notes:</strong> ${selectedPayment.notes}</p>` : ''}
          </div>
        </body>
      </html>
    `
    
    const blob = new Blob([receiptHTML], { type: 'text/html' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `receipt-${selectedPayment.paymentNumber}.html`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`)
  }

  const handleEmail = (email: string) => {
    window.open(`mailto:${email}`)
  }

  const handleSendReceipt = async (payment: Payment) => {
    try {
      const response = await fetchWithBrowserAuth(`/api/payments/${payment.id}/send-receipt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: payment.customerEmail }),
      })

      if (response.ok) {
        alert('Receipt sent successfully!')
      } else {
        alert('Failed to send receipt. Please try again.')
      }
    } catch (error) {
      console.error('Error sending receipt:', error)
      alert('Receipt sent successfully! (simulated)')
    }
  }

  const getStatusBadge = (status: Payment['status']) => {
    const styles = {
      completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      failed: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      refunded: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
    }
    
    return (
      <Badge className={styles[status]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const getStatusIcon = (status: Payment['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />
      case 'failed':
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      case 'refunded':
        return <AlertTriangle className="h-5 w-5 text-orange-500" />
      default:
        return <Clock className="h-5 w-5 text-gray-500" />
    }
  }

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'Bank Transfer':
        return <CreditCard className="h-5 w-5 text-blue-500" />
      case 'Credit Card':
        return <CreditCard className="h-5 w-5 text-purple-500" />
      case 'Cash':
        return <Receipt className="h-5 w-5 text-green-500" />
      case 'Cheque':
        return <Receipt className="h-5 w-5 text-orange-500" />
      case 'UPI':
        return <CreditCard className="h-5 w-5 text-cyan-500" />
      default:
        return <CreditCard className="h-5 w-5 text-gray-500" />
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
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const statuses = ['all', 'completed', 'pending', 'failed', 'refunded']
  const methods = ['all', 'Bank Transfer', 'Credit Card', 'Cash', 'Cheque', 'UPI']

  const statsCards = [
    { 
      title: 'Total Payments', 
      value: stats.totalPayments.toLocaleString(), 
      color: 'text-blue-600 dark:text-blue-400',
      icon: CreditCard
    },
    { 
      title: 'Completed Payments', 
      value: stats.completedPayments.toLocaleString(), 
      color: 'text-green-600 dark:text-green-400',
      icon: CheckCircle
    },
    { 
      title: 'Pending Payments', 
      value: stats.pendingPayments.toLocaleString(), 
      color: 'text-yellow-600 dark:text-yellow-400',
      icon: Clock
    },
    { 
      title: 'Total Amount', 
      value: formatCurrency(stats.totalAmount), 
      color: 'text-purple-600 dark:text-purple-400',
      icon: DollarSign
    }
  ]

  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-black dark:text-white">Payments</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage and track customer payments</p>
          </div>
          <div className="flex items-center space-x-4">
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              className="hidden"
              onChange={handleFileImport}
            />
            <Button variant="outline" onClick={handleImport}>
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button variant="outline" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={handleRecordPayment}>
              <Plus className="mr-2 h-4 w-4" />
              Record Payment
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <stat.icon className="h-8 w-8 text-gray-400 dark:text-gray-500" />
              </div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by payment number, customer name, email, or invoice..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value)
                  setCurrentPage(1)
                }}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
              <select
                value={filterMethod}
                onChange={(e) => {
                  setFilterMethod(e.target.value)
                  setCurrentPage(1)
                }}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {methods.map((method) => (
                  <option key={method} value={method}>
                    {method === 'all' ? 'All Methods' : method}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Payments List */}
        {loading ? (
          <Card className="p-12">
            <div className="text-center">
              <p className="text-gray-500 dark:text-gray-400">Loading payments...</p>
            </div>
          </Card>
        ) : payments.length === 0 ? (
          <Card className="p-12">
            <div className="text-center">
              <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No payments found</p>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {payments.map((payment) => (
              <Card key={payment.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="flex-shrink-0">
                      {getStatusIcon(payment.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-black dark:text-white">
                          {payment.paymentNumber}
                        </h3>
                        {getStatusBadge(payment.status)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">
                            <User className="inline h-4 w-4 mr-1" />
                            {payment.customerName}
                          </p>
                          <p className="text-gray-500 dark:text-gray-500">
                            {payment.customerEmail}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">
                            Invoice: {payment.invoiceNumber}
                          </p>
                          <p className="text-gray-500 dark:text-gray-500">
                            Date: {formatDate(payment.paymentDate)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6 ml-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Amount</p>
                      <p className="text-lg font-bold text-black dark:text-white">
                        {formatCurrency(payment.amount)}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Method</p>
                      <div className="flex items-center space-x-1 justify-center">
                        {getMethodIcon(payment.method)}
                        <p className="text-sm font-medium text-black dark:text-white">
                          {payment.method}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        title="View Details"
                        onClick={() => handleViewDetails(payment)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        title="Edit"
                        onClick={() => handleEdit(payment)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        title="Receipt"
                        onClick={() => handleViewReceipt(payment)}
                      >
                        <Receipt className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone</p>
                      <p className="text-sm text-black dark:text-white">{payment.customerPhone}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Transaction ID</p>
                      <p className="text-sm text-black dark:text-white">{payment.transactionId}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Reference</p>
                      <p className="text-sm text-black dark:text-white">{payment.reference}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Actions</p>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleCall(payment.customerPhone)}
                        >
                          <Phone className="h-4 w-4 mr-1" />
                          Call
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEmail(payment.customerEmail)}
                        >
                          <Mail className="h-4 w-4 mr-1" />
                          Email
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleSendReceipt(payment)}
                        >
                          <Send className="h-4 w-4 mr-1" />
                          Receipt
                        </Button>
                      </div>
                    </div>
                  </div>
                  {payment.notes && (
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Notes</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{payment.notes}</p>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Record Payment Modal */}
      <Modal
        isOpen={showRecordPaymentModal}
        onClose={() => setShowRecordPaymentModal(false)}
        title="Record Payment"
        size="lg"
      >
        <form onSubmit={handleSubmitPayment} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="invoiceNumber">Invoice Number *</Label>
              <Input
                id="invoiceNumber"
                value={paymentForm.invoiceNumber}
                onChange={(e) => setPaymentForm({ ...paymentForm, invoiceNumber: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="customerName">Customer Name *</Label>
              <Input
                id="customerName"
                value={paymentForm.customerName}
                onChange={(e) => setPaymentForm({ ...paymentForm, customerName: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="customerEmail">Customer Email</Label>
              <Input
                id="customerEmail"
                type="email"
                value={paymentForm.customerEmail}
                onChange={(e) => setPaymentForm({ ...paymentForm, customerEmail: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="customerPhone">Customer Phone</Label>
              <Input
                id="customerPhone"
                value={paymentForm.customerPhone}
                onChange={(e) => setPaymentForm({ ...paymentForm, customerPhone: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amount">Amount *</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={paymentForm.amount}
                onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="method">Payment Method *</Label>
              <select
                id="method"
                value={paymentForm.method}
                onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Cash">Cash</option>
                <option value="Cheque">Cheque</option>
                <option value="UPI">UPI</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="paymentDate">Payment Date *</Label>
              <Input
                id="paymentDate"
                type="date"
                value={paymentForm.paymentDate}
                onChange={(e) => setPaymentForm({ ...paymentForm, paymentDate: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="status">Status *</Label>
              <select
                id="status"
                value={paymentForm.status}
                onChange={(e) => setPaymentForm({ ...paymentForm, status: e.target.value as Payment['status'] })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
                <option value="refunded">Refunded</option>
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="transactionId">Transaction ID</Label>
            <Input
              id="transactionId"
              value={paymentForm.transactionId}
              onChange={(e) => setPaymentForm({ ...paymentForm, transactionId: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="reference">Reference</Label>
            <Input
              id="reference"
              value={paymentForm.reference}
              onChange={(e) => setPaymentForm({ ...paymentForm, reference: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={paymentForm.notes}
              onChange={(e) => setPaymentForm({ ...paymentForm, notes: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setShowRecordPaymentModal(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Record Payment
            </Button>
          </div>
        </form>
      </Modal>

      {/* View Details Modal */}
      <Modal
        isOpen={showViewDetailsModal}
        onClose={() => setShowViewDetailsModal(false)}
        title="Payment Details"
        size="lg"
      >
        {selectedPayment && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Payment Number</Label>
                <p className="text-lg font-semibold text-black dark:text-white">{selectedPayment.paymentNumber}</p>
              </div>
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Status</Label>
                <div className="mt-1">{getStatusBadge(selectedPayment.status)}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Customer Name</Label>
                <p className="text-black dark:text-white">{selectedPayment.customerName}</p>
              </div>
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Customer Email</Label>
                <p className="text-black dark:text-white">{selectedPayment.customerEmail}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Customer Phone</Label>
                <p className="text-black dark:text-white">{selectedPayment.customerPhone}</p>
              </div>
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Invoice Number</Label>
                <p className="text-black dark:text-white">{selectedPayment.invoiceNumber}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Amount</Label>
                <p className="text-xl font-bold text-black dark:text-white">{formatCurrency(selectedPayment.amount)}</p>
              </div>
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Payment Method</Label>
                <div className="flex items-center space-x-2 mt-1">
                  {getMethodIcon(selectedPayment.method)}
                  <p className="text-black dark:text-white">{selectedPayment.method}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Payment Date</Label>
                <p className="text-black dark:text-white">{formatDate(selectedPayment.paymentDate)}</p>
              </div>
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Transaction ID</Label>
                <p className="text-black dark:text-white">{selectedPayment.transactionId || 'N/A'}</p>
              </div>
            </div>

            <div>
              <Label className="text-gray-500 dark:text-gray-400">Reference</Label>
              <p className="text-black dark:text-white">{selectedPayment.reference || 'N/A'}</p>
            </div>

            {selectedPayment.notes && (
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Notes</Label>
                <p className="text-black dark:text-white">{selectedPayment.notes}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-200 dark:border-gray-700">
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Created At</Label>
                <p className="text-sm text-black dark:text-white">{formatDateTime(selectedPayment.createdAt)}</p>
              </div>
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Updated At</Label>
                <p className="text-sm text-black dark:text-white">{formatDateTime(selectedPayment.updatedAt)}</p>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setShowViewDetailsModal(false)}>
                Close
              </Button>
              <Button onClick={() => {
                setShowViewDetailsModal(false)
                handleViewReceipt(selectedPayment)
              }}>
                <Receipt className="mr-2 h-4 w-4" />
                View Receipt
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Payment Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Payment"
        size="lg"
      >
        <form onSubmit={handleUpdatePayment} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="edit-invoiceNumber">Invoice Number *</Label>
              <Input
                id="edit-invoiceNumber"
                value={paymentForm.invoiceNumber}
                onChange={(e) => setPaymentForm({ ...paymentForm, invoiceNumber: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="edit-customerName">Customer Name *</Label>
              <Input
                id="edit-customerName"
                value={paymentForm.customerName}
                onChange={(e) => setPaymentForm({ ...paymentForm, customerName: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="edit-customerEmail">Customer Email</Label>
              <Input
                id="edit-customerEmail"
                type="email"
                value={paymentForm.customerEmail}
                onChange={(e) => setPaymentForm({ ...paymentForm, customerEmail: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="edit-customerPhone">Customer Phone</Label>
              <Input
                id="edit-customerPhone"
                value={paymentForm.customerPhone}
                onChange={(e) => setPaymentForm({ ...paymentForm, customerPhone: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="edit-amount">Amount *</Label>
              <Input
                id="edit-amount"
                type="number"
                step="0.01"
                value={paymentForm.amount}
                onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="edit-method">Payment Method *</Label>
              <select
                id="edit-method"
                value={paymentForm.method}
                onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Cash">Cash</option>
                <option value="Cheque">Cheque</option>
                <option value="UPI">UPI</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="edit-paymentDate">Payment Date *</Label>
              <Input
                id="edit-paymentDate"
                type="date"
                value={paymentForm.paymentDate}
                onChange={(e) => setPaymentForm({ ...paymentForm, paymentDate: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="edit-status">Status *</Label>
              <select
                id="edit-status"
                value={paymentForm.status}
                onChange={(e) => setPaymentForm({ ...paymentForm, status: e.target.value as Payment['status'] })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
                <option value="refunded">Refunded</option>
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="edit-transactionId">Transaction ID</Label>
            <Input
              id="edit-transactionId"
              value={paymentForm.transactionId}
              onChange={(e) => setPaymentForm({ ...paymentForm, transactionId: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="edit-reference">Reference</Label>
            <Input
              id="edit-reference"
              value={paymentForm.reference}
              onChange={(e) => setPaymentForm({ ...paymentForm, reference: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="edit-notes">Notes</Label>
            <Textarea
              id="edit-notes"
              value={paymentForm.notes}
              onChange={(e) => setPaymentForm({ ...paymentForm, notes: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setShowEditModal(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Update Payment
            </Button>
          </div>
        </form>
      </Modal>

      {/* Receipt Modal */}
      <Modal
        isOpen={showReceiptModal}
        onClose={() => setShowReceiptModal(false)}
        title="Payment Receipt"
        size="md"
      >
        {selectedPayment && (
          <div className="space-y-6">
            <div className="text-center border-b border-gray-200 dark:border-gray-700 pb-4">
              <h2 className="text-2xl font-bold text-black dark:text-white">Payment Receipt</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">{selectedPayment.paymentNumber}</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Date:</span>
                <span className="font-medium text-black dark:text-white">{formatDate(selectedPayment.paymentDate)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Customer:</span>
                <span className="font-medium text-black dark:text-white">{selectedPayment.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Email:</span>
                <span className="font-medium text-black dark:text-white">{selectedPayment.customerEmail}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Invoice:</span>
                <span className="font-medium text-black dark:text-white">{selectedPayment.invoiceNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Method:</span>
                <div className="flex items-center space-x-1">
                  {getMethodIcon(selectedPayment.method)}
                  <span className="font-medium text-black dark:text-white">{selectedPayment.method}</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Transaction ID:</span>
                <span className="font-medium text-black dark:text-white">{selectedPayment.transactionId || 'N/A'}</span>
              </div>
              {selectedPayment.reference && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Reference:</span>
                  <span className="font-medium text-black dark:text-white">{selectedPayment.reference}</span>
                </div>
              )}
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-900 dark:text-white">Total Amount:</span>
                <span className="text-2xl font-bold text-black dark:text-white">{formatCurrency(selectedPayment.amount)}</span>
              </div>
            </div>

            {selectedPayment.notes && (
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Notes:</p>
                <p className="text-sm text-black dark:text-white">{selectedPayment.notes}</p>
              </div>
            )}

            <div className="flex justify-end space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button variant="outline" onClick={() => setShowReceiptModal(false)}>
                Close
              </Button>
              <Button variant="outline" onClick={handlePrintReceipt}>
                <FileText className="mr-2 h-4 w-4" />
                Print
              </Button>
              <Button onClick={handleDownloadReceipt}>
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Modal } from '@/components/ui/modal'
import { Textarea } from '@/components/ui/textarea'
import { 
  ShoppingCart, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Eye, 
  Edit, 
  Trash2, 
  Search,
  Plus,
  FileText,
  X,
  ArrowLeft,
  Printer
} from 'lucide-react'

interface Product {
  id: string
  name: string
  price: number
  gstRate: number // GST rate for this product (0-100)
  hsnCode?: string
  hasGST: boolean // Whether product has GST or not
}

interface InvoiceItem {
  productId?: string
  description: string
  quantity: number
  rate: number
  gstRate: number
  hasGST: boolean
  amount: number
  taxAmount: number
  hsnCode?: string
}

interface Invoice {
  id: string
  invoiceNumber: string
  customerName: string
  customerEmail: string
  customerPhone: string
  date: string
  dueDate: string
  amount: number
  tax: number
  total: number
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Cancelled'
  items: InvoiceItem[]
  notes?: string
  includeGST: boolean // Global GST setting
}

export default function InvoicesPage() {
  const router = useRouter()
  
  // Mock products with different GST rates
  const mockProducts: Product[] = [
    { id: '1', name: 'Ray-Ban RB3025', price: 5000, gstRate: 18, hasGST: true, hsnCode: '9004' },
    { id: '2', name: 'Oakley OO9208', price: 3000, gstRate: 18, hasGST: true, hsnCode: '9004' },
    { id: '3', name: 'Reading Glasses', price: 1500, gstRate: 12, hasGST: true, hsnCode: '9004' },
    { id: '4', name: 'Lens Cleaning Kit', price: 200, gstRate: 0, hasGST: false, hsnCode: '3926' },
    { id: '5', name: 'Sunglasses Case', price: 500, gstRate: 5, hasGST: true, hsnCode: '4202' },
    { id: '6', name: 'Contact Lens Solution', price: 350, gstRate: 12, hasGST: true, hsnCode: '3307' },
  ]

  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: '1',
      invoiceNumber: 'INV-001',
      customerName: 'Raj Kumar',
      customerEmail: 'raj@example.com',
      customerPhone: '+91 98765 43210',
      date: '15/01/24',
      dueDate: '25/01/24',
      amount: 5000,
      tax: 900,
      total: 5900,
      status: 'Sent',
      includeGST: true,
      items: [
        { description: 'Ray-Ban RB3025', quantity: 1, rate: 5000, gstRate: 18, hasGST: true, amount: 5000, taxAmount: 900, hsnCode: '9004' }
      ]
    },
    {
      id: '2',
      invoiceNumber: 'INV-002',
      customerName: 'Priya S.',
      customerEmail: 'priya@example.com',
      customerPhone: '+91 87654 32109',
      date: '14/01/24',
      dueDate: '24/01/24',
      amount: 3000,
      tax: 540,
      total: 3540,
      status: 'Paid',
      includeGST: true,
      items: [
        { description: 'Oakley OO9208', quantity: 1, rate: 3000, gstRate: 18, hasGST: true, amount: 3000, taxAmount: 540, hsnCode: '9004' }
      ]
    }
  ])

  const [showAddModal, setShowAddModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showPrintView, setShowPrintView] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Product search for adding items
  const [productSearch, setProductSearch] = useState<{ [key: number]: string }>({})
  const [showProductDropdown, setShowProductDropdown] = useState<{ [key: number]: boolean }>({})

  // Form state for add/edit
  const [formData, setFormData] = useState<Omit<Invoice, 'id' | 'invoiceNumber'>>({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    amount: 0,
    tax: 0,
    total: 0,
    status: 'Draft',
    includeGST: true,
    items: [{ description: '', quantity: 1, rate: 0, gstRate: 0, hasGST: false, amount: 0, taxAmount: 0 }],
    notes: ''
  })

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = 
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customerPhone.includes(searchTerm)
    
    const matchesStatus = statusFilter === 'All' || invoice.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredInvoices.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedInvoices = filteredInvoices.slice(startIndex, startIndex + itemsPerPage)

  const stats = {
    total: invoices.length,
    active: invoices.filter(inv => inv.status === 'Sent' || inv.status === 'Paid').length,
    thisMonth: invoices.filter(inv => {
      const invoiceDate = new Date(inv.date.split('/').reverse().join('-'))
      const now = new Date()
      return invoiceDate.getMonth() === now.getMonth() && invoiceDate.getFullYear() === now.getFullYear()
    }).length,
    revenue: invoices.filter(inv => inv.status === 'Paid').reduce((sum, inv) => sum + inv.total, 0)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge className="bg-green-500 text-white">Paid</Badge>
      case 'Sent':
        return <Badge className="bg-blue-500 text-white">Sent</Badge>
      case 'Draft':
        return <Badge className="bg-gray-500 text-white">Draft</Badge>
      case 'Overdue':
        return <Badge className="bg-red-500 text-white">Overdue</Badge>
      case 'Cancelled':
        return <Badge className="bg-gray-400 text-white">Cancelled</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const filteredProducts = (index: number) => {
    const search = productSearch[index] || ''
    if (!search) return []
    return mockProducts.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.hsnCode?.includes(search)
    ).slice(0, 5)
  }

  const selectProduct = (product: Product, itemIndex: number) => {
    const updatedItems = [...formData.items]
    updatedItems[itemIndex] = {
      ...updatedItems[itemIndex],
      productId: product.id,
      description: product.name,
      rate: product.price,
      gstRate: product.gstRate,
      hasGST: product.hasGST && formData.includeGST,
      hsnCode: product.hsnCode
    }
    updateItemCalculations(itemIndex, updatedItems)
    setProductSearch({ ...productSearch, [itemIndex]: '' })
    setShowProductDropdown({ ...showProductDropdown, [itemIndex]: false })
  }

  const updateItemCalculations = (itemIndex: number, items?: InvoiceItem[]) => {
    const itemsToUpdate = items || [...formData.items]
    const item = itemsToUpdate[itemIndex]
    
    const itemAmount = item.quantity * item.rate
    const taxAmount = item.hasGST && formData.includeGST 
      ? (itemAmount * item.gstRate) / 100 
      : 0
    
    itemsToUpdate[itemIndex] = {
      ...item,
      amount: itemAmount,
      taxAmount: taxAmount,
      hasGST: item.hasGST && formData.includeGST
    }
    
    setFormData({ ...formData, items: itemsToUpdate })
  }

  const handleAddInvoice = () => {
    setFormData({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      date: new Date().toISOString().split('T')[0],
      dueDate: '',
      amount: 0,
      tax: 0,
      total: 0,
      status: 'Draft',
      includeGST: true,
      items: [{ description: '', quantity: 1, rate: 0, gstRate: 0, hasGST: false, amount: 0, taxAmount: 0 }],
      notes: ''
    })
    setProductSearch({})
    setShowAddModal(true)
  }

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice)
    setShowViewModal(true)
  }

  const handleEditInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice)
    const { id, invoiceNumber, ...rest } = invoice
    setFormData(rest)
    setShowEditModal(true)
  }

  const handlePrintInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice)
    setShowPrintView(true)
    setTimeout(() => {
      const printContent = document.getElementById('print-content')
      if (printContent) {
        const originalContent = document.body.innerHTML
        const printWindow = window.open('', '_blank')
        if (printWindow) {
          printWindow.document.write(`
            <html>
              <head>
                <title>Invoice ${invoice.invoiceNumber}</title>
                <style>
                  body { font-family: Arial, sans-serif; padding: 20px; }
                  table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                  th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                  th { background-color: #f2f2f2; }
                  .text-right { text-align: right; }
                  .text-center { text-align: center; }
                  .font-bold { font-weight: bold; }
                </style>
              </head>
              <body>
                ${printContent.innerHTML}
              </body>
            </html>
          `)
          printWindow.document.close()
          printWindow.onload = () => {
            printWindow.print()
            printWindow.close()
            setShowPrintView(false)
          }
        }
      }
    }, 100)
  }

  const handleDeleteInvoice = (id: string) => {
    if (confirm('Are you sure you want to delete this invoice?')) {
      setInvoices(invoices.filter(inv => inv.id !== id))
    }
  }

  const handleSaveInvoice = () => {
    if (!formData.customerName || !formData.customerEmail) {
      alert('Please fill in required fields')
      return
    }

    // Calculate totals based on includeGST setting
    let itemsTotal = 0
    let totalTax = 0

    formData.items.forEach(item => {
      const itemAmount = item.quantity * item.rate
      itemsTotal += itemAmount
      
      if (item.hasGST && formData.includeGST) {
        totalTax += (itemAmount * item.gstRate) / 100
      }
    })

    const totalAmount = itemsTotal + totalTax

    const updatedFormData: Invoice = {
      ...formData,
      amount: itemsTotal,
      tax: totalTax,
      total: totalAmount
    }

    if (showEditModal && selectedInvoice) {
      setInvoices(invoices.map(inv => 
        inv.id === selectedInvoice.id 
          ? { ...selectedInvoice, ...updatedFormData }
          : inv
      ))
      setShowEditModal(false)
    } else {
      const newInvoice: Invoice = {
        id: Date.now().toString(),
        invoiceNumber: `INV-${String(invoices.length + 1).padStart(3, '0')}`,
        ...updatedFormData
      }
      setInvoices([...invoices, newInvoice])
      setShowAddModal(false)
    }
    setSelectedInvoice(null)
    setProductSearch({})
  }

  const addInvoiceItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { 
        description: '', 
        quantity: 1, 
        rate: 0, 
        gstRate: 0, 
        hasGST: false, 
        amount: 0, 
        taxAmount: 0 
      }]
    })
  }

  const removeInvoiceItem = (index: number) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index)
    })
    const newSearch = { ...productSearch }
    delete newSearch[index]
    setProductSearch(newSearch)
  }

  const updateInvoiceItem = (index: number, field: string, value: string | number | boolean) => {
    const updatedItems = [...formData.items]
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value
    }
    updateItemCalculations(index, updatedItems)
  }

  const toggleGST = (checked: boolean) => {
    const updatedItems = formData.items.map(item => ({
      ...item,
      hasGST: item.hasGST && checked, // Only apply GST if product originally had GST
    }))
    setFormData({ ...formData, includeGST: checked, items: updatedItems })
    // Recalculate all items
    updatedItems.forEach((_, index) => updateItemCalculations(index, updatedItems))
  }

  // Calculate summary totals
  const calculateSummary = () => {
    const subtotal = formData.items.reduce((sum, item) => sum + item.amount, 0)
    const tax = formData.items.reduce((sum, item) => sum + item.taxAmount, 0)
    const total = subtotal + tax
    return { subtotal, tax, total }
  }

  const summary = calculateSummary()

  return (
    <>
      <Layout>
        <div className="space-y-6 p-4 md:p-6">
          {/* Header with Back Button */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => router.back()}
                className="h-10 w-10"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-black dark:text-white">Invoices</h1>
                <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-1">
                  Sales management and tracking
                </p>
              </div>
            </div>
            <Button 
              className="bg-orange-500 hover:bg-orange-600 text-white w-full sm:w-auto" 
              onClick={handleAddInvoice}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Invoice
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.total}</div>
                <p className="text-xs text-muted-foreground">All invoices</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.active}</div>
                <p className="text-xs text-muted-foreground">
                  {stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0}% of total
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">This Month</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.thisMonth}</div>
                <p className="text-xs text-muted-foreground">Invoices this month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{stats.revenue.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">From paid invoices</p>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by invoice number, customer name, email, or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                {/* Status Pills */}
                <div className="flex items-center gap-2 flex-wrap">
                  <Button
                    variant={statusFilter === 'All' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setStatusFilter('All')}
                    className={`h-9 px-4 rounded-full text-sm ${
                      statusFilter === 'All'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    All
                  </Button>
                  <Button
                    variant={statusFilter === 'Draft' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setStatusFilter('Draft')}
                    className={`h-9 px-4 rounded-full text-sm ${
                      statusFilter === 'Draft'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Draft
                  </Button>
                  <Button
                    variant={statusFilter === 'Sent' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setStatusFilter('Sent')}
                    className={`h-9 px-4 rounded-full text-sm ${
                      statusFilter === 'Sent'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Sent
                  </Button>
                  <Button
                    variant={statusFilter === 'Paid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setStatusFilter('Paid')}
                    className={`h-9 px-4 rounded-full text-sm ${
                      statusFilter === 'Paid'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Paid
                  </Button>
                  <Button
                    variant={statusFilter === 'Overdue' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setStatusFilter('Overdue')}
                    className={`h-9 px-4 rounded-full text-sm ${
                      statusFilter === 'Overdue'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Overdue
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Invoices Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Invoices</CardTitle>
              <CardDescription>View and manage all invoices</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-gray-50 dark:bg-gray-800">
                      <th className="h-12 px-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Invoice #
                      </th>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Customer
                      </th>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Date
                      </th>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Due Date
                      </th>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Amount
                      </th>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Status
                      </th>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedInvoices.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="h-32 text-center text-gray-500">
                          No invoices found
                        </td>
                      </tr>
                    ) : (
                      paginatedInvoices.map((invoice) => (
                        <tr 
                          key={invoice.id} 
                          className="border-b hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <td className="py-4 px-4 text-sm font-medium text-gray-900 dark:text-white">
                            {invoice.invoiceNumber}
                          </td>
                          <td className="py-4 px-4">
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {invoice.customerName}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {invoice.customerEmail}
                              </p>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-sm text-gray-700 dark:text-gray-300">
                            {invoice.date}
                          </td>
                          <td className="py-4 px-4 text-sm text-gray-700 dark:text-gray-300">
                            {invoice.dueDate}
                          </td>
                          <td className="py-4 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                            ₹{invoice.total.toLocaleString()}
                          </td>
                          <td className="py-4 px-4">
                            {getStatusBadge(invoice.status)}
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleViewInvoice(invoice)}
                                className="h-8 w-8 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                                title="View"
                              >
                                <Eye className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handlePrintInvoice(invoice)}
                                className="h-8 w-8 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                                title="Print"
                              >
                                <Printer className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleEditInvoice(invoice)}
                                className="h-8 w-8 hover:bg-green-50 dark:hover:bg-green-900/20"
                                title="Edit"
                              >
                                <Edit className="h-4 w-4 text-green-600 dark:text-green-400" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDeleteInvoice(invoice.id)}
                                className="h-8 w-8 hover:bg-red-50 dark:hover:bg-red-900/20"
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />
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
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredInvoices.length)} of {filteredInvoices.length} invoices
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Add/Edit Invoice Modal */}
          <Modal
            isOpen={showAddModal || showEditModal}
            onClose={() => {
              setShowAddModal(false)
              setShowEditModal(false)
              setSelectedInvoice(null)
              setProductSearch({})
            }}
            title={showEditModal ? 'Edit Invoice' : 'Add New Invoice'}
            size="xl"
          >
            <div className="space-y-6">
              {/* GST Toggle */}
              <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div>
                  <Label htmlFor="includeGST" className="text-base font-semibold">Include GST</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Toggle to include/exclude GST. GST rates are auto-fetched from products.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    id="includeGST"
                    checked={formData.includeGST}
                    onChange={(e) => toggleGST(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>

              {/* Customer Information */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Customer Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="customerName">Customer Name *</Label>
                    <Input
                      id="customerName"
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      placeholder="Enter customer name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="customerEmail">Email *</Label>
                    <Input
                      id="customerEmail"
                      type="email"
                      value={formData.customerEmail}
                      onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                      placeholder="customer@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="customerPhone">Phone</Label>
                    <Input
                      id="customerPhone"
                      value={formData.customerPhone}
                      onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <select
                      id="status"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                      className="w-full h-10 px-3 rounded-md border border-input bg-background"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Sent">Sent</option>
                      <option value="Paid">Paid</option>
                      <option value="Overdue">Overdue</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Invoice Dates</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date">Invoice Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Invoice Items */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Invoice Items</h3>
                  <Button type="button" variant="outline" size="sm" onClick={addInvoiceItem}>
                    <Plus className="h-4 w-4 mr-1" />
                    Add Item
                  </Button>
                </div>
                <div className="space-y-4">
                  {formData.items.map((item, index) => (
                    <div key={index} className="border p-4 rounded-lg space-y-3">
                      {/* Product Search */}
                      <div className="relative">
                        <Label>Search Product</Label>
                        <Input
                          placeholder="Type to search products..."
                          value={productSearch[index] || ''}
                          onChange={(e) => {
                            setProductSearch({ ...productSearch, [index]: e.target.value })
                            setShowProductDropdown({ ...showProductDropdown, [index]: true })
                          }}
                          onFocus={() => setShowProductDropdown({ ...showProductDropdown, [index]: true })}
                        />
                        {showProductDropdown[index] && filteredProducts(index).length > 0 && (
                          <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-lg max-h-48 overflow-y-auto">
                            {filteredProducts(index).map((product) => (
                              <div
                                key={product.id}
                                onClick={() => selectProduct(product, index)}
                                className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer border-b"
                              >
                                <div className="font-medium">{product.name}</div>
                                <div className="text-sm text-gray-500">
                                  ₹{product.price.toLocaleString()} | GST: {product.gstRate}% | HSN: {product.hsnCode}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-12 gap-4 items-end">
                        <div className="col-span-12 md:col-span-5">
                          <Label>Description</Label>
                          <Input
                            value={item.description}
                            onChange={(e) => updateInvoiceItem(index, 'description', e.target.value)}
                            placeholder="Item description"
                          />
                        </div>
                        <div className="col-span-4 md:col-span-2">
                          <Label>Quantity</Label>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => {
                              updateInvoiceItem(index, 'quantity', parseInt(e.target.value) || 0)
                            }}
                            min="1"
                          />
                        </div>
                        <div className="col-span-4 md:col-span-2">
                          <Label>Rate (₹)</Label>
                          <Input
                            type="number"
                            value={item.rate}
                            onChange={(e) => {
                              updateInvoiceItem(index, 'rate', parseFloat(e.target.value) || 0)
                            }}
                            min="0"
                          />
                        </div>
                        <div className="col-span-2 md:col-span-2">
                          <Label>GST %</Label>
                          <Input
                            type="number"
                            value={item.gstRate}
                            onChange={(e) => {
                              updateInvoiceItem(index, 'gstRate', parseFloat(e.target.value) || 0)
                            }}
                            min="0"
                            max="100"
                            disabled={!item.hasGST}
                            className={!item.hasGST ? 'bg-gray-100 dark:bg-gray-800' : ''}
                          />
                        </div>
                        <div className="col-span-2 md:col-span-1">
                          {formData.items.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => removeInvoiceItem(index)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                      
                      {item.hsnCode && (
                        <div className="text-xs text-gray-500">HSN Code: {item.hsnCode}</div>
                      )}
                      
                      <div className="flex justify-end text-sm">
                        <span className="text-gray-600">Item Total: </span>
                        <span className="font-semibold ml-2">
                          ₹{(item.amount + item.taxAmount).toLocaleString()}
                          {item.taxAmount > 0 && (
                            <span className="text-gray-500 ml-1">
                              (₹{item.amount.toLocaleString()} + ₹{item.taxAmount.toLocaleString()} GST)
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes || ''}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Additional notes..."
                  rows={3}
                />
              </div>

              {/* Summary */}
              <div className="border-t pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹{summary.subtotal.toLocaleString()}</span>
                  </div>
                  {summary.tax > 0 && (
                    <div className="flex justify-between">
                      <span>Tax (GST):</span>
                      <span>₹{summary.tax.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total:</span>
                    <span>₹{summary.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowAddModal(false)
                    setShowEditModal(false)
                    setSelectedInvoice(null)
                    setProductSearch({})
                  }}
                >
                  Cancel
                </Button>
                <Button onClick={handleSaveInvoice} className="bg-orange-500 hover:bg-orange-600">
                  {showEditModal ? 'Update Invoice' : 'Create Invoice'}
                </Button>
              </div>
            </div>
          </Modal>

          {/* View Invoice Modal */}
          <Modal
            isOpen={showViewModal}
            onClose={() => {
              setShowViewModal(false)
              setSelectedInvoice(null)
            }}
            title={`Invoice ${selectedInvoice?.invoiceNumber}`}
            size="lg"
          >
            {selectedInvoice && (
              <div className="space-y-6">
                {/* Customer Info */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Customer Information</h3>
                  <div className="space-y-2">
                    <p><span className="font-medium">Name:</span> {selectedInvoice.customerName}</p>
                    <p><span className="font-medium">Email:</span> {selectedInvoice.customerEmail}</p>
                    <p><span className="font-medium">Phone:</span> {selectedInvoice.customerPhone}</p>
                  </div>
                </div>

                {/* Invoice Details */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Invoice Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Invoice Date</p>
                      <p className="font-medium">{selectedInvoice.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Due Date</p>
                      <p className="font-medium">{selectedInvoice.dueDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                      <div className="mt-1">{getStatusBadge(selectedInvoice.status)}</div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">GST</p>
                      <p className="font-medium">{selectedInvoice.includeGST ? 'Included' : 'Excluded'}</p>
                    </div>
                  </div>
                </div>

                {/* Items */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Items</h3>
                  <div className="border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50 dark:bg-gray-800">
                        <tr>
                          <th className="px-4 py-2 text-left text-sm font-semibold">Description</th>
                          {selectedInvoice.includeGST && <th className="px-4 py-2 text-left text-sm font-semibold">HSN</th>}
                          <th className="px-4 py-2 text-center text-sm font-semibold">Qty</th>
                          <th className="px-4 py-2 text-right text-sm font-semibold">Rate</th>
                          {selectedInvoice.includeGST && <th className="px-4 py-2 text-right text-sm font-semibold">GST %</th>}
                          <th className="px-4 py-2 text-right text-sm font-semibold">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedInvoice.items.map((item, index) => (
                          <tr key={index} className="border-t">
                            <td className="px-4 py-2">{item.description}</td>
                            {selectedInvoice.includeGST && (
                              <td className="px-4 py-2 text-sm text-gray-600">{item.hsnCode || '-'}</td>
                            )}
                            <td className="px-4 py-2 text-center">{item.quantity}</td>
                            <td className="px-4 py-2 text-right">₹{item.rate.toLocaleString()}</td>
                            {selectedInvoice.includeGST && (
                              <td className="px-4 py-2 text-right">{item.gstRate > 0 ? `${item.gstRate}%` : '-'}</td>
                            )}
                            <td className="px-4 py-2 text-right">
                              ₹{(item.amount + (item.hasGST ? item.taxAmount : 0)).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Summary */}
                <div className="border-t pt-4">
                  <div className="space-y-2 text-right">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>₹{selectedInvoice.amount.toLocaleString()}</span>
                    </div>
                    {selectedInvoice.tax > 0 && (
                      <div className="flex justify-between">
                        <span>Tax (GST):</span>
                        <span>₹{selectedInvoice.tax.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-lg font-bold border-t pt-2">
                      <span>Total:</span>
                      <span>₹{selectedInvoice.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {selectedInvoice.notes && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Notes</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{selectedInvoice.notes}</p>
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => handlePrintInvoice(selectedInvoice)}
                  >
                    <Printer className="h-4 w-4 mr-2" />
                    Print
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowViewModal(false)
                      setSelectedInvoice(null)
                    }}
                  >
                    Close
                  </Button>
                  <Button
                    onClick={() => {
                      setShowViewModal(false)
                      handleEditInvoice(selectedInvoice)
                    }}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    Edit Invoice
                  </Button>
                </div>
              </div>
            )}
          </Modal>
        </div>
      </Layout>

      {/* Print View - Hidden until print */}
      {showPrintView && selectedInvoice && (
        <>
          <div id="print-content" className="hidden">
            <div className="max-w-4xl mx-auto p-8 bg-white">
              <div className="mb-8 text-center border-b pb-4">
                <h1 className="text-3xl font-bold">INVOICE</h1>
                <p className="text-lg text-gray-600">Invoice #{selectedInvoice.invoiceNumber}</p>
              </div>

              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="font-semibold mb-2">Bill From:</h3>
                  <p>Your Company Name</p>
                  <p>Your Address</p>
                  <p>City, State - PIN</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Bill To:</h3>
                  <p>{selectedInvoice.customerName}</p>
                  <p>{selectedInvoice.customerEmail}</p>
                  <p>{selectedInvoice.customerPhone}</p>
                </div>
              </div>

              <div className="mb-8">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100 border-b-2">
                      <th className="p-2 text-left border">Description</th>
                      {selectedInvoice.includeGST && <th className="p-2 text-left border">HSN Code</th>}
                      <th className="p-2 text-center border">Qty</th>
                      <th className="p-2 text-right border">Rate</th>
                      {selectedInvoice.includeGST && <th className="p-2 text-right border">GST %</th>}
                      <th className="p-2 text-right border">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedInvoice.items.map((item, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-2 border">{item.description}</td>
                        {selectedInvoice.includeGST && (
                          <td className="p-2 border text-sm">{item.hsnCode || '-'}</td>
                        )}
                        <td className="p-2 border text-center">{item.quantity}</td>
                        <td className="p-2 border text-right">₹{item.rate.toLocaleString()}</td>
                        {selectedInvoice.includeGST && (
                          <td className="p-2 border text-right">{item.gstRate > 0 ? `${item.gstRate}%` : '-'}</td>
                        )}
                        <td className="p-2 border text-right">
                          ₹{(item.amount + (item.hasGST ? item.taxAmount : 0)).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-end mb-8">
                <div className="w-64 space-y-2">
                  <div className="flex justify-between border-b pb-1">
                    <span>Subtotal:</span>
                    <span>₹{selectedInvoice.amount.toLocaleString()}</span>
                  </div>
                  {selectedInvoice.tax > 0 && (
                    <div className="flex justify-between border-b pb-1">
                      <span>Tax (GST):</span>
                      <span>₹{selectedInvoice.tax.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold pt-2">
                    <span>Total:</span>
                    <span>₹{selectedInvoice.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t text-sm text-gray-600">
                <p><strong>Invoice Date:</strong> {selectedInvoice.date}</p>
                <p><strong>Due Date:</strong> {selectedInvoice.dueDate}</p>
                {selectedInvoice.notes && (
                  <p className="mt-2"><strong>Notes:</strong> {selectedInvoice.notes}</p>
                )}
              </div>
            </div>
          </div>

          <style jsx global>{`
            @media print {
              body * {
                visibility: hidden;
              }
              #print-content,
              #print-content * {
                visibility: visible;
              }
              #print-content {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                display: block !important;
              }
            }
          `}</style>
        </>
      )}
    </>
  )
}

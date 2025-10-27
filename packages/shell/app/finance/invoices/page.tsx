'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { FileText, Plus, Download, Upload, DollarSign, TrendingUp, AlertCircle, CheckCircle, Clock, Send, Printer, Mail, IndianRupee, Edit, Check, Edit as EditIcon, Plus as PlusIcon, Download as DownloadIcon, Upload as UploadIcon, DollarSign as DollarIcon, Clock as ClockIcon, Mail as MailIcon, FileText as FileTextIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function FinanceInvoicesPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalInvoices: 2847,
    paidInvoices: 2456,
    pendingInvoices: 234,
    overdueInvoices: 89,
    draftInvoices: 68,
    totalRevenue: 125678900,
    pendingAmount: 8934500,
    avgInvoiceValue: 44156
  }

  const invoices = [
    {
      id: 'INV-2024-001234',
      customer: 'Rajesh Kumar',
      invoiceNumber: 'INV-001234',
      invoiceDate: '2024-10-11',
      dueDate: '2024-10-26',
      subtotal: 45000,
      gst: 8100,
      total: 53100,
      paid: 53100,
      balance: 0,
      status: 'paid',
      paymentMethod: 'UPI',
      eInvoiceIRN: 'IRN123456789ABCD',
      gstStatus: 'Filed'
    },
    {
      id: 'INV-2024-001235',
      customer: 'Priya Sharma',
      invoiceNumber: 'INV-001235',
      invoiceDate: '2024-10-10',
      dueDate: '2024-10-25',
      subtotal: 23000,
      gst: 4140,
      total: 27140,
      paid: 0,
      balance: 27140,
      status: 'pending',
      paymentMethod: '-',
      eInvoiceIRN: 'IRN123456789ABCE',
      gstStatus: 'Generated'
    },
    {
      id: 'INV-2024-001236',
      customer: 'Amit Patel',
      invoiceNumber: 'INV-001236',
      invoiceDate: '2024-09-15',
      dueDate: '2024-09-30',
      subtotal: 67000,
      gst: 12060,
      total: 79060,
      paid: 0,
      balance: 79060,
      status: 'overdue',
      paymentMethod: '-',
      eInvoiceIRN: 'IRN123456789ABCF',
      gstStatus: 'Filed'
    },
    {
      id: 'INV-2024-001237',
      customer: 'Sneha Reddy',
      invoiceNumber: 'DRAFT-001237',
      invoiceDate: '2024-10-11',
      dueDate: '2024-10-26',
      subtotal: 12000,
      gst: 2160,
      total: 14160,
      paid: 0,
      balance: 14160,
      status: 'draft',
      paymentMethod: '-',
      eInvoiceIRN: '-',
      gstStatus: 'Not Generated'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      paid: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      overdue: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      draft: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
  }

  const getGSTBadge = (status: string) => {
    const styles = {
      'Filed': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      'Generated': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'Not Generated': 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    return <Badge variant="outline" className={styles[status as keyof typeof styles]}>{status}</Badge>
  }

  const columns = [
    {
      key: 'invoiceNumber',
      header: 'Invoice #',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.customer}</div>
        </div>
      )
    },
    {
      key: 'invoiceDate',
      header: 'Invoice Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'dueDate',
      header: 'Due Date',
      sortable: true,
      render: (value: string, row: any) => {
        const isOverdue = row.status === 'overdue'
        return (
          <div className={`text-sm font-semibold ${isOverdue ? 'text-red-400' : 'text-gray-200'}`}>
            {value}
          </div>
        )
      }
    },
    {
      key: 'total',
      header: 'Amount',
      sortable: true,
      render: (value: number, row: any) => (
        <div>
          <div className="font-semibold text-white">₹{value.toLocaleString()}</div>
          <div className="text-xs text-gray-200">GST: ₹{row.gst.toLocaleString()}</div>
        </div>
      )
    },
    {
      key: 'balance',
      header: 'Balance',
      sortable: true,
      render: (value: number) => (
        <span className={`font-semibold ${value === 0 ? 'text-green-400' : 'text-red-400'}`}>
          ₹{value.toLocaleString()}
        </span>
      )
    },
    {
      key: 'gstStatus',
      header: 'GST/e-Invoice',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          {getGSTBadge(value)}
          {row.eInvoiceIRN !== '-' && (
            <div className="text-xs text-gray-200 mt-1 font-mono">{row.eInvoiceIRN.slice(0, 15)}...</div>
          )}
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <FileText className="w-8 h-8 mr-3 text-blue-400" />
                Invoices & GST
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                E-invoice generation, GST filing, and compliance management
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 shadow-md">
                <Send className="w-4 h-4 mr-2" />
                Generate GSTR-1
              </Button>
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                New Invoice
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Revenue</CardTitle>
              <DollarSign className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">₹{(stats.totalRevenue / 10000000).toFixed(2)}Cr</div>
              <p className="text-xs text-gray-200 mt-1">{stats.totalInvoices} invoices</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Paid</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.paidInvoices}</div>
              <p className="text-xs text-gray-200 mt-1">{((stats.paidInvoices / stats.totalInvoices) * 100).toFixed(1)}% collection</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending</CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">₹{(stats.pendingAmount / 100000).toFixed(1)}L</div>
              <p className="text-xs text-gray-200 mt-1">{stats.pendingInvoices} invoices</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Overdue</CardTitle>
              <AlertCircle className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.overdueInvoices}</div>
              <p className="text-xs text-gray-200 mt-1">Needs follow-up</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All ({stats.totalInvoices})</TabsTrigger>
            <TabsTrigger value="draft">Draft ({stats.draftInvoices})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pendingInvoices})</TabsTrigger>
            <TabsTrigger value="paid">Paid ({stats.paidInvoices})</TabsTrigger>
            <TabsTrigger value="overdue">Overdue ({stats.overdueInvoices})</TabsTrigger>
            <TabsTrigger value="gst">GST Reports</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'gst' ? (
              <DataGrid
                columns={columns}
                data={invoices}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                filterable={true}
                onView={(row) => console.log('View Invoice:', row)}
                onEdit={(row) => console.log('Edit Invoice:', row)}
              />
            ) : (
              <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">GST Reports & Compliance</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-0 shadow-md">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-semibold text-white">GSTR-1</h3>
                          <Badge className="bg-green-100 text-green-700">Filed</Badge>
                        </div>
                        <p className="text-2xl font-bold text-blue-400">₹45.6L</p>
                        <p className="text-sm text-gray-200 mt-1">Outward supplies</p>
                        <Button size="sm" variant="outline" className="w-full mt-4">
                          <Download className="h-4 w-4 mr-2" />
                          Download JSON
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-0 shadow-md">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-semibold text-white">GSTR-2</h3>
                          <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>
                        </div>
                        <p className="text-2xl font-bold text-green-400">₹23.4L</p>
                        <p className="text-sm text-gray-200 mt-1">Inward supplies</p>
                        <Button size="sm" variant="outline" className="w-full mt-4">
                          <Upload className="h-4 w-4 mr-2" />
                          File Return
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-0 shadow-md">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-semibold text-white">GSTR-3B</h3>
                          <Badge className="bg-blue-100 text-blue-700">Due Soon</Badge>
                        </div>
                        <p className="text-2xl font-bold text-purple-400">₹8.2L</p>
                        <p className="text-sm text-gray-200 mt-1">Tax liability</p>
                        <Button size="sm" variant="outline" className="w-full mt-4">
                          <Send className="h-4 w-4 mr-2" />
                          Submit Return
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

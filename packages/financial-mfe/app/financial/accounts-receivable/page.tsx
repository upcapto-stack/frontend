'use client'

import { useState } from 'react'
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
  User
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function AccountsReceivable() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    customer: '',
    invoiceDate: '',
    dueDate: '',
    items: []
  })

  const receivableStats = [
    {
      title: 'Total Receivable',
      amount: '₹3,500,000',
      change: '+5.2%',
      trend: 'up',
      icon: Receipt,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Overdue',
      amount: '₹750,000',
      change: '+12.3%',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Current',
      amount: '₹2,750,000',
      change: '+3.1%',
      trend: 'up',
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Collection Rate',
      amount: '85%',
      change: '+2.1%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      borderColor: 'border-emerald-200 dark:border-emerald-800'
    }
  ]

  const customers = [
    'Raj Kumar',
    'Priya Sharma',
    'Amit Singh',
    'Sarah Khan',
    'Mike Rodriguez',
    'Lisa Chen',
    'David Wilson',
    'Emma Brown'
  ]

  const invoiceRecords = [
    {
      id: 'INV-001',
      customer: 'Raj K.',
      date: '2024-01-15',
      dueDate: '2024-02-15',
      amount: '₹50,000',
      status: 'Pending'
    },
    {
      id: 'INV-002',
      customer: 'Priya S.',
      date: '2024-01-14',
      dueDate: '2024-02-14',
      amount: '₹25,000',
      status: 'Paid'
    },
    {
      id: 'INV-003',
      customer: 'Amit S.',
      date: '2024-01-13',
      dueDate: '2024-02-13',
      amount: '₹35,000',
      status: 'Overdue'
    },
    {
      id: 'INV-004',
      customer: 'Sarah K.',
      date: '2024-01-12',
      dueDate: '2024-02-12',
      amount: '₹15,000',
      status: 'Pending'
    },
    {
      id: 'INV-005',
      customer: 'Mike R.',
      date: '2024-01-11',
      dueDate: '2024-02-11',
      amount: '₹75,000',
      status: 'Paid'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Invoice created:', formData)
    setShowCreateForm(false)
    setFormData({
      customer: '',
      invoiceDate: '',
      dueDate: '',
      items: []
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Paid</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Receipt className="h-8 w-8 text-blue-600" />
                Accounts Receivable
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage customer invoices and track outstanding payments
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </div>
        </div>

        {/* Receivable Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Receivable Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {receivableStats.map((stat, index) => (
              <Card key={index} className={`${stat.bgColor} ${stat.borderColor} border-2 hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.amount}
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-600">
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                  'use client'

import { useState } from 'react'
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
  User
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function AccountsReceivable() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    customer: '',
    invoiceDate: '',
    dueDate: '',
    items: []
  })

  const receivableStats = [
    {
      title: 'Total Receivable',
      amount: '₹3,500,000',
      change: '+5.2%',
      trend: 'up',
      icon: Receipt,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Overdue',
      amount: '₹750,000',
      change: '+12.3%',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Current',
      amount: '₹2,750,000',
      change: '+3.1%',
      trend: 'up',
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Collection Rate',
      amount: '85%',
      change: '+2.1%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      borderColor: 'border-emerald-200 dark:border-emerald-800'
    }
  ]

  const customers = [
    'Raj Kumar',
    'Priya Sharma',
    'Amit Singh',
    'Sarah Khan',
    'Mike Rodriguez',
    'Lisa Chen',
    'David Wilson',
    'Emma Brown'
  ]

  const invoiceRecords = [
    {
      id: 'INV-001',
      customer: 'Raj K.',
      date: '2024-01-15',
      dueDate: '2024-02-15',
      amount: '₹50,000',
      status: 'Pending'
    },
    {
      id: 'INV-002',
      customer: 'Priya S.',
      date: '2024-01-14',
      dueDate: '2024-02-14',
      amount: '₹25,000',
      status: 'Paid'
    },
    {
      id: 'INV-003',
      customer: 'Amit S.',
      date: '2024-01-13',
      dueDate: '2024-02-13',
      amount: '₹35,000',
      status: 'Overdue'
    },
    {
      id: 'INV-004',
      customer: 'Sarah K.',
      date: '2024-01-12',
      dueDate: '2024-02-12',
      amount: '₹15,000',
      status: 'Pending'
    },
    {
      id: 'INV-005',
      customer: 'Mike R.',
      date: '2024-01-11',
      dueDate: '2024-02-11',
      amount: '₹75,000',
      status: 'Paid'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Invoice created:', formData)
    setShowCreateForm(false)
    setFormData({
      customer: '',
      invoiceDate: '',
      dueDate: '',
      items: []
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Paid</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  
  const handleEyeclassNameh3w3mr1ViewDetails = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View Details clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View Details functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Receipt className="h-8 w-8 text-blue-600" />
                Accounts Receivable
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage customer invoices and track outstanding payments
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </div>
        </div>

        {/* Receivable Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Receivable Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {receivableStats.map((stat, index) => (
              <Card key={index} className={`${stat.bgColor} ${stat.borderColor} border-2 hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.amount}
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-600">
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                  <Buttonvariant="ghost" size="sm" className="mt-3 text-xs" onClick={handleEyeclassNameh3w3mr1ViewDetails}>
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Invoice Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Create Invoice
                </CardTitle>
                <CardDescription>
                  Generate a new invoice for a customer
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Customer
                      </label>
                      <select
                        value={formData.customer}
                        onChange={(e) => setFormData({...formData, customer: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select customer</option>
                        {customers.map((customer) => (
                          <option key={customer} value={customer}>{customer}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Invoice Date
                      </label>
                      <input
                        type="date"
                        value={formData.invoiceDate}
                        onChange={(e) => setFormData({...formData, invoiceDate: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Due Date
                      </label>
                      <input
                        type="date"
                        value={formData.dueDate}
                        onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Items
                      </label>
                      <div className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        Add items to invoice
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Create Invoice
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Invoices Table */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Invoices</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-gray-500" />
                Invoice Records
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Invoice #</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Customer</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Due Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceRecords.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-blue-600 font-semibold">{invoice.id}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.customer}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.date}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.dueDate}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{invoice.amount}</td>
                        <td className="py-3 px-4">
                          {getStatusBadge(invoice.status)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Invoice Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Create Invoice
                </CardTitle>
                <CardDescription>
                  Generate a new invoice for a customer
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Customer
                      </label>
                      <select
                        value={formData.customer}
                        onChange={(e) => setFormData({...formData, customer: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select customer</option>
                        {customers.map((customer) => (
                          <option key={customer} value={customer}>{customer}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Invoice Date
                      </label>
                      <input
                        type="date"
                        value={formData.invoiceDate}
                        onChange={(e) => setFormData({...formData, invoiceDate: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Due Date
                      </label>
                      <input
                        type="date"
                        value={formData.dueDate}
                        onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Items
                      </label>
                      <div className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        Add items to invoice
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    'use client'

import { useState } from 'react'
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
  User
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function AccountsReceivable() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    customer: '',
    invoiceDate: '',
    dueDate: '',
    items: []
  })

  const receivableStats = [
    {
      title: 'Total Receivable',
      amount: '₹3,500,000',
      change: '+5.2%',
      trend: 'up',
      icon: Receipt,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Overdue',
      amount: '₹750,000',
      change: '+12.3%',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Current',
      amount: '₹2,750,000',
      change: '+3.1%',
      trend: 'up',
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Collection Rate',
      amount: '85%',
      change: '+2.1%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      borderColor: 'border-emerald-200 dark:border-emerald-800'
    }
  ]

  const customers = [
    'Raj Kumar',
    'Priya Sharma',
    'Amit Singh',
    'Sarah Khan',
    'Mike Rodriguez',
    'Lisa Chen',
    'David Wilson',
    'Emma Brown'
  ]

  const invoiceRecords = [
    {
      id: 'INV-001',
      customer: 'Raj K.',
      date: '2024-01-15',
      dueDate: '2024-02-15',
      amount: '₹50,000',
      status: 'Pending'
    },
    {
      id: 'INV-002',
      customer: 'Priya S.',
      date: '2024-01-14',
      dueDate: '2024-02-14',
      amount: '₹25,000',
      status: 'Paid'
    },
    {
      id: 'INV-003',
      customer: 'Amit S.',
      date: '2024-01-13',
      dueDate: '2024-02-13',
      amount: '₹35,000',
      status: 'Overdue'
    },
    {
      id: 'INV-004',
      customer: 'Sarah K.',
      date: '2024-01-12',
      dueDate: '2024-02-12',
      amount: '₹15,000',
      status: 'Pending'
    },
    {
      id: 'INV-005',
      customer: 'Mike R.',
      date: '2024-01-11',
      dueDate: '2024-02-11',
      amount: '₹75,000',
      status: 'Paid'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Invoice created:', formData)
    setShowCreateForm(false)
    setFormData({
      customer: '',
      invoiceDate: '',
      dueDate: '',
      items: []
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Paid</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  
  const handleCheckCircleclassNameh4w4mr2CreateInvoice = () => {
    console.log('<CheckCircle className="h-4 w-4 mr-2" />
                      Create Invoice clicked');
    // TODO: Implement <CheckCircle className="h-4 w-4 mr-2" />
                      Create Invoice functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Receipt className="h-8 w-8 text-blue-600" />
                Accounts Receivable
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage customer invoices and track outstanding payments
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </div>
        </div>

        {/* Receivable Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Receivable Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {receivableStats.map((stat, index) => (
              <Card key={index} className={`${stat.bgColor} ${stat.borderColor} border-2 hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.amount}
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-600">
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                  <Button variant="ghost" size="sm" className="mt-3 text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Invoice Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Create Invoice
                </CardTitle>
                <CardDescription>
                  Generate a new invoice for a customer
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Customer
                      </label>
                      <select
                        value={formData.customer}
                        onChange={(e) => setFormData({...formData, customer: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select customer</option>
                        {customers.map((customer) => (
                          <option key={customer} value={customer}>{customer}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Invoice Date
                      </label>
                      <input
                        type="date"
                        value={formData.invoiceDate}
                        onChange={(e) => setFormData({...formData, invoiceDate: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Due Date
                      </label>
                      <input
                        type="date"
                        value={formData.dueDate}
                        onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Items
                      </label>
                      <div className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        Add items to invoice
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Buttontype="submit" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleCheckCircleclassNameh4w4mr2CreateInvoice}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Create Invoice
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Invoices Table */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Invoices</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-gray-500" />
                Invoice Records
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Invoice #</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Customer</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Due Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceRecords.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-blue-600 font-semibold">{invoice.id}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.customer}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.date}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.dueDate}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{invoice.amount}</td>
                        <td className="py-3 px-4">
                          {getStatusBadge(invoice.status)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Invoices Table */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Invoices</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-gray-500" />
                Invoice Records
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Invoice #</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Customer</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Due Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceRecords.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-blue-600 font-semibold">{invoice.id}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.customer}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.date}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.dueDate}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{invoice.amount}</td>
                        <td className="py-3 px-4">
                          {getStatusBadge(invoice.status)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            'use client'

import { useState } from 'react'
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
  User
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function AccountsReceivable() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    customer: '',
    invoiceDate: '',
    dueDate: '',
    items: []
  })

  const receivableStats = [
    {
      title: 'Total Receivable',
      amount: '₹3,500,000',
      change: '+5.2%',
      trend: 'up',
      icon: Receipt,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Overdue',
      amount: '₹750,000',
      change: '+12.3%',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Current',
      amount: '₹2,750,000',
      change: '+3.1%',
      trend: 'up',
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Collection Rate',
      amount: '85%',
      change: '+2.1%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      borderColor: 'border-emerald-200 dark:border-emerald-800'
    }
  ]

  const customers = [
    'Raj Kumar',
    'Priya Sharma',
    'Amit Singh',
    'Sarah Khan',
    'Mike Rodriguez',
    'Lisa Chen',
    'David Wilson',
    'Emma Brown'
  ]

  const invoiceRecords = [
    {
      id: 'INV-001',
      customer: 'Raj K.',
      date: '2024-01-15',
      dueDate: '2024-02-15',
      amount: '₹50,000',
      status: 'Pending'
    },
    {
      id: 'INV-002',
      customer: 'Priya S.',
      date: '2024-01-14',
      dueDate: '2024-02-14',
      amount: '₹25,000',
      status: 'Paid'
    },
    {
      id: 'INV-003',
      customer: 'Amit S.',
      date: '2024-01-13',
      dueDate: '2024-02-13',
      amount: '₹35,000',
      status: 'Overdue'
    },
    {
      id: 'INV-004',
      customer: 'Sarah K.',
      date: '2024-01-12',
      dueDate: '2024-02-12',
      amount: '₹15,000',
      status: 'Pending'
    },
    {
      id: 'INV-005',
      customer: 'Mike R.',
      date: '2024-01-11',
      dueDate: '2024-02-11',
      amount: '₹75,000',
      status: 'Paid'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Invoice created:', formData)
    setShowCreateForm(false)
    setFormData({
      customer: '',
      invoiceDate: '',
      dueDate: '',
      items: []
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Paid</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  
  const handleEyeclassNameh4w4 = () => {
    console.log('<Eye className="h-4 w-4" /> clicked');
    // TODO: Implement <Eye className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Receipt className="h-8 w-8 text-blue-600" />
                Accounts Receivable
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage customer invoices and track outstanding payments
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </div>
        </div>

        {/* Receivable Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Receivable Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {receivableStats.map((stat, index) => (
              <Card key={index} className={`${stat.bgColor} ${stat.borderColor} border-2 hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.amount}
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-600">
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                  <Button variant="ghost" size="sm" className="mt-3 text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Invoice Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Create Invoice
                </CardTitle>
                <CardDescription>
                  Generate a new invoice for a customer
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Customer
                      </label>
                      <select
                        value={formData.customer}
                        onChange={(e) => setFormData({...formData, customer: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select customer</option>
                        {customers.map((customer) => (
                          <option key={customer} value={customer}>{customer}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Invoice Date
                      </label>
                      <input
                        type="date"
                        value={formData.invoiceDate}
                        onChange={(e) => setFormData({...formData, invoiceDate: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Due Date
                      </label>
                      <input
                        type="date"
                        value={formData.dueDate}
                        onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Items
                      </label>
                      <div className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        Add items to invoice
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Create Invoice
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Invoices Table */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Invoices</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-gray-500" />
                Invoice Records
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Invoice #</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Customer</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Due Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceRecords.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-blue-600 font-semibold">{invoice.id}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.customer}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.date}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.dueDate}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{invoice.amount}</td>
                        <td className="py-3 px-4">
                          {getStatusBadge(invoice.status)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Buttonvariant="ghost" size="sm" onClick={handleEyeclassNameh4w4}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

                            'use client'

import { useState } from 'react'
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
  User
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function AccountsReceivable() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    customer: '',
    invoiceDate: '',
    dueDate: '',
    items: []
  })

  const receivableStats = [
    {
      title: 'Total Receivable',
      amount: '₹3,500,000',
      change: '+5.2%',
      trend: 'up',
      icon: Receipt,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Overdue',
      amount: '₹750,000',
      change: '+12.3%',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Current',
      amount: '₹2,750,000',
      change: '+3.1%',
      trend: 'up',
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Collection Rate',
      amount: '85%',
      change: '+2.1%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      borderColor: 'border-emerald-200 dark:border-emerald-800'
    }
  ]

  const customers = [
    'Raj Kumar',
    'Priya Sharma',
    'Amit Singh',
    'Sarah Khan',
    'Mike Rodriguez',
    'Lisa Chen',
    'David Wilson',
    'Emma Brown'
  ]

  const invoiceRecords = [
    {
      id: 'INV-001',
      customer: 'Raj K.',
      date: '2024-01-15',
      dueDate: '2024-02-15',
      amount: '₹50,000',
      status: 'Pending'
    },
    {
      id: 'INV-002',
      customer: 'Priya S.',
      date: '2024-01-14',
      dueDate: '2024-02-14',
      amount: '₹25,000',
      status: 'Paid'
    },
    {
      id: 'INV-003',
      customer: 'Amit S.',
      date: '2024-01-13',
      dueDate: '2024-02-13',
      amount: '₹35,000',
      status: 'Overdue'
    },
    {
      id: 'INV-004',
      customer: 'Sarah K.',
      date: '2024-01-12',
      dueDate: '2024-02-12',
      amount: '₹15,000',
      status: 'Pending'
    },
    {
      id: 'INV-005',
      customer: 'Mike R.',
      date: '2024-01-11',
      dueDate: '2024-02-11',
      amount: '₹75,000',
      status: 'Paid'
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Invoice created:', formData)
    setShowCreateForm(false)
    setFormData({
      customer: '',
      invoiceDate: '',
      dueDate: '',
      items: []
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Paid</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  
  const handleEditclassNameh4w4 = () => {
    console.log('<Edit className="h-4 w-4" /> clicked');
    // TODO: Implement <Edit className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Receipt className="h-8 w-8 text-blue-600" />
                Accounts Receivable
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage customer invoices and track outstanding payments
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </div>
        </div>

        {/* Receivable Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Receivable Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {receivableStats.map((stat, index) => (
              <Card key={index} className={`${stat.bgColor} ${stat.borderColor} border-2 hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.amount}
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-600">
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                  <Button variant="ghost" size="sm" className="mt-3 text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Invoice Form */}
        {showCreateForm && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  Create Invoice
                </CardTitle>
                <CardDescription>
                  Generate a new invoice for a customer
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Customer
                      </label>
                      <select
                        value={formData.customer}
                        onChange={(e) => setFormData({...formData, customer: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Select customer</option>
                        {customers.map((customer) => (
                          <option key={customer} value={customer}>{customer}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Invoice Date
                      </label>
                      <input
                        type="date"
                        value={formData.invoiceDate}
                        onChange={(e) => setFormData({...formData, invoiceDate: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Due Date
                      </label>
                      <input
                        type="date"
                        value={formData.dueDate}
                        onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Items
                      </label>
                      <div className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        Add items to invoice
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Create Invoice
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Invoices Table */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Invoices</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-gray-500" />
                Invoice Records
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Invoice #</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Customer</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Due Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceRecords.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 text-blue-600 font-semibold">{invoice.id}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.customer}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.date}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{invoice.dueDate}</td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-semibold">{invoice.amount}</td>
                        <td className="py-3 px-4">
                          {getStatusBadge(invoice.status)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Buttonvariant="ghost" size="sm" onClick={handleEditclassNameh4w4}>
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

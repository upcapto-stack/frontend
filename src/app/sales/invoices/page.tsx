'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Receipt, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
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
  Print
} from 'lucide-react';

export default function SalesInvoices() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDate, setFilterDate] = useState('');

  const invoices = [
    {
      id: 1,
      invoiceNumber: 'INV-001',
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      customerPhone: '+1 (555) 123-4567',
      invoiceDate: '2024-01-15',
      dueDate: '2024-02-15',
      status: 'paid',
      totalAmount: 150000,
      tax: 27000,
      discount: 5000,
      finalAmount: 172000,
      items: 3,
      paymentMethod: 'Bank Transfer',
      notes: 'Thank you for your business'
    },
    {
      id: 2,
      invoiceNumber: 'INV-002',
      customerName: 'Emily Davis',
      customerEmail: 'emily.davis@email.com',
      customerPhone: '+1 (555) 234-5678',
      invoiceDate: '2024-01-14',
      dueDate: '2024-02-14',
      status: 'overdue',
      totalAmount: 75000,
      tax: 13500,
      discount: 0,
      finalAmount: 88500,
      items: 2,
      paymentMethod: 'Credit Card',
      notes: 'Payment reminder sent'
    },
    {
      id: 3,
      invoiceNumber: 'INV-003',
      customerName: 'Mike Chen',
      customerEmail: 'mike.chen@email.com',
      customerPhone: '+1 (555) 345-6789',
      invoiceDate: '2024-01-13',
      dueDate: '2024-02-13',
      status: 'pending',
      totalAmount: 45000,
      tax: 8100,
      discount: 2000,
      finalAmount: 51100,
      items: 1,
      paymentMethod: 'Cash',
      notes: 'Payment due soon'
    },
    {
      id: 4,
      invoiceNumber: 'INV-004',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.johnson@email.com',
      customerPhone: '+1 (555) 456-7890',
      invoiceDate: '2024-01-12',
      dueDate: '2024-02-12',
      status: 'draft',
      totalAmount: 25000,
      tax: 4500,
      discount: 0,
      finalAmount: 29500,
      items: 1,
      paymentMethod: 'Bank Transfer',
      notes: 'Draft invoice'
    },
    {
      id: 5,
      invoiceNumber: 'INV-005',
      customerName: 'David Wilson',
      customerEmail: 'david.wilson@email.com',
      customerPhone: '+1 (555) 567-8901',
      invoiceDate: '2024-01-11',
      dueDate: '2024-02-11',
      status: 'cancelled',
      totalAmount: 120000,
      tax: 21600,
      discount: 10000,
      finalAmount: 131600,
      items: 4,
      paymentMethod: 'Credit Card',
      notes: 'Invoice cancelled by customer'
    }
  ];

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || invoice.status === filterStatus;
    const matchesDate = !filterDate || invoice.invoiceDate === filterDate;
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'draft':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Draft</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'paid':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Paid</Badge>;
      case 'overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>;
      case 'cancelled':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft':
        return <Receipt className="h-5 w-5 text-gray-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'paid':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'overdue':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'cancelled':
        return <AlertTriangle className="h-5 w-5 text-orange-500" />;
      default:
        return <Receipt className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Invoices', value: '1,245', color: 'text-blue-600' },
    { title: 'Pending Invoices', value: '45', color: 'text-yellow-600' },
    { title: 'Overdue Invoices', value: '12', color: 'text-red-600' },
    { title: 'Total Revenue', value: '₹2,45,00,000', color: 'text-green-600' }
  ];

  const statuses = ['all', 'draft', 'pending', 'paid', 'overdue', 'cancelled'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Sales Invoices</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage customer invoices and payments
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Invoice
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <Receipt className="h-8 w-8 text-gray-400" />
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
                  placeholder="Search invoices..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
              <Input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-40"
              />
            </div>
          </div>
        </Card>

        {/* Invoices */}
        <div className="space-y-4">
          {filteredInvoices.map((invoice) => (
            <Card key={invoice.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getStatusIcon(invoice.status)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{invoice.invoiceNumber}</h3>
                      {getStatusBadge(invoice.status)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      Customer: {invoice.customerName} • {invoice.customerEmail}
                    </p>
                    <p className="text-sm text-gray-500">
                      Invoice Date: {invoice.invoiceDate} • Due Date: {invoice.dueDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Total Amount</p>
                    <p className="text-lg font-bold">₹{invoice.totalAmount.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Final Amount</p>
                    <p className="text-lg font-bold">₹{invoice.finalAmount.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Items</p>
                    <p className="text-lg font-bold">{invoice.items}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Payment Method</p>
                    <p className="text-sm font-medium">{invoice.paymentMethod}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Print className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Tax Amount</p>
                    <p className="text-sm">₹{invoice.tax.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Discount</p>
                    <p className="text-sm">₹{invoice.discount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Phone</p>
                    <p className="text-sm">{invoice.customerPhone}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4 mr-1" />
                      Email
                    </Button>
                    <Button variant="outline" size="sm">
                      <Send className="h-4 w-4 mr-1" />
                      Send
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Invoice Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Invoice Status Distribution</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Paid</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">856 invoices</p>
                  <p className="text-xs text-gray-500">68.7%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">Pending</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">245 invoices</p>
                  <p className="text-xs text-gray-500">19.7%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Overdue</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">89 invoices</p>
                  <p className="text-xs text-gray-500">7.1%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                  <span className="text-sm">Draft</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">45 invoices</p>
                  <p className="text-xs text-gray-500">3.6%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm">Cancelled</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">10 invoices</p>
                  <p className="text-xs text-gray-500">0.8%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Invoices</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">INV-001 - John Smith</p>
                  <p className="text-xs text-gray-500">₹1,72,000 • 3 items • Paid</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">INV-002 - Emily Davis</p>
                  <p className="text-xs text-gray-500">₹88,500 • 2 items • Overdue</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">INV-003 - Mike Chen</p>
                  <p className="text-xs text-gray-500">₹51,100 • 1 item • Pending</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Receipt className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">INV-004 - Sarah Johnson</p>
                  <p className="text-xs text-gray-500">₹29,500 • 1 item • Draft</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">INV-005 - David Wilson</p>
                  <p className="text-xs text-gray-500">₹1,31,600 • 4 items • Cancelled</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Edit,
  Trash2,
  Download,
  Filter,
  Search,
  Calendar,
  CreditCard,
  Receipt,
  Settings,
  Plus,
  Minus,
  Save
} from 'lucide-react';

export default function TenantBilling() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showConfigForm, setShowConfigForm] = useState(false);

  const billingStats = [
    {
      title: 'Total Revenue',
      value: '₹50,000,000',
      change: '+12%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      action: 'View Details'
    },
    {
      title: 'Monthly Revenue',
      value: '₹5,000,000',
      change: '+8%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600',
      action: 'View Details'
    },
    {
      title: 'Pending Payments',
      value: '₹500,000',
      change: '+50,000',
      trend: 'up',
      icon: Clock,
      color: 'text-yellow-600',
      action: 'View Pending'
    },
    {
      title: 'Overdue Payments',
      value: '₹100,000',
      change: '-20,000',
      trend: 'down',
      icon: AlertTriangle,
      color: 'text-red-600',
      action: 'View Overdue'
    }
  ];

  const billingRecords = [
    {
      company: 'ABC Corp',
      plan: 'Pro',
      amount: '₹50,000',
      dueDate: '2024-02-15',
      status: 'Paid',
      invoice: 'INV-001',
      paymentMethod: 'Credit Card'
    },
    {
      company: 'XYZ Ltd',
      plan: 'Enterprise',
      amount: '₹100,000',
      dueDate: '2024-02-15',
      status: 'Paid',
      invoice: 'INV-002',
      paymentMethod: 'Bank Transfer'
    },
    {
      company: 'DEF Inc',
      plan: 'Basic',
      amount: '₹25,000',
      dueDate: '2024-02-15',
      status: 'Overdue',
      invoice: 'INV-003',
      paymentMethod: 'Credit Card'
    },
    {
      company: 'GHI Co',
      plan: 'Pro',
      amount: '₹50,000',
      dueDate: '2024-02-15',
      status: 'Pending',
      invoice: 'INV-004',
      paymentMethod: 'Bank Transfer'
    },
    {
      company: 'JKL Corp',
      plan: 'Enterprise',
      amount: '₹100,000',
      dueDate: '2024-02-15',
      status: 'Paid',
      invoice: 'INV-005',
      paymentMethod: 'Credit Card'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge className="bg-green-100 text-green-800">Paid</Badge>;
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'Overdue':
        return <Badge className="bg-red-100 text-red-800">Overdue</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
    }
  };

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case 'Enterprise':
        return <Badge className="bg-purple-100 text-purple-800">Enterprise</Badge>;
      case 'Pro':
        return <Badge className="bg-blue-100 text-blue-800">Pro</Badge>;
      case 'Basic':
        return <Badge className="bg-gray-100 text-gray-800">Basic</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{plan}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              💰 TENANT BILLING
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage billing and payments for all tenants
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Input
              placeholder="Search billing..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
            <Button onClick={() => setShowConfigForm(!showConfigForm)}>
              <Settings className="mr-2 h-4 w-4" />
              Configure
            </Button>
          </div>
        </div>

        {/* Billing Statistics */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">BILLING STATISTICS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {billingStats.map((stat, index) => (
              <Card key={index} className="p-4 border-2 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <div className="flex items-center mt-1">
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-600">{stat.change}</span>
                    </div>
                  </div>
                  <stat.icon className={`h-10 w-10 ${stat.color}`} />
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  {stat.action}
                </Button>
              </Card>
            ))}
          </div>
        </Card>

        {/* Billing Configuration */}
        {showConfigForm && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6 text-center">BILLING CONFIGURATION</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Billing Cycle</label>
                <Input placeholder="Select billing cycle" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Payment Terms</label>
                <Input placeholder="Select payment terms" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Auto-billing Settings</label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Enable auto-billing</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Send payment reminders</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Suspend on overdue</span>
                  </label>
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Tax Configuration</label>
                <Input placeholder="Enter tax configuration" />
              </div>
              <div className="md:col-span-2 flex justify-center">
                <Button className="w-48">
                  <Save className="mr-2 h-4 w-4" />
                  SAVE BILLING CONFIG
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Billing Records */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">BILLING RECORDS</h2>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4">Company</th>
                  <th className="text-left p-4">Plan</th>
                  <th className="text-left p-4">Amount</th>
                  <th className="text-left p-4">Due Date</th>
                  <th className="text-left p-4">Status</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {billingRecords.map((record, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="p-4 font-medium">{record.company}</td>
                    <td className="p-4">{getPlanBadge(record.plan)}</td>
                    <td className="p-4 font-mono">{record.amount}</td>
                    <td className="p-4 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      {record.dueDate}
                    </td>
                    <td className="p-4">{getStatusBadge(record.status)}</td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Payment Methods Overview */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">PAYMENT METHODS OVERVIEW</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Credit Card</h3>
              <p className="text-sm text-gray-500">60% of payments</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Receipt className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Bank Transfer</h3>
              <p className="text-sm text-gray-500">35% of payments</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Other</h3>
              <p className="text-sm text-gray-500">5% of payments</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

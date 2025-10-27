'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  RefreshCw,
  Users,
  Package,
  FileText,
  DollarSign,
  Headphones,
  Wrench,
  CreditCard,
  Plus,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

export default function SharedOperations() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeOperationType, setActiveOperationType] = useState('all');

  const operationStats = [
    {
      title: 'Total Operations',
      value: '1,250',
      change: '+50',
      trend: 'up',
      icon: RefreshCw,
      color: 'text-blue-600',
      action: 'View All'
    },
    {
      title: 'Active Operations',
      value: '150',
      change: '+10',
      trend: 'up',
      icon: Clock,
      color: 'text-yellow-600',
      action: 'View Active'
    },
    {
      title: 'Pending Operations',
      value: '100',
      change: '-5',
      trend: 'down',
      icon: AlertTriangle,
      color: 'text-orange-600',
      action: 'View Pending'
    },
    {
      title: 'Completed',
      value: '1,000',
      change: '+45',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      action: 'View Completed'
    }
  ];

  const operationTypes = [
    {
      id: 'inventory_transfer',
      title: 'Inventory Transfer',
      icon: Package,
      color: 'bg-blue-500',
      description: 'Transfer inventory between stores'
    },
    {
      id: 'employee_transfer',
      title: 'Employee Transfer',
      icon: Users,
      color: 'bg-green-500',
      description: 'Transfer employees between stores'
    },
    {
      id: 'asset_transfer',
      title: 'Asset Transfer',
      icon: Wrench,
      color: 'bg-purple-500',
      description: 'Transfer assets between stores'
    },
    {
      id: 'document_sharing',
      title: 'Document Sharing',
      icon: FileText,
      color: 'bg-orange-500',
      description: 'Share documents across stores'
    },
    {
      id: 'sales_support',
      title: 'Sales Support',
      icon: DollarSign,
      color: 'bg-cyan-500',
      description: 'Provide sales support across stores'
    },
    {
      id: 'customer_support',
      title: 'Customer Support',
      icon: Headphones,
      color: 'bg-pink-500',
      description: 'Provide customer support across stores'
    },
    {
      id: 'technical_support',
      title: 'Technical Support',
      icon: Wrench,
      color: 'bg-indigo-500',
      description: 'Provide technical support across stores'
    },
    {
      id: 'financial_support',
      title: 'Financial Support',
      icon: CreditCard,
      color: 'bg-emerald-500',
      description: 'Provide financial support across stores'
    }
  ];

  const recentOperations = [
    {
      id: 1,
      type: 'inventory_transfer',
      message: 'Inventory transferred: Store 1 → Store 2 (50 items)',
      timestamp: 'Today, 10:30 AM',
      icon: Package,
      color: 'text-blue-500',
      status: 'Completed'
    },
    {
      id: 2,
      type: 'employee_transfer',
      message: 'Employee transferred: John D. (Store 1 → Store 3)',
      timestamp: 'Today, 09:15 AM',
      icon: Users,
      color: 'text-green-500',
      status: 'Completed'
    },
    {
      id: 3,
      type: 'asset_transfer',
      message: 'Asset transferred: Computer (Store 2 → Store 4)',
      timestamp: 'Today, 08:45 AM',
      icon: Wrench,
      color: 'text-purple-500',
      status: 'In Progress'
    },
    {
      id: 4,
      type: 'document_sharing',
      message: 'Document shared: Sales report (All stores)',
      timestamp: 'Yesterday, 16:20 PM',
      icon: FileText,
      color: 'text-orange-500',
      status: 'Completed'
    },
    {
      id: 5,
      type: 'customer_support',
      message: 'Customer support: Technical issue resolved',
      timestamp: 'Yesterday, 14:30 PM',
      icon: Headphones,
      color: 'text-pink-500',
      status: 'Completed'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'In Progress':
        return <Badge className="bg-yellow-100 text-yellow-800">In Progress</Badge>;
      case 'Pending':
        return <Badge className="bg-orange-100 text-orange-800">Pending</Badge>;
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              🔄 SHARED OPERATIONS
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage shared operations across all stores
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Input
              placeholder="Search operations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Operation
            </Button>
          </div>
        </div>

        {/* Shared Operations Dashboard */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">SHARED OPERATIONS DASHBOARD</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operationStats.map((stat, index) => (
              <Card key={index} className="p-4 border-2 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <div className="flex items-center mt-1">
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

        {/* Shared Operations Types */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">SHARED OPERATIONS TYPES</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operationTypes.map((type) => (
              <Card 
                key={type.id} 
                className={`p-4 border-2 hover:shadow-lg transition-all cursor-pointer ${
                  activeOperationType === type.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setActiveOperationType(type.id)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {type.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{type.description}</p>
                  </div>
                  <type.icon className={`h-8 w-8 ${type.color} text-white rounded-lg p-1`} />
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  View
                </Button>
              </Card>
            ))}
          </div>
        </Card>

        {/* Recent Shared Operations */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">RECENT SHARED OPERATIONS</h2>
            <Button variant="outline" size="sm">VIEW ALL OPERATIONS</Button>
          </div>
          <div className="space-y-4">
            {recentOperations.map((operation) => (
              <div key={operation.id} className="flex items-start space-x-4 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <operation.icon className={`h-6 w-6 ${operation.color} flex-shrink-0 mt-1`} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{operation.message}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {operation.timestamp}
                    </p>
                    {getStatusBadge(operation.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Operation Flow Diagram */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">OPERATION FLOW</h2>
          <div className="flex items-center justify-center space-x-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                <Package className="h-8 w-8 text-white" />
              </div>
              <p className="text-sm font-medium">Initiate</p>
            </div>
            <ArrowRight className="h-6 w-6 text-gray-400" />
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-2">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <p className="text-sm font-medium">Process</p>
            </div>
            <ArrowRight className="h-6 w-6 text-gray-400" />
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <p className="text-sm font-medium">Complete</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

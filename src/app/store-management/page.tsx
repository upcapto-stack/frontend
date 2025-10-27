'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Store,
  Users,
  MapPin,
  Phone,
  Mail,
  Clock,
  Plus,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Upload,
  Settings,
  Building,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';

export default function StoreManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const storeStats = [
    {
      title: 'Total Stores',
      value: '25',
      change: '+2',
      trend: 'up',
      icon: Store,
      color: 'text-blue-600',
      action: 'View All'
    },
    {
      title: 'Active Stores',
      value: '23',
      change: '+1',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      action: 'View Active'
    },
    {
      title: 'Under Maintenance',
      value: '2',
      change: '-1',
      trend: 'down',
      icon: AlertTriangle,
      color: 'text-yellow-600',
      action: 'View Maintenance'
    },
    {
      title: 'Total Employees',
      value: '500',
      change: '+25',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600',
      action: 'View Employees'
    }
  ];

  const stores = [
    {
      id: 'ST-001',
      name: 'Store 1',
      location: 'Mumbai',
      manager: 'John D.',
      employees: 25,
      status: 'Active',
      address: '123 Main Street, Mumbai, Maharashtra 400001',
      phone: '+91 98765 43210',
      email: 'store1@abccorp.com'
    },
    {
      id: 'ST-002',
      name: 'Store 2',
      location: 'Delhi',
      manager: 'Jane S.',
      employees: 30,
      status: 'Active',
      address: '456 Central Avenue, Delhi, Delhi 110001',
      phone: '+91 98765 43211',
      email: 'store2@abccorp.com'
    },
    {
      id: 'ST-003',
      name: 'Store 3',
      location: 'Bangalore',
      manager: 'Bob W.',
      employees: 20,
      status: 'Maintenance',
      address: '789 Tech Park, Bangalore, Karnataka 560001',
      phone: '+91 98765 43212',
      email: 'store3@abccorp.com'
    },
    {
      id: 'ST-004',
      name: 'Store 4',
      location: 'Chennai',
      manager: 'Alice M.',
      employees: 35,
      status: 'Active',
      address: '321 Business District, Chennai, Tamil Nadu 600001',
      phone: '+91 98765 43213',
      email: 'store4@abccorp.com'
    },
    {
      id: 'ST-005',
      name: 'Store 5',
      location: 'Kolkata',
      manager: 'Mike R.',
      employees: 28,
      status: 'Active',
      address: '654 Heritage Street, Kolkata, West Bengal 700001',
      phone: '+91 98765 43214',
      email: 'store5@abccorp.com'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'Maintenance':
        return <Badge className="bg-yellow-100 text-yellow-800">Maintenance</Badge>;
      case 'Inactive':
        return <Badge className="bg-red-100 text-red-800">Inactive</Badge>;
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
              🏪 STORE MANAGEMENT
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage all company stores and locations
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Input
              placeholder="Search stores..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
            <Button onClick={() => setShowAddForm(!showAddForm)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Store
            </Button>
          </div>
        </div>

        {/* Store Statistics */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">STORE STATISTICS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {storeStats.map((stat, index) => (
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

        {/* Add New Store Form */}
        {showAddForm && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6 text-center">ADD NEW STORE</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Store Name</label>
                <Input placeholder="Enter store name" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Store Address</label>
                <Input placeholder="Enter store address" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Store Manager</label>
                <Input placeholder="Select store manager" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Store Type</label>
                <Input placeholder="Select store type" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Operating Hours</label>
                <Input placeholder="Enter operating hours" />
              </div>
              <div className="md:col-span-2 flex justify-center">
                <Button className="w-48">
                  ADD STORE
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Stores Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">STORES TABLE</h2>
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
                  <th className="text-left p-4">Store ID</th>
                  <th className="text-left p-4">Name</th>
                  <th className="text-left p-4">Location</th>
                  <th className="text-left p-4">Manager</th>
                  <th className="text-left p-4">Employees</th>
                  <th className="text-left p-4">Status</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {stores.map((store) => (
                  <tr key={store.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="p-4 font-mono text-sm">{store.id}</td>
                    <td className="p-4 font-medium">{store.name}</td>
                    <td className="p-4 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      {store.location}
                    </td>
                    <td className="p-4">{store.manager}</td>
                    <td className="p-4">{store.employees}</td>
                    <td className="p-4">{getStatusBadge(store.status)}</td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

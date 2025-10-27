'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Users,
  Plus,
  Edit,
  Trash2,
  Eye,
  TrendingUp,
  Clock
} from 'lucide-react';

export default function StoreManagementPage() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'store_id', label: 'Store ID', sortable: true },
    { key: 'name', label: 'Store Name', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    { key: 'city', label: 'City', sortable: true },
    { key: 'phone', label: 'Phone', sortable: true },
    { key: 'manager', label: 'Manager', sortable: true },
    { key: 'staff_count', label: 'Staff Count', sortable: true },
    { key: 'status', label: 'Status', sortable: true }
  ];

  const filters = [
    { key: 'city', label: 'City', options: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'] },
    { key: 'status', label: 'Status', options: ['Active', 'Inactive', 'Maintenance'] },
    { key: 'manager', label: 'Manager', type: 'select', options: [] }
  ];

  const handleViewStore = (store) => {
  };

  const handleEditStore = (store) => {
  };

  const handleDeleteStore = (store) => {
    if (confirm('Are you sure you want to delete this store?')) {
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      Active: 'bg-green-100 text-green-800',
      Inactive: 'bg-gray-100 text-gray-800',
      Maintenance: 'bg-yellow-100 text-yellow-800'
    };
    return <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Store Management</h1>
            <p className="text-muted-foreground">Manage store locations and operations</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Store
          </Button>
        </div>

        {/* Store Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Building2 className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Stores</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Staff</p>
                  <p className="text-2xl font-bold">245</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Stores</p>
                  <p className="text-2xl font-bold">10</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Avg. Staff per Store</p>
                  <p className="text-2xl font-bold">20</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Store Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={stores}
              filters={filters}
              onRowClick={handleViewStore}
              onEdit={handleEditStore}
              onDelete={handleDeleteStore}
              exportable={true}
              searchable={true}
              selectable={true}
            />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}

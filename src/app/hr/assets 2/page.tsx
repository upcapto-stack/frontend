'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  Users, 
  Building2,
  AlertTriangle,
  Plus,
  Edit,
  Trash2,
  Eye,
  TrendingUp,
  CheckCircle,
  Clock
} from 'lucide-react';

export default function AssetsPage() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'asset_id', label: 'Asset ID', sortable: true },
    { key: 'name', label: 'Asset Name', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'assigned_to', label: 'Assigned To', sortable: true },
    { key: 'store', label: 'Store', sortable: true },
    { key: 'purchase_date', label: 'Purchase Date', sortable: true },
    { key: 'value', label: 'Value', sortable: true },
    { key: 'status', label: 'Status', sortable: true }
  ];

  const filters = [
    { key: 'category', label: 'Category', options: ['Computer', 'Furniture', 'Equipment', 'Vehicle', 'Other'] },
    { key: 'status', label: 'Status', options: ['Active', 'Inactive', 'Maintenance', 'Retired'] },
    { key: 'store', label: 'Store', type: 'select', options: [] },
    { key: 'assigned_to', label: 'Assigned To', type: 'select', options: [] }
  ];

  const handleViewAsset = (asset) => {
  };

  const handleEditAsset = (asset) => {
  };

  const handleDeleteAsset = (asset) => {
    if (confirm('Are you sure you want to delete this asset?')) {
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      Active: 'bg-green-100 text-green-800',
      Inactive: 'bg-gray-100 text-gray-800',
      Maintenance: 'bg-yellow-100 text-yellow-800',
      Retired: 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Asset Management</h1>
            <p className="text-muted-foreground">Track and manage company assets and equipment</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Asset
          </Button>
        </div>

        {/* Asset Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Assets</p>
                  <p className="text-2xl font-bold">1,234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Assets</p>
                  <p className="text-2xl font-bold">1,156</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertTriangle className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Under Maintenance</p>
                  <p className="text-2xl font-bold">45</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">₹2.5M</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Asset Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={assets}
              filters={filters}
              onRowClick={handleViewAsset}
              onEdit={handleEditAsset}
              onDelete={handleDeleteAsset}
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

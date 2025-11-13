'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRightLeft, 
  Users, 
  Building2,
  Calendar,
  Plus,
  Edit,
  Trash2,
  Eye,
  TrendingUp,
  CheckCircle
} from 'lucide-react';

export default function TransfersPage() {
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'transfer_id', label: 'Transfer ID', sortable: true },
    { key: 'employee_name', label: 'Employee', sortable: true },
    { key: 'from_store', label: 'From Store', sortable: true },
    { key: 'to_store', label: 'To Store', sortable: true },
    { key: 'transfer_date', label: 'Transfer Date', sortable: true },
    { key: 'reason', label: 'Reason', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'approved_by', label: 'Approved By', sortable: true }
  ];

  const filters = [
    { key: 'status', label: 'Status', options: ['Pending', 'Approved', 'Rejected', 'Completed'] },
    { key: 'from_store', label: 'From Store', type: 'select', options: [] },
    { key: 'to_store', label: 'To Store', type: 'select', options: [] },
    { key: 'dateRange', label: 'Date Range', type: 'daterange' }
  ];

  const handleViewTransfer = (transfer) => {
  };

  const handleEditTransfer = (transfer) => {
  };

  const handleDeleteTransfer = (transfer) => {
    if (confirm('Are you sure you want to delete this transfer?')) {
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      Pending: 'bg-yellow-100 text-yellow-800',
      Approved: 'bg-green-100 text-green-800',
      Rejected: 'bg-red-100 text-red-800',
      Completed: 'bg-blue-100 text-blue-800'
    };
    return <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Transfers & Promotions</h1>
            <p className="text-muted-foreground">Manage employee transfers and promotions</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Transfer
          </Button>
        </div>

        {/* Transfer Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ArrowRightLeft className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Transfers</p>
                  <p className="text-2xl font-bold">45</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold">38</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold">5</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Transfer Records</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={transfers}
              filters={filters}
              onRowClick={handleViewTransfer}
              onEdit={handleEditTransfer}
              onDelete={handleDeleteTransfer}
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

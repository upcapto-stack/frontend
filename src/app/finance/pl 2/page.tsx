'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  BarChart3,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Calendar
} from 'lucide-react';

export default function PLManagementPage() {
  const [plStatements, setPLStatements] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'period', label: 'Period', sortable: true },
    { key: 'revenue', label: 'Revenue', sortable: true },
    { key: 'expenses', label: 'Expenses', sortable: true },
    { key: 'gross_profit', label: 'Gross Profit', sortable: true },
    { key: 'net_profit', label: 'Net Profit', sortable: true },
    { key: 'margin', label: 'Margin %', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'created_date', label: 'Created Date', sortable: true }
  ];

  const filters = [
    { key: 'period', label: 'Period', options: ['Monthly', 'Quarterly', 'Yearly'] },
    { key: 'status', label: 'Status', options: ['Draft', 'Final', 'Approved'] },
    { key: 'dateRange', label: 'Date Range', type: 'daterange' }
  ];

  const handleViewPL = (pl) => {
  };

  const handleEditPL = (pl) => {
  };

  const handleDeletePL = (pl) => {
    if (confirm('Are you sure you want to delete this P&L statement?')) {
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      Draft: 'bg-yellow-100 text-yellow-800',
      Final: 'bg-blue-100 text-blue-800',
      Approved: 'bg-green-100 text-green-800'
    };
    return <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">P&L Management</h1>
            <p className="text-muted-foreground">Profit & Loss statements and financial reporting</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Generate P&L
            </Button>
          </div>
        </div>

        {/* P&L Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold">₹2.5M</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingDown className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
                  <p className="text-2xl font-bold">₹450K</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Net Profit</p>
                  <p className="text-2xl font-bold">₹2.05M</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Profit Margin</p>
                  <p className="text-2xl font-bold">82%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>P&L Statements</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={plStatements}
              filters={filters}
              onRowClick={handleViewPL}
              onEdit={handleEditPL}
              onDelete={handleDeletePL}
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

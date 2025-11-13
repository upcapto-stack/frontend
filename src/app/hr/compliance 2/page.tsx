'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  CheckCircle, 
  AlertTriangle,
  Clock,
  Plus,
  Edit,
  Trash2,
  Eye,
  TrendingUp,
  FileText
} from 'lucide-react';

export default function CompliancePage() {
  const [compliance, setCompliance] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'compliance_id', label: 'Compliance ID', sortable: true },
    { key: 'title', label: 'Title', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'due_date', label: 'Due Date', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'assigned_to', label: 'Assigned To', sortable: true },
    { key: 'priority', label: 'Priority', sortable: true },
    { key: 'completion_date', label: 'Completion Date', sortable: true }
  ];

  const filters = [
    { key: 'category', label: 'Category', options: ['Labor Law', 'Safety', 'Tax', 'Insurance', 'Other'] },
    { key: 'status', label: 'Status', options: ['Pending', 'In Progress', 'Completed', 'Overdue'] },
    { key: 'priority', label: 'Priority', options: ['High', 'Medium', 'Low'] },
    { key: 'assigned_to', label: 'Assigned To', type: 'select', options: [] }
  ];

  const handleViewCompliance = (item) => {
  };

  const handleEditCompliance = (item) => {
  };

  const handleDeleteCompliance = (item) => {
    if (confirm('Are you sure you want to delete this compliance item?')) {
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      Pending: 'bg-yellow-100 text-yellow-800',
      'In Progress': 'bg-blue-100 text-blue-800',
      Completed: 'bg-green-100 text-green-800',
      Overdue: 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      High: 'bg-red-100 text-red-800',
      Medium: 'bg-yellow-100 text-yellow-800',
      Low: 'bg-green-100 text-green-800'
    };
    return <Badge className={colors[priority] || 'bg-gray-100 text-gray-800'}>{priority}</Badge>;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Compliance Management</h1>
            <p className="text-muted-foreground">Ensure compliance with labor laws and regulations</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Compliance
          </Button>
        </div>

        {/* Compliance Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Items</p>
                  <p className="text-2xl font-bold">156</p>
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
                  <p className="text-2xl font-bold">134</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold">18</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertTriangle className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Overdue</p>
                  <p className="text-2xl font-bold">4</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Compliance Items</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={compliance}
              filters={filters}
              onRowClick={handleViewCompliance}
              onEdit={handleEditCompliance}
              onDelete={handleDeleteCompliance}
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

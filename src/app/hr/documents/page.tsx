'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Users, 
  Download,
  Upload,
  Plus,
  Edit,
  Trash2,
  Eye,
  TrendingUp,
  CheckCircle,
  Clock
} from 'lucide-react';

export default function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'document_id', label: 'Document ID', sortable: true },
    { key: 'name', label: 'Document Name', sortable: true },
    { key: 'type', label: 'Type', sortable: true },
    { key: 'employee', label: 'Employee', sortable: true },
    { key: 'upload_date', label: 'Upload Date', sortable: true },
    { key: 'size', label: 'Size', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'expiry_date', label: 'Expiry Date', sortable: true }
  ];

  const filters = [
    { key: 'type', label: 'Type', options: ['Contract', 'ID Proof', 'Address Proof', 'Medical Certificate', 'Other'] },
    { key: 'status', label: 'Status', options: ['Active', 'Expired', 'Pending Review'] },
    { key: 'employee', label: 'Employee', type: 'select', options: [] },
    { key: 'dateRange', label: 'Upload Date', type: 'daterange' }
  ];

  const handleViewDocument = (document) => {
  };

  const handleEditDocument = (document) => {
  };

  const handleDeleteDocument = (document) => {
    if (confirm('Are you sure you want to delete this document?')) {
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      Active: 'bg-green-100 text-green-800',
      Expired: 'bg-red-100 text-red-800',
      'Pending Review': 'bg-yellow-100 text-yellow-800'
    };
    return <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Document Management</h1>
            <p className="text-muted-foreground">Store and manage employee documents and files</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Upload
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Document
            </Button>
          </div>
        </div>

        {/* Document Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Documents</p>
                  <p className="text-2xl font-bold">5,678</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active</p>
                  <p className="text-2xl font-bold">5,234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Expiring Soon</p>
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
                  <p className="text-sm font-medium text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold">234</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Document Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={documents}
              filters={filters}
              onRowClick={handleViewDocument}
              onEdit={handleEditDocument}
              onDelete={handleDeleteDocument}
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

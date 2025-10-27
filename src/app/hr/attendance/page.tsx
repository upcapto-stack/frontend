'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  Plus,
  Edit,
  Trash2,
  Eye,
  TrendingUp,
  Users,
  Calendar
} from 'lucide-react';

export default function AttendancePage() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'employee_id', label: 'Employee ID', sortable: true },
    { key: 'name', label: 'Name', sortable: true },
    { key: 'date', label: 'Date', sortable: true },
    { key: 'check_in', label: 'Check In', sortable: true },
    { key: 'check_out', label: 'Check Out', sortable: true },
    { key: 'hours_worked', label: 'Hours Worked', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'overtime', label: 'Overtime', sortable: true }
  ];

  const filters = [
    { key: 'status', label: 'Status', options: ['Present', 'Absent', 'Late', 'Half Day'] },
    { key: 'date', label: 'Date', type: 'daterange' },
    { key: 'employee', label: 'Employee', type: 'select', options: [] }
  ];

  const handleViewAttendance = (record) => {
  };

  const handleEditAttendance = (record) => {
  };

  const handleDeleteAttendance = (record) => {
    if (confirm('Are you sure you want to delete this attendance record?')) {
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      Present: 'bg-green-100 text-green-800',
      Absent: 'bg-red-100 text-red-800',
      Late: 'bg-yellow-100 text-yellow-800',
      'Half Day': 'bg-orange-100 text-orange-800'
    };
    return <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Attendance Management</h1>
            <p className="text-muted-foreground">Track employee attendance and working hours</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Mark Attendance
          </Button>
        </div>

        {/* Attendance Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Present Today</p>
                  <p className="text-2xl font-bold">238</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <XCircle className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Absent Today</p>
                  <p className="text-2xl font-bold">7</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertCircle className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Late Today</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Attendance Rate</p>
                  <p className="text-2xl font-bold">97%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Attendance Records</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={attendance}
              filters={filters}
              onRowClick={handleViewAttendance}
              onEdit={handleEditAttendance}
              onDelete={handleDeleteAttendance}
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

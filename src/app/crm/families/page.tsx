'use client';

import React, { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Heart, 
  Wallet, 
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Eye,
  UserPlus,
  UserMinus
} from 'lucide-react';

export default function FamilyManagementPage() {
  const [families, setFamilies] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'family_id', label: 'Family ID', sortable: true },
    { key: 'head_customer', label: 'Head Customer', sortable: true },
    { key: 'member_count', label: 'Members', sortable: true },
    { key: 'total_spent', label: 'Total Spent', sortable: true },
    { key: 'loyalty_points', label: 'Loyalty Points', sortable: true },
    { key: 'last_purchase', label: 'Last Purchase', sortable: true },
    { key: 'created_at', label: 'Created', sortable: true }
  ];

  const filters = [
    { key: 'member_count', label: 'Member Count', type: 'range' },
    { key: 'total_spent', label: 'Total Spent', type: 'range' },
    { key: 'dateRange', label: 'Date Range', type: 'daterange' }
  ];

  const handleViewFamily = (family) => {
  };

  const handleEditFamily = (family) => {
  };

  const handleDeleteFamily = (family) => {
    if (confirm('Are you sure you want to delete this family?')) {
    }
  };

  const handleAddMember = (family) => {
  };

  const handleRemoveMember = (family) => {
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Family Management</h1>
            <p className="text-muted-foreground">Manage customer family groups</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Family
          </Button>
        </div>

        {/* Family Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Families</p>
                  <p className="text-2xl font-bold">456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Heart className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Members</p>
                  <p className="text-2xl font-bold">1,234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Wallet className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Spent</p>
                  <p className="text-2xl font-bold">₹2,45,678</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Avg. Family Size</p>
                  <p className="text-2xl font-bold">2.7</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Family Groups</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={families}
              filters={filters}
              onRowClick={handleViewFamily}
              onEdit={handleEditFamily}
              onDelete={handleDeleteFamily}
              customActions={[
                {
                  key: 'add-member',
                  label: 'Add Member',
                  icon: UserPlus,
                  onClick: handleAddMember
                },
                {
                  key: 'remove-member',
                  label: 'Remove Member',
                  icon: UserMinus,
                  onClick: handleRemoveMember
                }
              ]}
              exportable={true}
              searchable={true}
              selectable={true}
            />
          </CardContent>
        </Card>

        {/* Family Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Family Size Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">2 Members</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-400 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">45%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">3 Members</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-400 h-2 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">30%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">4+ Members</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-400 h-2 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">25%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Family Spending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">₹0 - ₹10,000</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-400 h-2 rounded-full" style={{ width: '35%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">35%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">₹10,000 - ₹50,000</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-400 h-2 rounded-full" style={{ width: '40%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">40%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">₹50,000+</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-400 h-2 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">25%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

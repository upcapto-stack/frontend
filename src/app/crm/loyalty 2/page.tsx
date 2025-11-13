'use client';

import React, { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Gift, 
  TrendingUp, 
  Users, 
  BarChart3,
  Plus,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';

export default function LoyaltyManagementPage() {
  const [loyaltyRules, setLoyaltyRules] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'rule_name', label: 'Rule Name', sortable: true },
    { key: 'rule_type', label: 'Type', sortable: true },
    { key: 'points_per_rupee', label: 'Points per Rupee', sortable: true },
    { key: 'min_purchase_amount', label: 'Min Purchase Amount', sortable: true },
    { key: 'max_points_per_transaction', label: 'Max Points per Transaction', sortable: true },
    { key: 'valid_from', label: 'Valid From', sortable: true },
    { key: 'valid_to', label: 'Valid To', sortable: true },
    { key: 'is_active', label: 'Active', sortable: true }
  ];

  const handleViewRule = (rule) => {
  };

  const handleEditRule = (rule) => {
  };

  const handleDeleteRule = (rule) => {
    if (confirm('Are you sure you want to delete this loyalty rule?')) {
    }
  };

  const getRuleTypeBadge = (type) => {
    const colors = {
      EARN: 'bg-green-100 text-green-800',
      BURN: 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[type] || 'bg-gray-100 text-gray-800'}>{type}</Badge>;
  };

  const getActiveBadge = (isActive) => {
    return (
      <Badge variant={isActive ? 'default' : 'secondary'}>
        {isActive ? 'Active' : 'Inactive'}
      </Badge>
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Loyalty Management</h1>
            <p className="text-muted-foreground">Manage customer loyalty program</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Rule
          </Button>
        </div>

        {/* Loyalty Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Gift className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Points Issued</p>
                  <p className="text-2xl font-bold">45,678</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Points Redeemed</p>
                  <p className="text-2xl font-bold">32,456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Members</p>
                  <p className="text-2xl font-bold">1,892</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Redemption Rate</p>
                  <p className="text-2xl font-bold">71%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Loyalty Rules</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={loyaltyRules}
              onRowClick={handleViewRule}
              onEdit={handleEditRule}
              onDelete={handleDeleteRule}
              exportable={true}
              searchable={true}
              selectable={true}
            />
          </CardContent>
        </Card>

        {/* Loyalty Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Tier Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Silver</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-gray-400 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">45%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Gold</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '35%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">35%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Platinum</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-400 h-2 rounded-full" style={{ width: '20%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">20%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Points Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Points trend chart will be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

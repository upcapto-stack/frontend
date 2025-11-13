'use client';

import React, { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MessageSquare, 
  TrendingUp, 
  Activity, 
  BarChart3,
  Plus,
  Edit,
  Trash2,
  Eye,
  Mail,
  Phone,
  MessageCircle,
  Send
} from 'lucide-react';

export default function CommunicationManagementPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'template_name', label: 'Template Name', sortable: true },
    { key: 'channel', label: 'Channel', sortable: true },
    { key: 'subject', label: 'Subject', sortable: true },
    { key: 'recipients', label: 'Recipients', sortable: true },
    { key: 'sent_at', label: 'Sent At', sortable: true },
    { key: 'delivery_rate', label: 'Delivery Rate', sortable: true },
    { key: 'response_rate', label: 'Response Rate', sortable: true },
    { key: 'status', label: 'Status', sortable: true }
  ];

  const filters = [
    { key: 'channel', label: 'Channel', options: ['SMS', 'EMAIL', 'WHATSAPP', 'VOICE'] },
    { key: 'status', label: 'Status', options: ['sent', 'delivered', 'failed', 'pending'] },
    { key: 'dateRange', label: 'Date Range', type: 'daterange' }
  ];

  const handleViewMessage = (message) => {
  };

  const handleEditMessage = (message) => {
  };

  const handleDeleteMessage = (message) => {
    if (confirm('Are you sure you want to delete this message template?')) {
    }
  };

  const getChannelIcon = (channel) => {
    const icons = {
      SMS: Phone,
      EMAIL: Mail,
      WHATSAPP: MessageCircle,
      VOICE: Phone
    };
    const Icon = icons[channel] || MessageSquare;
    return <Icon className="h-4 w-4" />;
  };

  const getChannelBadge = (channel) => {
    const colors = {
      SMS: 'bg-blue-100 text-blue-800',
      EMAIL: 'bg-green-100 text-green-800',
      WHATSAPP: 'bg-green-100 text-green-800',
      VOICE: 'bg-purple-100 text-purple-800'
    };
    return <Badge className={colors[channel] || 'bg-gray-100 text-gray-800'}>{channel}</Badge>;
  };

  const getStatusBadge = (status) => {
    const colors = {
      sent: 'bg-green-100 text-green-800',
      delivered: 'bg-blue-100 text-blue-800',
      failed: 'bg-red-100 text-red-800',
      pending: 'bg-yellow-100 text-yellow-800'
    };
    return <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Communication Management</h1>
            <p className="text-muted-foreground">Manage customer communications</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Send Message
          </Button>
        </div>

        {/* Communication Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <MessageSquare className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Messages</p>
                  <p className="text-2xl font-bold">12,456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Delivery Rate</p>
                  <p className="text-2xl font-bold">94%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Activity className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Response Rate</p>
                  <p className="text-2xl font-bold">67%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Messages Today</p>
                  <p className="text-2xl font-bold">234</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Message Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={messages}
              filters={filters}
              onRowClick={handleViewMessage}
              onEdit={handleEditMessage}
              onDelete={handleDeleteMessage}
              exportable={true}
              searchable={true}
              selectable={true}
            />
          </CardContent>
        </Card>

        {/* Communication Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Channel Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium">Email</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-400 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">45%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">WhatsApp</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-400 h-2 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">30%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium">SMS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-400 h-2 rounded-full" style={{ width: '20%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">20%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-orange-600" />
                    <span className="text-sm font-medium">Voice</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-400 h-2 rounded-full" style={{ width: '5%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">5%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Message Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Delivery Rate</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-400 h-2 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">94%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Response Rate</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-400 h-2 rounded-full" style={{ width: '67%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">67%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Click Rate</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-400 h-2 rounded-full" style={{ width: '23%' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">23%</span>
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

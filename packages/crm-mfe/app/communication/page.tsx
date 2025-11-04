'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  Mail, MessageSquare, Phone, Bell, Send, Search, Filter, 
  Plus, Eye, Edit, Trash2, Archive, Reply, Forward, 
  Download, Upload, Calendar, Clock, Star, TrendingUp,
  Users, MailOpen, PhoneCall, MessageCircle, AlertCircle,
  CheckCircle, XCircle, Clock3, BarChart3, PieChart
} from 'lucide-react';

export default function CommunicationDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMessages, setSelectedMessages] = useState<string[]>([]);

  // Mock data
  const messageStats = {
    totalMessages: 1250,
    unreadMessages: 45,
    sentMessages: 800,
    draftMessages: 25,
    emailMessages: 600,
    smsMessages: 300,
    callLogs: 200,
    notifications: 150
  };

  const communicationStats = {
    responseTime: '2.5 hours',
    deliveryRate: '95%',
    readRate: '85%',
    replyRate: '70%',
    customerSatisfaction: '4.8/5 Stars',
    communicationVolume: '150 per day',
    peakHours: '10 AM - 2 PM',
    averageDuration: '5 minutes'
  };

  const messages = [
    {
      id: 'MSG-001',
      from: 'Raj K.',
      to: 'Support',
      subject: 'Product Inquiry',
      type: 'Email',
      date: '2024-01-15',
      status: 'Read',
      priority: 'High'
    },
    {
      id: 'MSG-002',
      from: 'Priya S.',
      to: 'Sales',
      subject: 'Order Status',
      type: 'SMS',
      date: '2024-01-15',
      status: 'Unread',
      priority: 'Medium'
    },
    {
      id: 'MSG-003',
      from: 'Amit S.',
      to: 'Support',
      subject: 'Technical Issue',
      type: 'Email',
      date: '2024-01-14',
      status: 'Read',
      priority: 'High'
    },
    {
      id: 'MSG-004',
      from: 'Sarah K.',
      to: 'Sales',
      subject: 'Pricing Inquiry',
      type: 'Email',
      date: '2024-01-14',
      status: 'Unread',
      priority: 'Low'
    },
    {
      id: 'MSG-005',
      from: 'Mike R.',
      to: 'Support',
      subject: 'Refund Request',
      type: 'Email',
      date: '2024-01-13',
      status: 'Read',
      priority: 'Medium'
    }
  ];

  const callLogs = [
    {
      id: 'CALL-001',
      contact: 'Raj K.',
      phone: '+91-9876543210',
      type: 'Incoming',
      duration: '5 min',
      date: '2024-01-15',
      status: 'Completed'
    },
    {
      id: 'CALL-002',
      contact: 'Priya S.',
      phone: '+91-9876543211',
      type: 'Outgoing',
      duration: '3 min',
      date: '2024-01-15',
      status: 'Completed'
    },
    {
      id: 'CALL-003',
      contact: 'Amit S.',
      phone: '+91-9876543212',
      type: 'Incoming',
      duration: '0 min',
      date: '2024-01-14',
      status: 'Missed'
    },
    {
      id: 'CALL-004',
      contact: 'Sarah K.',
      phone: '+91-9876543213',
      type: 'Outgoing',
      duration: '7 min',
      date: '2024-01-14',
      status: 'Completed'
    },
    {
      id: 'CALL-005',
      contact: 'Mike R.',
      phone: '+91-9876543214',
      type: 'Incoming',
      duration: '4 min',
      date: '2024-01-13',
      status: 'Completed'
    }
  ];

  const notifications = [
    {
      id: 'NOTIF-001',
      type: 'System',
      message: 'New customer registered',
      date: '2024-01-15',
      status: 'Unread',
      priority: 'High'
    },
    {
      id: 'NOTIF-002',
      type: 'Email',
      message: 'Order confirmation sent',
      date: '2024-01-15',
      status: 'Read',
      priority: 'Medium'
    },
    {
      id: 'NOTIF-003',
      type: 'SMS',
      message: 'Payment reminder sent',
      date: '2024-01-14',
      status: 'Unread',
      priority: 'High'
    },
    {
      id: 'NOTIF-004',
      type: 'Push',
      message: 'App update available',
      date: '2024-01-14',
      status: 'Read',
      priority: 'Low'
    },
    {
      id: 'NOTIF-005',
      type: 'System',
      message: 'Inventory low alert',
      date: '2024-01-13',
      status: 'Unread',
      priority: 'High'
    }
  ];

  const templates = [
    {
      id: 'TEMP-001',
      name: 'Welcome Email',
      type: 'Email',
      category: 'Onboarding',
      usage: 200,
      performance: '90%',
      status: 'Active'
    },
    {
      id: 'TEMP-002',
      name: 'Order Confirmation',
      type: 'Email',
      category: 'Order',
      usage: 150,
      performance: '95%',
      status: 'Active'
    },
    {
      id: 'TEMP-003',
      name: 'Payment Reminder',
      type: 'SMS',
      category: 'Payment',
      usage: 100,
      performance: '85%',
      status: 'Active'
    },
    {
      id: 'TEMP-004',
      name: 'Appointment Reminder',
      type: 'SMS',
      category: 'Appointment',
      usage: 80,
      performance: '90%',
      status: 'Active'
    },
    {
      id: 'TEMP-005',
      name: 'System Alert',
      type: 'Notification',
      category: 'System',
      usage: 50,
      performance: '100%',
      status: 'Active'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Read':
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Unread':
        return 'bg-blue-100 text-blue-800';
      case 'Missed':
        return 'bg-red-100 text-red-800';
      case 'Draft':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">💬 Communication Dashboard</h1>
          <p className="text-gray-600">Manage messages, emails, calls, and notifications</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline">Send Email</Button>
                <Button variant="outline">Send SMS</Button>
                <Button variant="outline">Make Call</Button>
                <Button variant="outline">Schedule</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

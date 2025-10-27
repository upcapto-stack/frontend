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
                <Button className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Send Email
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Send SMS
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Make Call
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Send Notification
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
            <TabsTrigger value="emails">Emails</TabsTrigger>
            <TabsTrigger value="calls">Calls</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Message Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Message Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{messageStats.totalMessages}</div>
                    <div className="text-sm text-gray-600">Total Messages</div>
                    <Button variant="link" size="sm" className="mt-2">View All</Button>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">{messageStats.unreadMessages}</div>
                    <div className="text-sm text-gray-600">Unread Messages</div>
                    <Button variant="link" size="sm" className="mt-2">View Unread</Button>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{messageStats.sentMessages}</div>
                    <div className="text-sm text-gray-600">Sent Messages</div>
                    <Button variant="link" size="sm" className="mt-2">View Sent</Button>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">{messageStats.draftMessages}</div>
                    <div className="text-sm text-gray-600">Draft Messages</div>
                    <Button variant="link" size="sm" className="mt-2">View Draft</Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{messageStats.emailMessages}</div>
                    <div className="text-sm text-gray-600">Email Messages</div>
                    <Button variant="link" size="sm" className="mt-2">View Email</Button>
                  </div>
                  <div className="text-center p-4 bg-indigo-50 rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600">{messageStats.smsMessages}</div>
                    <div className="text-sm text-gray-600">SMS Messages</div>
                    <Button variant="link" size="sm" className="mt-2">View SMS</Button>
                  </div>
                  <div className="text-center p-4 bg-pink-50 rounded-lg">
                    <div className="text-2xl font-bold text-pink-600">{messageStats.callLogs}</div>
                    <div className="text-sm text-gray-600">Call Logs</div>
                    <Button variant="link" size="sm" className="mt-2">View Calls</Button>
                  </div>
                  <div className="text-center p-4 bg-teal-50 rounded-lg">
                    <div className="text-2xl font-bold text-teal-600">{messageStats.notifications}</div>
                    <div className="text-sm text-gray-600">Notifications</div>
                    <Button variant="link" size="sm" className="mt-2">View Notifications</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Communication Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Communication Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{communicationStats.responseTime}</div>
                    <div className="text-sm text-gray-600">Response Time</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{communicationStats.deliveryRate}</div>
                    <div className="text-sm text-gray-600">Delivery Rate</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{communicationStats.readRate}</div>
                    <div className="text-sm text-gray-600">Read Rate</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">{communicationStats.replyRate}</div>
                    <div className="text-sm text-gray-600">Reply Rate</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">{communicationStats.customerSatisfaction}</div>
                    <div className="text-sm text-gray-600">Customer Satisfaction</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                  <div className="text-center p-4 bg-indigo-50 rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600">{communicationStats.communicationVolume}</div>
                    <div className="text-sm text-gray-600">Communication Volume</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                  <div className="text-center p-4 bg-pink-50 rounded-lg">
                    <div className="text-2xl font-bold text-pink-600">{communicationStats.peakHours}</div>
                    <div className="text-sm text-gray-600">Peak Hours</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                  <div className="text-center p-4 bg-teal-50 rounded-lg">
                    <div className="text-2xl font-bold text-teal-600">{communicationStats.averageDuration}</div>
                    <div className="text-sm text-gray-600">Average Duration</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages" className="space-y-6">
            {/* Message Filters */}
            <Card>
              <CardHeader>
                <CardTitle>Message Filters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex-1 min-w-[200px]">
                    <Input
                      placeholder="Search messages..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <Select>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="sms">SMS</SelectItem>
                      <SelectItem value="call">Call</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="read">Read</SelectItem>
                      <SelectItem value="unread">Unread</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button>Apply Filters</Button>
                </div>
                <div className="flex gap-4">
                  <Input type="date" placeholder="From Date" className="w-[150px]" />
                  <Input type="date" placeholder="To Date" className="w-[150px]" />
                </div>
              </CardContent>
            </Card>

            {/* Message List */}
            <Card>
              <CardHeader>
                <CardTitle>Message List</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Message</th>
                        <th className="text-left p-2">From</th>
                        <th className="text-left p-2">To</th>
                        <th className="text-left p-2">Subject</th>
                        <th className="text-left p-2">Type</th>
                        <th className="text-left p-2">Date</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {messages.map((message) => (
                        <tr key={message.id} className="border-b hover:bg-gray-50">
                          <td className="p-2 font-medium">{message.id}</td>
                          <td className="p-2">{message.from}</td>
                          <td className="p-2">{message.to}</td>
                          <td className="p-2">{message.subject}</td>
                          <td className="p-2">
                            <Badge variant="outline">{message.type}</Badge>
                          </td>
                          <td className="p-2">{message.date}</td>
                          <td className="p-2">
                            <Badge className={getStatusColor(message.status)}>
                              {message.status}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <div className="flex gap-1">
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Message Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Message Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Button className="flex items-center gap-2">
                    <Reply className="h-4 w-4" />
                    Reply
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Forward className="h-4 w-4" />
                    Forward
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Archive className="h-4 w-4" />
                    Archive
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Mark as Read
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Emails Tab */}
          <TabsContent value="emails" className="space-y-6">
            {/* Email Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Email Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">600</div>
                    <div className="text-sm text-gray-600">Total Emails</div>
                    <Button variant="link" size="sm" className="mt-2">View All</Button>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">25</div>
                    <div className="text-sm text-gray-600">Unread Emails</div>
                    <Button variant="link" size="sm" className="mt-2">View Unread</Button>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">400</div>
                    <div className="text-sm text-gray-600">Sent Emails</div>
                    <Button variant="link" size="sm" className="mt-2">View Sent</Button>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">15</div>
                    <div className="text-sm text-gray-600">Draft Emails</div>
                    <Button variant="link" size="sm" className="mt-2">View Draft</Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">500</div>
                    <div className="text-sm text-gray-600">Inbox Emails</div>
                    <Button variant="link" size="sm" className="mt-2">View Inbox</Button>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">10</div>
                    <div className="text-sm text-gray-600">Spam Emails</div>
                    <Button variant="link" size="sm" className="mt-2">View Spam</Button>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">50</div>
                    <div className="text-sm text-gray-600">Trash Emails</div>
                    <Button variant="link" size="sm" className="mt-2">View Trash</Button>
                  </div>
                  <div className="text-center p-4 bg-indigo-50 rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600">40</div>
                    <div className="text-sm text-gray-600">Archive Emails</div>
                    <Button variant="link" size="sm" className="mt-2">View Archive</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Email List */}
            <Card>
              <CardHeader>
                <CardTitle>Email List</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Email</th>
                        <th className="text-left p-2">From</th>
                        <th className="text-left p-2">To</th>
                        <th className="text-left p-2">Subject</th>
                        <th className="text-left p-2">Date</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Priority</th>
                        <th className="text-left p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {messages.map((message) => (
                        <tr key={message.id} className="border-b hover:bg-gray-50">
                          <td className="p-2 font-medium">{message.id}</td>
                          <td className="p-2">{message.from}</td>
                          <td className="p-2">{message.to}</td>
                          <td className="p-2">{message.subject}</td>
                          <td className="p-2">{message.date}</td>
                          <td className="p-2">
                            <Badge className={getStatusColor(message.status)}>
                              {message.status}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <Badge className={getPriorityColor(message.priority)}>
                              {message.priority}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <div className="flex gap-1">
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Email Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Email Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Button className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Compose
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Reply className="h-4 w-4" />
                    Reply
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Forward className="h-4 w-4" />
                    Forward
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Archive className="h-4 w-4" />
                    Archive
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Calls Tab */}
          <TabsContent value="calls" className="space-y-6">
            {/* Call Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Call Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">200</div>
                    <div className="text-sm text-gray-600">Total Calls</div>
                    <Button variant="link" size="sm" className="mt-2">View All</Button>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">120</div>
                    <div className="text-sm text-gray-600">Incoming Calls</div>
                    <Button variant="link" size="sm" className="mt-2">View Incoming</Button>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">80</div>
                    <div className="text-sm text-gray-600">Outgoing Calls</div>
                    <Button variant="link" size="sm" className="mt-2">View Outgoing</Button>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">15</div>
                    <div className="text-sm text-gray-600">Missed Calls</div>
                    <Button variant="link" size="sm" className="mt-2">View Missed</Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">5 minutes</div>
                    <div className="text-sm text-gray-600">Average Duration</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                  <div className="text-center p-4 bg-indigo-50 rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600">16.7 hours</div>
                    <div className="text-sm text-gray-600">Total Duration</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                  <div className="text-center p-4 bg-pink-50 rounded-lg">
                    <div className="text-2xl font-bold text-pink-600">85%</div>
                    <div className="text-sm text-gray-600">Call Success Rate</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                  <div className="text-center p-4 bg-teal-50 rounded-lg">
                    <div className="text-2xl font-bold text-teal-600">4.8/5 Stars</div>
                    <div className="text-sm text-gray-600">Customer Satisfaction</div>
                    <Button variant="link" size="sm" className="mt-2">View Details</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Call List */}
            <Card>
              <CardHeader>
                <CardTitle>Call List</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Call</th>
                        <th className="text-left p-2">Contact</th>
                        <th className="text-left p-2">Phone</th>
                        <th className="text-left p-2">Type</th>
                        <th className="text-left p-2">Duration</th>
                        <th className="text-left p-2">Date</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {callLogs.map((call) => (
                        <tr key={call.id} className="border-b hover:bg-gray-50">
                          <td className="p-2 font-medium">{call.id}</td>
                          <td className="p-2">{call.contact}</td>
                          <td className="p-2">{call.phone}</td>
                          <td className="p-2">
                            <Badge variant="outline">{call.type}</Badge>
                          </td>
                          <td className="p-2">{call.duration}</td>
                          <td className="p-2">{call.date}</td>
                          <td className="p-2">
                            <Badge className={getStatusColor(call.status)}>
                              {call.status}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <div className="flex gap-1">
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Call Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Call Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Button className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Make Call
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Send Email
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Send SMS
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            {/* Notification Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Notification Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">150</div>
                    <div className="text-sm text-gray-600">Total Notifications</div>
                    <Button variant="link" size="sm" className="mt-2">View All</Button>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">25</div>
                    <div className="text-sm text-gray-600">Unread Notifications</div>
                    <Button variant="link" size="sm" className="mt-2">View Unread</Button>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">100</div>
                    <div className="text-sm text-gray-600">Read Notifications</div>
                    <Button variant="link" size="sm" className="mt-2">View Read</Button>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">25</div>
                    <div className="text-sm text-gray-600">Archived Notifications</div>
                    <Button variant="link" size="sm" className="mt-2">View Archived</Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">50</div>
                    <div className="text-sm text-gray-600">System Notifications</div>
                    <Button variant="link" size="sm" className="mt-2">View System</Button>
                  </div>
                  <div className="text-center p-4 bg-indigo-50 rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600">40</div>
                    <div className="text-sm text-gray-600">Email Notifications</div>
                    <Button variant="link" size="sm" className="mt-2">View Email</Button>
                  </div>
                  <div className="text-center p-4 bg-pink-50 rounded-lg">
                    <div className="text-2xl font-bold text-pink-600">30</div>
                    <div className="text-sm text-gray-600">SMS Notifications</div>
                    <Button variant="link" size="sm" className="mt-2">View SMS</Button>
                  </div>
                  <div className="text-center p-4 bg-teal-50 rounded-lg">
                    <div className="text-2xl font-bold text-teal-600">30</div>
                    <div className="text-sm text-gray-600">Push Notifications</div>
                    <Button variant="link" size="sm" className="mt-2">View Push</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification List */}
            <Card>
              <CardHeader>
                <CardTitle>Notification List</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Notification</th>
                        <th className="text-left p-2">Type</th>
                        <th className="text-left p-2">Message</th>
                        <th className="text-left p-2">Date</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Priority</th>
                        <th className="text-left p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {notifications.map((notification) => (
                        <tr key={notification.id} className="border-b hover:bg-gray-50">
                          <td className="p-2 font-medium">{notification.id}</td>
                          <td className="p-2">
                            <Badge variant="outline">{notification.type}</Badge>
                          </td>
                          <td className="p-2">{notification.message}</td>
                          <td className="p-2">{notification.date}</td>
                          <td className="p-2">
                            <Badge className={getStatusColor(notification.status)}>
                              {notification.status}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <Badge className={getPriorityColor(notification.priority)}>
                              {notification.priority}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <div className="flex gap-1">
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Notification Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Notification Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Button className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Mark as Read
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Archive className="h-4 w-4" />
                    Archive
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Templates Tab */}
          <TabsContent value="templates" className="space-y-6">
            {/* Template Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Template Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">25</div>
                    <div className="text-sm text-gray-600">Total Templates</div>
                    <Button variant="link" size="sm" className="mt-2">View All</Button>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">15</div>
                    <div className="text-sm text-gray-600">Email Templates</div>
                    <Button variant="link" size="sm" className="mt-2">View Email</Button>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">5</div>
                    <div className="text-sm text-gray-600">SMS Templates</div>
                    <Button variant="link" size="sm" className="mt-2">View SMS</Button>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">5</div>
                    <div className="text-sm text-gray-600">Notification Templates</div>
                    <Button variant="link" size="sm" className="mt-2">View Notifications</Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-indigo-50 rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600">20</div>
                    <div className="text-sm text-gray-600">Active Templates</div>
                    <Button variant="link" size="sm" className="mt-2">View Active</Button>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">5</div>
                    <div className="text-sm text-gray-600">Draft Templates</div>
                    <Button variant="link" size="sm" className="mt-2">View Draft</Button>
                  </div>
                  <div className="text-center p-4 bg-pink-50 rounded-lg">
                    <div className="text-2xl font-bold text-pink-600">1,200</div>
                    <div className="text-sm text-gray-600">Template Usage</div>
                    <Button variant="link" size="sm" className="mt-2">View Usage</Button>
                  </div>
                  <div className="text-center p-4 bg-teal-50 rounded-lg">
                    <div className="text-2xl font-bold text-teal-600">85%</div>
                    <div className="text-sm text-gray-600">Template Performance</div>
                    <Button variant="link" size="sm" className="mt-2">View Performance</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Template List */}
            <Card>
              <CardHeader>
                <CardTitle>Template List</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Template</th>
                        <th className="text-left p-2">Name</th>
                        <th className="text-left p-2">Type</th>
                        <th className="text-left p-2">Category</th>
                        <th className="text-left p-2">Usage</th>
                        <th className="text-left p-2">Performance</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {templates.map((template) => (
                        <tr key={template.id} className="border-b hover:bg-gray-50">
                          <td className="p-2 font-medium">{template.id}</td>
                          <td className="p-2">{template.name}</td>
                          <td className="p-2">
                            <Badge variant="outline">{template.type}</Badge>
                          </td>
                          <td className="p-2">{template.category}</td>
                          <td className="p-2">{template.usage}</td>
                          <td className="p-2">{template.performance}</td>
                          <td className="p-2">
                            <Badge className="bg-green-100 text-green-800">
                              {template.status}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <div className="flex gap-1">
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="h-3 w-3" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Template Creation */}
            <Card>
              <CardHeader>
                <CardTitle>Template Creation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Template Name</label>
                      <Input placeholder="Enter name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Type</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="email">Email</SelectItem>
                          <SelectItem value="sms">SMS</SelectItem>
                          <SelectItem value="notification">Notification</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Category</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="onboarding">Onboarding</SelectItem>
                          <SelectItem value="order">Order</SelectItem>
                          <SelectItem value="payment">Payment</SelectItem>
                          <SelectItem value="appointment">Appointment</SelectItem>
                          <SelectItem value="system">System</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Priority</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Subject</label>
                    <Input placeholder="Enter subject" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Content</label>
                    <Textarea placeholder="Enter content" rows={4} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Variables</label>
                    <Input placeholder="Add variables" />
                  </div>
                  <div className="flex gap-3">
                    <Button>Create Template</Button>
                    <Button variant="outline">Save Draft</Button>
                    <Button variant="outline">Cancel</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

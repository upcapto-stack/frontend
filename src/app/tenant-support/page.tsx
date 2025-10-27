'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Headphones,
  Clock,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Plus,
  Search,
  Filter,
  Download,
  Settings,
  User,
  Building,
  Calendar,
  MessageSquare,
  Phone,
  Mail,
  Star
} from 'lucide-react';

export default function TenantSupport() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);

  const supportStats = [
    {
      title: 'Total Tickets',
      value: '1,250',
      change: '+50',
      trend: 'up',
      icon: MessageSquare,
      color: 'text-blue-600',
      action: 'View All'
    },
    {
      title: 'Open Tickets',
      value: '50',
      change: '+5',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-yellow-600',
      action: 'View Open'
    },
    {
      title: 'Resolved',
      value: '1,200',
      change: '+45',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      action: 'View Resolved'
    },
    {
      title: 'Response Time',
      value: '2.5 hours',
      change: '-0.5 hours',
      trend: 'down',
      icon: Clock,
      color: 'text-purple-600',
      action: 'View Analysis'
    }
  ];

  const supportTickets = [
    {
      ticketId: 'ST-001',
      tenant: 'ABC Corp',
      issue: 'Login Issue',
      priority: 'High',
      status: 'Open',
      assignedTo: 'John D.',
      created: '2024-01-15',
      updated: '2024-01-15'
    },
    {
      ticketId: 'ST-002',
      tenant: 'XYZ Ltd',
      issue: 'Data Sync',
      priority: 'Medium',
      status: 'In Progress',
      assignedTo: 'Jane S.',
      created: '2024-01-15',
      updated: '2024-01-15'
    },
    {
      ticketId: 'ST-003',
      tenant: 'DEF Inc',
      issue: 'API Error',
      priority: 'High',
      status: 'Resolved',
      assignedTo: 'Bob W.',
      created: '2024-01-15',
      updated: '2024-01-15'
    },
    {
      ticketId: 'ST-004',
      tenant: 'GHI Co',
      issue: 'Performance',
      priority: 'Low',
      status: 'Open',
      assignedTo: 'Alice M.',
      created: '2024-01-15',
      updated: '2024-01-15'
    },
    {
      ticketId: 'ST-005',
      tenant: 'JKL Corp',
      issue: 'Integration',
      priority: 'Medium',
      status: 'In Progress',
      assignedTo: 'Mike R.',
      created: '2024-01-15',
      updated: '2024-01-15'
    }
  ];

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return <Badge className="bg-red-100 text-red-800">High</Badge>;
      case 'Medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'Low':
        return <Badge className="bg-green-100 text-green-800">Low</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{priority}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Open':
        return <Badge className="bg-yellow-100 text-yellow-800">Open</Badge>;
      case 'In Progress':
        return <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>;
      case 'Resolved':
        return <Badge className="bg-green-100 text-green-800">Resolved</Badge>;
      case 'Closed':
        return <Badge className="bg-gray-100 text-gray-800">Closed</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              🎧 TENANT SUPPORT
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage support tickets and customer service
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Input
              placeholder="Search support tickets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
            <Button onClick={() => setShowCreateForm(!showCreateForm)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Ticket
            </Button>
          </div>
        </div>

        {/* Support Statistics */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">SUPPORT STATISTICS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportStats.map((stat, index) => (
              <Card key={index} className="p-4 border-2 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <div className="flex items-center mt-1">
                      <span className="text-sm text-green-600">{stat.change}</span>
                    </div>
                  </div>
                  <stat.icon className={`h-10 w-10 ${stat.color}`} />
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  {stat.action}
                </Button>
              </Card>
            ))}
          </div>
        </Card>

        {/* Create Support Ticket Form */}
        {showCreateForm && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6 text-center">CREATE SUPPORT TICKET</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Tenant</label>
                <Input placeholder="Select tenant" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Issue Type</label>
                <Input placeholder="Select issue type" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Priority</label>
                <Input placeholder="Select priority" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Description</label>
                <Input placeholder="Enter issue description" />
              </div>
              <div className="md:col-span-2 flex justify-center">
                <Button className="w-48">
                  CREATE TICKET
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Support Tickets */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">SUPPORT TICKETS</h2>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4">Ticket #</th>
                  <th className="text-left p-4">Tenant</th>
                  <th className="text-left p-4">Issue</th>
                  <th className="text-left p-4">Priority</th>
                  <th className="text-left p-4">Status</th>
                  <th className="text-left p-4">Assigned To</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {supportTickets.map((ticket, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="p-4 font-mono text-sm">{ticket.ticketId}</td>
                    <td className="p-4 flex items-center gap-2">
                      <Building className="h-4 w-4 text-gray-400" />
                      {ticket.tenant}
                    </td>
                    <td className="p-4 font-medium">{ticket.issue}</td>
                    <td className="p-4">{getPriorityBadge(ticket.priority)}</td>
                    <td className="p-4">{getStatusBadge(ticket.status)}</td>
                    <td className="p-4 flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      {ticket.assignedTo}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Support Team Performance */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">SUPPORT TEAM PERFORMANCE</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Response Time</h3>
              <p className="text-sm text-gray-500">2.5 hours average</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Resolution Rate</h3>
              <p className="text-sm text-gray-500">96% tickets resolved</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Customer Satisfaction</h3>
              <p className="text-sm text-gray-500">4.8/5 rating</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">First Response</h3>
              <p className="text-sm text-gray-500">1.2 hours average</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Activity, 
  Plus, 
  Search, 
  Filter,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  MessageSquare,
  FileText,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

export default function CRMActivities() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const activities = [
    {
      id: 1,
      type: 'call',
      title: 'Follow-up call with TechCorp Solutions',
      description: 'Discussed project requirements and timeline',
      contact: 'John Smith',
      company: 'TechCorp Solutions',
      date: '2024-01-15',
      time: '10:30 AM',
      duration: '45 min',
      status: 'completed',
      owner: 'Sarah Johnson',
      outcome: 'Positive - moving to next stage'
    },
    {
      id: 2,
      type: 'email',
      title: 'Sent proposal to Global Industries',
      description: 'Shared detailed proposal for cloud migration project',
      contact: 'Emily Davis',
      company: 'Global Industries',
      date: '2024-01-14',
      time: '2:15 PM',
      duration: '15 min',
      status: 'completed',
      owner: 'Mike Chen',
      outcome: 'Proposal sent successfully'
    },
    {
      id: 3,
      type: 'meeting',
      title: 'Product demo for StartupXYZ',
      description: 'Demonstrated key features and benefits',
      contact: 'David Wilson',
      company: 'StartupXYZ',
      date: '2024-01-13',
      time: '3:00 PM',
      duration: '1 hour',
      status: 'completed',
      owner: 'Lisa Brown',
      outcome: 'Demo went well - interested in pilot'
    },
    {
      id: 4,
      type: 'task',
      title: 'Prepare contract for Finance Corp',
      description: 'Draft contract terms and conditions',
      contact: 'Sarah Miller',
      company: 'Finance Corp',
      date: '2024-01-16',
      time: '9:00 AM',
      duration: '2 hours',
      status: 'pending',
      owner: 'Tom Anderson',
      outcome: null
    },
    {
      id: 5,
      type: 'note',
      title: 'Research on Manufacturing Ltd',
      description: 'Gathered information about their current systems',
      contact: 'Robert Taylor',
      company: 'Manufacturing Ltd',
      date: '2024-01-12',
      time: '11:45 AM',
      duration: '30 min',
      status: 'completed',
      owner: 'Sarah Johnson',
      outcome: 'Found key decision makers'
    }
  ];

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || activity.type === filterType;
    const matchesStatus = filterStatus === 'all' || activity.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call':
        return <Phone className="h-5 w-5 text-blue-500" />;
      case 'email':
        return <Mail className="h-5 w-5 text-green-500" />;
      case 'meeting':
        return <User className="h-5 w-5 text-purple-500" />;
      case 'task':
        return <CheckCircle className="h-5 w-5 text-orange-500" />;
      case 'note':
        return <FileText className="h-5 w-5 text-gray-500" />;
      default:
        return <Activity className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const stats = [
    { title: 'Total Activities', value: '156', color: 'text-blue-600' },
    { title: 'Completed Today', value: '12', color: 'text-green-600' },
    { title: 'Pending', value: '8', color: 'text-yellow-600' },
    { title: 'Overdue', value: '2', color: 'text-red-600' }
  ];

  const activityTypes = ['all', 'call', 'email', 'meeting', 'task', 'note'];
  const statuses = ['all', 'completed', 'pending', 'overdue'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">CRM Activities</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track and manage customer interactions and activities
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Activity
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <Activity className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search activities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {activityTypes.map((type) => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Activities */}
        <div className="space-y-4">
          {filteredActivities.map((activity) => (
            <Card key={activity.id} className="p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold">{activity.title}</h3>
                        {getStatusBadge(activity.status)}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mt-1">{activity.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <span>Contact: {activity.contact}</span>
                        <span>Company: {activity.company}</span>
                        <span>Owner: {activity.owner}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500">Date & Time</p>
                        <p className="text-sm">{activity.date} at {activity.time}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Duration</p>
                        <p className="text-sm">{activity.duration}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Outcome</p>
                        <p className="text-sm">{activity.outcome || 'Not specified'}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Phone className="h-4 w-4 mr-1" />
                          Call
                        </Button>
                        <Button variant="outline" size="sm">
                          <Mail className="h-4 w-4 mr-1" />
                          Email
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Activity Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Activity Types</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">Calls</span>
                </div>
                <span className="text-sm font-medium">45</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Emails</span>
                </div>
                <span className="text-sm font-medium">32</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-purple-500" />
                  <span className="text-sm">Meetings</span>
                </div>
                <span className="text-sm font-medium">28</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-orange-500" />
                  <span className="text-sm">Tasks</span>
                </div>
                <span className="text-sm font-medium">35</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">Notes</span>
                </div>
                <span className="text-sm font-medium">16</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Activity</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="h-4 w-4 text-blue-500 mt-1" />
                <div>
                  <p className="text-sm font-medium">Call with John Smith</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-4 w-4 text-green-500 mt-1" />
                <div>
                  <p className="text-sm font-medium">Email sent to Emily Davis</p>
                  <p className="text-xs text-gray-500">4 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <User className="h-4 w-4 text-purple-500 mt-1" />
                <div>
                  <p className="text-sm font-medium">Meeting with David Wilson</p>
                  <p className="text-xs text-gray-500">1 day ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-4 w-4 text-orange-500 mt-1" />
                <div>
                  <p className="text-sm font-medium">Task completed: Contract review</p>
                  <p className="text-xs text-gray-500">2 days ago</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

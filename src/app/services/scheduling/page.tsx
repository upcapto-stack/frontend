'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Plus, 
  Search, 
  Filter,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  Users,
  FileText,
  BarChart3,
  Settings,
  Building,
  Package,
  DollarSign,
  Activity,
  Schedule,
  User
} from 'lucide-react';

export default function ServiceScheduling() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [technicianFilter, setTechnicianFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  const [newSchedule, setNewSchedule] = useState({
    serviceTicket: '',
    technician: '',
    scheduledDate: '',
    scheduledTime: '',
    estimatedDuration: ''
  });

  const schedules = [
    {
      id: 'SCH-001',
      serviceTicket: 'ST-001',
      technician: 'John Doe',
      scheduledDate: '2024-01-20',
      scheduledTime: '09:00 AM',
      estimatedDuration: '2 hours',
      status: 'Scheduled',
      customer: 'ABC Corp',
      serviceType: 'Maintenance'
    },
    {
      id: 'SCH-002',
      serviceTicket: 'ST-002',
      technician: 'Jane Smith',
      scheduledDate: '2024-01-19',
      scheduledTime: '10:30 AM',
      estimatedDuration: '1.5 hours',
      status: 'In Progress',
      customer: 'XYZ Ltd',
      serviceType: 'Repair'
    },
    {
      id: 'SCH-003',
      serviceTicket: 'ST-003',
      technician: 'Bob Wilson',
      scheduledDate: '2024-01-18',
      scheduledTime: '02:00 PM',
      estimatedDuration: '3 hours',
      status: 'Completed',
      customer: 'DEF Inc',
      serviceType: 'Installation'
    },
    {
      id: 'SCH-004',
      serviceTicket: 'ST-004',
      technician: 'Alice Brown',
      scheduledDate: '2024-01-17',
      scheduledTime: '11:00 AM',
      estimatedDuration: '1 hour',
      status: 'Overdue',
      customer: 'GHI Co',
      serviceType: 'Support'
    },
    {
      id: 'SCH-005',
      serviceTicket: 'ST-005',
      technician: 'Mike Johnson',
      scheduledDate: '2024-01-16',
      scheduledTime: '03:30 PM',
      estimatedDuration: '2.5 hours',
      status: 'Scheduled',
      customer: 'JKL Corp',
      serviceType: 'Maintenance'
    }
  ];

  const technicians = [
    'John Doe',
    'Jane Smith',
    'Bob Wilson',
    'Alice Brown',
    'Mike Johnson'
  ];

  const serviceTickets = [
    'ST-001',
    'ST-002',
    'ST-003',
    'ST-004',
    'ST-005'
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Scheduled':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Scheduled</Badge>;
      case 'In Progress':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">In Progress</Badge>;
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>;
      case 'Overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>;
      case 'Cancelled':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleScheduleService = () => {
    if (newSchedule.serviceTicket && newSchedule.technician && newSchedule.scheduledDate && newSchedule.scheduledTime && newSchedule.estimatedDuration) {
      setNewSchedule({
        serviceTicket: '',
        technician: '',
        scheduledDate: '',
        scheduledTime: '',
        estimatedDuration: ''
      });
    }
  };

  const filteredSchedules = schedules.filter(schedule => {
    const matchesSearch = schedule.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         schedule.serviceTicket.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         schedule.technician.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         schedule.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || schedule.status === statusFilter;
    const matchesTechnician = technicianFilter === 'all' || schedule.technician === technicianFilter;
    
    return matchesSearch && matchesStatus && matchesTechnician;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Service Scheduling</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Schedule and manage service appointments
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Schedule Service
            </Button>
          </div>
        </div>

        {/* Scheduling Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Scheduled</p>
                <p className="text-2xl font-bold text-blue-600">500</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Today's Schedule</p>
                <p className="text-2xl font-bold text-green-600">25</p>
              </div>
              <Clock className="h-8 w-8 text-green-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Schedule</p>
                <p className="text-2xl font-bold text-yellow-600">15</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed Today</p>
                <p className="text-2xl font-bold text-purple-600">20</p>
              </div>
              <CheckCircle className="h-8 w-8 text-purple-500" />
            </div>
          </Card>
        </div>

        {/* Schedule Service */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Plus className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Schedule Service</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Service Ticket
              </label>
              <select
                value={newSchedule.serviceTicket}
                onChange={(e) => setNewSchedule({...newSchedule, serviceTicket: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select service ticket</option>
                {serviceTickets.map((ticket) => (
                  <option key={ticket} value={ticket}>{ticket}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Technician
              </label>
              <select
                value={newSchedule.technician}
                onChange={(e) => setNewSchedule({...newSchedule, technician: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select technician</option>
                {technicians.map((tech) => (
                  <option key={tech} value={tech}>{tech}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Scheduled Date
              </label>
              <Input
                type="date"
                value={newSchedule.scheduledDate}
                onChange={(e) => setNewSchedule({...newSchedule, scheduledDate: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Scheduled Time
              </label>
              <Input
                type="time"
                value={newSchedule.scheduledTime}
                onChange={(e) => setNewSchedule({...newSchedule, scheduledTime: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Estimated Duration
              </label>
              <Input
                placeholder="Enter estimated duration"
                value={newSchedule.estimatedDuration}
                onChange={(e) => setNewSchedule({...newSchedule, estimatedDuration: e.target.value})}
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleScheduleService} className="w-full">
                <Schedule className="mr-2 h-4 w-4" />
                Schedule Service
              </Button>
            </div>
          </div>
        </Card>

        {/* Search & Filters */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Search & Filters</h3>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search schedules..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="Scheduled">Scheduled</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Overdue">Overdue</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <select
                value={technicianFilter}
                onChange={(e) => setTechnicianFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Technicians</option>
                {technicians.map((tech) => (
                  <option key={tech} value={tech}>{tech}</option>
                ))}
              </select>
            </div>
            <div>
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Dates</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Schedule Calendar */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Calendar className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Schedule Calendar</h3>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
            <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Service Schedule Calendar</p>
            <p className="text-sm text-gray-400 mt-2">Visual representation of scheduled services</p>
            <div className="flex items-center justify-center space-x-4 mt-4 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span>Scheduled</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                <span>In Progress</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span>Completed</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span>Cancelled</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Schedules Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Schedules</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {filteredSchedules.length} schedules found
              </span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Schedule ID</th>
                  <th className="text-left py-3 px-4 font-medium">Service Ticket</th>
                  <th className="text-left py-3 px-4 font-medium">Technician</th>
                  <th className="text-left py-3 px-4 font-medium">Scheduled Date</th>
                  <th className="text-left py-3 px-4 font-medium">Scheduled Time</th>
                  <th className="text-left py-3 px-4 font-medium">Duration</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSchedules.map((schedule) => (
                  <tr key={schedule.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <span className="font-medium text-blue-600 dark:text-blue-400">{schedule.id}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-gray-400" />
                        <span>{schedule.serviceTicket}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span>{schedule.technician}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>{schedule.scheduledDate}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span>{schedule.scheduledTime}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{schedule.estimatedDuration}</span>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(schedule.status)}
                    </td>
                    <td className="py-3 px-4">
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

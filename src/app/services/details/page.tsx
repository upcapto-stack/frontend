'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  Users,
  BarChart3,
  Settings,
  Building,
  Package,
  DollarSign,
  Calendar,
  Activity,
  Ticket,
  Phone,
  Mail,
  MapPin,
  User
} from 'lucide-react';

export default function ServiceTicketDetails() {
  const [ticketStatus, setTicketStatus] = useState('Open');
  const [ticketPriority, setTicketPriority] = useState('High');

  const handleComplete = () => {
    setTicketStatus('Completed');
    console.log('Ticket marked as completed');
  };

  const handleInProgress = () => {
    setTicketStatus('In Progress');
    console.log('Ticket status changed to in progress');
  };

  const handleUpdate = () => {
    console.log('Opening ticket update form');
    // Implement update functionality
  };

  const handleEmail = () => {
    console.log('Opening email composer');
    // Implement email functionality
  };

  const handleEdit = () => {
    console.log('Opening ticket edit form');
    // Implement edit functionality
  };

  const ticketData = {
    id: 'ST-001',
    created: '2024-01-15',
    status: 'Open',
    priority: 'High',
    customer: 'ABC Corporation',
    contact: 'John Smith',
    phone: '+91 98765 43210',
    serviceType: 'Maintenance',
    serviceDescription: 'Regular maintenance of HVAC system',
    serviceLocation: '123 Main Street, City, State',
    scheduledDate: '2024-01-20',
    assignedTechnician: 'John Doe'
  };

  const timeline = [
    {
      id: 1,
      date: '2024-01-15 10:30 AM',
      action: 'Ticket created by Admin',
      icon: Ticket,
      color: 'text-blue-500'
    },
    {
      id: 2,
      date: '2024-01-15 11:00 AM',
      action: 'Assigned to John Doe',
      icon: Users,
      color: 'text-green-500'
    },
    {
      id: 3,
      date: '2024-01-15 14:30 PM',
      action: 'Customer contacted by John Doe',
      icon: Phone,
      color: 'text-purple-500'
    },
    {
      id: 4,
      date: '2024-01-15 16:00 PM',
      action: 'Service scheduled for 2024-01-20',
      icon: Calendar,
      color: 'text-orange-500'
    },
    {
      id: 5,
      date: '2024-01-20 09:00 AM',
      action: 'Service in progress',
      icon: Clock,
      color: 'text-yellow-500'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Open':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Open</Badge>;
      case 'In Progress':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">In Progress</Badge>;
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>;
      case 'Pending':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Pending</Badge>;
      case 'Cancelled':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">High</Badge>;
      case 'Medium':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Medium</Badge>;
      case 'Low':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Low</Badge>;
      case 'Critical':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Critical</Badge>;
      case 'Emergency':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Emergency</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const handleStatusChange = (newStatus: string) => {
    setTicketStatus(newStatus);
  };

  const handlePriorityChange = (newPriority: string) => {
    setTicketPriority(newPriority);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Service Ticket Details</h1>
            <p className="text-gray-600 dark:text-gray-400">
              View and manage individual service tickets
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Edit className="mr-2 h-4 w-4" />
              Edit Ticket
            </Button>
            <Button>
              <CheckCircle className="mr-2 h-4 w-4" />
              Complete
            </Button>
          </div>
        </div>

        {/* Ticket Header */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Ticket className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Ticket Header</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Ticket #</p>
              <p className="text-lg font-bold">{ticketData.id}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Created</p>
              <p className="text-lg font-bold">{ticketData.created}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Status</p>
              <div className="flex items-center space-x-2">
                {getStatusBadge(ticketData.status)}
                <select
                  value={ticketStatus}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className="px-2 py-1 border border-gray-300 rounded text-sm"
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Priority</p>
              <div className="flex items-center space-x-2">
                {getPriorityBadge(ticketData.priority)}
                <select
                  value={ticketPriority}
                  onChange={(e) => handlePriorityChange(e.target.value)}
                  className="px-2 py-1 border border-gray-300 rounded text-sm"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                  <option value="Emergency">Emergency</option>
                </select>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Customer</p>
              <p className="text-lg font-bold">{ticketData.customer}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Contact</p>
              <p className="text-lg font-bold">{ticketData.contact}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Phone</p>
              <p className="text-lg font-bold">{ticketData.phone}</p>
            </div>
          </div>
        </Card>

        {/* Service Details */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <FileText className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Service Details</h3>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Service Type</p>
                <p className="text-lg font-bold">{ticketData.serviceType}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Scheduled Date</p>
                <p className="text-lg font-bold">{ticketData.scheduledDate}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Service Description</p>
              <p className="text-lg font-bold">{ticketData.serviceDescription}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Service Location</p>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <p className="text-lg font-bold">{ticketData.serviceLocation}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Assigned Technician</p>
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-gray-400" />
                <p className="text-lg font-bold">{ticketData.assignedTechnician}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Service Timeline */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Service Timeline</h3>
          </div>
          <div className="space-y-4">
            {timeline.map((item) => (
              <div key={item.id} className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <item.icon className={`h-5 w-5 ${item.color} mt-1`} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.action}</p>
                  <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Ticket Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Activity className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Ticket Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Button className="h-20 flex flex-col items-center justify-center space-y-2" onClick={handleComplete}>
              <CheckCircle className="h-6 w-6" />
              <span>Complete</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2" onClick={handleInProgress}>
              <Clock className="h-6 w-6" />
              <span>In Progress</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2" onClick={handleUpdate}>
              <FileText className="h-6 w-6" />
              <span>Update</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2" onClick={handleEmail}>
              <Mail className="h-6 w-6" />
              <span>Email</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2" onClick={handleEdit}>
              <Edit className="h-6 w-6" />
              <span>Edit</span>
            </Button>
          </div>
        </Card>

        {/* Customer Information */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Building className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Customer Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Building className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm font-medium">Company</p>
                  <p className="text-lg font-bold">{ticketData.customer}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm font-medium">Contact Person</p>
                  <p className="text-lg font-bold">{ticketData.contact}</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-lg font-bold">{ticketData.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-lg font-bold">john@abc.com</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

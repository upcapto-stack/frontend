'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Ticket, 
  Plus, 
  Search, 
  Building,
  Calendar,
  User,
  DollarSign,
  Save,
  Send,
  CheckCircle
} from 'lucide-react';

export default function CreateServiceTicket() {
  const [customer, setCustomer] = useState('');
  const [customerInfo, setCustomerInfo] = useState(null);
  const [serviceType, setServiceType] = useState('');
  const [priority, setPriority] = useState('');
  const [serviceDescription, setServiceDescription] = useState('');
  const [serviceLocation, setServiceLocation] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [assignedTechnician, setAssignedTechnician] = useState('');

  const customers = [
    'ABC Corporation',
    'XYZ Limited',
    'DEF Industries',
    'GHI Company',
    'JKL Corporation'
  ];

  const serviceTypes = [
    'Maintenance',
    'Repair',
    'Installation',
    'Support',
    'Inspection'
  ];

  const priorities = [
    'Low',
    'Medium',
    'High',
    'Critical',
    'Emergency'
  ];

  const technicians = [
    'John Doe',
    'Jane Smith',
    'Bob Wilson',
    'Alice Brown',
    'Mike Johnson'
  ];

  const handleCustomerSearch = (customerName: string) => {
    // Mock customer data - in real app, this would be an API call
    if (customerName === 'ABC Corporation') {
      setCustomerInfo({
        name: 'ABC Corporation',
        contact: 'John Smith',
        phone: '+91 98765 43210',
        email: 'john@abc.com',
        address: '123 Main Street, City, State'
      });
    }
  };

  const handleSaveTicket = () => {
    if (customer && serviceType && priority && serviceDescription && serviceLocation) {
        customer,
        serviceType,
        priority,
        serviceDescription,
        serviceLocation,
        scheduledDate,
        assignedTechnician
      });
    }
  };

  const handleSubmitTicket = () => {
    if (customer && serviceType && priority && serviceDescription && serviceLocation) {
        customer,
        serviceType,
        priority,
        serviceDescription,
        serviceLocation,
        scheduledDate,
        assignedTechnician
      });
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Create Service Ticket</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Create new service tickets for customers
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <Button>
              <Send className="mr-2 h-4 w-4" />
              Submit Ticket
            </Button>
          </div>
        </div>

        {/* Customer Information */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Building className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Customer Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Customer
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search and select customer..."
                  value={customer}
                  onChange={(e) => {
                    setCustomer(e.target.value);
                    handleCustomerSearch(e.target.value);
                  }}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Scheduled Date
              </label>
              <Input
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
              />
            </div>
          </div>
          
          {customerInfo && (
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Customer Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p><span className="font-medium">Name:</span> {customerInfo.name}</p>
                  <p><span className="font-medium">Contact:</span> {customerInfo.contact}</p>
                </div>
                <div>
                  <p><span className="font-medium">Phone:</span> {customerInfo.phone}</p>
                  <p><span className="font-medium">Email:</span> {customerInfo.email}</p>
                </div>
                <div>
                  <p><span className="font-medium">Address:</span> {customerInfo.address}</p>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Service Ticket Details */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Ticket className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Service Ticket Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Service Type
              </label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select service type</option>
                {serviceTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select priority</option>
                {priorities.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Service Description
              </label>
              <textarea
                placeholder="Enter service description"
                value={serviceDescription}
                onChange={(e) => setServiceDescription(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Service Location
              </label>
              <Input
                placeholder="Enter service location"
                value={serviceLocation}
                onChange={(e) => setServiceLocation(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Assigned Technician
              </label>
              <select
                value={assignedTechnician}
                onChange={(e) => setAssignedTechnician(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select technician</option>
                {technicians.map((tech) => (
                  <option key={tech} value={tech}>{tech}</option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Ticket Summary */}
        {customer && serviceType && priority && serviceDescription && serviceLocation && (
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <CheckCircle className="h-5 w-5 text-purple-500" />
              <h3 className="text-lg font-semibold">Ticket Summary</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Customer:</span>
                <span>{customer}</span>
              </div>
              <div className="flex justify-between">
                <span>Service Type:</span>
                <span>{serviceType}</span>
              </div>
              <div className="flex justify-between">
                <span>Priority:</span>
                <span className={`font-medium ${
                  priority === 'High' || priority === 'Critical' || priority === 'Emergency' 
                    ? 'text-red-600' 
                    : priority === 'Medium' 
                    ? 'text-yellow-600' 
                    : 'text-green-600'
                }`}>{priority}</span>
              </div>
              <div className="flex justify-between">
                <span>Location:</span>
                <span>{serviceLocation}</span>
              </div>
              {scheduledDate && (
                <div className="flex justify-between">
                  <span>Scheduled Date:</span>
                  <span>{scheduledDate}</span>
                </div>
              )}
              {assignedTechnician && (
                <div className="flex justify-between">
                  <span>Assigned Technician:</span>
                  <span>{assignedTechnician}</span>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-4">
          <Button variant="outline" onClick={handleSaveTicket}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button onClick={handleSubmitTicket}>
            <Send className="mr-2 h-4 w-4" />
            Submit Ticket
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}

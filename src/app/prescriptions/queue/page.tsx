'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  Search, 
  Filter,
  Eye,
  CheckCircle,
  X,
  AlertTriangle,
  User,
  Stethoscope,
  Pill,
  Calendar,
  Download,
  Print
} from 'lucide-react';

export default function PrescriptionQueue() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterDoctor, setFilterDoctor] = useState('all');
  const [selectedItems, setSelectedItems] = useState([]);

  const queueStats = [
    { title: 'Pending Review', value: '25', color: 'text-yellow-600' },
    { title: 'Pending Approval', value: '50', color: 'text-blue-600' },
    { title: 'Ready for Dispense', value: '75', color: 'text-green-600' },
    { title: 'Dispensed', value: '1,200', color: 'text-purple-600' }
  ];

  const prescriptions = [
    {
      id: 'RX-001',
      patient: 'John Doe',
      doctor: 'Dr. Smith',
      medication: 'Lisinopril 10mg',
      status: 'pending',
      priority: 'high',
      date: '2024-01-15',
      time: '10:30 AM'
    },
    {
      id: 'RX-002',
      patient: 'Jane Smith',
      doctor: 'Dr. Johnson',
      medication: 'Metformin 500mg',
      status: 'approved',
      priority: 'medium',
      date: '2024-01-15',
      time: '09:15 AM'
    },
    {
      id: 'RX-003',
      patient: 'Bob Wilson',
      doctor: 'Dr. Williams',
      medication: 'Amlodipine 5mg',
      status: 'ready',
      priority: 'low',
      date: '2024-01-15',
      time: '08:45 AM'
    },
    {
      id: 'RX-004',
      patient: 'Alice Brown',
      doctor: 'Dr. Davis',
      medication: 'Omeprazole 20mg',
      status: 'pending',
      priority: 'high',
      date: '2024-01-14',
      time: '16:20 PM'
    },
    {
      id: 'RX-005',
      patient: 'Mike Johnson',
      doctor: 'Dr. Wilson',
      medication: 'Atorvastatin 20mg',
      status: 'approved',
      priority: 'medium',
      date: '2024-01-14',
      time: '14:30 PM'
    }
  ];

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = prescription.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.medication.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || prescription.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || prescription.priority === filterPriority;
    const matchesDoctor = filterDoctor === 'all' || prescription.doctor === filterDoctor;
    return matchesSearch && matchesStatus && matchesPriority && matchesDoctor;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Approved</Badge>;
      case 'ready':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Ready</Badge>;
      case 'dispensed':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Dispensed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Medium</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'ready':
        return <AlertTriangle className="h-5 w-5 text-blue-500" />;
      case 'dispensed':
        return <CheckCircle className="h-5 w-5 text-purple-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const handleSelectItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(item => item !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedItems.length === filteredPrescriptions.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(filteredPrescriptions.map(p => p.id));
    }
  };

  const statuses = ['all', 'pending', 'approved', 'ready', 'dispensed'];
  const priorities = ['all', 'high', 'medium', 'low'];
  const doctors = ['all', 'Dr. Smith', 'Dr. Johnson', 'Dr. Williams', 'Dr. Davis', 'Dr. Wilson'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Prescription Queue</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage prescription approval and dispensing queue
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline">
              <Print className="mr-2 h-4 w-4" />
              Print
            </Button>
            <Button>
              <Filter className="mr-2 h-4 w-4" />
              Advanced Filter
            </Button>
          </div>
        </div>

        {/* Queue Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {queueStats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <Clock className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Filter Options */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search prescriptions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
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
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {priorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority === 'all' ? 'All Priorities' : priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </option>
                ))}
              </select>
              <select
                value={filterDoctor}
                onChange={(e) => setFilterDoctor(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {doctors.map((doctor) => (
                  <option key={doctor} value={doctor}>
                    {doctor === 'all' ? 'All Doctors' : doctor}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Prescription Queue Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Prescription Queue</h3>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedItems.length === filteredPrescriptions.length && filteredPrescriptions.length > 0}
                onChange={handleSelectAll}
                className="rounded border-gray-300"
              />
              <span className="text-sm text-gray-500">Select All</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Select</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Prescription ID</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Patient</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Doctor</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Medication</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Priority</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPrescriptions.map((prescription) => (
                  <tr key={prescription.id} className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(prescription.id)}
                        onChange={() => handleSelectItem(prescription.id)}
                        className="rounded border-gray-300"
                      />
                    </td>
                    <td className="py-3 px-4 font-medium">{prescription.id}</td>
                    <td className="py-3 px-4">{prescription.patient}</td>
                    <td className="py-3 px-4">{prescription.doctor}</td>
                    <td className="py-3 px-4">{prescription.medication}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(prescription.status)}
                        {getStatusBadge(prescription.status)}
                      </div>
                    </td>
                    <td className="py-3 px-4">{getPriorityBadge(prescription.priority)}</td>
                    <td className="py-3 px-4">
                      <div className="text-sm">
                        <p>{prescription.date}</p>
                        <p className="text-gray-500">{prescription.time}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        {prescription.status === 'pending' && (
                          <Button variant="outline" size="sm">
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                        )}
                        {prescription.status === 'approved' && (
                          <Button variant="outline" size="sm">
                            <Pill className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Bulk Actions */}
        {selectedItems.length > 0 && (
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">
                  {selectedItems.length} item(s) selected
                </span>
                <Button variant="outline" size="sm">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Approve
                </Button>
                <Button variant="outline" size="sm">
                  <X className="h-4 w-4 mr-1" />
                  Reject
                </Button>
                <Button variant="outline" size="sm">
                  <Pill className="h-4 w-4 mr-1" />
                  Dispense
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-1" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <Print className="h-4 w-4 mr-1" />
                  Print
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}

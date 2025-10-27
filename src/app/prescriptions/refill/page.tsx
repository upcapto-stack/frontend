'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  RefreshCw, 
  Search, 
  Filter,
  Eye,
  CheckCircle,
  X,
  Clock,
  AlertTriangle,
  User,
  Pill,
  Calendar,
  FileText,
  Plus
} from 'lucide-react';

export default function PrescriptionRefill() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [originalPrescription, setOriginalPrescription] = useState('');
  const [refillReason, setRefillReason] = useState('');
  const [refillQuantity, setRefillQuantity] = useState('');
  const [refillDate, setRefillDate] = useState('');
  const [notes, setNotes] = useState('');

  const refillStats = [
    { title: 'Total Refills', value: '500', color: 'text-blue-600' },
    { title: 'Pending Refills', value: '25', color: 'text-yellow-600' },
    { title: 'Approved Refills', value: '450', color: 'text-green-600' },
    { title: 'Rejected Refills', value: '25', color: 'text-red-600' }
  ];

  const refillRequests = [
    {
      id: 'RF-001',
      originalRx: 'RX-001',
      patient: 'John Doe',
      medication: 'Lisinopril 10mg',
      status: 'pending',
      date: '2024-01-15',
      reason: 'Medication finished',
      quantity: 30
    },
    {
      id: 'RF-002',
      originalRx: 'RX-002',
      patient: 'Jane Smith',
      medication: 'Metformin 500mg',
      status: 'approved',
      date: '2024-01-14',
      reason: 'Lost medication',
      quantity: 60
    },
    {
      id: 'RF-003',
      originalRx: 'RX-003',
      patient: 'Bob Wilson',
      medication: 'Amlodipine 5mg',
      status: 'rejected',
      date: '2024-01-13',
      reason: 'Early refill request',
      quantity: 30
    },
    {
      id: 'RF-004',
      originalRx: 'RX-004',
      patient: 'Alice Brown',
      medication: 'Omeprazole 20mg',
      status: 'pending',
      date: '2024-01-12',
      reason: 'Medication finished',
      quantity: 30
    },
    {
      id: 'RF-005',
      originalRx: 'RX-005',
      patient: 'Mike Johnson',
      medication: 'Atorvastatin 20mg',
      status: 'approved',
      date: '2024-01-11',
      reason: 'Medication finished',
      quantity: 30
    }
  ];

  const filteredRequests = refillRequests.filter(request => {
    const matchesSearch = request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.medication.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'rejected':
        return <X className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const refillReasons = [
    'Medication finished',
    'Lost medication',
    'Early refill request',
    'Dosage adjustment',
    'Other'
  ];

  const statuses = ['all', 'pending', 'approved', 'rejected'];

  const handleRequestRefill = () => {
  };

  const handleProcessRefill = (id: string) => {
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Prescription Refill</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Handle prescription refill requests
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Refill Request
            </Button>
          </div>
        </div>

        {/* Refill Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {refillStats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <RefreshCw className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Request Refill Form */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Plus className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Request Refill</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Original Prescription
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search and select original prescription..."
                  value={originalPrescription}
                  onChange={(e) => setOriginalPrescription(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Refill Reason
              </label>
              <select
                value={refillReason}
                onChange={(e) => setRefillReason(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select refill reason</option>
                {refillReasons.map((reason) => (
                  <option key={reason} value={reason}>{reason}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Refill Quantity
              </label>
              <Input
                placeholder="Enter refill quantity"
                value={refillQuantity}
                onChange={(e) => setRefillQuantity(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Refill Date
              </label>
              <Input
                type="date"
                value={refillDate}
                onChange={(e) => setRefillDate(e.target.value)}
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Notes
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Enter additional notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <div className="mt-4">
            <Button onClick={handleRequestRefill} className="w-full">
              <RefreshCw className="mr-2 h-4 w-4" />
              Request Refill
            </Button>
          </div>
        </Card>

        {/* Search and Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search refill requests..."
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
            </div>
          </div>
        </Card>

        {/* Refill Requests Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Refill Requests</h3>
            <Button variant="outline" size="sm">Export</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Refill ID</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Original RX</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Patient</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Medication</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.map((request) => (
                  <tr key={request.id} className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-3 px-4 font-medium">{request.id}</td>
                    <td className="py-3 px-4">{request.originalRx}</td>
                    <td className="py-3 px-4">{request.patient}</td>
                    <td className="py-3 px-4">{request.medication}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(request.status)}
                        {getStatusBadge(request.status)}
                      </div>
                    </td>
                    <td className="py-3 px-4">{request.date}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleProcessRefill(request.id)}
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Refill Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Refill Status Distribution</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Approved</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">450 refills</p>
                  <p className="text-xs text-gray-500">90.0%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">Pending</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">25 refills</p>
                  <p className="text-xs text-gray-500">5.0%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Rejected</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">25 refills</p>
                  <p className="text-xs text-gray-500">5.0%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Refill Requests</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">RF-001 - John Doe</p>
                  <p className="text-xs text-gray-500">Lisinopril 10mg • Pending</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">RF-002 - Jane Smith</p>
                  <p className="text-xs text-gray-500">Metformin 500mg • Approved</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <X className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">RF-003 - Bob Wilson</p>
                  <p className="text-xs text-gray-500">Amlodipine 5mg • Rejected</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">RF-004 - Alice Brown</p>
                  <p className="text-xs text-gray-500">Omeprazole 20mg • Pending</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">RF-005 - Mike Johnson</p>
                  <p className="text-xs text-gray-500">Atorvastatin 20mg • Approved</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

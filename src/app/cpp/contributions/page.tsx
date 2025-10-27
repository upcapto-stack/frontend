'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign, 
  Plus, 
  Search, 
  Filter,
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
  Calendar,
  Activity
} from 'lucide-react';

export default function CPPContributionProcessing() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [processingPeriod, setProcessingPeriod] = useState('');
  const [employeeFilter, setEmployeeFilter] = useState('all');
  const [contributionType, setContributionType] = useState('');

  const contributions = [
    {
      id: 'CONT-001',
      employee: 'John Doe',
      employeeId: 'EMP001',
      amount: 5000,
      employerAmount: 7500,
      total: 12500,
      date: '2024-01-15',
      status: 'processed',
      type: 'monthly'
    },
    {
      id: 'CONT-002',
      employee: 'Jane Smith',
      employeeId: 'EMP002',
      amount: 4000,
      employerAmount: 6000,
      total: 10000,
      date: '2024-01-15',
      status: 'pending',
      type: 'monthly'
    },
    {
      id: 'CONT-003',
      employee: 'Bob Wilson',
      employeeId: 'EMP003',
      amount: 6000,
      employerAmount: 9000,
      total: 15000,
      date: '2024-01-15',
      status: 'processed',
      type: 'monthly'
    },
    {
      id: 'CONT-004',
      employee: 'Alice Brown',
      employeeId: 'EMP004',
      amount: 3500,
      employerAmount: 5250,
      total: 8750,
      date: '2024-01-15',
      status: 'failed',
      type: 'monthly'
    },
    {
      id: 'CONT-005',
      employee: 'Mike Johnson',
      employeeId: 'EMP005',
      amount: 4500,
      employerAmount: 6750,
      total: 11250,
      date: '2024-01-15',
      status: 'processed',
      type: 'monthly'
    }
  ];

  const processingPeriods = [
    'January 2024',
    'February 2024',
    'March 2024',
    'April 2024',
    'May 2024'
  ];

  const employees = [
    'All Employees',
    'John Doe (EMP001)',
    'Jane Smith (EMP002)',
    'Bob Wilson (EMP003)',
    'Alice Brown (EMP004)',
    'Mike Johnson (EMP005)'
  ];

  const contributionTypes = [
    'All Types',
    'Monthly',
    'Arrears',
    'Bonus',
    'Special'
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'processed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Processed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleProcessContributions = () => {
      period: processingPeriod,
      employee: employeeFilter,
      type: contributionType
    });
  };

  const handleGenerateReport = () => {
  };

  const filteredContributions = contributions.filter(contribution => {
    const matchesSearch = contribution.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contribution.employee.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contribution.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || contribution.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const totalEmployeeContribution = contributions.reduce((sum, contribution) => sum + contribution.amount, 0);
  const totalEmployerContribution = contributions.reduce((sum, contribution) => sum + contribution.employerAmount, 0);
  const totalCPPContribution = totalEmployeeContribution + totalEmployerContribution;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">CPP Contribution Processing</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Process monthly CPP contributions
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
            <Button>
              <DollarSign className="mr-2 h-4 w-4" />
              Process Contributions
            </Button>
          </div>
        </div>

        {/* Contribution Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Processed</p>
                <p className="text-2xl font-bold text-blue-600">1,200</p>
              </div>
              <CheckCircle className="h-8 w-8 text-blue-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Process</p>
                <p className="text-2xl font-bold text-yellow-600">50</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Failed Process</p>
                <p className="text-2xl font-bold text-red-600">25</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Success Rate</p>
                <p className="text-2xl font-bold text-green-600">95%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </Card>
        </div>

        {/* Process Contributions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <DollarSign className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Process Contributions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Processing Period
              </label>
              <select
                value={processingPeriod}
                onChange={(e) => setProcessingPeriod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select processing period</option>
                {processingPeriods.map((period) => (
                  <option key={period} value={period}>{period}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Employee Filter
              </label>
              <select
                value={employeeFilter}
                onChange={(e) => setEmployeeFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {employees.map((emp) => (
                  <option key={emp} value={emp}>{emp}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Contribution Type
              </label>
              <select
                value={contributionType}
                onChange={(e) => setContributionType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {contributionTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center justify-end mt-4">
            <Button onClick={handleProcessContributions}>
              <DollarSign className="mr-2 h-4 w-4" />
              Process Contributions
            </Button>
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
                  placeholder="Search contributions..."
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
                <option value="processed">Processed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Contributions Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Contributions</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {filteredContributions.length} contributions found
              </span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Contribution ID</th>
                  <th className="text-left py-3 px-4 font-medium">Employee</th>
                  <th className="text-left py-3 px-4 font-medium">Employee Amount</th>
                  <th className="text-left py-3 px-4 font-medium">Employer Amount</th>
                  <th className="text-left py-3 px-4 font-medium">Total</th>
                  <th className="text-left py-3 px-4 font-medium">Date</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContributions.map((contribution) => (
                  <tr key={contribution.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <span className="font-medium text-blue-600 dark:text-blue-400">{contribution.id}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="font-medium">{contribution.employee}</p>
                          <p className="text-sm text-gray-500">{contribution.employeeId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span>₹{contribution.amount.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span>₹{contribution.employerAmount.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium">₹{contribution.total.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>{contribution.date}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(contribution.status)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <AlertTriangle className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Contribution Summary */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Contribution Summary</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Total Employees:</span>
              <span>{contributions.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Employee Contribution:</span>
              <span>₹{totalEmployeeContribution.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Employer Contribution:</span>
              <span>₹{totalEmployerContribution.toLocaleString()}</span>
            </div>
            <hr className="border-gray-200 dark:border-gray-700" />
            <div className="flex justify-between font-bold text-lg">
              <span>Total CPP Contribution:</span>
              <span>₹{totalCPPContribution.toLocaleString()}</span>
            </div>
          </div>
          <div className="flex items-center justify-end mt-4">
            <Button onClick={handleGenerateReport}>
              <FileText className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

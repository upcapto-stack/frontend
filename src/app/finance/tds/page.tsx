'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign, 
  FileText, 
  Download, 
  Upload, 
  Search, 
  Filter,
  Calendar,
  User,
  Building,
  AlertTriangle,
  CheckCircle,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

export default function TDSManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterYear, setFilterYear] = useState('2024');

  const tdsRecords = [
    {
      id: 1,
      employeeName: 'John Smith',
      employeeId: 'EMP001',
      panNumber: 'ABCDE1234F',
      tdsAmount: 15000,
      taxRate: 10,
      financialYear: '2023-24',
      quarter: 'Q4',
      status: 'paid',
      dueDate: '2024-01-31',
      paidDate: '2024-01-25',
      challanNumber: 'CHL001234'
    },
    {
      id: 2,
      employeeName: 'Emily Davis',
      employeeId: 'EMP002',
      panNumber: 'FGHIJ5678K',
      tdsAmount: 25000,
      taxRate: 15,
      financialYear: '2023-24',
      quarter: 'Q4',
      status: 'pending',
      dueDate: '2024-01-31',
      paidDate: null,
      challanNumber: null
    },
    {
      id: 3,
      employeeName: 'David Wilson',
      employeeId: 'EMP003',
      panNumber: 'KLMNO9012P',
      tdsAmount: 12000,
      taxRate: 10,
      financialYear: '2023-24',
      quarter: 'Q3',
      status: 'overdue',
      dueDate: '2023-12-31',
      paidDate: null,
      challanNumber: null
    },
    {
      id: 4,
      employeeName: 'Sarah Johnson',
      employeeId: 'EMP004',
      panNumber: 'PQRST3456U',
      tdsAmount: 30000,
      taxRate: 20,
      financialYear: '2023-24',
      quarter: 'Q4',
      status: 'paid',
      dueDate: '2024-01-31',
      paidDate: '2024-01-20',
      challanNumber: 'CHL001235'
    }
  ];

  const filteredRecords = tdsRecords.filter(record => {
    const matchesSearch = record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.panNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesYear = record.financialYear.includes(filterYear);
    return matchesSearch && matchesYear;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Paid</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const stats = [
    { title: 'Total TDS Amount', value: '₹82,000', color: 'text-blue-600' },
    { title: 'Paid Amount', value: '₹45,000', color: 'text-green-600' },
    { title: 'Pending Amount', value: '₹25,000', color: 'text-yellow-600' },
    { title: 'Overdue Amount', value: '₹12,000', color: 'text-red-600' }
  ];

  const financialYears = ['2024', '2023', '2022', '2021'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">TDS Management</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage Tax Deducted at Source (TDS) records and payments
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Import TDS
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <FileText className="mr-2 h-4 w-4" />
              Generate TDS Certificate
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
                <DollarSign className="h-8 w-8 text-gray-400" />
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
                  placeholder="Search by employee name, ID, or PAN number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {financialYears.map((year) => (
                  <option key={year} value={year}>
                    FY {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* TDS Records */}
        <div className="space-y-4">
          {filteredRecords.map((record) => (
            <Card key={record.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-gray-500" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{record.employeeName}</h3>
                      {getStatusBadge(record.status)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {record.employeeId} • PAN: {record.panNumber}
                    </p>
                    <p className="text-sm text-gray-500">
                      FY: {record.financialYear} • {record.quarter}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">TDS Amount</p>
                    <p className="text-lg font-bold">₹{record.tdsAmount.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Tax Rate</p>
                    <p className="text-lg font-bold">{record.taxRate}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Due Date</p>
                    <p className="text-sm font-medium">{record.dueDate}</p>
                  </div>
                  <div className="flex space-x-2">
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
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Challan Number</p>
                    <p className="text-sm">{record.challanNumber || 'Not generated'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Paid Date</p>
                    <p className="text-sm">{record.paidDate || 'Not paid'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Status</p>
                    <div className="flex items-center space-x-1">
                      {record.status === 'paid' && <CheckCircle className="h-4 w-4 text-green-500" />}
                      {record.status === 'pending' && <AlertTriangle className="h-4 w-4 text-yellow-500" />}
                      {record.status === 'overdue' && <AlertTriangle className="h-4 w-4 text-red-500" />}
                      <span className="text-sm capitalize">{record.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* TDS Reports */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">TDS Reports</h3>
            <Button variant="outline" size="sm">Generate All Reports</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="font-medium">Form 16</p>
                  <p className="text-sm text-gray-500">Employee TDS certificates</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Building className="h-8 w-8 text-green-500" />
                <div>
                  <p className="font-medium">Form 24Q</p>
                  <p className="text-sm text-gray-500">Quarterly TDS returns</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <DollarSign className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="font-medium">TDS Summary</p>
                  <p className="text-sm text-gray-500">Annual TDS summary</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

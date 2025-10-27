'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Download, 
  Search, 
  Filter,
  BarChart3,
  PieChart,
  TrendingUp,
  Building,
  DollarSign,
  Calendar,
  Mail,
  Printer,
  Eye
} from 'lucide-react';

export default function PurchaseReports() {
  const [selectedReport, setSelectedReport] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [vendorFilter, setVendorFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reportFormat, setReportFormat] = useState('pdf');

  const reportTypes = [
    {
      id: 'purchase-summary',
      name: 'Purchase Summary',
      description: 'Overall purchase statistics and trends',
      icon: BarChart3,
      color: 'text-blue-600'
    },
    {
      id: 'vendor-analysis',
      name: 'Vendor Analysis',
      description: 'Vendor performance and spending analysis',
      icon: Building,
      color: 'text-green-600'
    },
    {
      id: 'item-analysis',
      name: 'Item Analysis',
      description: 'Item-wise purchase analysis and trends',
      icon: PieChart,
      color: 'text-purple-600'
    },
    {
      id: 'cost-analysis',
      name: 'Cost Analysis',
      description: 'Cost breakdown and savings analysis',
      icon: DollarSign,
      color: 'text-orange-600'
    },
    {
      id: 'approval-report',
      name: 'Approval Report',
      description: 'Purchase approval workflow analysis',
      icon: TrendingUp,
      color: 'text-red-600'
    },
    {
      id: 'delivery-report',
      name: 'Delivery Report',
      description: 'Delivery performance and tracking',
      icon: Calendar,
      color: 'text-cyan-600'
    },
    {
      id: 'payment-report',
      name: 'Payment Report',
      description: 'Payment status and financial analysis',
      icon: DollarSign,
      color: 'text-yellow-600'
    },
    {
      id: 'custom-report',
      name: 'Custom Report',
      description: 'Create custom reports with filters',
      icon: FileText,
      color: 'text-gray-600'
    }
  ];

  const vendors = [
    'All Vendors',
    'ABC Corporation',
    'XYZ Limited',
    'DEF Industries',
    'GHI Company',
    'JKL Corporation'
  ];

  const departments = [
    'All Departments',
    'IT',
    'HR',
    'Finance',
    'Operations',
    'Marketing'
  ];

  const statuses = [
    'All Status',
    'Pending',
    'Approved',
    'Completed',
    'Rejected'
  ];

  const formats = [
    { value: 'pdf', label: 'PDF' },
    { value: 'excel', label: 'Excel' },
    { value: 'csv', label: 'CSV' },
    { value: 'email', label: 'Email' },
    { value: 'print', label: 'Print' }
  ];

  const handleGenerateReport = () => {
    if (selectedReport && dateFrom && dateTo) {
        report: selectedReport,
        dateFrom,
        dateTo,
        vendor: vendorFilter,
        department: departmentFilter,
        status: statusFilter,
        format: reportFormat
      });
    }
  };

  const handleDownloadReport = (reportId: string) => {
  };

  const handleEmailReport = (reportId: string) => {
  };

  const handlePrintReport = (reportId: string) => {
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Purchase Reports</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Generate purchase and procurement reports
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export All
            </Button>
            <Button variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Email Reports
            </Button>
          </div>
        </div>

        {/* Report Types */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <FileText className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Report Types</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reportTypes.map((report) => (
              <div
                key={report.id}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedReport === report.id
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                onClick={() => setSelectedReport(report.id)}
              >
                <div className="flex items-center space-x-3">
                  <report.icon className={`h-6 w-6 ${report.color}`} />
                  <div>
                    <h4 className="font-medium">{report.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{report.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Report Filters */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Report Filters</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Date Range
              </label>
              <div className="flex items-center space-x-2">
                <Input
                  type="date"
                  placeholder="From"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                />
                <span className="text-gray-500">to</span>
                <Input
                  type="date"
                  placeholder="To"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Vendor
              </label>
              <select
                value={vendorFilter}
                onChange={(e) => setVendorFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {vendors.map((vendor) => (
                  <option key={vendor} value={vendor}>{vendor}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Department
              </label>
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Report Format
              </label>
              <select
                value={reportFormat}
                onChange={(e) => setReportFormat(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {formats.map((format) => (
                  <option key={format.value} value={format.value}>{format.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center justify-end mt-4">
            <Button onClick={handleGenerateReport}>
              <FileText className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
          </div>
        </Card>

        {/* Purchase Summary */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Purchase Summary</h3>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Purchase Orders</p>
                <p className="text-2xl font-bold text-blue-600">1,250</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Value</p>
                <p className="text-2xl font-bold text-green-600">₹5,200,000</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Average Order Value</p>
                <p className="text-2xl font-bold text-purple-600">₹4,160</p>
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="font-medium mb-3">Top Vendors by Value</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Building className="h-4 w-4 text-blue-500" />
                    <span className="font-medium">ABC Corporation</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹1,200,000</p>
                    <p className="text-sm text-gray-500">23% of total</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Building className="h-4 w-4 text-green-500" />
                    <span className="font-medium">XYZ Limited</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹800,000</p>
                    <p className="text-sm text-gray-500">15% of total</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Building className="h-4 w-4 text-purple-500" />
                    <span className="font-medium">DEF Industries</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹600,000</p>
                    <p className="text-sm text-gray-500">12% of total</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Building className="h-4 w-4 text-orange-500" />
                    <span className="font-medium">GHI Company</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹400,000</p>
                    <p className="text-sm text-gray-500">8% of total</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Building className="h-4 w-4 text-yellow-500" />
                    <span className="font-medium">JKL Corporation</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹300,000</p>
                    <p className="text-sm text-gray-500">6% of total</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Report Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Download className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Report Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => handleDownloadReport('purchase-summary')}
            >
              <Download className="h-6 w-6" />
              <span>Download PDF</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => handleEmailReport('purchase-summary')}
            >
              <Mail className="h-6 w-6" />
              <span>Email Report</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => handlePrintReport('purchase-summary')}
            >
              <Printer className="h-6 w-6" />
              <span>Print Report</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => handleDownloadReport('vendor-analysis')}
            >
              <Eye className="h-6 w-6" />
              <span>View Details</span>
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

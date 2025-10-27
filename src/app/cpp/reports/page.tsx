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
  Mail,
  Printer
} from 'lucide-react';

export default function CPPReports() {
  const [selectedReport, setSelectedReport] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [employeeFilter, setEmployeeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reportFormat, setReportFormat] = useState('pdf');

  const reportTypes = [
    {
      id: 'cpp-summary',
      name: 'CPP Summary',
      description: 'Overall CPP statistics and summary',
      icon: BarChart3,
      color: 'text-blue-600'
    },
    {
      id: 'contribution-report',
      name: 'Contribution Report',
      description: 'Detailed contribution analysis',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      id: 'transfer-report',
      name: 'Transfer Report',
      description: 'CPP transfer analysis and tracking',
      icon: Package,
      color: 'text-purple-600'
    },
    {
      id: 'employee-report',
      name: 'Employee Report',
      description: 'Individual employee CPP reports',
      icon: Users,
      color: 'text-orange-600'
    },
    {
      id: 'compliance-report',
      name: 'Compliance Report',
      description: 'CPP compliance and audit reports',
      icon: CheckCircle,
      color: 'text-red-600'
    },
    {
      id: 'audit-report',
      name: 'Audit Report',
      description: 'Comprehensive audit trail reports',
      icon: AlertTriangle,
      color: 'text-cyan-600'
    },
    {
      id: 'custom-report',
      name: 'Custom Report',
      description: 'Create custom reports with filters',
      icon: FileText,
      color: 'text-gray-600'
    },
    {
      id: 'export-report',
      name: 'Export Report',
      description: 'Export data in various formats',
      icon: Download,
      color: 'text-yellow-600'
    }
  ];

  const employees = [
    'All Employees',
    'John Doe (EMP001)',
    'Jane Smith (EMP002)',
    'Bob Wilson (EMP003)',
    'Alice Brown (EMP004)',
    'Mike Johnson (EMP005)'
  ];

  const statuses = [
    'All Status',
    'Active',
    'Pending',
    'Completed',
    'Failed'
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
        employee: employeeFilter,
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
            <h1 className="text-3xl font-bold">CPP Reports</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Generate comprehensive CPP reports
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
                Employee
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

        {/* CPP Summary */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">CPP Summary</h3>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total CPP Balance</p>
                <p className="text-2xl font-bold text-blue-600">₹45,000,000</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Employee Contribution</p>
                <p className="text-2xl font-bold text-green-600">₹15,000,000</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Employer Contribution</p>
                <p className="text-2xl font-bold text-purple-600">₹22,500,000</p>
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="font-medium mb-3">Additional Statistics</h4>
              <div className="space-y-2">
                <div className="flex justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <span className="font-medium">Total Interest Earned</span>
                  <span className="font-bold">₹7,500,000</span>
                </div>
                <div className="flex justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <span className="font-medium">Monthly Contribution</span>
                  <span className="font-bold">₹2,500,000</span>
                </div>
                <div className="flex justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <span className="font-medium">Average Employee Contribution</span>
                  <span className="font-bold">₹1,000</span>
                </div>
                <div className="flex justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <span className="font-medium">Average Employer Contribution</span>
                  <span className="font-bold">₹1,500</span>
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
              onClick={() => handleDownloadReport('cpp-summary')}
            >
              <Download className="h-6 w-6" />
              <span>Download PDF</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => handleEmailReport('cpp-summary')}
            >
              <Mail className="h-6 w-6" />
              <span>Email Report</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => handlePrintReport('cpp-summary')}
            >
              <Printer className="h-6 w-6" />
              <span>Print Report</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => handleDownloadReport('contribution-report')}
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

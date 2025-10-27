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
  Upload,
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

export default function ServiceReports() {
  const [selectedReport, setSelectedReport] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [technicianFilter, setTechnicianFilter] = useState('all');
  const [serviceTypeFilter, setServiceTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reportFormat, setReportFormat] = useState('pdf');

  const reportTypes = [
    {
      id: 'service-summary',
      name: 'Service Summary',
      description: 'Overall service statistics and summary',
      icon: BarChart3,
      color: 'text-blue-600'
    },
    {
      id: 'technician-report',
      name: 'Technician Report',
      description: 'Technician performance analysis',
      icon: Users,
      color: 'text-green-600'
    },
    {
      id: 'customer-report',
      name: 'Customer Report',
      description: 'Customer service analysis',
      icon: Building,
      color: 'text-purple-600'
    },
    {
      id: 'revenue-report',
      name: 'Revenue Report',
      description: 'Service revenue analysis',
      icon: DollarSign,
      color: 'text-orange-600'
    },
    {
      id: 'performance-report',
      name: 'Performance Report',
      description: 'Service performance metrics',
      icon: TrendingUp,
      color: 'text-red-600'
    },
    {
      id: 'compliance-report',
      name: 'Compliance Report',
      description: 'Service compliance analysis',
      icon: CheckCircle,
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

  const technicians = [
    'All Technicians',
    'John Doe',
    'Jane Smith',
    'Bob Wilson',
    'Alice Brown',
    'Mike Johnson'
  ];

  const serviceTypes = [
    'All Types',
    'Maintenance',
    'Repair',
    'Installation',
    'Support',
    'Inspection'
  ];

  const statuses = [
    'All Status',
    'Open',
    'In Progress',
    'Completed',
    'Pending',
    'Cancelled'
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
        technician: technicianFilter,
        serviceType: serviceTypeFilter,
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
            <h1 className="text-3xl font-bold">Service Reports</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Generate comprehensive service reports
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
                Technician
              </label>
              <select
                value={technicianFilter}
                onChange={(e) => setTechnicianFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {technicians.map((tech) => (
                  <option key={tech} value={tech}>{tech}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Service Type
              </label>
              <select
                value={serviceTypeFilter}
                onChange={(e) => setServiceTypeFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {serviceTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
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

        {/* Service Summary */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Service Summary</h3>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Services</p>
                <p className="text-2xl font-bold text-blue-600">2,500</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</p>
                <p className="text-2xl font-bold text-green-600">₹15,000,000</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Average Service Value</p>
                <p className="text-2xl font-bold text-purple-600">₹6,000</p>
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="font-medium mb-3">Service Types</h4>
              <div className="space-y-2">
                <div className="flex justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <span className="font-medium">Maintenance</span>
                  <span className="font-bold">1,000 (40%)</span>
                </div>
                <div className="flex justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <span className="font-medium">Repair</span>
                  <span className="font-bold">800 (32%)</span>
                </div>
                <div className="flex justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <span className="font-medium">Installation</span>
                  <span className="font-bold">400 (16%)</span>
                </div>
                <div className="flex justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <span className="font-medium">Support</span>
                  <span className="font-bold">300 (12%)</span>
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
              onClick={() => handleDownloadReport('service-summary')}
            >
              <Download className="h-6 w-6" />
              <span>Download PDF</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => handleEmailReport('service-summary')}
            >
              <Mail className="h-6 w-6" />
              <span>Email Report</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => handlePrintReport('service-summary')}
            >
              <Printer className="h-6 w-6" />
              <span>Print Report</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={() => handleDownloadReport('technician-report')}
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

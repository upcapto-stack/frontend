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

export default function CPPStatementGeneration() {
  const [statementType, setStatementType] = useState('');
  const [statementPeriod, setStatementPeriod] = useState('');
  const [employeeFilter, setEmployeeFilter] = useState('all');
  const [statementFormat, setStatementFormat] = useState('pdf');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const statementTypes = [
    'Monthly Statement',
    'Quarterly Statement',
    'Annual Statement',
    'Custom Period Statement'
  ];

  const statementPeriods = [
    'January 2024',
    'February 2024',
    'March 2024',
    'Q1 2024',
    'Q2 2024',
    'Q3 2024',
    'Q4 2024',
    '2024'
  ];

  const employees = [
    'All Employees',
    'John Doe (EMP001)',
    'Jane Smith (EMP002)',
    'Bob Wilson (EMP003)',
    'Alice Brown (EMP004)',
    'Mike Johnson (EMP005)'
  ];

  const formats = [
    { value: 'pdf', label: 'PDF' },
    { value: 'excel', label: 'Excel' },
    { value: 'csv', label: 'CSV' },
    { value: 'email', label: 'Email' },
    { value: 'print', label: 'Print' }
  ];

  const handleGenerateStatement = () => {
    if (statementType && statementPeriod) {
        type: statementType,
        period: statementPeriod,
        employee: employeeFilter,
        format: statementFormat,
        dateFrom,
        dateTo
      });
    }
  };

  const handleDownloadStatement = () => {
  };

  const handleEmailStatement = () => {
  };

  const handlePrintStatement = () => {
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">CPP Statement Generation</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Generate CPP statements for employees
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download All
            </Button>
            <Button variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Email All
            </Button>
          </div>
        </div>

        {/* Statement Options */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <FileText className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Statement Options</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Statement Type
              </label>
              <select
                value={statementType}
                onChange={(e) => setStatementType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select statement type</option>
                {statementTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Statement Period
              </label>
              <select
                value={statementPeriod}
                onChange={(e) => setStatementPeriod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select statement period</option>
                {statementPeriods.map((period) => (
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
                Statement Format
              </label>
              <select
                value={statementFormat}
                onChange={(e) => setStatementFormat(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {formats.map((format) => (
                  <option key={format.value} value={format.value}>{format.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center justify-end mt-4">
            <Button onClick={handleGenerateStatement}>
              <FileText className="mr-2 h-4 w-4" />
              Generate Statement
            </Button>
          </div>
        </Card>

        {/* Statement Preview */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Eye className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Statement Preview</h3>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8">
            <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-sm">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold">CPP Statement</h3>
                <p className="text-gray-600 dark:text-gray-400">Employee: John Doe (EMP001)</p>
                <p className="text-gray-600 dark:text-gray-400">Period: January 2024</p>
                <p className="text-gray-600 dark:text-gray-400">CPP Account: 1234567890</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="font-medium">Employee Contribution:</span>
                  <span>₹5,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Employer Contribution:</span>
                  <span>₹7,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Total Contribution:</span>
                  <span className="font-bold">₹12,500</span>
                </div>
                <hr className="border-gray-200 dark:border-gray-700" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Balance:</span>
                  <span>₹125,000</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Statement Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Download className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Statement Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={handleDownloadStatement}
            >
              <Download className="h-6 w-6" />
              <span>Download PDF</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={handleEmailStatement}
            >
              <Mail className="h-6 w-6" />
              <span>Email Statement</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              onClick={handlePrintStatement}
            >
              <Printer className="h-6 w-6" />
              <span>Print Statement</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
            >
              <Eye className="h-6 w-6" />
              <span>View Details</span>
            </Button>
          </div>
        </Card>

        {/* Statement History */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="h-5 w-5 text-gray-500" />
            <h3 className="text-lg font-semibold">Statement History</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <FileText className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Monthly statement generated</p>
                <p className="text-xs text-gray-500">Today, 10:30 AM</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">January 2024 statement for John Doe</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <FileText className="h-4 w-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Quarterly statement generated</p>
                <p className="text-xs text-gray-500">Yesterday, 14:30 PM</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Q4 2023 statement for all employees</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                <FileText className="h-4 w-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Annual statement generated</p>
                <p className="text-xs text-gray-500">Last week</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">2023 annual statement for all employees</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

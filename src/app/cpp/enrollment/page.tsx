'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  User, 
  Plus, 
  Search, 
  Building,
  Calendar,
  CreditCard,
  DollarSign,
  Save,
  Send,
  CheckCircle
} from 'lucide-react';

export default function EmployeeCPPEnrollment() {
  const [employee, setEmployee] = useState('');
  const [employeeInfo, setEmployeeInfo] = useState(null);
  const [enrollmentDate, setEnrollmentDate] = useState('');
  const [contributionRate, setContributionRate] = useState('');
  const [employerRate, setEmployerRate] = useState('');
  const [cppAccountNumber, setCppAccountNumber] = useState('');
  const [bankDetails, setBankDetails] = useState('');

  const employees = [
    'John Doe (EMP001)',
    'Jane Smith (EMP002)',
    'Bob Wilson (EMP003)',
    'Alice Brown (EMP004)',
    'Mike Johnson (EMP005)'
  ];

  const contributionRates = [
    '8%',
    '10%',
    '12%',
    '15%',
    '20%'
  ];

  const employerRates = [
    '8%',
    '10%',
    '12%',
    '15%',
    '20%'
  ];

  const handleEmployeeSearch = (employeeName: string) => {
    // Mock employee data - in real app, this would be an API call
    if (employeeName === 'John Doe (EMP001)') {
      setEmployeeInfo({
        name: 'John Doe',
        id: 'EMP001',
        department: 'IT',
        position: 'Software Engineer',
        salary: 50000,
        joinDate: '2023-01-15'
      });
    }
  };

  const handleSaveEnrollment = () => {
    if (employee && enrollmentDate && contributionRate && employerRate && cppAccountNumber) {
        employee,
        enrollmentDate,
        contributionRate,
        employerRate,
        cppAccountNumber,
        bankDetails
      });
    }
  };

  const handleSubmitEnrollment = () => {
    if (employee && enrollmentDate && contributionRate && employerRate && cppAccountNumber) {
        employee,
        enrollmentDate,
        contributionRate,
        employerRate,
        cppAccountNumber,
        bankDetails
      });
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Employee CPP Enrollment</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Enroll employees in CPP scheme
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <Button>
              <Send className="mr-2 h-4 w-4" />
              Submit Enrollment
            </Button>
          </div>
        </div>

        {/* Employee Information */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <User className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Employee Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Employee
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search and select employee..."
                  value={employee}
                  onChange={(e) => {
                    setEmployee(e.target.value);
                    handleEmployeeSearch(e.target.value);
                  }}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Enrollment Date
              </label>
              <Input
                type="date"
                value={enrollmentDate}
                onChange={(e) => setEnrollmentDate(e.target.value)}
              />
            </div>
          </div>
          
          {employeeInfo && (
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Employee Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p><span className="font-medium">Name:</span> {employeeInfo.name}</p>
                  <p><span className="font-medium">ID:</span> {employeeInfo.id}</p>
                </div>
                <div>
                  <p><span className="font-medium">Department:</span> {employeeInfo.department}</p>
                  <p><span className="font-medium">Position:</span> {employeeInfo.position}</p>
                </div>
                <div>
                  <p><span className="font-medium">Salary:</span> ₹{employeeInfo.salary.toLocaleString()}</p>
                  <p><span className="font-medium">Join Date:</span> {employeeInfo.joinDate}</p>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* CPP Enrollment Details */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <CreditCard className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">CPP Enrollment Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                CPP Contribution Rate
              </label>
              <select
                value={contributionRate}
                onChange={(e) => setContributionRate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select contribution rate</option>
                {contributionRates.map((rate) => (
                  <option key={rate} value={rate}>{rate}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Employer Contribution Rate
              </label>
              <select
                value={employerRate}
                onChange={(e) => setEmployerRate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select employer rate</option>
                {employerRates.map((rate) => (
                  <option key={rate} value={rate}>{rate}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                CPP Account Number
              </label>
              <Input
                placeholder="Enter CPP account number"
                value={cppAccountNumber}
                onChange={(e) => setCppAccountNumber(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Bank Details
              </label>
              <Input
                placeholder="Enter bank details"
                value={bankDetails}
                onChange={(e) => setBankDetails(e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Contribution Summary */}
        {employeeInfo && contributionRate && employerRate && (
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <DollarSign className="h-5 w-5 text-purple-500" />
              <h3 className="text-lg font-semibold">Contribution Summary</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Employee Salary:</span>
                <span>₹{employeeInfo.salary.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Employee Contribution ({contributionRate}):</span>
                <span>₹{(employeeInfo.salary * parseFloat(contributionRate) / 100).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Employer Contribution ({employerRate}):</span>
                <span>₹{(employeeInfo.salary * parseFloat(employerRate) / 100).toLocaleString()}</span>
              </div>
              <hr className="border-gray-200 dark:border-gray-700" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total Monthly Contribution:</span>
                <span>₹{((employeeInfo.salary * parseFloat(contributionRate) / 100) + (employeeInfo.salary * parseFloat(employerRate) / 100)).toLocaleString()}</span>
              </div>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-4">
          <Button variant="outline" onClick={handleSaveEnrollment}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button onClick={handleSubmitEnrollment}>
            <Send className="mr-2 h-4 w-4" />
            Submit Enrollment
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}

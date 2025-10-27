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
  Calendar,
  Filter,
  BarChart3,
  PieChart,
  TrendingUp,
  Users,
  Pill,
  AlertTriangle,
  CheckCircle,
  Clock,
  Mail,
  Printer
} from 'lucide-react';

export default function PrescriptionReports() {
  const [selectedReport, setSelectedReport] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [selectedDoctor, setSelectedDoctor] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState('all');
  const [selectedMedication, setSelectedMedication] = useState('all');
  const [reportFormat, setReportFormat] = useState('PDF');

  const reportTypes = [
    {
      id: 'prescription-summary',
      name: 'Prescription Summary',
      description: 'Comprehensive prescription performance analysis',
      icon: FileText,
      color: 'text-blue-600'
    },
    {
      id: 'medication-usage',
      name: 'Medication Usage',
      description: 'Medication usage patterns and trends',
      icon: Pill,
      color: 'text-green-600'
    },
    {
      id: 'doctor-activity',
      name: 'Doctor Activity',
      description: 'Doctor prescription activity and performance',
      icon: Users,
      color: 'text-purple-600'
    },
    {
      id: 'patient-history',
      name: 'Patient History',
      description: 'Patient prescription history and patterns',
      icon: Users,
      color: 'text-orange-600'
    },
    {
      id: 'drug-interactions',
      name: 'Drug Interactions',
      description: 'Drug interaction reports and safety analysis',
      icon: AlertTriangle,
      color: 'text-red-600'
    },
    {
      id: 'inventory-report',
      name: 'Inventory Report',
      description: 'Medication inventory and stock analysis',
      icon: BarChart3,
      color: 'text-cyan-600'
    },
    {
      id: 'compliance',
      name: 'Compliance',
      description: 'Patient compliance and adherence reports',
      icon: CheckCircle,
      color: 'text-indigo-600'
    },
    {
      id: 'custom-report',
      name: 'Custom Report',
      description: 'Create custom reports with specific criteria',
      icon: FileText,
      color: 'text-gray-600'
    }
  ];

  const doctors = ['all', 'Dr. Smith', 'Dr. Johnson', 'Dr. Williams', 'Dr. Davis', 'Dr. Wilson'];
  const patients = ['all', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice Brown', 'Mike Johnson'];
  const medications = ['all', 'Lisinopril', 'Metformin', 'Amlodipine', 'Omeprazole', 'Atorvastatin'];
  const formats = ['PDF', 'Excel', 'CSV', 'Email', 'Print'];

  const handleGenerateReport = () => {
      report: selectedReport,
      dateRange,
      doctor: selectedDoctor,
      patient: selectedPatient,
      medication: selectedMedication,
      format: reportFormat
    });
  };

  const prescriptionSummary = {
    totalPrescriptions: 2500,
    activePrescriptions: 1800,
    pendingApproval: 150,
    expiredPrescriptions: 75,
    topMedications: [
      { name: 'Lisinopril', count: 150, percentage: 12 },
      { name: 'Metformin', count: 120, percentage: 10 },
      { name: 'Amlodipine', count: 100, percentage: 8 },
      { name: 'Omeprazole', count: 90, percentage: 7 },
      { name: 'Atorvastatin', count: 80, percentage: 6 }
    ]
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Prescription Reports</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Generate prescription and medication reports
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Advanced Filter
            </Button>
            <Button>
              <FileText className="mr-2 h-4 w-4" />
              Generate Report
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
                    <p className="font-medium text-sm">{report.name}</p>
                    <p className="text-xs text-gray-500">{report.description}</p>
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
              <div className="flex space-x-2">
                <Input
                  type="date"
                  placeholder="From"
                  value={dateRange.from}
                  onChange={(e) => setDateRange({...dateRange, from: e.target.value})}
                />
                <Input
                  type="date"
                  placeholder="To"
                  value={dateRange.to}
                  onChange={(e) => setDateRange({...dateRange, to: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Doctor
              </label>
              <select
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {doctors.map((doctor) => (
                  <option key={doctor} value={doctor}>
                    {doctor === 'all' ? 'All Doctors' : doctor}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Patient
              </label>
              <select
                value={selectedPatient}
                onChange={(e) => setSelectedPatient(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {patients.map((patient) => (
                  <option key={patient} value={patient}>
                    {patient === 'all' ? 'All Patients' : patient}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Medication
              </label>
              <select
                value={selectedMedication}
                onChange={(e) => setSelectedMedication(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {medications.map((medication) => (
                  <option key={medication} value={medication}>
                    {medication === 'all' ? 'All Medications' : medication}
                  </option>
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
                  <option key={format} value={format}>{format}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <Button onClick={handleGenerateReport} className="w-full">
                <FileText className="mr-2 h-4 w-4" />
                Generate Report
              </Button>
            </div>
          </div>
        </Card>

        {/* Prescription Summary */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Prescription Summary</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">{prescriptionSummary.totalPrescriptions}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Prescriptions</p>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p className="text-2xl font-bold text-green-600">{prescriptionSummary.activePrescriptions}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Prescriptions</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <p className="text-2xl font-bold text-yellow-600">{prescriptionSummary.pendingApproval}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending Approval</p>
            </div>
            <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <p className="text-2xl font-bold text-red-600">{prescriptionSummary.expiredPrescriptions}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Expired Prescriptions</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium mb-3">Top Prescribed Medications</h4>
            <div className="space-y-2">
              {prescriptionSummary.topMedications.map((medication, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Pill className="h-4 w-4 text-blue-500" />
                    <span className="font-medium">{medication.name}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-bold">{medication.count} prescriptions</p>
                      <p className="text-xs text-gray-500">{medication.percentage}% of total</p>
                    </div>
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${medication.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Report Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
            <Download className="h-6 w-6" />
            <span>Download PDF</span>
          </Button>
          <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
            <FileText className="h-6 w-6" />
            <span>Export Excel</span>
          </Button>
          <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
            <Mail className="h-6 w-6" />
            <span>Email Report</span>
          </Button>
          <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
            <Printer className="h-6 w-6" />
            <span>Print Report</span>
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}

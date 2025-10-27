'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Pill, 
  User,
  Stethoscope,
  Calendar,
  CheckCircle,
  X,
  Printer,
  Mail,
  RefreshCw,
  AlertTriangle,
  Clock,
  FileText,
  Activity
} from 'lucide-react';

export default function PrescriptionDetails() {
  const [prescriptionId] = useState('RX-001');

  const prescription = {
    id: 'RX-001',
    date: '2024-01-15',
    status: 'pending',
    priority: 'high',
    patient: {
      id: 'P001',
      name: 'John Doe',
      age: 35,
      gender: 'Male',
      weight: '70 kg',
      height: '175 cm',
      allergies: 'Penicillin, Sulfa drugs',
      medicalHistory: 'Hypertension, Diabetes Type 2'
    },
    doctor: {
      id: 'DOC001',
      name: 'Dr. Smith',
      specialization: 'Cardiology'
    },
    diagnosis: 'Hypertension',
    symptoms: 'High blood pressure, headaches',
    prescriptionDate: '2024-01-15',
    expiryDate: '2024-02-15',
    medications: [
      {
        name: 'Lisinopril 10mg',
        dosage: '10mg once daily',
        frequency: 'Once daily',
        duration: '30 days',
        quantity: '30 tablets',
        instructions: 'Take with food, monitor blood pressure'
      }
    ]
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Rejected</Badge>;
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

  const handleApprove = () => {
  };

  const handleReject = () => {
  };

  const handlePrint = () => {
  };

  const handleEmail = () => {
  };

  const handleRefill = () => {
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Prescription Details</h1>
            <p className="text-gray-600 dark:text-gray-400">
              View and manage individual prescription details
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button>
              <FileText className="mr-2 h-4 w-4" />
              Edit Prescription
            </Button>
          </div>
        </div>

        {/* Prescription Header */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Prescription ID: {prescription.id}</h2>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Date: {prescription.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusBadge(prescription.status)}
                </div>
                <div className="flex items-center space-x-2">
                  {getPriorityBadge(prescription.priority)}
                </div>
              </div>
              <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                <p>Patient: {prescription.patient.name} ({prescription.patient.id})</p>
                <p>Doctor: {prescription.doctor.name} ({prescription.doctor.id})</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Patient Information */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <User className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Patient Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500">Name</p>
              <p className="text-sm">{prescription.patient.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Age</p>
              <p className="text-sm">{prescription.patient.age}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Gender</p>
              <p className="text-sm">{prescription.patient.gender}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Weight</p>
              <p className="text-sm">{prescription.patient.weight}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Height</p>
              <p className="text-sm">{prescription.patient.height}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Allergies</p>
              <p className="text-sm">{prescription.patient.allergies}</p>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-500">Medical History</p>
            <p className="text-sm">{prescription.patient.medicalHistory}</p>
          </div>
        </Card>

        {/* Prescription Information */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Stethoscope className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Prescription Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500">Diagnosis</p>
              <p className="text-sm">{prescription.diagnosis}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Symptoms</p>
              <p className="text-sm">{prescription.symptoms}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Prescription Date</p>
              <p className="text-sm">{prescription.prescriptionDate}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Expiry Date</p>
              <p className="text-sm">{prescription.expiryDate}</p>
            </div>
          </div>
        </Card>

        {/* Medication Details */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Pill className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Medication Details</h3>
          </div>
          <div className="space-y-4">
            {prescription.medications.map((medication, index) => (
              <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <h4 className="font-medium text-lg mb-2">{medication.name}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Dosage</p>
                    <p className="text-sm">{medication.dosage}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Frequency</p>
                    <p className="text-sm">{medication.frequency}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Duration</p>
                    <p className="text-sm">{medication.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Quantity</p>
                    <p className="text-sm">{medication.quantity}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm font-medium text-gray-500">Instructions</p>
                    <p className="text-sm">{medication.instructions}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Prescription Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Activity className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Prescription Actions</h3>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button onClick={handleApprove} className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="mr-2 h-4 w-4" />
              Approve
            </Button>
            <Button onClick={handleReject} variant="destructive">
              <X className="mr-2 h-4 w-4" />
              Reject
            </Button>
            <Button onClick={handlePrint} variant="outline">
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
            <Button onClick={handleEmail} variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Email
            </Button>
            <Button onClick={handleRefill} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refill
            </Button>
          </div>
        </Card>

        {/* Prescription History */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="h-5 w-5 text-gray-500" />
            <h3 className="text-lg font-semibold">Prescription History</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <Clock className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Prescription Created</p>
                <p className="text-xs text-gray-500">2024-01-15 10:30 AM</p>
                <p className="text-xs text-gray-400">Prescription created by Dr. Smith</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Pending Review</p>
                <p className="text-xs text-gray-500">2024-01-15 10:35 AM</p>
                <p className="text-xs text-gray-400">Prescription submitted for review</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Approved</p>
                <p className="text-xs text-gray-500">2024-01-15 11:00 AM</p>
                <p className="text-xs text-gray-400">Prescription approved by Dr. Johnson</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

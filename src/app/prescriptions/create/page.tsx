'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Pill, 
  Plus, 
  Search, 
  User,
  Calendar,
  Stethoscope,
  FileText,
  AlertTriangle,
  CheckCircle,
  Trash2,
  Save,
  Send
} from 'lucide-react';

export default function CreatePrescription() {
  const [patientId, setPatientId] = useState('');
  const [patientInfo, setPatientInfo] = useState(null);
  const [prescriptionDate, setPrescriptionDate] = useState('');
  const [doctor, setDoctor] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [medications, setMedications] = useState([]);
  const [newMedication, setNewMedication] = useState({
    name: '',
    dosage: '',
    frequency: '',
    duration: '',
    instructions: ''
  });

  const doctors = [
    'Dr. Smith',
    'Dr. Johnson',
    'Dr. Williams',
    'Dr. Brown',
    'Dr. Davis'
  ];

  const frequencies = [
    'Once daily',
    'Twice daily',
    'Three times daily',
    'Four times daily',
    'As needed',
    'Every 4 hours',
    'Every 6 hours',
    'Every 8 hours',
    'Every 12 hours'
  ];

  const handlePatientSearch = (id: string) => {
    // Mock patient data - in real app, this would be an API call
    if (id === 'P001') {
      setPatientInfo({
        id: 'P001',
        name: 'John Doe',
        age: 35,
        gender: 'Male',
        allergies: 'Penicillin, Sulfa drugs',
        medicalHistory: 'Hypertension, Diabetes Type 2'
      });
    }
  };

  const handleAddMedication = () => {
    if (newMedication.name && newMedication.dosage && newMedication.frequency) {
      setMedications([...medications, { ...newMedication, id: Date.now() }]);
      setNewMedication({
        name: '',
        dosage: '',
        frequency: '',
        duration: '',
        instructions: ''
      });
    }
  };

  const handleRemoveMedication = (id: number) => {
    setMedications(medications.filter(med => med.id !== id));
  };

  const handleSavePrescription = () => {
    // Handle save logic
  };

  const handleSubmitPrescription = () => {
    // Handle submit logic
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Create Prescription</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Create new prescriptions for patients
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <Button>
              <Send className="mr-2 h-4 w-4" />
              Submit Prescription
            </Button>
          </div>
        </div>

        {/* Patient Information */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <User className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Patient Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Patient ID
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Enter patient ID or search patient..."
                  value={patientId}
                  onChange={(e) => {
                    setPatientId(e.target.value);
                    handlePatientSearch(e.target.value);
                  }}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Prescription Date
              </label>
              <Input
                type="date"
                value={prescriptionDate}
                onChange={(e) => setPrescriptionDate(e.target.value)}
              />
            </div>
          </div>
          
          {patientInfo && (
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Patient Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p><span className="font-medium">Name:</span> {patientInfo.name}</p>
                  <p><span className="font-medium">Age:</span> {patientInfo.age}</p>
                </div>
                <div>
                  <p><span className="font-medium">Gender:</span> {patientInfo.gender}</p>
                  <p><span className="font-medium">Allergies:</span> {patientInfo.allergies}</p>
                </div>
                <div>
                  <p><span className="font-medium">Medical History:</span> {patientInfo.medicalHistory}</p>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Prescription Details */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Stethoscope className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Prescription Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Prescribing Doctor
              </label>
              <select
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select doctor</option>
                {doctors.map((doc) => (
                  <option key={doc} value={doc}>{doc}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Diagnosis
              </label>
              <Input
                placeholder="Enter diagnosis"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Symptoms
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Enter symptoms"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
            />
          </div>
        </Card>

        {/* Medication Details */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Pill className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Medication Details</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Medication
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search and select medication..."
                  value={newMedication.name}
                  onChange={(e) => setNewMedication({...newMedication, name: e.target.value})}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Dosage
              </label>
              <Input
                placeholder="Enter dosage"
                value={newMedication.dosage}
                onChange={(e) => setNewMedication({...newMedication, dosage: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Frequency
              </label>
              <select
                value={newMedication.frequency}
                onChange={(e) => setNewMedication({...newMedication, frequency: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select frequency</option>
                {frequencies.map((freq) => (
                  <option key={freq} value={freq}>{freq}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Duration
              </label>
              <Input
                placeholder="Enter duration in days"
                value={newMedication.duration}
                onChange={(e) => setNewMedication({...newMedication, duration: e.target.value})}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Instructions
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={2}
              placeholder="Enter special instructions"
              value={newMedication.instructions}
              onChange={(e) => setNewMedication({...newMedication, instructions: e.target.value})}
            />
          </div>

          <Button onClick={handleAddMedication} className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            Add Medication
          </Button>
        </Card>

        {/* Added Medications */}
        {medications.length > 0 && (
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <FileText className="h-5 w-5 text-orange-500" />
              <h3 className="text-lg font-semibold">Added Medications</h3>
            </div>
            <div className="space-y-4">
              {medications.map((medication) => (
                <div key={medication.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium">{medication.name}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                        <p><span className="font-medium">Dosage:</span> {medication.dosage}</p>
                        <p><span className="font-medium">Frequency:</span> {medication.frequency}</p>
                        <p><span className="font-medium">Duration:</span> {medication.duration} days</p>
                        <p><span className="font-medium">Instructions:</span> {medication.instructions}</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveMedication(medication.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Drug Interaction Check */}
        {medications.length > 1 && (
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              <h3 className="text-lg font-semibold">Drug Interaction Check</h3>
            </div>
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-yellow-500" />
                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                  Multiple medications detected. Please check for potential drug interactions.
                </p>
              </div>
              <Button variant="outline" size="sm" className="mt-2">
                Check Interactions
              </Button>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-4">
          <Button variant="outline" onClick={handleSavePrescription}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button onClick={handleSubmitPrescription}>
            <Send className="mr-2 h-4 w-4" />
            Submit Prescription
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}

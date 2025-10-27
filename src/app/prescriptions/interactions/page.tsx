'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  Search, 
  Plus,
  CheckCircle,
  X,
  Pill,
  User,
  FileText,
  Shield,
  Activity
} from 'lucide-react';

export default function DrugInteractionChecker() {
  const [patientMedications, setPatientMedications] = useState([]);
  const [newMedication, setNewMedication] = useState('');
  const [interactionResults, setInteractionResults] = useState(null);
  const [isChecking, setIsChecking] = useState(false);

  const currentMedications = [
    'Lisinopril 10mg',
    'Metformin 500mg',
    'Amlodipine 5mg',
    'Omeprazole 20mg',
    'Atorvastatin 20mg'
  ];

  const handleAddMedication = (medication: string) => {
    if (medication && !patientMedications.includes(medication)) {
      setPatientMedications([...patientMedications, medication]);
      setNewMedication('');
    }
  };

  const handleRemoveMedication = (medication: string) => {
    setPatientMedications(patientMedications.filter(med => med !== medication));
  };

  const handleCheckInteractions = () => {
    setIsChecking(true);
    // Simulate API call
    setTimeout(() => {
      setInteractionResults({
        critical: [
          {
            medications: 'Lisinopril + Amlodipine',
            riskLevel: 'High',
            effect: 'Increased bleeding risk',
            recommendation: 'Avoid combination'
          }
        ],
        moderate: [
          {
            medications: 'Lisinopril + Metformin',
            riskLevel: 'Medium',
            effect: 'Reduced effectiveness',
            recommendation: 'Monitor patient closely'
          }
        ],
        safe: [
          {
            medications: 'Lisinopril + Omeprazole',
            riskLevel: 'Low',
            effect: 'None',
            recommendation: 'Safe to prescribe'
          }
        ]
      });
      setIsChecking(false);
    }, 2000);
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'High':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">High Risk</Badge>;
      case 'Medium':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Medium Risk</Badge>;
      case 'Low':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Low Risk</Badge>;
      default:
        return <Badge variant="outline">{risk}</Badge>;
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'High':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'Medium':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'Low':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <Activity className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Drug Interaction Checker</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Check for drug interactions and conflicts
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Shield className="mr-2 h-4 w-4" />
              Safety Guidelines
            </Button>
            <Button>
              <FileText className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Interaction Check Form */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <h3 className="text-lg font-semibold">Interaction Check</h3>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Patient Medications
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {patientMedications.map((medication, index) => (
                <div key={index} className="flex items-center space-x-2 bg-blue-100 dark:bg-blue-900 px-3 py-1 rounded-full">
                  <Pill className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-blue-800 dark:text-blue-200">{medication}</span>
                  <button
                    onClick={() => handleRemoveMedication(medication)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search and add patient's current medications..."
                value={newMedication}
                onChange={(e) => setNewMedication(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleAddMedication(newMedication);
                  }
                }}
                className="pl-10"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              New Medication
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search and select new medication..."
                className="pl-10"
              />
            </div>
          </div>

          <Button 
            onClick={handleCheckInteractions}
            disabled={isChecking || patientMedications.length < 2}
            className="w-full"
          >
            {isChecking ? (
              <>
                <Activity className="mr-2 h-4 w-4 animate-spin" />
                Checking Interactions...
              </>
            ) : (
              <>
                <AlertTriangle className="mr-2 h-4 w-4" />
                Check Interactions
              </>
            )}
          </Button>
        </Card>

        {/* Interaction Results */}
        {interactionResults && (
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <FileText className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-semibold">Interaction Analysis</h3>
            </div>
            
            {/* Critical Interactions */}
            {interactionResults.critical.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-red-600 mb-3">🔴 Critical Interactions</h4>
                <div className="space-y-3">
                  {interactionResults.critical.map((interaction, index) => (
                    <div key={index} className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                      <div className="flex items-center space-x-2 mb-2">
                        {getRiskIcon(interaction.riskLevel)}
                        <span className="font-medium text-red-800 dark:text-red-200">
                          {interaction.medications}
                        </span>
                        {getRiskBadge(interaction.riskLevel)}
                      </div>
                      <p className="text-sm text-red-700 dark:text-red-300 mb-1">
                        <strong>Effect:</strong> {interaction.effect}
                      </p>
                      <p className="text-sm text-red-700 dark:text-red-300">
                        <strong>Recommendation:</strong> {interaction.recommendation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Moderate Interactions */}
            {interactionResults.moderate.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-yellow-600 mb-3">⚠️ Moderate Interactions</h4>
                <div className="space-y-3">
                  {interactionResults.moderate.map((interaction, index) => (
                    <div key={index} className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                      <div className="flex items-center space-x-2 mb-2">
                        {getRiskIcon(interaction.riskLevel)}
                        <span className="font-medium text-yellow-800 dark:text-yellow-200">
                          {interaction.medications}
                        </span>
                        {getRiskBadge(interaction.riskLevel)}
                      </div>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300 mb-1">
                        <strong>Effect:</strong> {interaction.effect}
                      </p>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        <strong>Recommendation:</strong> {interaction.recommendation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Safe Interactions */}
            {interactionResults.safe.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-green-600 mb-3">✅ Safe Combinations</h4>
                <div className="space-y-3">
                  {interactionResults.safe.map((interaction, index) => (
                    <div key={index} className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                      <div className="flex items-center space-x-2 mb-2">
                        {getRiskIcon(interaction.riskLevel)}
                        <span className="font-medium text-green-800 dark:text-green-200">
                          {interaction.medications}
                        </span>
                        {getRiskBadge(interaction.riskLevel)}
                      </div>
                      <p className="text-sm text-green-700 dark:text-green-300 mb-1">
                        <strong>Effect:</strong> {interaction.effect}
                      </p>
                      <p className="text-sm text-green-700 dark:text-green-300">
                        <strong>Recommendation:</strong> {interaction.recommendation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Safety Guidelines */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Shield className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Safety Guidelines</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">High Risk Interactions</h4>
              <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                <li>• Avoid prescribing together</li>
                <li>• Consider alternative medications</li>
                <li>• Monitor patient closely if unavoidable</li>
              </ul>
            </div>
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <h4 className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">Medium Risk Interactions</h4>
              <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                <li>• Monitor patient closely</li>
                <li>• Adjust dosages if necessary</li>
                <li>• Educate patient about risks</li>
              </ul>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">Low Risk Interactions</h4>
              <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                <li>• Generally safe to prescribe</li>
                <li>• Minimal monitoring required</li>
                <li>• Standard care protocols apply</li>
              </ul>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-900/20 rounded-lg">
              <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">General Guidelines</h4>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <li>• Always check interactions before prescribing</li>
                <li>• Consider patient's medical history</li>
                <li>• Document all interactions and decisions</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}

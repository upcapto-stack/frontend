'use client'

import { useState, useEffect } from 'react'
import { 
  Plus, Search, FileText, Eye, Download, User, Calendar, X, 
  Calculator, QrCode, Link, CheckCircle, Clock, AlertTriangle,
  TrendingUp, Users, BarChart3, Settings, Filter, Upload,
  PenTool, Save, RefreshCw, Zap, Target, Activity
} from 'lucide-react'
import ProtectedComponent from '../../../shell/components/auth/ProtectedComponent'

interface Prescription {
  id: string;
  customerId: string;
  storeId: string;
  optometristId: string;
  type: 'spectacle' | 'contact' | 'reading';
  visitReason: 'routine' | 'emergency' | 'follow_up' | 'new_patient';
  spectaclePrescription: {
    distanceVision: {
      rightEye: { sph: number; cyl: number; axis: number };
      leftEye: { sph: number; cyl: number; axis: number };
    };
    addPower: number;
    pd: { monoR: number; monoL: number; bin: number };
    heights: { r: number; l: number };
    prism: {
      rightEye: { h: number; v: number; base: string };
      leftEye: { h: number; v: number; base: string };
    };
    wrapAngle: number;
    pantoscopicTilt: number;
    vertexDistance: number;
  };
  lensRecommendation: {
    material: string;
    coatings: string[];
  };
  clinicalNotes: string;
  customerSuggestions: string;
  attachments: string[];
  status: 'draft' | 'signed' | 'dispensed' | 'completed';
  createdAt: string;
  updatedAt: string;
}

interface QRLead {
  id: string;
  customerId: string;
  qrCode: string;
  generatedAt: string;
  expiresAt: string;
  status: 'active' | 'used' | 'expired';
}

interface RxLink {
  id: string;
  prescriptionId: string;
  link: string;
  accessCode: string;
  createdAt: string;
  expiresAt: string;
  status: 'active' | 'expired';
}

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [qrLeads, setQrLeads] = useState<QRLead[]>([]);
  const [rxLinks, setRxLinks] = useState<RxLink[]>([]);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showCalculationDialog, setShowCalculationDialog] = useState(false);
  const [showQRDialog, setShowQRDialog] = useState(false);
  const [showRxLinkDialog, setShowRxLinkDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('prescriptions');
  
  const [prescriptionForm, setPrescriptionForm] = useState({
    customerId: '',
    storeId: '',
    optometristId: '',
    type: 'spectacle' as const,
    visitReason: 'routine' as const,
    spectaclePrescription: {
      distanceVision: {
        rightEye: { sph: 0, cyl: 0, axis: 0 },
        leftEye: { sph: 0, cyl: 0, axis: 0 }
      },
      addPower: 0,
      pd: { monoR: 0, monoL: 0, bin: 0 },
      heights: { r: 0, l: 0 },
      prism: {
        rightEye: { h: 0, v: 0, base: 'IN' },
        leftEye: { h: 0, v: 0, base: 'IN' }
      },
      wrapAngle: 0,
      pantoscopicTilt: 0,
      vertexDistance: 12
    },
    lensRecommendation: {
      material: 'CR39',
      coatings: ['AR']
    },
    clinicalNotes: '',
    customerSuggestions: '',
    attachments: []
  });

  useEffect(() => {
    loadPrescriptionData();
  }, []);

  const loadPrescriptionData = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API calls
      const mockPrescriptions: Prescription[] = [
        {
          id: 'RX-001',
          customerId: 'CUST001',
          storeId: 'STORE001',
          optometristId: 'OPT001',
          type: 'spectacle',
          visitReason: 'routine',
          spectaclePrescription: {
            distanceVision: {
              rightEye: { sph: -2.00, cyl: -0.50, axis: 90 },
              leftEye: { sph: -2.25, cyl: -0.75, axis: 85 }
            },
            addPower: 2.00,
            pd: { monoR: 32, monoL: 32, bin: 64 },
            heights: { r: 22, l: 22 },
            prism: {
              rightEye: { h: 0, v: 0, base: 'IN' },
              leftEye: { h: 0, v: 0, base: 'IN' }
            },
            wrapAngle: 0,
            pantoscopicTilt: 0,
            vertexDistance: 12
          },
          lensRecommendation: {
            material: 'CR39',
            coatings: ['AR', 'Blue Light']
          },
          clinicalNotes: 'Patient shows improvement in distance vision. Recommend progressive lenses for computer work.',
          customerSuggestions: 'Use computer glasses for extended screen time.',
          attachments: [],
          status: 'signed',
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        },
        {
          id: 'RX-002',
          customerId: 'CUST002',
          storeId: 'STORE001',
          optometristId: 'OPT002',
          type: 'spectacle',
          visitReason: 'new_patient',
          spectaclePrescription: {
            distanceVision: {
              rightEye: { sph: -1.50, cyl: 0, axis: 0 },
              leftEye: { sph: -1.75, cyl: -0.25, axis: 90 }
            },
            addPower: 0,
            pd: { monoR: 30, monoL: 30, bin: 60 },
            heights: { r: 20, l: 20 },
            prism: {
              rightEye: { h: 0, v: 0, base: 'IN' },
              leftEye: { h: 0, v: 0, base: 'IN' }
            },
            wrapAngle: 0,
            pantoscopicTilt: 0,
            vertexDistance: 12
          },
          lensRecommendation: {
            material: 'Polycarbonate',
            coatings: ['AR']
          },
          clinicalNotes: 'First-time prescription. Patient has mild myopia.',
          customerSuggestions: 'Regular eye checkups recommended.',
          attachments: [],
          status: 'draft',
          createdAt: '2024-01-14T14:00:00Z',
          updatedAt: '2024-01-14T14:00:00Z'
        }
      ];

      const mockQRLeads: QRLead[] = [
        {
          id: 'QR-001',
          customerId: 'CUST001',
          qrCode: 'QR_DATA_12345',
          generatedAt: '2024-01-15T09:00:00Z',
          expiresAt: '2024-01-22T09:00:00Z',
          status: 'active'
        }
      ];

      const mockRxLinks: RxLink[] = [
        {
          id: 'LINK-001',
          prescriptionId: 'RX-001',
          link: 'https://rx.etelios.com/view/RX-001',
          accessCode: 'ABC123',
          createdAt: '2024-01-15T10:00:00Z',
          expiresAt: '2024-02-15T10:00:00Z',
          status: 'active'
        }
      ];

      setPrescriptions(mockPrescriptions);
      setQrLeads(mockQRLeads);
      setRxLinks(mockRxLinks);
    } catch (error) {
      console.error('Error loading prescription data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePrescription = async () => {
    setLoading(true);
    try {
      // Mock API call - replace with actual API
      const newPrescription: Prescription = {
        id: `RX-${Date.now()}`,
        customerId: prescriptionForm.customerId,
        storeId: prescriptionForm.storeId,
        optometristId: prescriptionForm.optometristId,
        type: prescriptionForm.type,
        visitReason: prescriptionForm.visitReason,
        spectaclePrescription: prescriptionForm.spectaclePrescription,
        lensRecommendation: prescriptionForm.lensRecommendation,
        clinicalNotes: prescriptionForm.clinicalNotes,
        customerSuggestions: prescriptionForm.customerSuggestions,
        attachments: prescriptionForm.attachments,
        status: 'draft',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      setPrescriptions(prev => [newPrescription, ...prev]);
      setShowCreateDialog(false);
      
      // Reset form
      setPrescriptionForm({
        customerId: '',
        storeId: '',
        optometristId: '',
        type: 'spectacle',
        visitReason: 'routine',
        spectaclePrescription: {
          distanceVision: {
            rightEye: { sph: 0, cyl: 0, axis: 0 },
            leftEye: { sph: 0, cyl: 0, axis: 0 }
          },
          addPower: 0,
          pd: { monoR: 0, monoL: 0, bin: 0 },
          heights: { r: 0, l: 0 },
          prism: {
            rightEye: { h: 0, v: 0, base: 'IN' },
            leftEye: { h: 0, v: 0, base: 'IN' }
          },
          wrapAngle: 0,
          pantoscopicTilt: 0,
          vertexDistance: 12
        },
        lensRecommendation: {
          material: 'CR39',
          coatings: ['AR']
        },
        clinicalNotes: '',
        customerSuggestions: '',
        attachments: []
      });
    } catch (error) {
      console.error('Error creating prescription:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQRLead = async () => {
    setLoading(true);
    try {
      // Mock API call - replace with actual API
      const newQRLead: QRLead = {
        id: `QR-${Date.now()}`,
        customerId: 'CUST001',
        qrCode: `QR_DATA_${Date.now()}`,
        generatedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
        status: 'active'
      };

      setQrLeads(prev => [newQRLead, ...prev]);
      setShowQRDialog(false);
    } catch (error) {
      console.error('Error generating QR lead:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRxLink = async (prescriptionId: string) => {
    setLoading(true);
    try {
      // Mock API call - replace with actual API
      const newRxLink: RxLink = {
        id: `LINK-${Date.now()}`,
        prescriptionId,
        link: `https://rx.etelios.com/view/${prescriptionId}`,
        accessCode: Math.random().toString(36).substring(2, 8).toUpperCase(),
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
        status: 'active'
      };

      setRxLinks(prev => [newRxLink, ...prev]);
      setShowRxLinkDialog(false);
    } catch (error) {
      console.error('Error creating Rx link:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      draft: { color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: Clock },
      signed: { color: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle },
      dispensed: { color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400', icon: Eye },
      completed: { color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400', icon: CheckCircle }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    const Icon = config.icon;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <Icon className="w-3 h-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const calculatePrescriptionStats = () => {
    const total = prescriptions.length;
    const signed = prescriptions.filter(p => p.status === 'signed').length;
    const draft = prescriptions.filter(p => p.status === 'draft').length;
    const completed = prescriptions.filter(p => p.status === 'completed').length;
    
    return { total, signed, draft, completed };
  };

  const stats = calculatePrescriptionStats();

  return (
    <ProtectedComponent 
      requiredPermissions={['view_prescriptions', 'manage_prescriptions']}
      userPermissions={['view_prescriptions', 'manage_prescriptions', 'create_prescriptions']}
      userRole="Manager"
    >
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">PRESCRIPTION MANAGEMENT</h1>
            <p className="text-gray-200 mt-1">Clinical calculations, QR leads, and RxLinks management</p>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setShowCalculationDialog(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              <Calculator className="h-5 w-5" />
              <span>Calculations</span>
            </button>
            <button 
              onClick={() => setShowCreateDialog(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="h-5 w-5" />
              <span>New Prescription</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-300">Total Prescriptions</p>
                <p className="text-2xl font-bold text-white mt-1">{stats.total}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-400" />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-300">Signed</p>
                <p className="text-2xl font-bold text-green-400 mt-1">{stats.signed}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-300">Draft</p>
                <p className="text-2xl font-bold text-yellow-400 mt-1">{stats.draft}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-400" />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-300">Completed</p>
                <p className="text-2xl font-bold text-purple-400 mt-1">{stats.completed}</p>
              </div>
              <Activity className="h-8 w-8 text-purple-400" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/20">
          <div className="flex space-x-1 mb-6">
            {[
              { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
              { id: 'qr-leads', label: 'QR Leads', icon: QrCode },
              { id: 'rx-links', label: 'RxLinks', icon: Link },
              { id: 'calculations', label: 'Calculations', icon: Calculator }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'prescriptions' && (
            <div>
              {/* Search and Filters */}
              <div className="flex space-x-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
                  <input 
                    type="text" 
                    placeholder="Search prescriptions..." 
                    className="w-full pl-10 pr-4 py-2 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 text-white" 
                  />
                </div>
                <select className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white">
                  <option>All Types</option>
                  <option>Spectacle</option>
                  <option>Contact</option>
                  <option>Reading</option>
                </select>
                <select className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white">
                  <option>All Status</option>
                  <option>Draft</option>
                  <option>Signed</option>
                  <option>Dispensed</option>
                  <option>Completed</option>
                </select>
              </div>

              {/* Prescriptions List */}
              <div className="space-y-4">
                {prescriptions.map((rx) => (
                  <div key={rx.id} className="bg-white/5 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 hover:shadow-lg transition-shadow p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                          <FileText className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{rx.id}</h3>
                          <p className="text-sm text-gray-200">Customer: {rx.customerId} • Store: {rx.storeId}</p>
                          <p className="text-sm text-gray-300">Optometrist: {rx.optometristId} • {new Date(rx.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(rx.status)}
                        <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400">
                          {rx.type.charAt(0).toUpperCase() + rx.type.slice(1)}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 mb-4">
                      {/* Right Eye */}
                      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                        <h4 className="text-sm font-semibold text-gray-200 mb-3">Right Eye (OD)</h4>
                        <div className="grid grid-cols-4 gap-2 text-sm">
                          <div>
                            <p className="text-gray-200 text-xs">SPH</p>
                            <p className="font-semibold text-white">{rx.spectaclePrescription.distanceVision.rightEye.sph}</p>
                          </div>
                          <div>
                            <p className="text-gray-200 text-xs">CYL</p>
                            <p className="font-semibold text-white">{rx.spectaclePrescription.distanceVision.rightEye.cyl}</p>
                          </div>
                          <div>
                            <p className="text-gray-200 text-xs">AXIS</p>
                            <p className="font-semibold text-white">{rx.spectaclePrescription.distanceVision.rightEye.axis}</p>
                          </div>
                          <div>
                            <p className="text-gray-200 text-xs">ADD</p>
                            <p className="font-semibold text-white">{rx.spectaclePrescription.addPower}</p>
                          </div>
                        </div>
                      </div>

                      {/* Left Eye */}
                      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                        <h4 className="text-sm font-semibold text-gray-200 mb-3">Left Eye (OS)</h4>
                        <div className="grid grid-cols-4 gap-2 text-sm">
                          <div>
                            <p className="text-gray-200 text-xs">SPH</p>
                            <p className="font-semibold text-white">{rx.spectaclePrescription.distanceVision.leftEye.sph}</p>
                          </div>
                          <div>
                            <p className="text-gray-200 text-xs">CYL</p>
                            <p className="font-semibold text-white">{rx.spectaclePrescription.distanceVision.leftEye.cyl}</p>
                          </div>
                          <div>
                            <p className="text-gray-200 text-xs">AXIS</p>
                            <p className="font-semibold text-white">{rx.spectaclePrescription.distanceVision.leftEye.axis}</p>
                          </div>
                          <div>
                            <p className="text-gray-200 text-xs">PD</p>
                            <p className="font-semibold text-white">{rx.spectaclePrescription.pd.bin}mm</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/20">
                      <div className="text-sm text-gray-200">
                        <span className="font-semibold">Material:</span> {rx.lensRecommendation.material} • 
                        <span className="font-semibold ml-2">Coatings:</span> {rx.lensRecommendation.coatings.join(', ')}
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="flex items-center space-x-2 px-3 py-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                          <Eye className="h-4 w-4" />
                          <span className="text-sm">View</span>
                        </button>
                        <button 
                          onClick={() => handleCreateRxLink(rx.id)}
                          className="flex items-center space-x-2 px-3 py-2 text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg"
                        >
                          <Link className="h-4 w-4" />
                          <span className="text-sm">RxLink</span>
                        </button>
                        <button className="flex items-center space-x-2 px-3 py-2 text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg">
                          <Download className="h-4 w-4" />
                          <span className="text-sm">Download</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'qr-leads' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">QR Leads Management</h3>
                <button 
                  onClick={() => setShowQRDialog(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <QrCode className="h-5 w-5" />
                  <span>Generate QR Lead</span>
                </button>
              </div>

              <div className="space-y-4">
                {qrLeads.map((qr) => (
                  <div key={qr.id} className="bg-white/5 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-lg font-semibold text-white">{qr.id}</h4>
                        <p className="text-sm text-gray-200">Customer: {qr.customerId}</p>
                        <p className="text-sm text-gray-300">Generated: {new Date(qr.generatedAt).toLocaleString()}</p>
                        <p className="text-sm text-gray-300">Expires: {new Date(qr.expiresAt).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          qr.status === 'active' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' :
                          qr.status === 'used' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400' :
                          'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                        }`}>
                          {qr.status.charAt(0).toUpperCase() + qr.status.slice(1)}
                        </span>
                        <button className="flex items-center space-x-2 px-3 py-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                          <QrCode className="h-4 w-4" />
                          <span className="text-sm">View QR</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'rx-links' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">RxLinks Management</h3>
              </div>

              <div className="space-y-4">
                {rxLinks.map((link) => (
                  <div key={link.id} className="bg-white/5 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-lg font-semibold text-white">{link.id}</h4>
                        <p className="text-sm text-gray-200">Prescription: {link.prescriptionId}</p>
                        <p className="text-sm text-gray-300">Access Code: {link.accessCode}</p>
                        <p className="text-sm text-gray-300">Expires: {new Date(link.expiresAt).toLocaleString()}</p>
                        <p className="text-sm text-blue-400 break-all">{link.link}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          link.status === 'active' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' :
                          'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                        }`}>
                          {link.status.charAt(0).toUpperCase() + link.status.slice(1)}
                        </span>
                        <button className="flex items-center space-x-2 px-3 py-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                          <Link className="h-4 w-4" />
                          <span className="text-sm">Copy Link</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'calculations' && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">Clinical Calculations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 p-6">
                  <h4 className="text-md font-semibold text-white mb-4">Power Calculation</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm text-gray-200 mb-1">Sphere Power</label>
                      <input type="number" step="0.25" className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/20 text-white" placeholder="-2.00" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-200 mb-1">Cylinder Power</label>
                      <input type="number" step="0.25" className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/20 text-white" placeholder="-0.50" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-200 mb-1">Axis</label>
                      <input type="number" className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/20 text-white" placeholder="90" />
                    </div>
                    <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                      Calculate Effective Power
                    </button>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 p-6">
                  <h4 className="text-md font-semibold text-white mb-4">PD Calculation</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm text-gray-200 mb-1">Monocular PD Right</label>
                      <input type="number" className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/20 text-white" placeholder="32" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-200 mb-1">Monocular PD Left</label>
                      <input type="number" className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/20 text-white" placeholder="32" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-200 mb-1">Binocular PD</label>
                      <input type="number" className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/20 text-white" placeholder="64" />
                    </div>
                    <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                      Calculate PD
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Create Prescription Dialog */}
        {showCreateDialog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Create Prescription</h2>
                <button 
                  onClick={() => setShowCreateDialog(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Basic Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Basic Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Customer ID</label>
                      <input 
                        type="text" 
                        value={prescriptionForm.customerId}
                        onChange={(e) => setPrescriptionForm(prev => ({ ...prev, customerId: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="CUST001"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Store ID</label>
                      <input 
                        type="text" 
                        value={prescriptionForm.storeId}
                        onChange={(e) => setPrescriptionForm(prev => ({ ...prev, storeId: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="STORE001"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Optometrist ID</label>
                      <input 
                        type="text" 
                        value={prescriptionForm.optometristId}
                        onChange={(e) => setPrescriptionForm(prev => ({ ...prev, optometristId: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="OPT001"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Type</label>
                      <select 
                        value={prescriptionForm.type}
                        onChange={(e) => setPrescriptionForm(prev => ({ ...prev, type: e.target.value as any }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="spectacle">Spectacle</option>
                        <option value="contact">Contact</option>
                        <option value="reading">Reading</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Visit Reason</label>
                      <select 
                        value={prescriptionForm.visitReason}
                        onChange={(e) => setPrescriptionForm(prev => ({ ...prev, visitReason: e.target.value as any }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="routine">Routine</option>
                        <option value="emergency">Emergency</option>
                        <option value="follow_up">Follow Up</option>
                        <option value="new_patient">New Patient</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Spectacle Prescription */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spectacle Prescription</h3>
                  
                  {/* Distance Vision */}
                  <div className="mb-6">
                    <h4 className="text-md font-semibold text-gray-700 dark:text-gray-300 mb-3">Distance Vision</h4>
                    <div className="grid grid-cols-2 gap-6">
                      {/* Right Eye */}
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                        <h5 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">Right Eye (OD)</h5>
                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">SPH</label>
                            <input 
                              type="number" 
                              step="0.25"
                              value={prescriptionForm.spectaclePrescription.distanceVision.rightEye.sph}
                              onChange={(e) => setPrescriptionForm(prev => ({
                                ...prev,
                                spectaclePrescription: {
                                  ...prev.spectaclePrescription,
                                  distanceVision: {
                                    ...prev.spectaclePrescription.distanceVision,
                                    rightEye: {
                                      ...prev.spectaclePrescription.distanceVision.rightEye,
                                      sph: parseFloat(e.target.value) || 0
                                    }
                                  }
                                }
                              }))}
                              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                              placeholder="-2.00"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">CYL</label>
                            <input 
                              type="number" 
                              step="0.25"
                              value={prescriptionForm.spectaclePrescription.distanceVision.rightEye.cyl}
                              onChange={(e) => setPrescriptionForm(prev => ({
                                ...prev,
                                spectaclePrescription: {
                                  ...prev.spectaclePrescription,
                                  distanceVision: {
                                    ...prev.spectaclePrescription.distanceVision,
                                    rightEye: {
                                      ...prev.spectaclePrescription.distanceVision.rightEye,
                                      cyl: parseFloat(e.target.value) || 0
                                    }
                                  }
                                }
                              }))}
                              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                              placeholder="-0.50"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">AXIS</label>
                            <input 
                              type="number"
                              value={prescriptionForm.spectaclePrescription.distanceVision.rightEye.axis}
                              onChange={(e) => setPrescriptionForm(prev => ({
                                ...prev,
                                spectaclePrescription: {
                                  ...prev.spectaclePrescription,
                                  distanceVision: {
                                    ...prev.spectaclePrescription.distanceVision,
                                    rightEye: {
                                      ...prev.spectaclePrescription.distanceVision.rightEye,
                                      axis: parseInt(e.target.value) || 0
                                    }
                                  }
                                }
                              }))}
                              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                              placeholder="90"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Left Eye */}
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                        <h5 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">Left Eye (OS)</h5>
                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">SPH</label>
                            <input 
                              type="number" 
                              step="0.25"
                              value={prescriptionForm.spectaclePrescription.distanceVision.leftEye.sph}
                              onChange={(e) => setPrescriptionForm(prev => ({
                                ...prev,
                                spectaclePrescription: {
                                  ...prev.spectaclePrescription,
                                  distanceVision: {
                                    ...prev.spectaclePrescription.distanceVision,
                                    leftEye: {
                                      ...prev.spectaclePrescription.distanceVision.leftEye,
                                      sph: parseFloat(e.target.value) || 0
                                    }
                                  }
                                }
                              }))}
                              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                              placeholder="-2.25"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">CYL</label>
                            <input 
                              type="number" 
                              step="0.25"
                              value={prescriptionForm.spectaclePrescription.distanceVision.leftEye.cyl}
                              onChange={(e) => setPrescriptionForm(prev => ({
                                ...prev,
                                spectaclePrescription: {
                                  ...prev.spectaclePrescription,
                                  distanceVision: {
                                    ...prev.spectaclePrescription.distanceVision,
                                    leftEye: {
                                      ...prev.spectaclePrescription.distanceVision.leftEye,
                                      cyl: parseFloat(e.target.value) || 0
                                    }
                                  }
                                }
                              }))}
                              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                              placeholder="-0.75"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">AXIS</label>
                            <input 
                              type="number"
                              value={prescriptionForm.spectaclePrescription.distanceVision.leftEye.axis}
                              onChange={(e) => setPrescriptionForm(prev => ({
                                ...prev,
                                spectaclePrescription: {
                                  ...prev.spectaclePrescription,
                                  distanceVision: {
                                    ...prev.spectaclePrescription.distanceVision,
                                    leftEye: {
                                      ...prev.spectaclePrescription.distanceVision.leftEye,
                                      axis: parseInt(e.target.value) || 0
                                    }
                                  }
                                }
                              }))}
                              className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                              placeholder="85"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Additional Measurements */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Add Power (0-4.0)</label>
                      <input 
                        type="number" 
                        step="0.25"
                        min="0"
                        max="4"
                        value={prescriptionForm.spectaclePrescription.addPower}
                        onChange={(e) => setPrescriptionForm(prev => ({
                          ...prev,
                          spectaclePrescription: {
                            ...prev.spectaclePrescription,
                            addPower: parseFloat(e.target.value) || 0
                          }
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="2.00"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Vertex Distance</label>
                      <input 
                        type="number"
                        value={prescriptionForm.spectaclePrescription.vertexDistance}
                        onChange={(e) => setPrescriptionForm(prev => ({
                          ...prev,
                          spectaclePrescription: {
                            ...prev.spectaclePrescription,
                            vertexDistance: parseFloat(e.target.value) || 12
                          }
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="12"
                      />
                    </div>
                  </div>

                  {/* PD Measurements */}
                  <div className="mt-4">
                    <h4 className="text-md font-semibold text-gray-700 dark:text-gray-300 mb-3">PD Measurements</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mono R</label>
                        <input 
                          type="number"
                          value={prescriptionForm.spectaclePrescription.pd.monoR}
                          onChange={(e) => setPrescriptionForm(prev => ({
                            ...prev,
                            spectaclePrescription: {
                              ...prev.spectaclePrescription,
                              pd: {
                                ...prev.spectaclePrescription.pd,
                                monoR: parseFloat(e.target.value) || 0
                              }
                            }
                          }))}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          placeholder="32"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mono L</label>
                        <input 
                          type="number"
                          value={prescriptionForm.spectaclePrescription.pd.monoL}
                          onChange={(e) => setPrescriptionForm(prev => ({
                            ...prev,
                            spectaclePrescription: {
                              ...prev.spectaclePrescription,
                              pd: {
                                ...prev.spectaclePrescription.pd,
                                monoL: parseFloat(e.target.value) || 0
                              }
                            }
                          }))}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          placeholder="32"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bin</label>
                        <input 
                          type="number"
                          value={prescriptionForm.spectaclePrescription.pd.bin}
                          onChange={(e) => setPrescriptionForm(prev => ({
                                ...prev,
                                spectaclePrescription: {
                                  ...prev.spectaclePrescription,
                                  pd: {
                                    ...prev.spectaclePrescription.pd,
                                    bin: parseFloat(e.target.value) || 0
                                  }
                                }
                              }))}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          placeholder="64"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lens Recommendation */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Lens Recommendation</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Material</label>
                      <select 
                        value={prescriptionForm.lensRecommendation.material}
                        onChange={(e) => setPrescriptionForm(prev => ({
                          ...prev,
                          lensRecommendation: {
                            ...prev.lensRecommendation,
                            material: e.target.value
                          }
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="CR39">CR39</option>
                        <option value="Polycarbonate">Polycarbonate</option>
                        <option value="High Index">High Index</option>
                        <option value="Trivex">Trivex</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Coatings</label>
                      <div className="space-y-2">
                        {['AR', 'Blue Light', 'UV Protection', 'Anti-Scratch'].map((coating) => (
                          <label key={coating} className="flex items-center">
                            <input 
                              type="checkbox" 
                              checked={prescriptionForm.lensRecommendation.coatings.includes(coating)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setPrescriptionForm(prev => ({
                                    ...prev,
                                    lensRecommendation: {
                                      ...prev.lensRecommendation,
                                      coatings: [...prev.lensRecommendation.coatings, coating]
                                    }
                                  }));
                                } else {
                                  setPrescriptionForm(prev => ({
                                    ...prev,
                                    lensRecommendation: {
                                      ...prev.lensRecommendation,
                                      coatings: prev.lensRecommendation.coatings.filter(c => c !== coating)
                                    }
                                  }));
                                }
                              }}
                              className="mr-2"
                            />
                            <span className="text-sm text-gray-700 dark:text-gray-300">{coating}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clinical Notes */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Clinical Notes</h3>
                  <textarea 
                    value={prescriptionForm.clinicalNotes}
                    onChange={(e) => setPrescriptionForm(prev => ({ ...prev, clinicalNotes: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Patient shows improvement in distance vision. Recommend progressive lenses for computer work."
                  />
                </div>

                {/* Customer Suggestions */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Customer Suggestions</h3>
                  <textarea 
                    value={prescriptionForm.customerSuggestions}
                    onChange={(e) => setPrescriptionForm(prev => ({ ...prev, customerSuggestions: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Use computer glasses for extended screen time."
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button 
                  onClick={() => setShowCreateDialog(false)}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleCreatePrescription}
                  disabled={loading}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Save Prescription'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* QR Lead Dialog */}
        {showQRDialog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Generate QR Lead</h2>
                <button 
                  onClick={() => setShowQRDialog(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Customer ID</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="CUST001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Expiry Days</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                    <option value="7">7 days</option>
                    <option value="14">14 days</option>
                    <option value="30">30 days</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button 
                  onClick={() => setShowQRDialog(false)}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleGenerateQRLead}
                  disabled={loading}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  {loading ? 'Generating...' : 'Generate QR Lead'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedComponent>
  )
}


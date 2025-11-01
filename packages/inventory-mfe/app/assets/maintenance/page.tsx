'use client'

import { useState, useEffect } from 'react'
import { Wrench, Calendar, Clock, CheckCircle, AlertTriangle, Plus, Edit, Trash2, Eye } from 'lucide-react'

interface MaintenanceRecord {
  id: string
  assetId: string
  assetName: string
  type: string
  description: string
  scheduledDate: string
  completedDate?: string
  cost: number
  status: 'scheduled' | 'in-progress' | 'completed' | 'overdue'
  priority: 'low' | 'medium' | 'high' | 'critical'
  technician?: string
  notes?: string
}

interface Asset {
  id: string
  name: string
  category: string
  condition: string
  lastServiceDate: string
  nextServiceDate: string
  serviceInterval: number
}

export default function AssetMaintenance() {
  const [maintenanceRecords, setMaintenanceRecords] = useState<MaintenanceRecord[]>([])
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<MaintenanceRecord | null>(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')

  // Mock data
  useEffect(() => {
    const mockRecords: MaintenanceRecord[] = [
      {
        id: 'MNT001',
        assetId: 'AST001',
        assetName: 'Dell Laptop XPS 13',
        type: 'Software Update',
        description: 'Regular system maintenance and security updates',
        scheduledDate: '2024-02-15',
        completedDate: '2024-01-10',
        cost: 0,
        status: 'completed',
        priority: 'medium',
        technician: 'John Smith',
        notes: 'All updates applied successfully'
      },
      {
        id: 'MNT002',
        assetId: 'AST002',
        assetName: 'Office Chair',
        type: 'Hardware Repair',
        description: 'Battery replacement and cleaning',
        scheduledDate: '2024-02-20',
        cost: 3500,
        status: 'scheduled',
        priority: 'high',
        technician: 'Mike Johnson'
      },
      {
        id: 'MNT003',
        assetId: 'AST003',
        assetName: 'Printer HP LaserJet',
        type: 'Hardware Maintenance',
        description: 'Toner replacement and cleaning',
        scheduledDate: '2024-01-25',
        cost: 1200,
        status: 'overdue',
        priority: 'critical',
        technician: 'Sarah Wilson'
      },
      {
        id: 'MNT004',
        assetId: 'AST004',
        assetName: 'Projector Epson',
        type: 'Software Update',
        description: 'Firmware update and calibration',
        scheduledDate: '2024-02-10',
        cost: 0,
        status: 'in-progress',
        priority: 'medium',
        technician: 'David Brown'
      }
    ]
    setMaintenanceRecords(mockRecords)
  }, [])

  const [assets] = useState<Asset[]>([
    {
      id: 'AST001',
      name: 'Dell Laptop XPS 13',
      category: 'IT Equipment',
      condition: 'Excellent',
      lastServiceDate: '2024-01-10',
      nextServiceDate: '2024-02-15',
      serviceInterval: 30
    },
    {
      id: 'AST002',
      name: 'Office Chair',
      category: 'Furniture',
      condition: 'Good',
      lastServiceDate: '2023-12-05',
      nextServiceDate: '2024-02-20',
      serviceInterval: 60
    },
    {
      id: 'AST003',
      name: 'Printer HP LaserJet',
      category: 'IT Equipment',
      condition: 'Fair',
      lastServiceDate: '2023-11-15',
      nextServiceDate: '2024-01-25',
      serviceInterval: 45
    }
  ])

  const filteredRecords = maintenanceRecords.filter(record => {
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus
    const matchesPriority = filterPriority === 'all' || record.priority === filterPriority
    return matchesStatus && matchesPriority
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800'
      case 'in-progress': return 'bg-yellow-100 text-yellow-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'overdue': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-gray-100 text-gray-800'
      case 'medium': return 'bg-blue-100 text-blue-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'critical': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled': return <Calendar className="w-4 h-4" />
      case 'in-progress': return <Clock className="w-4 h-4" />
      case 'completed': return <CheckCircle className="w-4 h-4" />
      case 'overdue': return <AlertTriangle className="w-4 h-4" />
      default: return <Calendar className="w-4 h-4" />
    }
  }

  const upcomingMaintenance = maintenanceRecords.filter(record => 
    record.status === 'scheduled' || record.status === 'overdue'
  ).length

  const overdueMaintenance = maintenanceRecords.filter(record => 
    record.status === 'overdue'
  ).length

  const completedThisMonth = maintenanceRecords.filter(record => 
    record.status === 'completed' && 
    record.completedDate && 
    new Date(record.completedDate).getMonth() === new Date().getMonth()
  ).length

  const totalCost = maintenanceRecords
    .filter(record => record.status === 'completed')
    .reduce((sum, record) => sum + record.cost, 0)

  
  const validateForm = () => {
    const errors = {};
    
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(errors);
    return Object.keys(errors).length === 0;
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">🔧</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Asset Maintenance</h1>
                  <p className="text-sm text-gray-600">Track and schedule asset maintenance</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowScheduleModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Schedule Maintenance
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Upcoming</h3>
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{upcomingMaintenance}</div>
            <p className="text-xs text-gray-600">Maintenance scheduled</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Overdue</h3>
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{overdueMaintenance}</div>
            <p className="text-xs text-gray-600">Requires attention</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Completed</h3>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{completedThisMonth}</div>
            <p className="text-xs text-gray-600">This month</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Total Cost</h3>
              <span className="text-lg">💰</span>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">₹{totalCost.toLocaleString()}</div>
            <p className="text-xs text-gray-600">This month</p>
          </div>
        </div>

        {/* Asset Selection */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Asset</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {assets.map((asset) => (
              <div
                key={asset.id}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                  selectedAsset?.id === asset.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedAsset(asset)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{asset.name}</h3>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    asset.condition === 'Excellent' ? 'bg-green-100 text-green-800' :
                    asset.condition === 'Good' ? 'bg-blue-100 text-blue-800' :
                    asset.condition === 'Fair' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {asset.condition}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{asset.category}</p>
                <div className="text-xs text-gray-500">
                  <p>Last Service: {asset.lastServiceDate}</p>
                  <p>Next Service: {asset.nextServiceDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Status:</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Priority:</label>
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>
        </div>

        {/* Maintenance Records */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Maintenance Records</h3>
              <span className="text-sm text-gray-600">{filteredRecords.length} records</span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asset</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Scheduled Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cost</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Technician</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/20">
                {filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{record.assetName}</div>
                        <div className="text-sm text-gray-500">{record.assetId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{record.type}</div>
                        <div className="text-sm text-gray-500">{record.description}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.scheduledDate}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(record.status)}`}>
                        {getStatusIcon(record.status)}
                        {record.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(record.priority)}`}>
                        {record.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹{record.cost.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.technician || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedRecord(record)
                            setShowDetailsModal(true)
                          }}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50" title="Edit">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Schedule Maintenance Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Schedule New Maintenance</h2>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Select Asset</option>
                      {assets.map(asset => (
                        <option key={asset.id} value={asset.id}>{asset.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Software Update</option>
                      <option>Hardware Maintenance</option>
                      <option>Hardware Repair</option>
                      <option>Cleaning</option>
                      <option>Calibration</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Scheduled Date *</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Cost</label>
                    <input
                      type="number"
                      placeholder="0"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Technician</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Select Technician</option>
                      <option>John Smith</option>
                      <option>Mike Johnson</option>
                      <option>Sarah Wilson</option>
                      <option>David Brown</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    placeholder="Describe the maintenance work to be performed..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={2}
                    placeholder="Additional notes or special instructions..."
                  />
                </div>

                <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowScheduleModal(false)}
                    className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Schedule Maintenance
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Maintenance Details Modal */}
      {showDetailsModal && selectedRecord && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Maintenance Details - {selectedRecord.id}</h2>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Asset:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedRecord.assetName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Type:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedRecord.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Scheduled Date:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedRecord.scheduledDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Status:</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedRecord.status)}`}>
                        {getStatusIcon(selectedRecord.status)}
                        {selectedRecord.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Priority:</span>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(selectedRecord.priority)}`}>
                        {selectedRecord.priority}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Cost:</span>
                      <span className="text-sm font-medium text-gray-900">₹{selectedRecord.cost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Technician:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedRecord.technician || 'Not assigned'}</span>
                    </div>
                  </div>
                </div>

                {/* Description and Notes */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
                  <p className="text-sm text-gray-700 mb-4">{selectedRecord.description}</p>
                  
                  {selectedRecord.notes && (
                    <>
                      <h4 className="text-md font-semibold text-gray-900 mb-2">Notes</h4>
                      <p className="text-sm text-gray-700">{selectedRecord.notes}</p>
                    </>
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t border-gray-200 mt-6">
                <button className="px-4 py-2 text-gray-600 border border-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
                  Edit
                </button>
                <button className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                  Update Status
                </button>
                <button className="px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

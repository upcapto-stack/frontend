'use client'

import { useState } from 'react'
import { Plus, Search, FileText, Eye, Download, User, Calendar, X, X as XIcon, Eye as EyeIcon, Search as SearchIcon, Download as DownloadIcon, User as UserIcon, Calendar as CalendarIcon, FileText as FileTextIcon } from 'lucide-react'

export default function PrescriptionsPage() {
  const [prescriptions] = useState([
    { 
      id: 'RX-001', 
      patient: 'Rajesh Kumar', 
      doctor: 'Dr. Sharma', 
      date: '2024-10-10',
      rightEye: { sph: '-2.00', cyl: '-0.50', axis: '180', add: '+2.00' },
      leftEye: { sph: '-2.25', cyl: '-0.75', axis: '175', add: '+2.00' },
      pd: '62',
      type: 'Progressive',
      status: 'active'
    },
    { 
      id: 'RX-002', 
      patient: 'Priya Sharma', 
      doctor: 'Dr. Patel', 
      date: '2024-10-08',
      rightEye: { sph: '-1.50', cyl: '0.00', axis: '-', add: '-' },
      leftEye: { sph: '-1.75', cyl: '-0.25', axis: '90', add: '-' },
      pd: '60',
      type: 'Single Vision',
      status: 'active'
    },
    { 
      id: 'RX-003', 
      patient: 'Amit Patel', 
      doctor: 'Dr. Sharma', 
      date: '2024-09-25',
      rightEye: { sph: '+1.00', cyl: '0.00', axis: '-', add: '+2.50' },
      leftEye: { sph: '+1.25', cyl: '0.00', axis: '-', add: '+2.50' },
      pd: '64',
      type: 'Reading',
      status: 'expired'
    }
  ])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Prescriptions (Rx)</h1>
          <p className="text-gray-200 mt-1">Manage optical prescriptions and eye test reports</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Plus className="h-5 w-5" />
          <span>Add Prescription</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Prescriptions</p>
              <p className="text-2xl font-bold text-white mt-1">{prescriptions.length}</p>
            </div>
            <FileText className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Active</p>
              <p className="text-2xl font-bold text-green-400 mt-1">{prescriptions.filter(p => p.status === 'active').length}</p>
            </div>
            <FileText className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Progressive</p>
              <p className="text-2xl font-bold text-purple-400 mt-1">{prescriptions.filter(p => p.type === 'Progressive').length}</p>
            </div>
            <FileText className="h-8 w-8 text-purple-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">This Month</p>
              <p className="text-2xl font-bold text-orange-400 mt-1">{prescriptions.filter(p => p.date.startsWith('2024-10')).length}</p>
            </div>
            <Calendar className="h-8 w-8 text-orange-400" />
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/20">
        <div className="flex space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
            <input type="text" placeholder="Search prescriptions..." className="w-full pl-10 pr-4 py-2 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 text-white" />
          </div>
          <select className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white">
            <option>All Types</option>
            <option>Single Vision</option>
            <option>Progressive</option>
            <option>Bifocal</option>
            <option>Reading</option>
          </select>
        </div>
      </div>

      {/* Prescriptions Grid */}
      <div className="space-y-4">
        {prescriptions.map((rx) => (
          <div key={rx.id} className="bg-white/10 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 hover:shadow-lg transition-shadow p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{rx.id} - {rx.patient}</h3>
                  <p className="text-sm text-gray-200">Dr. {rx.doctor} • {rx.date}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${rx.status === 'active' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'}`}>
                  {rx.status}
                </span>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400">
                  {rx.type}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Right Eye */}
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-gray-200 mb-3">Right Eye (OD)</h4>
                <div className="grid grid-cols-4 gap-2 text-sm">
                  <div>
                    <p className="text-gray-200 text-xs">SPH</p>
                    <p className="font-semibold text-white">{rx.rightEye.sph}</p>
                  </div>
                  <div>
                    <p className="text-gray-200 text-xs">CYL</p>
                    <p className="font-semibold text-white">{rx.rightEye.cyl}</p>
                  </div>
                  <div>
                    <p className="text-gray-200 text-xs">AXIS</p>
                    <p className="font-semibold text-white">{rx.rightEye.axis}</p>
                  </div>
                  <div>
                    <p className="text-gray-200 text-xs">ADD</p>
                    <p className="font-semibold text-white">{rx.rightEye.add}</p>
                  </div>
                </div>
              </div>

              {/* Left Eye */}
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-gray-200 mb-3">Left Eye (OS)</h4>
                <div className="grid grid-cols-4 gap-2 text-sm">
                  <div>
                    <p className="text-gray-200 text-xs">SPH</p>
                    <p className="font-semibold text-white">{rx.leftEye.sph}</p>
                  </div>
                  <div>
                    <p className="text-gray-200 text-xs">CYL</p>
                    <p className="font-semibold text-white">{rx.leftEye.cyl}</p>
                  </div>
                  <div>
                    <p className="text-gray-200 text-xs">AXIS</p>
                    <p className="font-semibold text-white">{rx.leftEye.axis}</p>
                  </div>
                  <div>
                    <p className="text-gray-200 text-xs">ADD</p>
                    <p className="font-semibold text-white">{rx.leftEye.add}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/20">
              <div className="text-sm text-gray-200">
                <span className="font-semibold">PD:</span> {rx.pd}mm
              </div>
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-2 px-3 py-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                  <Eye className="h-4 w-4" />
                  <span className="text-sm">View</span>
                </button>
                <button className="flex items-center space-x-2 px-3 py-2 text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg">
                  <Download className="h-4 w-4" />
                  <span className="text-sm">Download</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


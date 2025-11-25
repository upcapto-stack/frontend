'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { 
  ArrowLeft,
  Trophy,
  Save,
  Plus,
  Edit,
  Trash2,
  DollarSign,
  Percent
} from 'lucide-react'

export default function IncentiveStructurePage() {
  const router = useRouter()
  const [incentives, setIncentives] = useState([
    { id: 1, name: 'Top Performer Bonus', type: 'fixed', amount: '₹10,000', threshold: '4.5+ rating', status: 'active' },
    { id: 2, name: 'Goal Achievement Bonus', type: 'percentage', amount: '5%', threshold: '100% goal', status: 'active' },
    { id: 3, name: 'Monthly Star Award', type: 'fixed', amount: '₹5,000', threshold: 'Top 3', status: 'active' },
  ])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button 
                onClick={() => router.push('/performance/admin')}
                className="mr-3 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Incentive Structure</span>
              </div>
            </div>
            <button 
              onClick={() => alert('Add new incentive')}
              className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors duration-200 shadow-sm hover:shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Incentive</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="space-y-6">
          {/* Incentives List */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Active Incentives</h3>
            
            <div className="space-y-3">
              {incentives.map((incentive) => (
                <div 
                  key={incentive.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:border-gray-600 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm sm:text-base">{incentive.name}</span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
                        {incentive.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        Amount: {incentive.amount}
                      </span>
                      <span>Type: {incentive.type}</span>
                      <span>Threshold: {incentive.threshold}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => alert(`Edit incentive: ${incentive.name}`)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => {
                        if (confirm(`Delete incentive: ${incentive.name}?`)) {
                          setIncentives(incentives.filter(i => i.id !== incentive.id))
                        }
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add/Edit Incentive */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Add/Edit Incentive</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-gray-300">Incentive Name</label>
                <input 
                  type="text"
                  placeholder="Enter incentive name..."
                  className="w-full p-2.5 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Incentive Type</label>
                  <select className="w-full p-2.5 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
                    <option>Fixed Amount</option>
                    <option>Percentage</option>
                    <option>Variable</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Amount/Percentage</label>
                  <input 
                    type="text"
                    placeholder="Enter amount..."
                    className="w-full p-2.5 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-gray-300">Eligibility Threshold</label>
                <input 
                  type="text"
                  placeholder="e.g., 4.5+ rating, 100% goal achievement..."
                  className="w-full p-2.5 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <button 
                  onClick={() => alert('Incentive saved!')}
                  className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 shadow-sm hover:shadow-md active:scale-95"
                >
                  <Save className="w-4 h-4" />
                  Save Incentive
                </button>
                <button 
                  onClick={() => router.push('/performance/admin')}
                  className="border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg transition-colors duration-200 active:scale-95"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}







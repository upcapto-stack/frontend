'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { 
  ArrowLeft,
  Shield,
  Save,
  Plus,
  Edit,
  Trash2,
  AlertCircle,
  CheckCircle,
  X
} from 'lucide-react'

export default function PerformanceRulesPage() {
  const router = useRouter()
  const [rules, setRules] = useState([
    { id: 1, name: 'Minimum Performance Threshold', value: '3.0', type: 'rating', status: 'active' },
    { id: 2, name: 'Goal Achievement Target', value: '80%', type: 'percentage', status: 'active' },
    { id: 3, name: 'Review Cycle Duration', value: '90 days', type: 'duration', status: 'active' },
    { id: 4, name: 'Incentive Eligibility Score', value: '4.0', type: 'rating', status: 'active' },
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
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Performance Rules</span>
              </div>
            </div>
            <button 
              onClick={() => alert('Add new rule')}
              className="bg-red-500 hover:bg-red-600 active:bg-red-700 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors duration-200 shadow-sm hover:shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Rule</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="space-y-6">
          {/* Rules List */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Active Rules</h3>
            
            <div className="space-y-3">
              {rules.map((rule) => (
                <div 
                  key={rule.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:border-gray-600 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm sm:text-base">{rule.name}</span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        rule.status === 'active' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' 
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                      }`}>
                        {rule.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
                      <span>Type: {rule.type}</span>
                      <span>Value: {rule.value}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => alert(`Edit rule: ${rule.name}`)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => {
                        if (confirm(`Delete rule: ${rule.name}?`)) {
                          setRules(rules.filter(r => r.id !== rule.id))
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

          {/* Rule Configuration */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Add/Edit Rule</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-gray-300">Rule Name</label>
                <input 
                  type="text"
                  placeholder="Enter rule name..."
                  className="w-full p-2.5 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Rule Type</label>
                  <select className="w-full p-2.5 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500">
                    <option>Rating</option>
                    <option>Percentage</option>
                    <option>Duration</option>
                    <option>Count</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Value</label>
                  <input 
                    type="text"
                    placeholder="Enter value..."
                    className="w-full p-2.5 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <button 
                  onClick={() => alert('Rule saved!')}
                  className="bg-red-500 hover:bg-red-600 active:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 shadow-sm hover:shadow-md active:scale-95"
                >
                  <Save className="w-4 h-4" />
                  Save Rule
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







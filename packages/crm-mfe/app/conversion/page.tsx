'use client'

import { useState } from 'react'
import { 
  Target, 
  TrendingUp, 
  Users, 
  Clock,
  Star,
  BarChart3,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  ArrowDown,
  ArrowUp,
  Sun,
  Moon,
  ArrowLeft
} from 'lucide-react'
import SimpleLayout from '../../components/SimpleLayout'

export default function LeadConversionPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [timeFilter, setTimeFilter] = useState('30d')

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const conversionFunnel = [
    {
      stage: 'Lead',
      leads: 450,
      conversion: 100,
      dropoff: 0,
      color: 'bg-blue-500'
    },
    {
      stage: 'Qualified',
      leads: 300,
      conversion: 67,
      dropoff: 33,
      color: 'bg-green-500'
    },
    {
      stage: 'Proposal',
      leads: 200,
      conversion: 44,
      dropoff: 23,
      color: 'bg-yellow-500'
    },
    {
      stage: 'Negotiation',
      leads: 150,
      conversion: 33,
      dropoff: 11,
      color: 'bg-orange-500'
    },
    {
      stage: 'Closed Won',
      leads: 120,
      conversion: 27,
      dropoff: 6,
      color: 'bg-green-600'
    }
  ]

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Lead': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'Qualified': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      case 'Proposal': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      case 'Negotiation': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
      case 'Closed Won': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      <SimpleLayout>
        <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-4 mb-2">
                <button 
                  onClick={() => window.history.back()}
                  className="flex items-center gap-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                🔄 Lead Conversion
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Conversion funnel analysis and optimization
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                onClick={toggleDarkMode}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-gray-700 hover:scale-105"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                {darkMode ? 'Light' : 'Dark'}
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-indigo-700 hover:scale-105">
                <Plus className="w-4 h-4" />
                Optimize Funnel
              </button>
            </div>
          </div>
        </div>

        {/* Conversion Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Leads</h3>
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">450</div>
            <p className="text-xs text-blue-600 dark:text-blue-400">+15% from last month</p>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mt-2">
              [View All]
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Converted Leads</h3>
              <Target className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">120</div>
            <p className="text-xs text-green-600 dark:text-green-400">+8% from last month</p>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mt-2">
              [View Converted]
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Conversion Rate</h3>
              <TrendingUp className="h-5 w-5 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">26.7%</div>
            <p className="text-xs text-purple-600 dark:text-purple-400">+3% from last month</p>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mt-2">
              [View Details]
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Average Time</h3>
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">15 days</div>
            <p className="text-xs text-orange-600 dark:text-orange-400">-2 days from last month</p>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mt-2">
              [View Details]
            </button>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 mb-8">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Conversion Funnel</h3>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              {conversionFunnel.map((stage, index) => (
                <div key={stage.stage} className="relative">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <span className={`w-3 h-3 rounded-full ${stage.color}`}></span>
                        <h4 className="font-semibold text-gray-900 dark:text-white">{stage.stage}</h4>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">{stage.leads} leads</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{stage.conversion}% conversion</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-red-600 dark:text-red-400">{stage.dropoff}% drop-off</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">from previous</div>
                        </div>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mb-2">
                      <div 
                        className={`h-2 rounded-full ${stage.color} transition-all duration-300`}
                        style={{ width: `${stage.conversion}%` }}
                      ></div>
                    </div>

                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>Conversion: {stage.conversion}%</span>
                      <span>Drop-off: {stage.dropoff}%</span>
                    </div>

                    <div className="mt-3 flex justify-between">
                      <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                        [View]
                      </button>
                      <button className="text-xs text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300">
                        [Edit]
                      </button>
                      <button className="text-xs text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300">
                        [Delete]
                      </button>
                    </div>
                  </div>

                  {/* Arrow between stages */}
                  {index < conversionFunnel.length - 1 && (
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 z-10">
                      <ArrowDown className="w-4 h-4 text-gray-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Conversion Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Conversion Funnel Chart</h3>
          </div>

          <div className="p-6">
            <div className="h-64 flex items-end justify-between space-x-4">
              {conversionFunnel.map((stage, index) => (
                <div key={stage.stage} className="flex flex-col items-center flex-1">
                  <div 
                    className={`w-full ${stage.color} rounded-t-lg transition-all duration-300 hover:opacity-80`}
                    style={{ height: `${(stage.leads / 450) * 200}px` }}
                  ></div>
                  <div className="mt-2 text-center">
                    <div className="text-xs font-medium text-gray-900 dark:text-white">{stage.stage}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{stage.leads}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{stage.conversion}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </SimpleLayout>
    </div>
  )
}

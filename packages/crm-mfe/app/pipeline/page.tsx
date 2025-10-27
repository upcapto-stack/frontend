'use client'

import { useState } from 'react'
import { 
  Target, 
  TrendingUp, 
  DollarSign, 
  Clock,
  Star,
  BarChart3,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Sun,
  Moon
} from 'lucide-react'
import SimpleLayout from '../../components/SimpleLayout'

export default function SalesPipelinePage() {
  const [darkMode, setDarkMode] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [stageFilter, setStageFilter] = useState('all')

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const pipelineStages = [
    {
      stage: 'Lead',
      opportunities: 25,
      value: '₹500,000',
      probability: 20,
      expectedValue: '₹100,000',
      color: 'bg-gray-500'
    },
    {
      stage: 'Qualified',
      opportunities: 30,
      value: '₹750,000',
      probability: 40,
      expectedValue: '₹300,000',
      color: 'bg-blue-500'
    },
    {
      stage: 'Proposal',
      opportunities: 20,
      value: '₹1,000,000',
      probability: 60,
      expectedValue: '₹600,000',
      color: 'bg-yellow-500'
    },
    {
      stage: 'Negotiation',
      opportunities: 15,
      value: '₹800,000',
      probability: 75,
      expectedValue: '₹600,000',
      color: 'bg-orange-500'
    },
    {
      stage: 'Closed Won',
      opportunities: 25,
      value: '₹3,000,000',
      probability: 100,
      expectedValue: '₹3,000,000',
      color: 'bg-green-500'
    }
  ]

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Lead': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
      case 'Qualified': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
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
                📊 Sales Pipeline
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Visual pipeline management and stage tracking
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
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-purple-700 hover:scale-105">
                <Plus className="w-4 h-4" />
                Add to Pipeline
              </button>
            </div>
          </div>
        </div>

        {/* Pipeline Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Pipeline</h3>
              <BarChart3 className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">₹5M</div>
            <p className="text-xs text-blue-600 dark:text-blue-400">+12% from last month</p>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mt-2">
              [View All]
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Qualified Leads</h3>
              <Target className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">₹2M</div>
            <p className="text-xs text-green-600 dark:text-green-400">+8% from last month</p>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mt-2">
              [View Qualified]
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Proposals</h3>
              <DollarSign className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">₹1.5M</div>
            <p className="text-xs text-yellow-600 dark:text-yellow-400">+15% from last month</p>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mt-2">
              [View Proposals]
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Win Rate</h3>
              <TrendingUp className="h-5 w-5 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">85%</div>
            <p className="text-xs text-purple-600 dark:text-purple-400">+5% from last month</p>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mt-2">
              [View Details]
            </button>
          </div>
        </div>

        {/* Pipeline Stages */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 mb-8">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Pipeline Stages</h3>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              {pipelineStages.map((stage, index) => (
                <div key={stage.stage} className="relative">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-gray-900 dark:text-white">{stage.stage}</h4>
                      <span className={`w-3 h-3 rounded-full ${stage.color}`}></span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Opportunities:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{stage.opportunities}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Value:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{stage.value}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Probability:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{stage.probability}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Expected:</span>
                        <span className="font-medium text-green-600 dark:text-green-400">{stage.expectedValue}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex justify-between">
                      <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                        [View]
                      </button>
                      <button className="text-xs text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300">
                        [Edit]
                      </button>
                    </div>
                  </div>

                  {/* Arrow between stages */}
                  {index < pipelineStages.length - 1 && (
                    <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pipeline Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Pipeline Value Chart</h3>
          </div>

          <div className="p-6">
            <div className="h-64 flex items-end justify-between space-x-4">
              {pipelineStages.map((stage, index) => (
                <div key={stage.stage} className="flex flex-col items-center flex-1">
                  <div 
                    className={`w-full ${stage.color} rounded-t-lg transition-all duration-300 hover:opacity-80`}
                    style={{ height: `${(stage.opportunities / 30) * 200}px` }}
                  ></div>
                  <div className="mt-2 text-center">
                    <div className="text-xs font-medium text-gray-900 dark:text-white">{stage.stage}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{stage.opportunities}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{stage.value}</div>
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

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
  Download,
  Calendar,
  DollarSign,
  Sun,
  Moon,
  ArrowLeft
} from 'lucide-react'
import SimpleLayout from '../../components/SimpleLayout'

export default function LeadAnalyticsPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [timeFilter, setTimeFilter] = useState('30d')

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const analyticsData = [
    {
      metric: 'Lead Volume',
      value: '450 Leads',
      change: '+15%',
      trend: 'up',
      color: 'text-blue-600'
    },
    {
      metric: 'Conversion Rate',
      value: '26.7%',
      change: '+3%',
      trend: 'up',
      color: 'text-green-600'
    },
    {
      metric: 'Response Time',
      value: '2.5 hours',
      change: '-0.5h',
      trend: 'up',
      color: 'text-purple-600'
    },
    {
      metric: 'Follow-up Rate',
      value: '85%',
      change: '+5%',
      trend: 'up',
      color: 'text-orange-600'
    }
  ]

  const sourceAnalysis = [
    { source: 'Website', percentage: 60, leads: 270, color: 'bg-blue-500' },
    { source: 'Referral', percentage: 25, leads: 113, color: 'bg-green-500' },
    { source: 'Social', percentage: 10, leads: 45, color: 'bg-purple-500' },
    { source: 'Email', percentage: 5, leads: 22, color: 'bg-orange-500' }
  ]

  const monthlyTrends = [
    { month: 'Jan', leads: 35, hot: 8, warm: 15, cold: 12 },
    { month: 'Feb', leads: 42, hot: 10, warm: 18, cold: 14 },
    { month: 'Mar', leads: 38, hot: 9, warm: 16, cold: 13 },
    { month: 'Apr', leads: 45, hot: 11, warm: 20, cold: 14 },
    { month: 'May', leads: 52, hot: 13, warm: 22, cold: 17 },
    { month: 'Jun', leads: 48, hot: 12, warm: 20, cold: 16 },
    { month: 'Jul', leads: 55, hot: 14, warm: 24, cold: 17 },
    { month: 'Aug', leads: 62, hot: 16, warm: 26, cold: 20 },
    { month: 'Sep', leads: 58, hot: 15, warm: 24, cold: 19 },
    { month: 'Oct', leads: 65, hot: 17, warm: 28, cold: 20 },
    { month: 'Nov', leads: 72, hot: 19, warm: 30, cold: 23 },
    { month: 'Dec', leads: 68, hot: 18, warm: 28, cold: 22 }
  ]

  const getTrendColor = (trend: string) => {
    return trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
  }

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? '↗' : '↘'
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
                📊 Lead Analytics
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Comprehensive lead performance metrics and insights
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
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-blue-700 hover:scale-105">
                <Download className="w-4 h-4" />
                Export Report
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-green-700 hover:scale-105">
                <Calendar className="w-4 h-4" />
                Schedule Report
              </button>
            </div>
          </div>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {analyticsData.map((item, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{item.metric}</h3>
                <BarChart3 className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{item.value}</div>
              <div className="flex items-center space-x-1">
                <span className={`text-xs ${getTrendColor(item.trend)}`}>
                  {getTrendIcon(item.trend)} {item.change}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">from last month</span>
              </div>
              <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mt-2">
                [View Details]
              </button>
            </div>
          ))}
        </div>

        {/* Source Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Lead Sources</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {sourceAnalysis.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{item.source}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{item.leads} leads</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{item.percentage}%</div>
                      </div>
                      <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${item.color}`}
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Lead Quality</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Lead Quality Score</span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">4.2/5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Response Time</span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">2.5 hours</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Follow-up Rate</span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">85%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Sales Cycle</span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">15 days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Revenue Impact</span>
                  <span className="text-lg font-bold text-green-600 dark:text-green-400">₹2.5M</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lead Trends Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 mb-8">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Lead Volume Trends</h3>
          </div>
          <div className="p-6">
            <div className="h-64 flex items-end justify-between space-x-2">
              {monthlyTrends.map((month, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div className="w-full flex flex-col space-y-1">
                    <div 
                      className="w-full bg-blue-500 rounded-t-sm transition-all duration-300 hover:opacity-80"
                      style={{ height: `${(month.leads / 80) * 150}px` }}
                      title={`Total: ${month.leads}`}
                    ></div>
                    <div 
                      className="w-full bg-red-500 transition-all duration-300 hover:opacity-80"
                      style={{ height: `${(month.hot / 20) * 50}px` }}
                      title={`Hot: ${month.hot}`}
                    ></div>
                    <div 
                      className="w-full bg-yellow-500 transition-all duration-300 hover:opacity-80"
                      style={{ height: `${(month.warm / 30) * 50}px` }}
                      title={`Warm: ${month.warm}`}
                    ></div>
                    <div 
                      className="w-full bg-gray-500 rounded-b-sm transition-all duration-300 hover:opacity-80"
                      style={{ height: `${(month.cold / 25) * 50}px` }}
                      title={`Cold: ${month.cold}`}
                    ></div>
                  </div>
                  <div className="mt-2 text-center">
                    <div className="text-xs font-medium text-gray-900 dark:text-white">{month.month}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{month.leads}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span className="text-xs text-gray-600 dark:text-gray-400">Total Leads</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span className="text-xs text-gray-600 dark:text-gray-400">Hot Leads</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                <span className="text-xs text-gray-600 dark:text-gray-400">Warm Leads</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-500 rounded"></div>
                <span className="text-xs text-gray-600 dark:text-gray-400">Cold Leads</span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Performance Metrics</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">450</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Leads</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-1">+15% from last month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">26.7%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Conversion Rate</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-1">+3% from last month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">2.5h</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Response Time</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-1">-0.5h from last month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">85%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Follow-up Rate</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-1">+5% from last month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">15d</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Sales Cycle</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-1">-2d from last month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">₹2.5M</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Revenue Impact</div>
                <div className="text-xs text-green-600 dark:text-green-400 mt-1">+12% from last month</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </SimpleLayout>
    </div>
  )
}
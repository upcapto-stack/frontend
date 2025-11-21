'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  TrendingUp, 
  BarChart3, 
  Target, 
  Users, 
  DollarSign, 
  Calendar,
  Download,
  Eye,
  Settings,
  Filter,
  RefreshCw,
  Share,
  Star,
  Award,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowLeft
} from 'lucide-react'

export default function PerformanceAnalytics() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button 
                onClick={() => router.push('/')}
                className="mr-3 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <Link href="/performance" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Performance Analytics & Reporting</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
                onClick={() => {
                  const filterPanel = document.getElementById('filter-panel')
                  if (filterPanel) {
                    filterPanel.classList.toggle('hidden')
                  }
                }}
                className="border border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filter</span>
              </button>
              <button 
                onClick={() => window.location.reload()}
                className="border border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
              >
                <RefreshCw className="w-4 h-4" />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <button 
                onClick={() => {
                  alert('Export feature coming soon!')
                }}
                className="bg-orange-500 hover:bg-orange-600 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Performance Trends */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                Performance Trends (Last 6 Months)
              </h3>
              <div className="flex gap-2">
                <select className="p-2 border rounded-md bg-white dark:bg-gray-700 text-sm">
                  <option>Last 6 Months</option>
                  <option>Last Year</option>
                  <option>Custom Range</option>
                </select>
                <select className="p-2 border rounded-md bg-white dark:bg-gray-700 text-sm">
                  <option>Compare Periods</option>
                  <option>Year over Year</option>
                  <option>Month over Month</option>
                </select>
              </div>
        </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Revenue Trend</span>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    ↗️ +15%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full" style={{width: '85%'}}></div>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  ₹4,00,000 ┤     ●
                  <br />
                  ₹3,50,000 ┤   ●   ●
                  <br />
                  ₹3,00,000 ┤ ●       ●
                  <br />
                  ₹2,50,000 ┤           ●
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Customer Trend</span>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    ↗️ +8%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full" style={{width: '90%'}}></div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Conversion Trend</span>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    ↗️ +12%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-3 rounded-full" style={{width: '78%'}}></div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                    <Eye className="w-4 h-4" />
                View Detailed Analytics
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Download className="w-4 h-4" />
                Export Chart
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Settings className="w-4 h-4" />
                Set Alerts
              </button>
            </div>
          </div>

          {/* Customer Service Metrics */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              Customer Service Metrics
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span className="font-medium">Customer Satisfaction</span>
                </div>
                <div className="text-2xl font-bold text-yellow-600">4.8/5.0</div>
                <div className="text-sm text-gray-600">⭐⭐⭐⭐⭐</div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-blue-500" />
                  <span className="font-medium">Response Time</span>
                </div>
                <div className="text-2xl font-bold text-blue-600">2.3 min</div>
                <div className="text-sm text-gray-600">Target: &lt;3 min</div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-medium">Resolution Rate</span>
                </div>
                <div className="text-2xl font-bold text-green-600">96%</div>
                <div className="text-sm text-gray-600">Target: &gt;95%</div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-purple-500" />
                  <span className="font-medium">Repeat Customer Rate</span>
                </div>
                <div className="text-2xl font-bold text-purple-600">78%</div>
                <div className="text-sm text-gray-600">Target: &gt;75%</div>
              </div>
            </div>
            
            <div className="mt-4 flex gap-2">
              <button 
                onClick={() => router.push('/performance/feedback')}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                    <Eye className="w-4 h-4" />
                View Customer Feedback
              </button>
              <button 
                onClick={() => router.push('/performance/analytics?tab=response-times')}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <Clock className="w-4 h-4" />
                View Response Times
              </button>
              <button 
                onClick={() => router.push('/performance/analytics?tab=resolution')}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <CheckCircle className="w-4 h-4" />
                View Resolution Details
              </button>
            </div>
          </div>

          {/* Comparative Analysis */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Comparative Analysis</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-3">Store Comparison</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-sm font-medium text-blue-800 dark:text-blue-200">Your Store: ETELIOS-MUMBAI-001</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Revenue: ₹3,15,000</span>
                      <span className="text-sm font-bold text-blue-600">(Rank: #3 of 12 stores)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Customer Count: 1,380</span>
                      <span className="text-sm font-bold text-green-600">(Rank: #2 of 12 stores)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Conversion: 85%</span>
                      <span className="text-sm font-bold text-purple-600">(Rank: #1 of 12 stores)</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex gap-2">
                  <button 
                    onClick={() => router.push('/performance/analytics?tab=rankings')}
                    className="flex items-center gap-1 px-3 py-1 text-xs border rounded hover:bg-gray-50"
                  >
                    <Eye className="w-3 h-3" />
                    View Full Ranking
                  </button>
                  <button 
                    onClick={() => router.push('/performance/analytics?tab=compare')}
                    className="flex items-center gap-1 px-3 py-1 text-xs border rounded hover:bg-gray-50"
                  >
                    <Users className="w-3 h-3" />
                    Compare Stores
                  </button>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-3">Team Comparison</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-sm font-medium text-green-800 dark:text-green-200">Your Performance vs Team Average</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Revenue</span>
                      <span className="text-sm font-bold text-green-600">+15% above team average</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Customer Service</span>
                      <span className="text-sm font-bold text-blue-600">+8% above team average</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Conversion</span>
                      <span className="text-sm font-bold text-purple-600">+12% above team average</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex gap-2">
                  <button 
                    onClick={() => router.push('/performance/analytics?tab=team-rankings')}
                    className="flex items-center gap-1 px-3 py-1 text-xs border rounded hover:bg-gray-50"
                  >
                    <Users className="w-3 h-3" />
                    View Team Rankings
                  </button>
                  <button 
                    onClick={() => router.push('/performance/goals')}
                    className="flex items-center gap-1 px-3 py-1 text-xs border rounded hover:bg-gray-50"
                  >
                    <Target className="w-3 h-3" />
                    View Team Goals
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Report Generation */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Report Generation</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Report Type</label>
                  <select className="w-full p-2 border rounded-md bg-white dark:bg-gray-700">
                    <option>Performance Summary</option>
                    <option>Detailed Analysis</option>
                    <option>Custom Report</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Period</label>
                  <select className="w-full p-2 border rounded-md bg-white dark:bg-gray-700">
                    <option>Last Month</option>
                    <option>Last Quarter</option>
                    <option>Custom Range</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Include Data</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm">Revenue Data</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm">Customer Data</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm">Goals</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm">Incentives</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm">Reviews</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm">Comparisons</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm">Trends</span>
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Format</label>
                  <select className="w-full p-2 border rounded-md bg-white dark:bg-gray-700">
                    <option>PDF</option>
                    <option>Excel</option>
                    <option>CSV</option>
                    <option>Email</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Recipients</label>
                  <input 
                    type="email" 
                    placeholder="Enter email addresses..."
                    className="w-full p-2 border rounded-md bg-white dark:bg-gray-700"
                  />
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      alert('Report generation feature coming soon!')
                    }}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Generate Report
                  </button>
                  <button 
                    onClick={() => {
                      alert('Report preview feature coming soon!')
                    }}
                    className="border border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-4 py-2 rounded-lg"
                  >
                    Preview
                  </button>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      alert('Schedule report feature coming soon!')
                    }}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <Calendar className="w-4 h-4" />
                    Schedule Report
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                    <Settings className="w-4 h-4" />
                    Save Template
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Insights */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-orange-500" />
              Performance Insights
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded-r-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-green-800 dark:text-green-200">Strengths</span>
                </div>
                <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                  <li>• Excellent customer service skills</li>
                  <li>• Strong problem-solving abilities</li>
                  <li>• Consistent target achievement</li>
                  <li>• Great team collaboration</li>
                </ul>
              </div>
              
              <div className="p-4 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 rounded-r-lg">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                  <span className="font-semibold text-yellow-800 dark:text-yellow-200">Areas for Improvement</span>
                </div>
                <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                  <li>• Product knowledge enhancement</li>
                  <li>• Technical skills development</li>
                  <li>• Leadership initiative</li>
                  <li>• Advanced sales techniques</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-blue-800 dark:text-blue-200">Recommendations</span>
              </div>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Based on your performance trends, we recommend focusing on product knowledge training and taking on more leadership responsibilities. Your customer service skills are excellent and should be leveraged for team training opportunities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
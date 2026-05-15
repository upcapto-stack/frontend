'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  Trophy, 
  Award, 
  DollarSign, 
  Gift,
  Star,
  Target,
  Users,
  TrendingUp,
  Download,
  Settings,
  Plus,
  Eye,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowLeft
} from 'lucide-react'

export default function IncentiveManagement() {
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
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Incentive & Rewards Management</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
                onClick={() => router.push('/performance/incentives/settings')}
                className="border border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Settings</span>
              </button>
              <button 
                onClick={() => router.push('/performance/incentives/create')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Reward</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Incentive Dashboard */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-orange-500" />
              Incentive Dashboard
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg">
                <div className="text-center">
                  <h4 className="text-2xl font-bold text-green-800 dark:text-green-200">₹12,500</h4>
                  <p className="text-sm text-green-600 dark:text-green-300">Current Month Incentives</p>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-2">
                    Approved ✅
                  </span>
                </div>
              </div>
              
              <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
                <div className="text-center">
                  <h4 className="text-2xl font-bold text-purple-800 dark:text-purple-200">3</h4>
                  <p className="text-sm text-purple-600 dark:text-purple-300">Spins Available</p>
                  <p className="text-xs text-purple-500 mt-1">Last Spin: ₹500 Cash Reward</p>
                </div>
              </div>
            </div>
          </div>

          {/* Incentive Breakdown */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Incentive Breakdown</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">Revenue Incentive</span>
                <span className="font-bold text-green-600">₹8,500 (85% of target achieved)</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">Customer Incentive</span>
                <span className="font-bold text-blue-600">₹2,000 (90% of target achieved)</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">Product Incentive</span>
                <span className="font-bold text-purple-600">₹1,500 (95% of target achieved)</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">Quality Incentive</span>
                <span className="font-bold text-orange-600">₹500 (QA Score: 85+)</span>
              </div>
            </div>
            
            <div className="mt-4 flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Eye className="w-4 h-4" />
                View Detailed Calculation
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Download className="w-4 h-4" />
                Download Statement
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <AlertCircle className="w-4 h-4" />
                Request Clarification
              </button>
            </div>
          </div>

          {/* Spin Wheel Rewards */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Gift className="w-5 h-5 text-orange-500" />
              Spin Wheel Rewards
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Gift className="w-12 h-12 text-white" />
                </div>
                <h4 className="text-xl font-bold text-orange-800 dark:text-orange-200 mb-2">3 Spins Available</h4>
                <p className="text-sm text-orange-600 dark:text-orange-300 mb-4">Last Spin: ₹500 Cash Reward</p>
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg">
                  Spin Now
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Unlocked By</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Daily Target Achievement</p>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Recent Spins</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span>Today</span>
                      <span className="font-bold text-green-600">₹500 Cash</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span>Yesterday</span>
                      <span className="font-bold text-blue-600">Extra Leave</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span>2 days ago</span>
                      <span className="font-bold text-purple-600">Gift Voucher</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Eye className="w-4 h-4" />
                View Spin History
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <CheckCircle className="w-4 h-4" />
                Check Eligibility
              </button>
            </div>
          </div>

          {/* Rewards & Recognition */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-orange-500" />
              Rewards & Recognition
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-3">Achievements This Month</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-yellow-500" />
                      <div>
                        <span className="font-medium">Top Performer (Week 2)</span>
                        <p className="text-sm text-green-600">+₹2,000 Bonus</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-blue-500" />
                      <div>
                        <span className="font-medium">Target Achiever (Monthly)</span>
                        <p className="text-sm text-blue-600">+₹1,500 Bonus</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-purple-500" />
                      <div>
                        <span className="font-medium">Team Player Award</span>
                        <p className="text-sm text-purple-600">+₹1,000 Bonus</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-orange-500" />
                      <div>
                        <span className="font-medium">Growth Champion</span>
                        <p className="text-sm text-orange-600">+₹500 Bonus</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-3">Available Rewards</h4>
                <div className="space-y-4">
                  <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Points Balance</span>
                      <span className="text-2xl font-bold text-orange-600">2,500 points</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <Gift className="w-4 h-4 text-green-500" />
                        <span className="text-sm">Gift Vouchers</span>
                      </div>
                      <span className="text-sm font-bold text-green-600">500 points each</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-2 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">Extra Leave</span>
                      </div>
                      <span className="text-sm font-bold text-blue-600">1,000 points</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-2 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-purple-500" />
                        <span className="text-sm">Training Course</span>
                      </div>
                      <span className="text-sm font-bold text-purple-600">1,500 points</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-2 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-orange-500" />
                        <span className="text-sm">Team Lunch</span>
                      </div>
                      <span className="text-sm font-bold text-orange-600">2,000 points</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Eye className="w-4 h-4" />
                View All Achievements
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Gift className="w-4 h-4" />
                Redeem Points
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Award className="w-4 h-4" />
                View Rewards
              </button>
            </div>
          </div>

          {/* Performance Rewards History */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-orange-500" />
              Performance Rewards History
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">₹4,500</div>
                  <div className="text-sm text-green-600">Total Incentives This Month</div>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">8</div>
                  <div className="text-sm text-blue-600">Achievements Unlocked</div>
                </div>
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center">
                  <div className="text-2xl font-bold text-purple-600">15</div>
                  <div className="text-sm text-purple-600">Spins Used</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-semibold">Recent Rewards</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Trophy className="w-5 h-5 text-green-600" />
                      <div>
                        <span className="font-medium">Top Performer Award</span>
                        <p className="text-sm text-green-600">+₹2,000 Bonus • January 15, 2024</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Completed
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Gift className="w-5 h-5 text-blue-600" />
                      <div>
                        <span className="font-medium">Spin Wheel Reward</span>
                        <p className="text-sm text-blue-600">₹500 Cash • January 14, 2024</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Redeemed
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Star className="w-5 h-5 text-purple-600" />
                      <div>
                        <span className="font-medium">Team Player Recognition</span>
                        <p className="text-sm text-purple-600">+₹1,000 Bonus • January 12, 2024</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      Completed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

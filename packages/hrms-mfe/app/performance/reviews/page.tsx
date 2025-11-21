'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  Star, 
  Users, 
  TrendingUp, 
  MessageSquare, 
  Calendar,
  Award,
  CheckCircle,
  AlertCircle,
  Clock,
  ThumbsUp,
  ThumbsDown,
  Edit,
  Send,
  Download,
  Eye,
  ArrowLeft
} from 'lucide-react'

export default function PerformanceReviews() {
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
                  <Star className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Performance Review System</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
                onClick={() => {
                  alert('Export feature coming soon!')
                }}
                className="border border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </button>
              <button 
                onClick={() => router.push('/performance/reviews/create')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span className="hidden sm:inline">New Review</span>
                <span className="sm:hidden">New</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Performance Review Dashboard */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-orange-500" />
              Performance Review Dashboard
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">Employee: Rajesh Kumar (EMP001) • Period: Jan 2024 • Manager: Priya Sharma</p>
            
            <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg mb-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Award className="w-6 h-6 text-yellow-500" />
                  <h3 className="text-2xl font-bold text-green-800 dark:text-green-200">EXCELLENT (4.2/5.0)</h3>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full" style={{width: '84%'}}></div>
                </div>
                <p className="text-sm text-green-600 dark:text-green-300">Above Target Performance • Consistent Growth • Team Player</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-900/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Revenue Achievement</span>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    105%
                  </span>
                </div>
                <div className="text-lg font-bold text-green-600">₹3,15,000</div>
                <div className="text-sm text-gray-600">Target: ₹3,00,000</div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{width: '105%'}}></div>
                  </div>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-900/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Customer Service</span>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    92%
                  </span>
                </div>
                <div className="text-lg font-bold text-blue-600">1,380</div>
                <div className="text-sm text-gray-600">Target: 1,500</div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{width: '92%'}}></div>
                  </div>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg bg-purple-50 dark:bg-purple-900/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Conversion Rate</span>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    85%
                  </span>
                </div>
                <div className="text-lg font-bold text-purple-600">85%</div>
                <div className="text-sm text-gray-600">Target: 80%</div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg bg-orange-50 dark:bg-orange-900/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Attendance</span>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    98%
                  </span>
                </div>
                <div className="text-lg font-bold text-orange-600">29/30</div>
                <div className="text-sm text-gray-600">Days Present</div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-600 h-2 rounded-full" style={{width: '98%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Qualitative Assessment */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Qualitative Assessment
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Communication Skills</span>
                  <div className="flex">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <div className="text-sm text-gray-600">Excellent communication with customers and team</div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Product Knowledge</span>
                  <div className="flex">
                    {[1,2,3,4].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                    <Star className="w-4 h-4 text-gray-300" />
                  </div>
                </div>
                <div className="text-sm text-gray-600">Good knowledge, room for improvement</div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Customer Service</span>
                  <div className="flex">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <div className="text-sm text-gray-600">Outstanding customer service skills</div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Team Collaboration</span>
                  <div className="flex">
                    {[1,2,3,4].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                    <Star className="w-4 h-4 text-gray-300" />
                  </div>
                </div>
                <div className="text-sm text-gray-600">Good team player, could be more proactive</div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Problem Solving</span>
                  <div className="flex">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <div className="text-sm text-gray-600">Excellent problem-solving abilities</div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Initiative</span>
                  <div className="flex">
                    {[1,2,3,4].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                    <Star className="w-4 h-4 text-gray-300" />
                  </div>
                </div>
                <div className="text-sm text-gray-600">Takes initiative, could be more consistent</div>
              </div>
            </div>
          </div>

          {/* Review Comments & Feedback */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-orange-500" />
              Review Comments & Feedback
            </h3>
            
            <div className="space-y-4">
              <div className="p-4 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 rounded-r-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-blue-800 dark:text-blue-200">Manager Feedback</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  "Rajesh has shown exceptional performance this month. His customer service skills have improved significantly, and he consistently exceeds targets. He's a valuable team member and shows great leadership potential. I recommend him for the upcoming leadership training program."
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>Priya Sharma, Store Manager</span>
                  <span>•</span>
                  <span>January 15, 2024</span>
                </div>
              </div>
              
              <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded-r-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-green-800 dark:text-green-200">Employee Self-Assessment</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  "I'm proud of my performance this month. I've focused on improving my product knowledge and customer service skills. I've also helped train new team members and contributed to team goals. I would like to work on my technical skills and take on more leadership responsibilities."
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>Rajesh Kumar</span>
                  <span>•</span>
                  <span>January 14, 2024</span>
                </div>
              </div>
              
              <div className="p-4 border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/20 rounded-r-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <span className="font-semibold text-purple-800 dark:text-purple-200">Peer Feedback</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  "Rajesh is a great team player. He's always willing to help and shares his knowledge with others. His customer service is excellent and he's very reliable. He would make a great team lead."
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>Amit Singh, Team Member</span>
                  <span>•</span>
                  <span>January 13, 2024</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Items & Next Steps */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-orange-500" />
              Action Items & Next Steps
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-3">Development Areas</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm">Improve product knowledge</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm">Enhance technical skills</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm">Take on leadership responsibilities</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-3">Strengths to Leverage</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Excellent customer service</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Strong problem-solving skills</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Team collaboration</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">Next Review Scheduled</h4>
                <div className="flex items-center gap-2 text-orange-600 dark:text-orange-300">
                  <Calendar className="w-4 h-4" />
                  <span>February 15, 2024</span>
                  <span>•</span>
                  <span>Quarterly Review</span>
                </div>
              </div>
            </div>
          </div>

          {/* Review Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Edit className="w-5 h-5 text-orange-500" />
              Review Actions
            </h3>
            
            <div className="flex flex-wrap gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Edit className="w-4 h-4" />
                Add Manager Comment
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <MessageSquare className="w-4 h-4" />
                Add Employee Comment
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Users className="w-4 h-4" />
                Request Peer Review
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Eye className="w-4 h-4" />
                View Full Review
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Download className="w-4 h-4" />
                Export Review
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Send className="w-4 h-4" />
                Send to HR
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
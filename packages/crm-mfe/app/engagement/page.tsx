'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft,
  MessageSquare,
  Mail,
  Phone,
  Send,
  Users,
  Target,
  TrendingUp,
  TrendingDown,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Calendar,
  MapPin,
  Star,
  Crown,
  Award,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  BarChart3,
  PieChart,
  LineChart,
  Home,
  Workflow,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Heart,
  DollarSign
} from 'lucide-react'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005'

// Types
interface EngagementStats {
  messagesSent: number
  messagesDelivered: number
  openRate: number
  clickRate: number
}

interface MessageTemplate {
  id: string
  name: string
  type: string
  recipients: number
  lastUsed: string
}

interface Contact {
  id: string
  name: string
  email: string
  phone: string
  segment: string
  status: string
}

export default function CustomerEngagement() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCampaign, setSelectedCampaign] = useState(null)
  const [stats, setStats] = useState<EngagementStats>({
    messagesSent: 15000,
    messagesDelivered: 14500,
    openRate: 85,
    clickRate: 25
  })
  const [templates, setTemplates] = useState<MessageTemplate[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(false)
  const [lastRefresh, setLastRefresh] = useState(new Date())
  const [messageType, setMessageType] = useState('')
  const [recipients, setRecipients] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchEngagementStats()
      fetchTemplates()
      fetchContacts()
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  // Initial data load
  useEffect(() => {
    fetchEngagementStats()
    fetchTemplates()
    fetchContacts()
  }, [])

  // Fetch engagement statistics from API
  const fetchEngagementStats = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/engagement/stats`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setStats(data)
        setLastRefresh(new Date())
      }
    } catch (error) {
      console.error('Error fetching engagement stats:', error)
    }
  }

  // Fetch message templates from API
  const fetchTemplates = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/engagement/templates`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setTemplates(data)
      }
    } catch (error) {
      console.error('Error fetching templates:', error)
    }
  }

  // Fetch contacts from API
  const fetchContacts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/engagement/contacts`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setContacts(data)
      }
    } catch (error) {
      console.error('Error fetching contacts:', error)
    }
  }

  // Send message
  const sendMessage = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/api/engagement/send-message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          type: messageType,
          recipients: recipients,
          subject: subject,
          message: message
        })
      })

      if (response.ok) {
        alert('Message sent successfully!')
        setSubject('')
        setMessage('')
        fetchEngagementStats()
      }
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setLoading(false)
    }
  }

  // Use template
  const useTemplate = async (templateId: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/engagement/templates/${templateId}/use`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })

      if (response.ok) {
        alert('Template applied successfully!')
        fetchTemplates()
      }
    } catch (error) {
      console.error('Error using template:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 font-inter flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Customer Engagement...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 font-inter">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/crm')}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-gray-700 hover:scale-105"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to CRM
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">📧</span>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">Customer Engagement</span>
                  <div className="w-2 h-2 bg-purple-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium">Backend Integrated Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={fetchEngagementStats}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-blue-700 hover:scale-105 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </div>
        </div>
        </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            📧 Customer Engagement Dashboard - Backend Integrated
          </h1>
          <p className="text-lg text-gray-600">
            Complete Customer Engagement System with Real-time Messaging and Contact Management
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Last updated: {lastRefresh.toLocaleTimeString()} | Auto-refresh: Every 30 seconds
          </p>
        </div>

        {/* Engagement Statistics */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Engagement Statistics (API: GET /api/engagement/stats)
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-blue-900">Messages Sent</h3>
                <MessageSquare className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-blue-900 mb-1">{stats.messagesSent.toLocaleString()}</div>
              <p className="text-xs text-blue-700">+12.5% from last month</p>
              <button className="text-xs text-blue-600 hover:text-blue-800 mt-2">[View Details]</button>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-green-900">Messages Delivered</h3>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-green-900 mb-1">{stats.messagesDelivered.toLocaleString()}</div>
              <p className="text-xs text-green-700">+8% from last month</p>
              <button className="text-xs text-green-600 hover:text-green-800 mt-2">[View Details]</button>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-purple-900">Open Rate</h3>
                <Target className="w-5 h-5 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-purple-900 mb-1">{stats.openRate}%</div>
              <p className="text-xs text-purple-700">+2.3% from last month</p>
              <button className="text-xs text-purple-600 hover:text-purple-800 mt-2">[View Chart]</button>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-orange-900">Click Rate</h3>
                <TrendingUp className="w-5 h-5 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-orange-900 mb-1">{stats.clickRate}%</div>
              <p className="text-xs text-orange-700">+5.1% from last month</p>
              <button className="text-xs text-orange-600 hover:text-orange-800 mt-2">[View Chart]</button>
            </div>
          </div>
        </div>

        {/* Send Message */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Send className="w-5 h-5" />
            Send Message (API: POST /api/engagement/send-message)
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Message Type</label>
                <select
                  value={messageType}
                  onChange={(e) => setMessageType(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select message type</option>
                  <option value="email">Email</option>
                  <option value="sms">SMS</option>
                  <option value="push">Push Notification</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">GET /api/engagement/message-types</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700">Recipients</label>
                <select
                  value={recipients}
                  onChange={(e) => setRecipients(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select recipients</option>
                  <option value="all">All Customers</option>
                  <option value="segment">By Segment</option>
                  <option value="custom">Custom List</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">GET /api/engagement/contacts/recipients</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Enter subject"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter message content"
                  rows={4}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <button
                onClick={sendMessage}
                disabled={loading || !messageType || !recipients || !subject || !message}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-blue-700 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : '[SEND MESSAGE]'}
              </button>
              <p className="text-xs text-gray-500 text-center">POST /api/engagement/send-message</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Templates</h3>
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setSubject('Welcome to our service!')
                    setMessage('Thank you for joining us. We\'re excited to have you on board!')
                  }}
                  className="w-full p-3 text-left border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-gray-900">Welcome Message</div>
                  <div className="text-sm text-gray-600">New customer onboarding</div>
                </button>
                
                <button
                  onClick={() => {
                    setSubject('Happy Birthday!')
                    setMessage('Wishing you a wonderful birthday! Enjoy 20% off your next purchase.')
                  }}
                  className="w-full p-3 text-left border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-gray-900">Birthday Message</div>
                  <div className="text-sm text-gray-600">Birthday celebration</div>
                </button>
                
                <button
                  onClick={() => {
                    setSubject('Order Confirmation')
                    setMessage('Your order has been confirmed. We\'ll notify you when it ships.')
                  }}
                  className="w-full p-3 text-left border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-gray-900">Order Confirmation</div>
                  <div className="text-sm text-gray-600">Purchase confirmation</div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Message Templates */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Message Templates (API: GET /api/engagement/templates)
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Template Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Recipients</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Last Used</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {templates.length > 0 ? (
                  templates.map((template) => (
                    <tr key={template.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="font-medium text-gray-900">{template.name}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {template.type}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-gray-600">{template.recipients}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-gray-600">{template.lastUsed}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => useTemplate(template.id)}
                            className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
                            title="Use Template"
                          >
                            <Send className="h-4 w-4" />
                          </button>
                          <button
                            className="p-1 text-green-600 hover:text-green-800 transition-colors"
                            title="Edit Template"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            className="p-1 text-red-600 hover:text-red-800 transition-colors"
                            title="Delete Template"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          [Use] POST /api/engagement/templates/{template.id}/use | 
                          [Edit] PUT /api/engagement/templates/{template.id} | 
                          [Delete] DELETE /api/engagement/templates/{template.id}
                        </p>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center py-8">
                      <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">No templates found</p>
                      <p className="text-sm text-gray-400">Create your first template to get started</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

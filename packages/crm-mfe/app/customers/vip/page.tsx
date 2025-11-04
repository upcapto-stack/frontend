'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  Award,
  Crown,
  Star,
  DollarSign,
  Gift,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus
} from 'lucide-react'

export default function VIPCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const vipStats = {
    totalVIP: 25,
    platinumVIP: 5,
    goldVIP: 10,
    silverVIP: 10,
    totalValue: 2500000,
    averageValue: 100000,
    vipBenefits: 15,
    specialOffers: 8
  }

  const vipCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', tier: 'Platinum', value: 500000, benefits: 5 },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', tier: 'Gold', value: 200000, benefits: 3 },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', tier: 'Silver', value: 100000, benefits: 2 },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', tier: 'Gold', value: 150000, benefits: 3 },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', tier: 'Platinum', value: 300000, benefits: 5 }
  ]

  const vipBenefits = [
    { benefit: 'Priority Support', description: '24/7 Support', tier: 'All', status: 'Active' },
    { benefit: 'Free Shipping', description: 'Free on all orders', tier: 'All', status: 'Active' },
    { benefit: 'Early Access', description: 'Early product access', tier: 'Gold+', status: 'Active' },
    { benefit: 'Personal Manager', description: 'Dedicated manager', tier: 'Platinum', status: 'Active' }
  ]

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                ⭐ VIP Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Premium customer management with special benefits
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* VIP Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>VIP Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total VIP</h3>
                  <Award className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{vipStats.totalVIP} Customers</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

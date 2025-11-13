'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Badge } from '../components/ui/badge'
import { 
  DollarSign,
  Loader2,
  Calendar,
  RefreshCw,
  Wifi,
  WifiOff,
  TrendingDown
} from 'lucide-react'

interface Deduction {
  id: string
  employeeCode?: string
  type: string
  amount: number
  description: string
  category: string
  effectiveDate: string
  isActive: boolean
  month?: number
  year?: number
}

interface RealTimeDeductionsProps {
  employeeCode?: string
  showHeader?: boolean
  hrmsUrl?: string
}

export default function RealTimeDeductions({ 
  employeeCode, 
  showHeader = true,
  hrmsUrl = process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'
}: RealTimeDeductionsProps) {
  const [loading, setLoading] = useState(true)
  const [deductions, setDeductions] = useState<Deduction[]>([])
  const [isRealtimeConnected, setIsRealtimeConnected] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  useEffect(() => {
    fetchDeductions()
    setupRealtimeConnection()
    
    return () => {
      // Cleanup
    }
  }, [employeeCode, hrmsUrl])

  const setupRealtimeConnection = () => {
    // Check if WebSocket is available
    if (typeof window !== 'undefined' && (window as any).io) {
      try {
        const io = (window as any).io
        const socketUrl = process.env.NEXT_PUBLIC_WS_URL || process.env.NEXT_PUBLIC_WS_SERVER_URL || 'http://localhost:8000'
        
        const socket = io(socketUrl, {
          transports: ['websocket', 'polling'],
          reconnection: true
        })

        socket.on('connect', () => {
          setIsRealtimeConnected(true)
          console.log('Real-time deductions: Connected')
          
          // Join employee-specific room if employeeCode provided
          if (employeeCode) {
            socket.emit('join:employee:deductions', { employeeCode })
          }
        })

        socket.on('disconnect', () => {
          setIsRealtimeConnected(false)
          console.log('Real-time deductions: Disconnected')
        })

        // Listen for deduction updates
        socket.on('deduction:created', (data: Deduction) => {
          if (!employeeCode || data.employeeCode === employeeCode) {
            setDeductions(prev => {
              // Check if already exists
              const exists = prev.find(d => d.id === data.id)
              if (exists) return prev
              return [data, ...prev]
            })
            setLastUpdated(new Date())
          }
        })

        socket.on('deduction:updated', (data: Deduction) => {
          if (!employeeCode || data.employeeCode === employeeCode) {
            setDeductions(prev => prev.map(d => d.id === data.id ? data : d))
            setLastUpdated(new Date())
          }
        })

        socket.on('deduction:deleted', (data: { id: string }) => {
          setDeductions(prev => prev.filter(d => d.id !== data.id))
          setLastUpdated(new Date())
        })

        return () => {
          socket.disconnect()
        }
      } catch (error) {
        console.warn('WebSocket not available, using polling:', error)
        setIsRealtimeConnected(false)
        // Fallback to polling
        const interval = setInterval(() => {
          fetchDeductions()
        }, 10000) // Poll every 10 seconds
        return () => clearInterval(interval)
      }
    } else {
      // Fallback to polling if WebSocket not available
      const interval = setInterval(() => {
        fetchDeductions()
      }, 10000)
      return () => clearInterval(interval)
    }
  }

  const fetchDeductions = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (employeeCode) {
        params.append('employeeCode', employeeCode)
      }
      // Get current month/year
      const now = new Date()
      params.append('month', (now.getMonth() + 1).toString())
      params.append('year', now.getFullYear().toString())

      // Use HRMS MFE API endpoint
      const response = await fetch(`${hrmsUrl}/api/payroll/salary/deductions?${params}`)
      const data = await response.json()

      if (data.success) {
        setDeductions(data.data || [])
        setLastUpdated(new Date())
      }
    } catch (error) {
      console.error('Error fetching deductions:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'statutory':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs">Statutory</Badge>
      case 'voluntary':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs">Voluntary</Badge>
      case 'other':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 text-xs">Other</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200 text-xs">{category}</Badge>
    }
  }

  const activeDeductions = deductions.filter(d => d.isActive)
  const totalDeductions = activeDeductions.reduce((sum, d) => sum + d.amount, 0)

  return (
    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
      {showHeader && (
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-red-500" />
              Current Deductions
            </CardTitle>
            <div className="flex items-center gap-2">
              {isRealtimeConnected ? (
                <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                  <Wifi className="h-3 w-3" />
                  <span>Live</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <WifiOff className="h-3 w-3" />
                  <span>Polling</span>
                </div>
              )}
              <button
                onClick={fetchDeductions}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                title="Refresh"
              >
                <RefreshCw className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              </button>
            </div>
          </div>
          {lastUpdated && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          )}
        </CardHeader>
      )}
      <CardContent>
        {loading ? (
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-blue-600 mb-2" />
            <p className="text-sm text-gray-600 dark:text-gray-300">Loading deductions...</p>
          </div>
        ) : activeDeductions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <DollarSign className="h-10 w-10 text-gray-400 mb-2" />
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium mb-1">
              No active deductions
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              All deductions will appear here in real-time
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Summary */}
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-red-800 dark:text-red-200">
                  Total Deductions This Month
                </span>
                <span className="text-lg font-bold text-red-600 dark:text-red-400">
                  {formatCurrency(totalDeductions)}
                </span>
              </div>
            </div>

            {/* Deductions List */}
            <div className="space-y-2">
              {activeDeductions.map((deduction) => (
                <div
                  key={deduction.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 hover:shadow-sm transition-shadow bg-white dark:bg-gray-800"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-sm text-gray-900 dark:text-white">
                          {deduction.type}
                        </h4>
                        {getCategoryBadge(deduction.category)}
                      </div>
                      {deduction.description && (
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                          {deduction.description}
                        </p>
                      )}
                      <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{formatDate(deduction.effectiveDate)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-600 dark:text-red-400">
                        {formatCurrency(deduction.amount)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}


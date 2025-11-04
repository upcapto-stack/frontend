'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { RefreshCw, Settings, Eye, Trash2, Wifi, WifiOff } from 'lucide-react'

interface QueueItem {
  id: string
  type: 'invoice' | 'payment'
  invoiceNumber?: string
  invoiceId?: string
  customer: string
  amount: number
  createdAt: string
  status: 'pending' | 'syncing' | 'synced' | 'failed'
}

export default function OfflineQueuePage() {
  const router = useRouter()
  const [isOnline, setIsOnline] = useState(false)
  const [syncingItem, setSyncingItem] = useState<string | null>(null)

  // Mock data - in real app, fetch from API
  const queueItems: QueueItem[] = [
    {
      id: '1',
      type: 'invoice',
      invoiceNumber: 'INV-0013 (Local)',
      invoiceId: 'local-0013',
      customer: 'Walk-in',
      amount: 2450,
      createdAt: '15/01/2024 14:45',
      status: 'pending',
    },
    {
      id: '2',
      type: 'payment',
      invoiceNumber: 'INV-0012',
      invoiceId: '12',
      customer: 'Raj Kumar',
      amount: 5230,
      createdAt: '15/01/2024 13:30',
      status: 'pending',
    },
  ]

  const pendingCount = queueItems.filter(item => item.status === 'pending').length

  const handleSyncItem = (itemId: string) => {
    setSyncingItem(itemId)
    // Mock sync - in real app, make API call
    setTimeout(() => {
      setSyncingItem(null)
      // Update item status to synced
    }, 2000)
  }

  const handleSyncAll = () => {
    // Mock sync all - in real app, sync all pending items
    console.log('Syncing all items...')
  }

  const handleDeleteItem = (itemId: string) => {
    if (confirm('Are you sure you want to delete this item from the queue?')) {
      // Delete item from queue
      console.log('Deleting item:', itemId)
    }
  }

  const getTypeLabel = (type: string) => {
    return type === 'invoice' ? 'Invoice Creation' : 'Payment'
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-[#111827]">Offline Queue</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleSyncAll}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Sync All
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Connection Status Bar */}
          <Card className={`${isOnline ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} border rounded-lg`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {isOnline ? (
                    <Wifi className="h-5 w-5 text-green-600" />
                  ) : (
                    <WifiOff className="h-5 w-5 text-red-600" />
                  )}
                  <div>
                    <p className={`font-medium ${isOnline ? 'text-green-800' : 'text-red-800'}`}>
                      Connection: {isOnline ? '🟢 ONLINE' : '🔴 OFFLINE'}
                    </p>
                    <p className="text-sm text-[#6B7280]">Pending Items: {pendingCount}</p>
                  </div>
                </div>
                {!isOnline && (
                  <Button variant="outline" size="sm">
                    Retry Connection
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Queue Items */}
          <div className="space-y-4">
            {queueItems.map((item) => (
              <Card key={item.id} className="bg-white border border-[#E5E7EB] rounded-lg">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold text-[#111827]">Queue Item #{item.id}</h3>
                        <Badge className={item.status === 'pending' ? 'bg-yellow-500 text-white' : 'bg-green-500 text-white'}>
                          {item.status === 'pending' ? '⏳ Pending Sync' : '✓ Synced'}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm">
                        <p>
                          <span className="text-[#6B7280]">Type:</span>{' '}
                          <span className="font-medium text-[#111827]">{getTypeLabel(item.type)}</span>
                        </p>
                        <p>
                          <span className="text-[#6B7280]">
                            {item.type === 'invoice' ? 'Invoice #:' : 'Invoice:'}
                          </span>{' '}
                          <span className="font-medium text-[#111827]">{item.invoiceNumber}</span>
                        </p>
                        {item.type === 'payment' && (
                          <p>
                            <span className="text-[#6B7280]">Payment:</span>{' '}
                            <span className="font-medium text-[#111827]">Cash - ₹{item.amount.toLocaleString()}</span>
                          </p>
                        )}
                        {item.type === 'invoice' && (
                          <p>
                            <span className="text-[#6B7280]">Amount:</span>{' '}
                            <span className="font-medium text-[#111827]">₹{item.amount.toLocaleString()}</span>
                          </p>
                        )}
                        <p>
                          <span className="text-[#6B7280]">Customer:</span>{' '}
                          <span className="font-medium text-[#111827]">{item.customer}</span>
                        </p>
                        <p>
                          <span className="text-[#6B7280]">Created:</span>{' '}
                          <span className="font-medium text-[#111827]">{item.createdAt}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 pt-4 border-t border-[#E5E7EB]">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => router.push(`/pos/invoice/${item.invoiceId || item.id}`)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleSyncItem(item.id)}
                      disabled={syncingItem === item.id || item.status === 'synced'}
                    >
                      <RefreshCw className={`h-4 w-4 mr-2 ${syncingItem === item.id ? 'animate-spin' : ''}`} />
                      {syncingItem === item.id ? 'Syncing...' : 'Sync Now'}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDeleteItem(item.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sync History */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg">
            <CardHeader className="border-b border-[#E5E7EB]">
              <CardTitle className="text-lg font-semibold text-[#111827]">Sync History</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-2">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-[#111827]">Last Sync: 15/01/2024 14:30</p>
                  <p className="text-sm text-[#6B7280]">Items Synced: 12</p>
                  <p className="text-sm text-[#6B7280]">Failed: 0</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="mt-4">
                View Full Sync History
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}










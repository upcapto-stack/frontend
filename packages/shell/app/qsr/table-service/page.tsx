'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Users, Clock, DollarSign, Plus, Check, X, User, X as XIcon, Plus as PlusIcon, User as UserIcon, Users as UsersIcon, DollarSign as DollarIcon, Clock as ClockIcon, Check as CheckIcon } from 'lucide-react'

export default function TableServicePage() {
  const [selectedTable, setSelectedTable] = useState<number | null>(null)
  
  const initialTables = [
    { id: 1, seats: 2, status: 'available', customer: null, orderValue: 0, duration: 0 },
    { id: 2, seats: 4, status: 'occupied', customer: 'Rajesh Kumar', orderValue: 1234, duration: 25 },
    { id: 3, seats: 6, status: 'occupied', customer: 'Sharma Family', orderValue: 3456, duration: 45 },
    { id: 4, seats: 2, status: 'reserved', customer: 'Priya S.', orderValue: 0, duration: 0 },
    { id: 5, seats: 4, status: 'available', customer: null, orderValue: 0, duration: 0 },
    { id: 6, seats: 8, status: 'occupied', customer: 'Corporate Group', orderValue: 8901, duration: 65 },
    { id: 7, seats: 2, status: 'billing', customer: 'Amit Patel', orderValue: 890, duration: 35 },
    { id: 8, seats: 4, status: 'available', customer: null, orderValue: 0, duration: 0 },
    { id: 9, seats: 6, status: 'reserved', customer: 'Birthday Party', orderValue: 0, duration: 0 },
    { id: 10, seats: 2, status: 'occupied', customer: 'Sneha R.', orderValue: 567, duration: 15 },
    { id: 11, seats: 4, status: 'available', customer: null, orderValue: 0, duration: 0 },
    { id: 12, seats: 2, status: 'available', customer: null, orderValue: 0, duration: 0 }
  ]
  
  const [tablesState, setTablesState] = useState(initialTables)

  const stats = {
    total: tablesState.length,
    occupied: tablesState.filter(t => t.status === 'occupied').length,
    available: tablesState.filter(t => t.status === 'available').length,
    reserved: tablesState.filter(t => t.status === 'reserved').length,
    avgDuration: 38,
    totalRevenue: tablesState.reduce((sum, t) => sum + t.orderValue, 0)
  }

  const getStatusColor = (status: string) => {
    const colors = {
      available: 'from-green-500 to-green-600',
      occupied: 'from-red-500 to-red-600',
      reserved: 'from-yellow-500 to-yellow-600',
      billing: 'from-purple-500 to-purple-600'
    }
    return colors[status as keyof typeof colors]
  }

  const getStatusText = (status: string) => {
    const text = {
      available: 'Available',
      occupied: 'Occupied',
      reserved: 'Reserved',
      billing: 'Billing'
    }
    return text[status as keyof typeof text]
  }

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-orange-50/30 to-red-50/30 dark:from-orange-900/10 dark:to-red-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent flex items-center">
            <Users className="w-8 h-8 mr-3 text-orange-400" />
            Table Service Management
          </h1>
          <p className="text-gray-200 mt-2">Real-time table occupancy and service tracking</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-white">{stats.total}</div>
              <div className="text-xs text-gray-200">Total Tables</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-green-400">{stats.available}</div>
              <div className="text-xs text-gray-200">Available</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-red-400">{stats.occupied}</div>
              <div className="text-xs text-gray-200">Occupied</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-yellow-600">{stats.reserved}</div>
              <div className="text-xs text-gray-200">Reserved</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-blue-400">{stats.avgDuration}m</div>
              <div className="text-xs text-gray-200">Avg Duration</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-purple-400">₹{(stats.totalRevenue / 1000).toFixed(0)}K</div>
              <div className="text-xs text-gray-200">Revenue</div>
            </CardContent>
          </Card>
        </div>

        {/* Table Layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {tablesState.map((table) => {
            const elapsed = table.duration
            const isOvertime = elapsed > 60

            return (
              <Card 
                key={table.id}
                className={`cursor-pointer transition-all hover:shadow-2xl ${
                  selectedTable === table.id ? 'ring-2 ring-blue-600' : ''
                }`}
                onClick={() => setSelectedTable(table.id)}
              >
                <CardContent className={`p-6 bg-gradient-to-br ${getStatusColor(table.status)} text-white`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl font-bold">#{table.id}</div>
                    <Badge className="bg-white/20 text-white border-white/30">
                      <Users className="h-3 w-3 mr-1" />
                      {table.seats}
                    </Badge>
                  </div>

                  <div className="mb-4">
                    <div className="text-lg font-semibold mb-1">{getStatusText(table.status)}</div>
                    {table.customer && (
                      <div className="text-sm opacity-90">{table.customer}</div>
                    )}
                  </div>

                  {table.status === 'occupied' && (
                    <>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span className={isOvertime ? 'animate-pulse' : ''}>{elapsed}m</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4" />
                          <span>₹{table.orderValue}</span>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        className="w-full bg-white/20 hover:bg-white/30 border-white/30"
                        onClick={(e) => {
                          e.stopPropagation()
                          alert(`Viewing order for Table #${table.id}\nCustomer: ${table.customer}\nOrder Value: ₹${table.orderValue}`)
                        }}
                      >
                        View Order
                      </Button>
                    </>
                  )}

                  {table.status === 'available' && (
                    <Button 
                      size="sm" 
                      className="w-full bg-white/20 hover:bg-white/30 border-white/30"
                      onClick={(e) => {
                        e.stopPropagation()
                        const customerName = prompt('Enter customer name:')
                        if (customerName) {
                          setTablesState(tablesState.map(t => 
                            t.id === table.id 
                              ? { ...t, status: 'occupied', customer: customerName, orderValue: 0, duration: 0 }
                              : t
                          ))
                          alert(`Table #${table.id} assigned to ${customerName}`)
                        }
                      }}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Assign Table
                    </Button>
                  )}

                  {table.status === 'billing' && (
                    <Button 
                      size="sm" 
                      className="w-full bg-white/20 hover:bg-white/30 border-white/30"
                      onClick={(e) => {
                        e.stopPropagation()
                        if (confirm(`Complete payment for Table #${table.id}?\nAmount: ₹${table.orderValue}`)) {
                          setTablesState(tablesState.map(t => 
                            t.id === table.id 
                              ? { ...t, status: 'available', customer: null, orderValue: 0, duration: 0 }
                              : t
                          ))
                          alert(`Payment completed for Table #${table.id}`)
                        }
                      }}
                    >
                      Complete Payment
                    </Button>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </AdminLayout>
  )
}

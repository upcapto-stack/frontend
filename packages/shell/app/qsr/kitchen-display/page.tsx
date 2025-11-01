'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { ChefHat, Clock, CheckCircle, AlertCircle, Flame, Timer, Bell, Filter, Check, Filter as FilterIcon, Clock as ClockIcon, Bell as BellIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function KitchenDisplayPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const orders = [
    {
      id: 'KOT-001',
      tableNumber: '12',
      orderTime: new Date(Date.now() - 5 * 60000),
      items: [
        { name: 'Paneer Tikka', qty: 2, notes: 'Extra spicy', station: 'Tandoor' },
        { name: 'Naan', qty: 3, notes: 'Butter naan', station: 'Tandoor' }
      ],
      priority: 'high',
      status: 'preparing'
    },
    {
      id: 'KOT-002',
      tableNumber: '8',
      orderTime: new Date(Date.now() - 3 * 60000),
      items: [
        { name: 'Dal Makhani', qty: 1, notes: '', station: 'Main Kitchen' },
        { name: 'Jeera Rice', qty: 2, notes: '', station: 'Main Kitchen' }
      ],
      priority: 'normal',
      status: 'preparing'
    },
    {
      id: 'KOT-003',
      tableNumber: '5',
      orderTime: new Date(Date.now() - 1 * 60000),
      items: [
        { name: 'Masala Dosa', qty: 2, notes: 'No onion', station: 'Dosa Counter' },
        { name: 'Filter Coffee', qty: 2, notes: '', station: 'Beverage' }
      ],
      priority: 'normal',
      status: 'new'
    }
  ]

  const getElapsedTime = (orderTime: Date) => {
    const elapsed = Math.floor((currentTime.getTime() - orderTime.getTime()) / 60000)
    return elapsed
  }

  const getTimeColor = (elapsed: number) => {
    if (elapsed > 15) return 'text-red-400'
    if (elapsed > 10) return 'text-yellow-600'
    return 'text-green-400'
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
            <ChefHat className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Kitchen Display System</h1>
            <p className="text-gray-200">Station: Main Kitchen</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold text-white">{currentTime.toLocaleTimeString()}</div>
          <div className="text-gray-200">{currentTime.toLocaleDateString()}</div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => {
          const elapsed = getElapsedTime(order.orderTime)
          
          return (
            <Card key={order.id} className={`${
              order.priority === 'high' ? 'ring-2 ring-red-500' : ''
            } bg-gray-800 border-gray-700 hover:shadow-2xl transition-all`}>
              <CardHeader className={`${
                order.status === 'new' ? 'bg-yellow-900/30' :
                elapsed > 15 ? 'bg-red-900/30' :
                elapsed > 10 ? 'bg-yellow-900/30' :
                'bg-green-900/30'
              } border-b border-gray-700`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-white text-2xl">{order.id}</CardTitle>
                      {order.priority === 'high' && (
                        <Flame className="h-5 w-5 text-red-400 animate-pulse" />
                      )}
                    </div>
                    <p className="text-gray-200 text-lg">Table #{order.tableNumber}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getTimeColor(elapsed)}`}>
                      {elapsed}m
                    </div>
                    <div className="text-xs text-gray-200">{order.orderTime.toLocaleTimeString()}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-6">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{item.name}</h3>
                        <Badge className="bg-white text-gray-900 text-lg px-3 py-1">×{item.qty}</Badge>
                      </div>
                      <Badge variant="outline" className="text-xs text-gray-200 border-gray-600">{item.station}</Badge>
                      {item.notes && (
                        <div className="mt-2 p-2 bg-yellow-900/30 rounded text-sm text-yellow-400 flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" />
                          {item.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { ChefHat, Clock, CheckCircle, AlertCircle, Flame, Timer, Bell, Filter, Check, Filter as FilterIcon, Clock as ClockIcon, Bell as BellIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function KitchenDisplayPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    
  const handleCheckCircleclassNameh5w5mr2Ready = () => {
    console.log('<CheckCircle className="h-5 w-5 mr-2" />
                    Ready clicked');
    // TODO: Implement <CheckCircle className="h-5 w-5 mr-2" />
                    Ready functionality
  };
return () => clearInterval(timer)
  }, [])

  const orders = [
    {
      id: 'KOT-001',
      tableNumber: '12',
      orderTime: new Date(Date.now() - 5 * 60000),
      items: [
        { name: 'Paneer Tikka', qty: 2, notes: 'Extra spicy', station: 'Tandoor' },
        { name: 'Naan', qty: 3, notes: 'Butter naan', station: 'Tandoor' }
      ],
      priority: 'high',
      status: 'preparing'
    },
    {
      id: 'KOT-002',
      tableNumber: '8',
      orderTime: new Date(Date.now() - 3 * 60000),
      items: [
        { name: 'Dal Makhani', qty: 1, notes: '', station: 'Main Kitchen' },
        { name: 'Jeera Rice', qty: 2, notes: '', station: 'Main Kitchen' }
      ],
      priority: 'normal',
      status: 'preparing'
    },
    {
      id: 'KOT-003',
      tableNumber: '5',
      orderTime: new Date(Date.now() - 1 * 60000),
      items: [
        { name: 'Masala Dosa', qty: 2, notes: 'No onion', station: 'Dosa Counter' },
        { name: 'Filter Coffee', qty: 2, notes: '', station: 'Beverage' }
      ],
      priority: 'normal',
      status: 'new'
    }
  ]

  const getElapsedTime = (orderTime: Date) => {
    const elapsed = Math.floor((currentTime.getTime() - orderTime.getTime()) / 60000)
    return elapsed
  }

  const getTimeColor = (elapsed: number) => {
    if (elapsed > 15) return 'text-red-400'
    if (elapsed > 10) return 'text-yellow-600'
    return 'text-green-400'
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
            <ChefHat className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Kitchen Display System</h1>
            <p className="text-gray-200">Station: Main Kitchen</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold text-white">{currentTime.toLocaleTimeString()}</div>
          <div className="text-gray-200">{currentTime.toLocaleDateString()}</div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => {
          const elapsed = getElapsedTime(order.orderTime)
          
          return (
            <Card key={order.id} className={`${
              order.priority === 'high' ? 'ring-2 ring-red-500' : ''
            } bg-gray-800 border-gray-700 hover:shadow-2xl transition-all`}>
              <CardHeader className={`${
                order.status === 'new' ? 'bg-yellow-900/30' :
                elapsed > 15 ? 'bg-red-900/30' :
                elapsed > 10 ? 'bg-yellow-900/30' :
                'bg-green-900/30'
              } border-b border-gray-700`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-white text-2xl">{order.id}</CardTitle>
                      {order.priority === 'high' && (
                        <Flame className="h-5 w-5 text-red-400 animate-pulse" />
                      )}
                    </div>
                    <p className="text-gray-200 text-lg">Table #{order.tableNumber}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getTimeColor(elapsed)}`}>
                      {elapsed}m
                    </div>
                    <div className="text-xs text-gray-200">{order.orderTime.toLocaleTimeString()}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-6">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{item.name}</h3>
                        <Badge className="bg-white text-gray-900 text-lg px-3 py-1">×{item.qty}</Badge>
                      </div>
                      <Badge variant="outline" className="text-xs text-gray-200 border-gray-600">{item.station}</Badge>
                      {item.notes && (
                        <div className="mt-2 p-2 bg-yellow-900/30 rounded text-sm text-yellow-400 flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" />
                          {item.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Buttonsize="lg"
                    className="bg-green-600 hover:bg-green-700 text-white h-14" onClick={handleCheckCircleclassNameh5w5mr2Ready}>
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Ready
                  </Button>
                  'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { ChefHat, Clock, CheckCircle, AlertCircle, Flame, Timer, Bell, Filter, Check, Filter as FilterIcon, Clock as ClockIcon, Bell as BellIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function KitchenDisplayPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    
  const handleBellclassNameh5w5mr2Bump = () => {
    console.log('<Bell className="h-5 w-5 mr-2" />
                    Bump clicked');
    // TODO: Implement <Bell className="h-5 w-5 mr-2" />
                    Bump functionality
  };
return () => clearInterval(timer)
  }, [])

  const orders = [
    {
      id: 'KOT-001',
      tableNumber: '12',
      orderTime: new Date(Date.now() - 5 * 60000),
      items: [
        { name: 'Paneer Tikka', qty: 2, notes: 'Extra spicy', station: 'Tandoor' },
        { name: 'Naan', qty: 3, notes: 'Butter naan', station: 'Tandoor' }
      ],
      priority: 'high',
      status: 'preparing'
    },
    {
      id: 'KOT-002',
      tableNumber: '8',
      orderTime: new Date(Date.now() - 3 * 60000),
      items: [
        { name: 'Dal Makhani', qty: 1, notes: '', station: 'Main Kitchen' },
        { name: 'Jeera Rice', qty: 2, notes: '', station: 'Main Kitchen' }
      ],
      priority: 'normal',
      status: 'preparing'
    },
    {
      id: 'KOT-003',
      tableNumber: '5',
      orderTime: new Date(Date.now() - 1 * 60000),
      items: [
        { name: 'Masala Dosa', qty: 2, notes: 'No onion', station: 'Dosa Counter' },
        { name: 'Filter Coffee', qty: 2, notes: '', station: 'Beverage' }
      ],
      priority: 'normal',
      status: 'new'
    }
  ]

  const getElapsedTime = (orderTime: Date) => {
    const elapsed = Math.floor((currentTime.getTime() - orderTime.getTime()) / 60000)
    return elapsed
  }

  const getTimeColor = (elapsed: number) => {
    if (elapsed > 15) return 'text-red-400'
    if (elapsed > 10) return 'text-yellow-600'
    return 'text-green-400'
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
            <ChefHat className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Kitchen Display System</h1>
            <p className="text-gray-200">Station: Main Kitchen</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold text-white">{currentTime.toLocaleTimeString()}</div>
          <div className="text-gray-200">{currentTime.toLocaleDateString()}</div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => {
          const elapsed = getElapsedTime(order.orderTime)
          
          return (
            <Card key={order.id} className={`${
              order.priority === 'high' ? 'ring-2 ring-red-500' : ''
            } bg-gray-800 border-gray-700 hover:shadow-2xl transition-all`}>
              <CardHeader className={`${
                order.status === 'new' ? 'bg-yellow-900/30' :
                elapsed > 15 ? 'bg-red-900/30' :
                elapsed > 10 ? 'bg-yellow-900/30' :
                'bg-green-900/30'
              } border-b border-gray-700`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-white text-2xl">{order.id}</CardTitle>
                      {order.priority === 'high' && (
                        <Flame className="h-5 w-5 text-red-400 animate-pulse" />
                      )}
                    </div>
                    <p className="text-gray-200 text-lg">Table #{order.tableNumber}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getTimeColor(elapsed)}`}>
                      {elapsed}m
                    </div>
                    <div className="text-xs text-gray-200">{order.orderTime.toLocaleTimeString()}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-6">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{item.name}</h3>
                        <Badge className="bg-white text-gray-900 text-lg px-3 py-1">×{item.qty}</Badge>
                      </div>
                      <Badge variant="outline" className="text-xs text-gray-200 border-gray-600">{item.station}</Badge>
                      {item.notes && (
                        <div className="mt-2 p-2 bg-yellow-900/30 rounded text-sm text-yellow-400 flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" />
                          {item.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { ChefHat, Clock, CheckCircle, AlertCircle, Flame, Timer, Bell, Filter, Check, Filter as FilterIcon, Clock as ClockIcon, Bell as BellIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function KitchenDisplayPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    
  const handleCheckCircleclassNameh5w5mr2Ready = () => {
    console.log('<CheckCircle className="h-5 w-5 mr-2" />
                    Ready clicked');
    // TODO: Implement <CheckCircle className="h-5 w-5 mr-2" />
                    Ready functionality
  };
return () => clearInterval(timer)
  }, [])

  const orders = [
    {
      id: 'KOT-001',
      tableNumber: '12',
      orderTime: new Date(Date.now() - 5 * 60000),
      items: [
        { name: 'Paneer Tikka', qty: 2, notes: 'Extra spicy', station: 'Tandoor' },
        { name: 'Naan', qty: 3, notes: 'Butter naan', station: 'Tandoor' }
      ],
      priority: 'high',
      status: 'preparing'
    },
    {
      id: 'KOT-002',
      tableNumber: '8',
      orderTime: new Date(Date.now() - 3 * 60000),
      items: [
        { name: 'Dal Makhani', qty: 1, notes: '', station: 'Main Kitchen' },
        { name: 'Jeera Rice', qty: 2, notes: '', station: 'Main Kitchen' }
      ],
      priority: 'normal',
      status: 'preparing'
    },
    {
      id: 'KOT-003',
      tableNumber: '5',
      orderTime: new Date(Date.now() - 1 * 60000),
      items: [
        { name: 'Masala Dosa', qty: 2, notes: 'No onion', station: 'Dosa Counter' },
        { name: 'Filter Coffee', qty: 2, notes: '', station: 'Beverage' }
      ],
      priority: 'normal',
      status: 'new'
    }
  ]

  const getElapsedTime = (orderTime: Date) => {
    const elapsed = Math.floor((currentTime.getTime() - orderTime.getTime()) / 60000)
    return elapsed
  }

  const getTimeColor = (elapsed: number) => {
    if (elapsed > 15) return 'text-red-400'
    if (elapsed > 10) return 'text-yellow-600'
    return 'text-green-400'
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
            <ChefHat className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Kitchen Display System</h1>
            <p className="text-gray-200">Station: Main Kitchen</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold text-white">{currentTime.toLocaleTimeString()}</div>
          <div className="text-gray-200">{currentTime.toLocaleDateString()}</div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => {
          const elapsed = getElapsedTime(order.orderTime)
          
          return (
            <Card key={order.id} className={`${
              order.priority === 'high' ? 'ring-2 ring-red-500' : ''
            } bg-gray-800 border-gray-700 hover:shadow-2xl transition-all`}>
              <CardHeader className={`${
                order.status === 'new' ? 'bg-yellow-900/30' :
                elapsed > 15 ? 'bg-red-900/30' :
                elapsed > 10 ? 'bg-yellow-900/30' :
                'bg-green-900/30'
              } border-b border-gray-700`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-white text-2xl">{order.id}</CardTitle>
                      {order.priority === 'high' && (
                        <Flame className="h-5 w-5 text-red-400 animate-pulse" />
                      )}
                    </div>
                    <p className="text-gray-200 text-lg">Table #{order.tableNumber}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getTimeColor(elapsed)}`}>
                      {elapsed}m
                    </div>
                    <div className="text-xs text-gray-200">{order.orderTime.toLocaleTimeString()}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-6">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{item.name}</h3>
                        <Badge className="bg-white text-gray-900 text-lg px-3 py-1">×{item.qty}</Badge>
                      </div>
                      <Badge variant="outline" className="text-xs text-gray-200 border-gray-600">{item.station}</Badge>
                      {item.notes && (
                        <div className="mt-2 p-2 bg-yellow-900/30 rounded text-sm text-yellow-400 flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" />
                          {item.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Buttonsize="lg"
                    className="bg-green-600 hover:bg-green-700 text-white h-14" onClick={handleCheckCircleclassNameh5w5mr2Ready}>
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Ready
                  </Button>
                  <Buttonsize="lg"
                    variant="outline"
                    className="border-red-600 text-red-400 hover:bg-red-900/30 h-14" onClick={handleBellclassNameh5w5mr2Bump}>
                    <Bell className="h-5 w-5 mr-2" />
                    Bump
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

                  'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { ChefHat, Clock, CheckCircle, AlertCircle, Flame, Timer, Bell, Filter, Check, Filter as FilterIcon, Clock as ClockIcon, Bell as BellIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function KitchenDisplayPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    
  const handleBellclassNameh5w5mr2Bump = () => {
    console.log('<Bell className="h-5 w-5 mr-2" />
                    Bump clicked');
    // TODO: Implement <Bell className="h-5 w-5 mr-2" />
                    Bump functionality
  };
return () => clearInterval(timer)
  }, [])

  const orders = [
    {
      id: 'KOT-001',
      tableNumber: '12',
      orderTime: new Date(Date.now() - 5 * 60000),
      items: [
        { name: 'Paneer Tikka', qty: 2, notes: 'Extra spicy', station: 'Tandoor' },
        { name: 'Naan', qty: 3, notes: 'Butter naan', station: 'Tandoor' }
      ],
      priority: 'high',
      status: 'preparing'
    },
    {
      id: 'KOT-002',
      tableNumber: '8',
      orderTime: new Date(Date.now() - 3 * 60000),
      items: [
        { name: 'Dal Makhani', qty: 1, notes: '', station: 'Main Kitchen' },
        { name: 'Jeera Rice', qty: 2, notes: '', station: 'Main Kitchen' }
      ],
      priority: 'normal',
      status: 'preparing'
    },
    {
      id: 'KOT-003',
      tableNumber: '5',
      orderTime: new Date(Date.now() - 1 * 60000),
      items: [
        { name: 'Masala Dosa', qty: 2, notes: 'No onion', station: 'Dosa Counter' },
        { name: 'Filter Coffee', qty: 2, notes: '', station: 'Beverage' }
      ],
      priority: 'normal',
      status: 'new'
    }
  ]

  const getElapsedTime = (orderTime: Date) => {
    const elapsed = Math.floor((currentTime.getTime() - orderTime.getTime()) / 60000)
    return elapsed
  }

  const getTimeColor = (elapsed: number) => {
    if (elapsed > 15) return 'text-red-400'
    if (elapsed > 10) return 'text-yellow-600'
    return 'text-green-400'
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
            <ChefHat className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Kitchen Display System</h1>
            <p className="text-gray-200">Station: Main Kitchen</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold text-white">{currentTime.toLocaleTimeString()}</div>
          <div className="text-gray-200">{currentTime.toLocaleDateString()}</div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => {
          const elapsed = getElapsedTime(order.orderTime)
          
          return (
            <Card key={order.id} className={`${
              order.priority === 'high' ? 'ring-2 ring-red-500' : ''
            } bg-gray-800 border-gray-700 hover:shadow-2xl transition-all`}>
              <CardHeader className={`${
                order.status === 'new' ? 'bg-yellow-900/30' :
                elapsed > 15 ? 'bg-red-900/30' :
                elapsed > 10 ? 'bg-yellow-900/30' :
                'bg-green-900/30'
              } border-b border-gray-700`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-white text-2xl">{order.id}</CardTitle>
                      {order.priority === 'high' && (
                        <Flame className="h-5 w-5 text-red-400 animate-pulse" />
                      )}
                    </div>
                    <p className="text-gray-200 text-lg">Table #{order.tableNumber}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getTimeColor(elapsed)}`}>
                      {elapsed}m
                    </div>
                    <div className="text-xs text-gray-200">{order.orderTime.toLocaleTimeString()}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-6">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{item.name}</h3>
                        <Badge className="bg-white text-gray-900 text-lg px-3 py-1">×{item.qty}</Badge>
                      </div>
                      <Badge variant="outline" className="text-xs text-gray-200 border-gray-600">{item.station}</Badge>
                      {item.notes && (
                        <div className="mt-2 p-2 bg-yellow-900/30 rounded text-sm text-yellow-400 flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" />
                          {item.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    size="lg"
                    className="bg-green-600 hover:bg-green-700 text-white h-14"
                  >
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Ready
                  </Button>
                  <Buttonsize="lg"
                    variant="outline"
                    className="border-red-600 text-red-400 hover:bg-red-900/30 h-14" onClick={handleBellclassNameh5w5mr2Bump}>
                    <Bell className="h-5 w-5 mr-2" />
                    Bump
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

                  'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { ChefHat, Clock, CheckCircle, AlertCircle, Flame, Timer, Bell, Filter, Check, Filter as FilterIcon, Clock as ClockIcon, Bell as BellIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function KitchenDisplayPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    
  const handleBellclassNameh5w5mr2Bump = () => {
    console.log('<Bell className="h-5 w-5 mr-2" />
                    Bump clicked');
    // TODO: Implement <Bell className="h-5 w-5 mr-2" />
                    Bump functionality
  };
return () => clearInterval(timer)
  }, [])

  const orders = [
    {
      id: 'KOT-001',
      tableNumber: '12',
      orderTime: new Date(Date.now() - 5 * 60000),
      items: [
        { name: 'Paneer Tikka', qty: 2, notes: 'Extra spicy', station: 'Tandoor' },
        { name: 'Naan', qty: 3, notes: 'Butter naan', station: 'Tandoor' }
      ],
      priority: 'high',
      status: 'preparing'
    },
    {
      id: 'KOT-002',
      tableNumber: '8',
      orderTime: new Date(Date.now() - 3 * 60000),
      items: [
        { name: 'Dal Makhani', qty: 1, notes: '', station: 'Main Kitchen' },
        { name: 'Jeera Rice', qty: 2, notes: '', station: 'Main Kitchen' }
      ],
      priority: 'normal',
      status: 'preparing'
    },
    {
      id: 'KOT-003',
      tableNumber: '5',
      orderTime: new Date(Date.now() - 1 * 60000),
      items: [
        { name: 'Masala Dosa', qty: 2, notes: 'No onion', station: 'Dosa Counter' },
        { name: 'Filter Coffee', qty: 2, notes: '', station: 'Beverage' }
      ],
      priority: 'normal',
      status: 'new'
    }
  ]

  const getElapsedTime = (orderTime: Date) => {
    const elapsed = Math.floor((currentTime.getTime() - orderTime.getTime()) / 60000)
    return elapsed
  }

  const getTimeColor = (elapsed: number) => {
    if (elapsed > 15) return 'text-red-400'
    if (elapsed > 10) return 'text-yellow-600'
    return 'text-green-400'
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
            <ChefHat className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Kitchen Display System</h1>
            <p className="text-gray-200">Station: Main Kitchen</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold text-white">{currentTime.toLocaleTimeString()}</div>
          <div className="text-gray-200">{currentTime.toLocaleDateString()}</div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => {
          const elapsed = getElapsedTime(order.orderTime)
          
          return (
            <Card key={order.id} className={`${
              order.priority === 'high' ? 'ring-2 ring-red-500' : ''
            } bg-gray-800 border-gray-700 hover:shadow-2xl transition-all`}>
              <CardHeader className={`${
                order.status === 'new' ? 'bg-yellow-900/30' :
                elapsed > 15 ? 'bg-red-900/30' :
                elapsed > 10 ? 'bg-yellow-900/30' :
                'bg-green-900/30'
              } border-b border-gray-700`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-white text-2xl">{order.id}</CardTitle>
                      {order.priority === 'high' && (
                        <Flame className="h-5 w-5 text-red-400 animate-pulse" />
                      )}
                    </div>
                    <p className="text-gray-200 text-lg">Table #{order.tableNumber}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getTimeColor(elapsed)}`}>
                      {elapsed}m
                    </div>
                    <div className="text-xs text-gray-200">{order.orderTime.toLocaleTimeString()}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-6">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{item.name}</h3>
                        <Badge className="bg-white text-gray-900 text-lg px-3 py-1">×{item.qty}</Badge>
                      </div>
                      <Badge variant="outline" className="text-xs text-gray-200 border-gray-600">{item.station}</Badge>
                      {item.notes && (
                        <div className="mt-2 p-2 bg-yellow-900/30 rounded text-sm text-yellow-400 flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" />
                          {item.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { ChefHat, Clock, CheckCircle, AlertCircle, Flame, Timer, Bell, Filter, Check, Filter as FilterIcon, Clock as ClockIcon, Bell as BellIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function KitchenDisplayPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    
  const handleCheckCircleclassNameh5w5mr2Ready = () => {
    console.log('<CheckCircle className="h-5 w-5 mr-2" />
                    Ready clicked');
    // TODO: Implement <CheckCircle className="h-5 w-5 mr-2" />
                    Ready functionality
  };
return () => clearInterval(timer)
  }, [])

  const orders = [
    {
      id: 'KOT-001',
      tableNumber: '12',
      orderTime: new Date(Date.now() - 5 * 60000),
      items: [
        { name: 'Paneer Tikka', qty: 2, notes: 'Extra spicy', station: 'Tandoor' },
        { name: 'Naan', qty: 3, notes: 'Butter naan', station: 'Tandoor' }
      ],
      priority: 'high',
      status: 'preparing'
    },
    {
      id: 'KOT-002',
      tableNumber: '8',
      orderTime: new Date(Date.now() - 3 * 60000),
      items: [
        { name: 'Dal Makhani', qty: 1, notes: '', station: 'Main Kitchen' },
        { name: 'Jeera Rice', qty: 2, notes: '', station: 'Main Kitchen' }
      ],
      priority: 'normal',
      status: 'preparing'
    },
    {
      id: 'KOT-003',
      tableNumber: '5',
      orderTime: new Date(Date.now() - 1 * 60000),
      items: [
        { name: 'Masala Dosa', qty: 2, notes: 'No onion', station: 'Dosa Counter' },
        { name: 'Filter Coffee', qty: 2, notes: '', station: 'Beverage' }
      ],
      priority: 'normal',
      status: 'new'
    }
  ]

  const getElapsedTime = (orderTime: Date) => {
    const elapsed = Math.floor((currentTime.getTime() - orderTime.getTime()) / 60000)
    return elapsed
  }

  const getTimeColor = (elapsed: number) => {
    if (elapsed > 15) return 'text-red-400'
    if (elapsed > 10) return 'text-yellow-600'
    return 'text-green-400'
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
            <ChefHat className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Kitchen Display System</h1>
            <p className="text-gray-200">Station: Main Kitchen</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold text-white">{currentTime.toLocaleTimeString()}</div>
          <div className="text-gray-200">{currentTime.toLocaleDateString()}</div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => {
          const elapsed = getElapsedTime(order.orderTime)
          
          return (
            <Card key={order.id} className={`${
              order.priority === 'high' ? 'ring-2 ring-red-500' : ''
            } bg-gray-800 border-gray-700 hover:shadow-2xl transition-all`}>
              <CardHeader className={`${
                order.status === 'new' ? 'bg-yellow-900/30' :
                elapsed > 15 ? 'bg-red-900/30' :
                elapsed > 10 ? 'bg-yellow-900/30' :
                'bg-green-900/30'
              } border-b border-gray-700`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-white text-2xl">{order.id}</CardTitle>
                      {order.priority === 'high' && (
                        <Flame className="h-5 w-5 text-red-400 animate-pulse" />
                      )}
                    </div>
                    <p className="text-gray-200 text-lg">Table #{order.tableNumber}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getTimeColor(elapsed)}`}>
                      {elapsed}m
                    </div>
                    <div className="text-xs text-gray-200">{order.orderTime.toLocaleTimeString()}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-6">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{item.name}</h3>
                        <Badge className="bg-white text-gray-900 text-lg px-3 py-1">×{item.qty}</Badge>
                      </div>
                      <Badge variant="outline" className="text-xs text-gray-200 border-gray-600">{item.station}</Badge>
                      {item.notes && (
                        <div className="mt-2 p-2 bg-yellow-900/30 rounded text-sm text-yellow-400 flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" />
                          {item.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { ChefHat, Clock, CheckCircle, AlertCircle, Flame, Timer, Bell, Filter, Check, Filter as FilterIcon, Clock as ClockIcon, Bell as BellIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function KitchenDisplayPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    
  const handleCheckCircleclassNameh5w5mr2Ready = () => {
    console.log('<CheckCircle className="h-5 w-5 mr-2" />
                    Ready clicked');
    // TODO: Implement <CheckCircle className="h-5 w-5 mr-2" />
                    Ready functionality
  };
return () => clearInterval(timer)
  }, [])

  const orders = [
    {
      id: 'KOT-001',
      tableNumber: '12',
      orderTime: new Date(Date.now() - 5 * 60000),
      items: [
        { name: 'Paneer Tikka', qty: 2, notes: 'Extra spicy', station: 'Tandoor' },
        { name: 'Naan', qty: 3, notes: 'Butter naan', station: 'Tandoor' }
      ],
      priority: 'high',
      status: 'preparing'
    },
    {
      id: 'KOT-002',
      tableNumber: '8',
      orderTime: new Date(Date.now() - 3 * 60000),
      items: [
        { name: 'Dal Makhani', qty: 1, notes: '', station: 'Main Kitchen' },
        { name: 'Jeera Rice', qty: 2, notes: '', station: 'Main Kitchen' }
      ],
      priority: 'normal',
      status: 'preparing'
    },
    {
      id: 'KOT-003',
      tableNumber: '5',
      orderTime: new Date(Date.now() - 1 * 60000),
      items: [
        { name: 'Masala Dosa', qty: 2, notes: 'No onion', station: 'Dosa Counter' },
        { name: 'Filter Coffee', qty: 2, notes: '', station: 'Beverage' }
      ],
      priority: 'normal',
      status: 'new'
    }
  ]

  const getElapsedTime = (orderTime: Date) => {
    const elapsed = Math.floor((currentTime.getTime() - orderTime.getTime()) / 60000)
    return elapsed
  }

  const getTimeColor = (elapsed: number) => {
    if (elapsed > 15) return 'text-red-400'
    if (elapsed > 10) return 'text-yellow-600'
    return 'text-green-400'
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
            <ChefHat className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Kitchen Display System</h1>
            <p className="text-gray-200">Station: Main Kitchen</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold text-white">{currentTime.toLocaleTimeString()}</div>
          <div className="text-gray-200">{currentTime.toLocaleDateString()}</div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => {
          const elapsed = getElapsedTime(order.orderTime)
          
          return (
            <Card key={order.id} className={`${
              order.priority === 'high' ? 'ring-2 ring-red-500' : ''
            } bg-gray-800 border-gray-700 hover:shadow-2xl transition-all`}>
              <CardHeader className={`${
                order.status === 'new' ? 'bg-yellow-900/30' :
                elapsed > 15 ? 'bg-red-900/30' :
                elapsed > 10 ? 'bg-yellow-900/30' :
                'bg-green-900/30'
              } border-b border-gray-700`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-white text-2xl">{order.id}</CardTitle>
                      {order.priority === 'high' && (
                        <Flame className="h-5 w-5 text-red-400 animate-pulse" />
                      )}
                    </div>
                    <p className="text-gray-200 text-lg">Table #{order.tableNumber}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getTimeColor(elapsed)}`}>
                      {elapsed}m
                    </div>
                    <div className="text-xs text-gray-200">{order.orderTime.toLocaleTimeString()}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-6">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{item.name}</h3>
                        <Badge className="bg-white text-gray-900 text-lg px-3 py-1">×{item.qty}</Badge>
                      </div>
                      <Badge variant="outline" className="text-xs text-gray-200 border-gray-600">{item.station}</Badge>
                      {item.notes && (
                        <div className="mt-2 p-2 bg-yellow-900/30 rounded text-sm text-yellow-400 flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" />
                          {item.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Buttonsize="lg"
                    className="bg-green-600 hover:bg-green-700 text-white h-14" onClick={handleCheckCircleclassNameh5w5mr2Ready}>
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Ready
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-red-600 text-red-400 hover:bg-red-900/30 h-14"
                  >
                    <Bell className="h-5 w-5 mr-2" />
                    Bump
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

                  'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { ChefHat, Clock, CheckCircle, AlertCircle, Flame, Timer, Bell, Filter, Check, Filter as FilterIcon, Clock as ClockIcon, Bell as BellIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function KitchenDisplayPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    
  const handleBellclassNameh5w5mr2Bump = () => {
    console.log('<Bell className="h-5 w-5 mr-2" />
                    Bump clicked');
    // TODO: Implement <Bell className="h-5 w-5 mr-2" />
                    Bump functionality
  };
return () => clearInterval(timer)
  }, [])

  const orders = [
    {
      id: 'KOT-001',
      tableNumber: '12',
      orderTime: new Date(Date.now() - 5 * 60000),
      items: [
        { name: 'Paneer Tikka', qty: 2, notes: 'Extra spicy', station: 'Tandoor' },
        { name: 'Naan', qty: 3, notes: 'Butter naan', station: 'Tandoor' }
      ],
      priority: 'high',
      status: 'preparing'
    },
    {
      id: 'KOT-002',
      tableNumber: '8',
      orderTime: new Date(Date.now() - 3 * 60000),
      items: [
        { name: 'Dal Makhani', qty: 1, notes: '', station: 'Main Kitchen' },
        { name: 'Jeera Rice', qty: 2, notes: '', station: 'Main Kitchen' }
      ],
      priority: 'normal',
      status: 'preparing'
    },
    {
      id: 'KOT-003',
      tableNumber: '5',
      orderTime: new Date(Date.now() - 1 * 60000),
      items: [
        { name: 'Masala Dosa', qty: 2, notes: 'No onion', station: 'Dosa Counter' },
        { name: 'Filter Coffee', qty: 2, notes: '', station: 'Beverage' }
      ],
      priority: 'normal',
      status: 'new'
    }
  ]

  const getElapsedTime = (orderTime: Date) => {
    const elapsed = Math.floor((currentTime.getTime() - orderTime.getTime()) / 60000)
    return elapsed
  }

  const getTimeColor = (elapsed: number) => {
    if (elapsed > 15) return 'text-red-400'
    if (elapsed > 10) return 'text-yellow-600'
    return 'text-green-400'
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
            <ChefHat className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Kitchen Display System</h1>
            <p className="text-gray-200">Station: Main Kitchen</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold text-white">{currentTime.toLocaleTimeString()}</div>
          <div className="text-gray-200">{currentTime.toLocaleDateString()}</div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => {
          const elapsed = getElapsedTime(order.orderTime)
          
          return (
            <Card key={order.id} className={`${
              order.priority === 'high' ? 'ring-2 ring-red-500' : ''
            } bg-gray-800 border-gray-700 hover:shadow-2xl transition-all`}>
              <CardHeader className={`${
                order.status === 'new' ? 'bg-yellow-900/30' :
                elapsed > 15 ? 'bg-red-900/30' :
                elapsed > 10 ? 'bg-yellow-900/30' :
                'bg-green-900/30'
              } border-b border-gray-700`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-white text-2xl">{order.id}</CardTitle>
                      {order.priority === 'high' && (
                        <Flame className="h-5 w-5 text-red-400 animate-pulse" />
                      )}
                    </div>
                    <p className="text-gray-200 text-lg">Table #{order.tableNumber}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getTimeColor(elapsed)}`}>
                      {elapsed}m
                    </div>
                    <div className="text-xs text-gray-200">{order.orderTime.toLocaleTimeString()}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 mb-6">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{item.name}</h3>
                        <Badge className="bg-white text-gray-900 text-lg px-3 py-1">×{item.qty}</Badge>
                      </div>
                      <Badge variant="outline" className="text-xs text-gray-200 border-gray-600">{item.station}</Badge>
                      {item.notes && (
                        <div className="mt-2 p-2 bg-yellow-900/30 rounded text-sm text-yellow-400 flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" />
                          {item.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Buttonsize="lg"
                    className="bg-green-600 hover:bg-green-700 text-white h-14" onClick={handleCheckCircleclassNameh5w5mr2Ready}>
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Ready
                  </Button>
                  <Buttonsize="lg"
                    variant="outline"
                    className="border-red-600 text-red-400 hover:bg-red-900/30 h-14" onClick={handleBellclassNameh5w5mr2Bump}>
                    <Bell className="h-5 w-5 mr-2" />
                    Bump
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

                  <Buttonsize="lg"
                    variant="outline"
                    className="border-red-600 text-red-400 hover:bg-red-900/30 h-14" onClick={handleBellclassNameh5w5mr2Bump}>
                    <Bell className="h-5 w-5 mr-2" />
                    Bump
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

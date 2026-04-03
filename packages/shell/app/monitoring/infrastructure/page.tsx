'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Server,
  Cpu,
  HardDrive,
  Wifi,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
  Settings,
  RefreshCw,
  Plus,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Activity,
  Zap,
  Crown,
  Shield,
  Heart,
  Gift,
  Star,
  Award,
  Package,
  ShoppingCart,
  DollarSign,
  CreditCard,
  Receipt,
  Percent,
  Banknote,
  Coins,
  Smartphone,
  Laptop,
  Monitor,
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Bluetooth,
  Battery,
  MemoryStick,
  Usb,
  Cable,
  Power,
  Volume2,
  Mic,
  Video,
  Image,
  Music,
  Play,
  Pause,
  CircleStop as Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1,
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  TrendingUp,
  TrendingDown,
  Database,
  Link} from 'lucide-react'

export default function InfrastructureMonitoring() {
  const router = useRouter()
  const [selectedServer, setSelectedServer] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  // Infrastructure Statistics
  const infrastructureStats = [
    {
      name: 'Total Servers',
      value: '25',
      change: '+2 this month',
      icon: Server,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Active Servers',
      value: '23',
      change: '+1 this week',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'Down Servers',
      value: '2',
      change: '+1 today',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      name: 'Maintenance',
      value: '0',
      change: 'No change',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ]

  // Server Status
  const serverStatus = [
    {
      id: 1,
      name: 'Server-01',
      status: 'online',
      cpu: '45%',
      memory: '62%',
      disk: '78%',
      network: '25ms',
      uptime: '99.9%'
    },
    {
      id: 2,
      name: 'Server-02',
      status: 'online',
      cpu: '38%',
      memory: '55%',
      disk: '65%',
      network: '30ms',
      uptime: '99.8%'
    },
    {
      id: 3,
      name: 'Server-03',
      status: 'down',
      cpu: '-',
      memory: '-',
      disk: '-',
      network: '-',
      uptime: '0%'
    },
    {
      id: 4,
      name: 'Server-04',
      status: 'online',
      cpu: '52%',
      memory: '68%',
      disk: '82%',
      network: '35ms',
      uptime: '99.7%'
    },
    {
      id: 5,
      name: 'Server-05',
      status: 'warning',
      cpu: '85%',
      memory: '90%',
      disk: '95%',
      network: '50ms',
      uptime: '99.5%'
    }
  ]

  // Infrastructure Components
  const infrastructureComponents = [
    {
      id: 'load-balancer',
      name: 'Load Balancer',
      status: 'online',
      icon: Server,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'web-server',
      name: 'Web Server',
      status: 'online',
      icon: Server,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'app-server',
      name: 'App Server',
      status: 'online',
      icon: Server,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'database',
      name: 'Database Server',
      status: 'online',
      icon: Server,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'cache',
      name: 'Cache Server',
      status: 'online',
      icon: Server,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'queue',
      name: 'Queue Server',
      status: 'online',
      icon: Server,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'storage',
      name: 'Storage Server',
      status: 'online',
      icon: Server,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'backup',
      name: 'Backup Server',
      status: 'online',
      icon: Server,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    }
  ]

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'down':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'warning':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'maintenance':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'down':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      case 'warning':
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case 'maintenance':
        return <Clock className="h-4 w-4 text-blue-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  // View server details
  const viewServerDetails = (serverId: number) => {
    alert(`Viewing details for server ${serverId}...`)
  }

  // Manage server
  const manageServer = (serverId: number) => {
    alert(`Managing server ${serverId}...`)
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/monitoring')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Monitoring</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Server className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🏗️ Infrastructure Monitoring</h1>
                    <p className="text-gray-600 dark:text-gray-300">Monitor server infrastructure and components</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Infrastructure
                </Button>
              </div>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {infrastructureStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} border-0 shadow-lg`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                          {stat.name}
                        </p>
                        <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          {stat.change}
                        </p>
                      </div>
                      <Icon className={`h-12 w-12 ${stat.color} opacity-50`} />
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Infrastructure Components */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Infrastructure Components</CardTitle>
              <CardDescription>Overview of system components</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {infrastructureComponents.map((component) => {
                  const Icon = component.icon
                  return (
                    <div
                      key={component.id}
                      className={`${component.bgColor} p-4 rounded-lg border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600 transition-all cursor-pointer`}
                    >
                      <Icon className={`h-8 w-8 ${component.color} mb-2`} />
                      <p className="font-medium text-gray-900 dark:text-white text-sm">
                        {component.name}
                      </p>
                      <Badge className={getStatusColor(component.status)}>
                        {component.status}
                      </Badge>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Server Status Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Server Status</CardTitle>
                  <CardDescription>Real-time server performance metrics</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">Server</th>
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">Status</th>
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">CPU</th>
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">Memory</th>
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">Disk</th>
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">Network</th>
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">Uptime</th>
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {serverStatus.map((server) => (
                      <tr key={server.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-3">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(server.status)}
                            <span className="font-medium text-gray-900 dark:text-white">{server.name}</span>
                          </div>
                        </td>
                        <td className="p-3">
                          <Badge className={getStatusColor(server.status)}>{server.status}</Badge>
                        </td>
                        <td className="p-3 text-gray-600 dark:text-gray-400">{server.cpu}</td>
                        <td className="p-3 text-gray-600 dark:text-gray-400">{server.memory}</td>
                        <td className="p-3 text-gray-600 dark:text-gray-400">{server.disk}</td>
                        <td className="p-3 text-gray-600 dark:text-gray-400">{server.network}</td>
                        <td className="p-3 text-gray-600 dark:text-gray-400">{server.uptime}</td>
                        <td className="p-3">
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => viewServerDetails(server.id)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => manageServer(server.id)}
                            >
                              <Settings className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
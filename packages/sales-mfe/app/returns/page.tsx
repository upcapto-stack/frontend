'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  RefreshCw,
  Package,
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Download,
  Mail,
  Printer,
  Calendar,
  Filter,
  Search,
  FileText,
  Target,
  Award,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  Edit,
  Trash2,
  Plus,
  MoreHorizontal,
  ChevronDown,
  ChevronRight,
  Home,
  Workflow,
  Activity,
  Zap,
  Crown,
  Shield,
  Gift,
  Bell,
  MessageSquare,
  Calculator,
  Send,
  Save,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Minus,
  X,
  Check,
  User,
  Phone,
  MapPin,
  Building2,
  Truck,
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
  Wifi,
  Bluetooth,
  Battery,
  Cpu,
  HardDrive,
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
  Volume2 as Volume2Icon,
  Mic as MicIcon,
  Video as VideoIcon,
  Image as ImageIcon,
  Music as MusicIcon,
  Play as PlayIcon,
  Pause as PauseIcon,
  CircleStop as StopIcon,
  SkipBack as SkipBackIcon,
  SkipForward as SkipForwardIcon,
  Repeat as RepeatIcon,
  Shuffle as ShuffleIcon,
  VolumeX as VolumeXIcon,
  Volume1 as Volume1Icon,
  Volume2 as Volume2Icon2,
  Mic as MicIcon2,
  Video as VideoIcon2,
  Image as ImageIcon2,
  Music as MusicIcon2,
  Play as PlayIcon2,
  Pause as PauseIcon2,
  CircleStop as StopIcon2,
  SkipBack as SkipBackIcon2,
  SkipForward as SkipForwardIcon2,
  Repeat as RepeatIcon2,
  Shuffle as ShuffleIcon2,
  VolumeX as VolumeXIcon2,
  Volume1 as Volume1Icon2,
  Volume2 as Volume2Icon3,
  Mic as MicIcon3,
  Video as VideoIcon3,
  Image as ImageIcon3,
  Music as MusicIcon3,
  Play as PlayIcon3,
  Pause as PauseIcon3,
  CircleStop as StopIcon3,
  SkipBack as SkipBackIcon3,
  SkipForward as SkipForwardIcon3,
  Repeat as RepeatIcon3,
  Shuffle as ShuffleIcon3,
  VolumeX as VolumeXIcon3,
  Volume1 as Volume1Icon3
} from 'lucide-react'

export default function ReturnManagement() {
  const router = useRouter()
  const [returns, setReturns] = useState<any[]>([])
  const [selectedReturns, setSelectedReturns] = useState<string[]>([])
  const [isCreatingReturn, setIsCreatingReturn] = useState(false)
  const [newReturn, setNewReturn] = useState({
    orderNumber: '',
    reason: '',
    items: [],
    returnType: ''
  })

  // Return statistics
  const returnStats = [
    {
      title: 'Total Returns',
      value: '125',
      change: '+8.2%',
      trend: 'up',
      icon: RefreshCw,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Pending Returns',
      value: '15',
      change: '-2.1%',
      trend: 'down',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Processed Returns',
      value: '110',
      change: '+12.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Return Rate',
      value: '5%',
      change: '-0.8%',
      trend: 'down',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Return Value',
      value: '₹1,250,000',
      change: '+15.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    },
    {
      title: 'Average Return',
      value: '₹10,000',
      change: '+3.1%',
      trend: 'up',
      icon: Calculator,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      title: 'Top Return Reason',
      value: 'Defective',
      change: '+18.5%',
      trend: 'up',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      title: 'Refund Rate',
      value: '85%',
      change: '+2.3%',
      trend: 'up',
      icon: CreditCard,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    }
  ]

  // Mock returns data
  useEffect(() => {
    const mockReturns = [
      {
        id: 'RET-001',
        orderId: 'ORD-001',
        customer: 'Raj Kumar',
        date: '2024-01-15',
        reason: 'Defective',
        status: 'pending',
        value: 5000
      },
      {
        id: 'RET-002',
        orderId: 'ORD-002',
        customer: 'Priya Sharma',
        date: '2024-01-14',
        reason: 'Wrong Size',
        status: 'processed',
        value: 2500
      },
      {
        id: 'RET-003',
        orderId: 'ORD-003',
        customer: 'Amit Singh',
        date: '2024-01-13',
        reason: 'Damaged',
        status: 'processed',
        value: 3000
      },
      {
        id: 'RET-004',
        orderId: 'ORD-004',
        customer: 'Sarah Wilson',
        date: '2024-01-12',
        reason: 'Not Needed',
        status: 'pending',
        value: 1500
      },
      {
        id: 'RET-005',
        orderId: 'ORD-005',
        customer: 'Mike Chen',
        date: '2024-01-11',
        reason: 'Defective',
        status: 'processed',
        value: 4500
      }
    ]
    setReturns(mockReturns)
  }, [])

  // Return reasons
  const returnReasons = ['Defective', 'Wrong Size', 'Damaged', 'Not Needed', 'Changed Mind', 'Quality Issue', 'Wrong Item', 'Other']
  const returnTypes = ['Refund', 'Exchange', 'Store Credit', 'Repair']

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'cancelled':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Create return
  const createReturn = () => {
    setIsCreatingReturn(true)
    // Simulate return creation
    setTimeout(() => {
      setIsCreatingReturn(false)
      alert('Return created successfully!')
      setNewReturn({ orderNumber: '', reason: '', items: [], returnType: '' })
    }, 2000)
  }

  // Process return
  const processReturn = (returnId: string) => {
    alert(`Processing return ${returnId}...`)
  }

  // View return details
  const viewReturnDetails = (returnId: string) => {
    alert(`Viewing return details for ${returnId}`)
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
                  onClick={() => router.push('/sales')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Sales</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-orange-600 rounded-xl flex items-center justify-center">
                    <RefreshCw className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔄 Return Management</h1>
                    <p className="text-gray-600 dark:text-gray-300">Process returns and refunds</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline">Filter</Button>
                <Button variant="outline">Export</Button>
              </div>
            </div>
          </div>

          {/* Returns Content */}
          <Card>
            <CardHeader>
              <CardTitle>Return Requests</CardTitle>
              <CardDescription>View and manage return requests</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">Returns management content coming soon...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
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
  BarChart3,
  PieChart,
  LineChart,
  Download,
  Mail,
  Printer,
  Calendar,
  Filter,
  Search,
  RefreshCw,
  FileText,
  TrendingUp,
  TrendingDown,
  Target,
  Award,
  Star,
  Users,
  Package,
  DollarSign,
  Calculator,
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

export default function SalesReports() {
  const router = useRouter()
  const [selectedReportType, setSelectedReportType] = useState('daily')
  const [dateRange, setDateRange] = useState({ from: '', to: '' })
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStore, setSelectedStore] = useState('all')
  const [selectedSalesRep, setSelectedSalesRep] = useState('all')
  const [reportFormat, setReportFormat] = useState('pdf')
  const [isGenerating, setIsGenerating] = useState(false)
  const [recentReports, setRecentReports] = useState<any[]>([])

  // Report types
  const reportTypes = [
    { id: 'daily', name: 'Daily Sales', icon: Calendar, color: 'text-blue-600', bgColor: 'bg-blue-50 dark:bg-blue-900/20' },
    { id: 'weekly', name: 'Weekly Sales', icon: BarChart3, color: 'text-green-600', bgColor: 'bg-green-50 dark:bg-green-900/20' },
    { id: 'monthly', name: 'Monthly Sales', icon: PieChart, color: 'text-purple-600', bgColor: 'bg-purple-50 dark:bg-purple-900/20' },
    { id: 'yearly', name: 'Yearly Sales', icon: LineChart, color: 'text-orange-600', bgColor: 'bg-orange-50 dark:bg-orange-900/20' },
    { id: 'product', name: 'Product Sales', icon: Package, color: 'text-cyan-600', bgColor: 'bg-cyan-50 dark:bg-cyan-900/20' },
    { id: 'category', name: 'Category Sales', icon: Target, color: 'text-pink-600', bgColor: 'bg-pink-50 dark:bg-pink-900/20' },
    { id: 'customer', name: 'Customer Sales', icon: Users, color: 'text-indigo-600', bgColor: 'bg-indigo-50 dark:bg-indigo-900/20' },
    { id: 'custom', name: 'Custom Report', icon: FileText, color: 'text-teal-600', bgColor: 'bg-teal-50 dark:bg-teal-900/20' }
  ]

  // Categories
  const categories = ['All Categories', 'Laptops', 'Accessories', 'Monitors', 'Phones', 'Tablets', 'Audio']
  const stores = ['All Stores', 'Store A - Mumbai', 'Store B - Delhi', 'Store C - Bangalore', 'Store D - Chennai']
  const salesReps = ['All Reps', 'Raj Kumar', 'Priya Sharma', 'Amit Singh', 'Sarah Wilson', 'Mike Chen']
  const formats = ['PDF', 'Excel', 'CSV', 'Email', 'Print']

  // Mock recent reports
  useEffect(() => {
    const mockReports = [
      {
        id: 'RPT-001',
        name: 'Daily Sales Jan 15 2024',
        type: 'Daily',
        date: '2024-01-15',
        size: '2.1MB',
        status: 'completed'
      },
      {
        id: 'RPT-002',
        name: 'Weekly Sales Week 3 2024',
        type: 'Weekly',
        date: '2024-01-14',
        size: '3.5MB',
        status: 'completed'
      },
      {
        id: 'RPT-003',
        name: 'Monthly Sales Dec 2023',
        type: 'Monthly',
        date: '2024-01-01',
        size: '5.8MB',
        status: 'completed'
      },
      {
        id: 'RPT-004',
        name: 'Product Sales Q4 2023',
        type: 'Product',
        date: '2023-12-15',
        size: '4.2MB',
        status: 'completed'
      },
      {
        id: 'RPT-005',
        name: 'Category Sales Nov 2023',
        type: 'Category',
        date: '2023-11-01',
        size: '3.7MB',
        status: 'completed'
      }
    ]
    setRecentReports(mockReports)
  }, [])

  // Generate report
  const generateReport = async () => {
    setIsGenerating(true)
    
    // Simulate report generation
    setTimeout(() => {
      setIsGenerating(false)
      alert('Report generated successfully!')
    }, 3000)
  }

  // Download report
  const downloadReport = (reportId: string) => {
    alert(`Downloading report ${reportId}...`)
  }

  // Email report
  const emailReport = (reportId: string) => {
    alert(`Emailing report ${reportId}...`)
  }

  // Delete report
  const deleteReport = (reportId: string) => {
    if (confirm('Are you sure you want to delete this report?')) {
      setRecentReports(recentReports.filter(report => report.id !== reportId))
    }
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
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Sales Reports</h1>
                    <p className="text-gray-600 dark:text-gray-300">Generate and manage sales reports</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline">Filter</Button>
                <Button variant="outline">Export</Button>
              </div>
            </div>
          </div>

          {/* Reports Content */}
          <Card>
            <CardHeader>
              <CardTitle>Sales Reports</CardTitle>
              <CardDescription>View and manage sales reports</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">Reports content coming soon...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
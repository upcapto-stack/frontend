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
  Stop,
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
  Stop as StopIcon,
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
  Stop as StopIcon2,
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
  Stop as StopIcon3,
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
  Stop,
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
  Stop as StopIcon,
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
  Stop as StopIcon2,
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
  Stop as StopIcon3,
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

  
  const handleRefreshCwclassNameh4w4spanRefreshspan = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                  <span>Refresh</span> clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span> functionality
  };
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
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleRefreshCwclassNameh4w4spanRefreshspan}>
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  New Report
                </Button>
              </div>
            </div>
          </div>

          {/* Report Types */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
              <CardDescription>Select the type of report you want to generate</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {reportTypes.map((report) => {
                  const IconComponent = report.icon
                  return (
                    <Button
                      key={report.id}
                      variant={selectedReportType === report.id ? 'default' : 'outline'}
                      onClick={() => setSelectedReportType(report.id)}
                      className={`h-20 flex flex-col items-center space-y-2 ${
                        selectedReportType === report.id 
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                          : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <IconComponent className={`h-6 w-6 ${
                        selectedReportType === report.id ? 'text-white' : report.color
                      }`} />
                      <span className="text-sm font-medium">{report.name}</span>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Report Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Filter className="h-5 w-5 text-green-600" />
                <span>Report Filters</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Date Range</label>
                  <div className="space-y-2">
                    <Input
                      type="date"
                      placeholder="From date"
                      value={dateRange.from}
                      onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                    />
                    <Input
                      type="date"
                      placeholder="To date"
                      value={dateRange.to}
                      onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Product Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {categories.map(category => (
                      <option key={category} value={category === 'All Categories' ? 'all' : category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Store</label>
                  <select
                    value={selectedStore}
                    onChange={(e) => setSelectedStore(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {stores.map(store => (
                      <option key={store} value={store === 'All Stores' ? 'all' : store}>
                        {store}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Sales Rep</label>
                  <select
                    value={selectedSalesRep}
                    onChange={(e) => setSelectedSalesRep(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {salesReps.map(rep => (
                      <option key={rep} value={rep === 'All Reps' ? 'all' : rep}>
                        {rep}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Report Format</label>
                  <select
                    value={reportFormat}
                    onChange={(e) => setReportFormat(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {formats.map(format => (
                      <option key={format} value={format.toLowerCase()}>
                        {format}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <Button
                    onClick={generateReport}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Generate Report
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sales Trends Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <LineChart className="h-5 w-5 text-orange-600" />
                <span>Sales Trends Chart</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-center">
                  <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 dark:text-gray-400">Sales trends chart would be displayed here</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">Interactive chart showing sales performance over time</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Reports */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <FileText className="h-5 w-5 text-cyan-600" />
                <span>Recent Reports</span>
              </CardTitle>
              <CardDescription>Your recently generated sales reports</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{report.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {report.type} • {report.date} • {report.size}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                        {report.status}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => downloadReport(report.id)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => emailReport(report.id)}
                        className="text-green-600 hover:text-green-700"
                      >
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteReport(report.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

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
  Stop,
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
  Stop as StopIcon,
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
  Stop as StopIcon2,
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
  Stop as StopIcon3,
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

  
  const handlePlusclassNameh4w4mr2NewReport = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
                  New Report clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
                  New Report functionality
  };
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
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handlePlusclassNameh4w4mr2NewReport}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Report
                </Button>
              </div>
            </div>
          </div>

          {/* Report Types */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
              <CardDescription>Select the type of report you want to generate</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {reportTypes.map((report) => {
                  const IconComponent = report.icon
                  return (
                    <Button
                      key={report.id}
                      variant={selectedReportType === report.id ? 'default' : 'outline'}
                      onClick={() => setSelectedReportType(report.id)}
                      className={`h-20 flex flex-col items-center space-y-2 ${
                        selectedReportType === report.id 
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                          : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <IconComponent className={`h-6 w-6 ${
                        selectedReportType === report.id ? 'text-white' : report.color
                      }`} />
                      <span className="text-sm font-medium">{report.name}</span>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Report Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Filter className="h-5 w-5 text-green-600" />
                <span>Report Filters</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Date Range</label>
                  <div className="space-y-2">
                    <Input
                      type="date"
                      placeholder="From date"
                      value={dateRange.from}
                      onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                    />
                    <Input
                      type="date"
                      placeholder="To date"
                      value={dateRange.to}
                      onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Product Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {categories.map(category => (
                      <option key={category} value={category === 'All Categories' ? 'all' : category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Store</label>
                  <select
                    value={selectedStore}
                    onChange={(e) => setSelectedStore(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {stores.map(store => (
                      <option key={store} value={store === 'All Stores' ? 'all' : store}>
                        {store}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Sales Rep</label>
                  <select
                    value={selectedSalesRep}
                    onChange={(e) => setSelectedSalesRep(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {salesReps.map(rep => (
                      <option key={rep} value={rep === 'All Reps' ? 'all' : rep}>
                        {rep}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Report Format</label>
                  <select
                    value={reportFormat}
                    onChange={(e) => setReportFormat(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {formats.map(format => (
                      <option key={format} value={format.toLowerCase()}>
                        {format}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <Button
                    onClick={generateReport}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Generate Report
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sales Trends Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <LineChart className="h-5 w-5 text-orange-600" />
                <span>Sales Trends Chart</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-center">
                  <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 dark:text-gray-400">Sales trends chart would be displayed here</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">Interactive chart showing sales performance over time</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Reports */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <FileText className="h-5 w-5 text-cyan-600" />
                <span>Recent Reports</span>
              </CardTitle>
              <CardDescription>Your recently generated sales reports</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{report.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {report.type} • {report.date} • {report.size}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                        {report.status}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => downloadReport(report.id)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => emailReport(report.id)}
                        className="text-green-600 hover:text-green-700"
                      >
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteReport(report.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

              </div>
            </div>
          </div>

          {/* Report Types */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
              <CardDescription>Select the type of report you want to generate</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {reportTypes.map((report) => {
                  const IconComponent = report.icon
                  return (
                    <Button
                      key={report.id}
                      variant={selectedReportType === report.id ? 'default' : 'outline'}
                      onClick={() => setSelectedReportType(report.id)}
                      className={`h-20 flex flex-col items-center space-y-2 ${
                        selectedReportType === report.id 
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                          : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <IconComponent className={`h-6 w-6 ${
                        selectedReportType === report.id ? 'text-white' : report.color
                      }`} />
                      <span className="text-sm font-medium">{report.name}</span>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Report Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Filter className="h-5 w-5 text-green-600" />
                <span>Report Filters</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Date Range</label>
                  <div className="space-y-2">
                    <Input
                      type="date"
                      placeholder="From date"
                      value={dateRange.from}
                      onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                    />
                    <Input
                      type="date"
                      placeholder="To date"
                      value={dateRange.to}
                      onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Product Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {categories.map(category => (
                      <option key={category} value={category === 'All Categories' ? 'all' : category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Store</label>
                  <select
                    value={selectedStore}
                    onChange={(e) => setSelectedStore(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {stores.map(store => (
                      <option key={store} value={store === 'All Stores' ? 'all' : store}>
                        {store}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Sales Rep</label>
                  <select
                    value={selectedSalesRep}
                    onChange={(e) => setSelectedSalesRep(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {salesReps.map(rep => (
                      <option key={rep} value={rep === 'All Reps' ? 'all' : rep}>
                        {rep}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Report Format</label>
                  <select
                    value={reportFormat}
                    onChange={(e) => setReportFormat(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {formats.map(format => (
                      <option key={format} value={format.toLowerCase()}>
                        {format}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <Button
                    onClick={generateReport}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Generate Report
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sales Trends Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <LineChart className="h-5 w-5 text-orange-600" />
                <span>Sales Trends Chart</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-center">
                  <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 dark:text-gray-400">Sales trends chart would be displayed here</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">Interactive chart showing sales performance over time</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Reports */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <FileText className="h-5 w-5 text-cyan-600" />
                <span>Recent Reports</span>
              </CardTitle>
              <CardDescription>Your recently generated sales reports</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{report.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {report.type} • {report.date} • {report.size}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                        {report.status}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => downloadReport(report.id)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => emailReport(report.id)}
                        className="text-green-600 hover:text-green-700"
                      >
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteReport(report.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
